"""Broad handlers must log or re-raise.

A handler that only returns or passes is the example the next change copies.
"""

from __future__ import annotations

import ast
import logging
from pathlib import Path

BACKEND = Path(__file__).resolve().parents[1]
SCAN_ROOTS = (BACKEND / "app", BACKEND / "tests")
LOG_ATTRS = {"exception", "error", "warning", "info", "debug", "critical", "log"}


def _walk(node: ast.AST):
    yield node
    for child in ast.iter_child_nodes(node):
        if isinstance(child, (ast.FunctionDef, ast.AsyncFunctionDef, ast.Lambda, ast.ClassDef)):
            continue
        yield from _walk(child)


def _logs_or_raises(handler: ast.ExceptHandler) -> bool:
    for node in handler.body:
        for child in _walk(node):
            if isinstance(child, ast.Raise):
                return True
            if isinstance(child, ast.Call) and isinstance(child.func, ast.Attribute):
                if child.func.attr in LOG_ATTRS:
                    return True
    return False


def _is_broad(handler: ast.ExceptHandler) -> bool:
    type_ = handler.type
    if type_ is None:
        return True
    names: list[str] = []
    if isinstance(type_, ast.Name):
        names = [type_.id]
    elif isinstance(type_, ast.Tuple):
        names = [elt.id for elt in type_.elts if isinstance(elt, ast.Name)]
    return any(name in {"Exception", "BaseException"} for name in names)


def _is_pass_only(handler: ast.ExceptHandler) -> bool:
    if len(handler.body) != 1:
        return False
    stmt = handler.body[0]
    if isinstance(stmt, ast.Pass):
        return True
    return (
        isinstance(stmt, ast.Expr)
        and isinstance(stmt.value, ast.Constant)
        and stmt.value.value is Ellipsis
    )


def findings_in(source: str, filename: str) -> list[str]:
    tree = ast.parse(source, filename=filename)
    found: list[str] = []
    for node in ast.walk(tree):
        if not isinstance(node, ast.ExceptHandler):
            continue
        if _is_pass_only(node):
            found.append(f"{filename}:{node.lineno}: except handler is only pass")
        elif _is_broad(node) and not _logs_or_raises(node):
            found.append(f"{filename}:{node.lineno}: broad except neither logs nor re-raises")
    return found


def test_finder_flags_silent_patterns():
    src = (
        "def f():\n"
        "    try:\n"
        "        g()\n"
        "    except Exception:\n"
        "        return ''\n"
        "    try:\n"
        "        g()\n"
        "    except OSError:\n"
        "        pass\n"
    )
    found = findings_in(src, "sample.py")
    assert len(found) == 2


def test_finder_allows_log_reraise_and_specific_fallback():
    src = (
        "import logging\n"
        "logger = logging.getLogger('x')\n"
        "def f():\n"
        "    try:\n"
        "        g()\n"
        "    except Exception:\n"
        "        logger.warning('failed')\n"
        "        return ''\n"
        "    try:\n"
        "        g()\n"
        "    except Exception:\n"
        "        raise\n"
        "    try:\n"
        "        g()\n"
        "    except ValueError:\n"
        "        return None\n"
    )
    assert findings_in(src, "sample.py") == []


def test_backend_has_no_silent_handlers():
    found: list[str] = []
    for root in SCAN_ROOTS:
        for path in sorted(root.rglob("*.py")):
            found.extend(findings_in(path.read_text(encoding="utf-8"), str(path.relative_to(BACKEND))))
    assert found == []


async def test_retrieve_context_logs_qdrant_failure(monkeypatch, caplog):
    from app.services import rag

    class _LLM:
        async def embed_text(self, text):
            return [0.0], None

    class _Client:
        async def search(self, **kwargs):
            raise RuntimeError("qdrant down")

    monkeypatch.setattr(rag, "LLMService", _LLM)
    monkeypatch.setattr(rag, "get_qdrant", lambda: _Client())
    with caplog.at_level(logging.WARNING, logger="app.services.rag"):
        assert await rag.retrieve_context("tenant", "query") == ""
    assert "rag retrieval failed: RuntimeError" in caplog.text


async def test_qdrant_health_logs_failure(monkeypatch, caplog):
    from app.core import qdrant_client as qc

    def boom():
        raise RuntimeError("down")

    monkeypatch.setattr(qc, "get_qdrant", boom)
    with caplog.at_level(logging.WARNING, logger="app.core.qdrant_client"):
        assert await qc.qdrant_health() is False
    assert "qdrant health check failed: RuntimeError" in caplog.text


async def test_redis_health_logs_failure(monkeypatch, caplog):
    from app.core import redis_client as rc

    def boom():
        raise RuntimeError("down")

    monkeypatch.setattr(rc, "get_redis", boom)
    with caplog.at_level(logging.WARNING, logger="app.core.redis_client"):
        assert await rc.redis_ping() is False
    assert "redis health check failed: RuntimeError" in caplog.text
