import os

from app import storage


class FakeRaw:
    def __init__(self):
        self.statements = []

    def execute(self, statement, args=None):
        self.statements.append(statement)
        return self


def connection_with_fake(monkeypatch):
    raw = FakeRaw()
    monkeypatch.setattr(storage.psycopg, "connect", lambda *args, **kwargs: raw)
    return storage.Connection("postgresql://unit-test.invalid/sisa"), raw


def test_runtime_role_skips_schema_ddl(monkeypatch):
    monkeypatch.setenv("SISA_SCHEMA_INIT", "0")
    monkeypatch.delenv("SISA_TEST_POSTGRES", raising=False)
    conn, raw = connection_with_fake(monkeypatch)

    conn.executescript("CREATE TABLE IF NOT EXISTS sample (id INTEGER PRIMARY KEY);")

    assert raw.statements == []


def test_explicit_initialization_applies_postgres_ddl(monkeypatch):
    monkeypatch.setenv("SISA_SCHEMA_INIT", "1")
    conn, raw = connection_with_fake(monkeypatch)

    conn.executescript(
        "PRAGMA foreign_keys=ON; "
        "CREATE TABLE IF NOT EXISTS sample (id INTEGER PRIMARY KEY);"
    )

    assert raw.statements[0] == "SELECT pg_advisory_xact_lock(731024)"
    assert raw.statements[1] == (
        "CREATE TABLE IF NOT EXISTS sample (id SERIAL PRIMARY KEY)"
    )


def test_postgres_ci_defaults_to_schema_initialization(monkeypatch):
    monkeypatch.delenv("SISA_SCHEMA_INIT", raising=False)
    monkeypatch.setenv("SISA_TEST_POSTGRES", "1")
    conn, raw = connection_with_fake(monkeypatch)

    conn.executescript("CREATE TABLE IF NOT EXISTS sample (id INTEGER PRIMARY KEY);")

    assert raw.statements[0] == "SELECT pg_advisory_xact_lock(731024)"
