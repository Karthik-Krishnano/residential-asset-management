"""SafeGate Resident Portal — Backend API tests (pytest)."""
import os
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL")
if not BASE_URL:
    # fallback to frontend .env
    from pathlib import Path
    env = Path("/app/frontend/.env").read_text()
    for line in env.splitlines():
        if line.startswith("REACT_APP_BACKEND_URL="):
            BASE_URL = line.split("=", 1)[1].strip()
            break
BASE_URL = BASE_URL.rstrip("/")

VALID_USER = {"username": "rahul", "password": "safegate123"}
EXPECTED_TOKEN = "sg_mock_token_rahul_2026"


@pytest.fixture(scope="session")
def session():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


@pytest.fixture(scope="session")
def auth_token(session):
    r = session.post(f"{BASE_URL}/api/auth/login", json=VALID_USER, timeout=15)
    assert r.status_code == 200, f"Login failed: {r.status_code} {r.text}"
    return r.json()["token"]


@pytest.fixture(scope="session")
def auth_headers(auth_token):
    return {"Authorization": f"Bearer {auth_token}"}


# ---------- health ----------
def test_root(session):
    r = session.get(f"{BASE_URL}/api/", timeout=10)
    assert r.status_code == 200
    assert "SafeGate" in r.json().get("message", "")


# ---------- auth ----------
class TestAuth:
    def test_login_success(self, session):
        r = session.post(f"{BASE_URL}/api/auth/login", json=VALID_USER, timeout=10)
        assert r.status_code == 200
        data = r.json()
        assert data["token"] == EXPECTED_TOKEN
        assert data["user"]["username"] == "rahul"
        assert data["user"]["name"] == "Rahul Sharma"
        assert "password" not in data["user"]

    def test_login_username_case_insensitive(self, session):
        r = session.post(f"{BASE_URL}/api/auth/login",
                         json={"username": "RAHUL", "password": "safegate123"}, timeout=10)
        assert r.status_code == 200

    def test_login_invalid_password(self, session):
        r = session.post(f"{BASE_URL}/api/auth/login",
                         json={"username": "rahul", "password": "wrong"}, timeout=10)
        assert r.status_code == 401

    def test_login_invalid_user(self, session):
        r = session.post(f"{BASE_URL}/api/auth/login",
                         json={"username": "ghost", "password": "x"}, timeout=10)
        assert r.status_code == 401

    def test_me_requires_auth(self, session):
        r = session.get(f"{BASE_URL}/api/auth/me", timeout=10)
        assert r.status_code == 401

    def test_me_with_bad_token(self, session):
        r = session.get(f"{BASE_URL}/api/auth/me",
                        headers={"Authorization": "Bearer wrong"}, timeout=10)
        assert r.status_code == 401

    def test_me_success(self, session, auth_headers):
        r = session.get(f"{BASE_URL}/api/auth/me", headers=auth_headers, timeout=10)
        assert r.status_code == 200
        d = r.json()
        assert d["username"] == "rahul"
        assert "password" not in d

    def test_logout(self, session):
        r = session.post(f"{BASE_URL}/api/auth/logout", timeout=10)
        assert r.status_code == 200
        assert r.json() == {"ok": True}


# ---------- dashboard ----------
class TestDashboard:
    def test_stats(self, session, auth_headers):
        r = session.get(f"{BASE_URL}/api/dashboard/stats", headers=auth_headers, timeout=10)
        assert r.status_code == 200
        stats = r.json()
        assert isinstance(stats, list) and len(stats) == 4
        ids = {s["id"] for s in stats}
        assert ids == {"total_entries", "visitors", "vendors", "deliveries"}
        by_id = {s["id"]: s for s in stats}
        assert by_id["total_entries"]["value"] == 312
        assert by_id["visitors"]["value"] == 18
        assert by_id["vendors"]["value"] == 12
        assert by_id["deliveries"]["value"] == 9
        assert by_id["deliveries"]["trend"] == "down"

    def test_quick_actions(self, session, auth_headers):
        r = session.get(f"{BASE_URL}/api/dashboard/quick-actions",
                        headers=auth_headers, timeout=10)
        assert r.status_code == 200
        qa = r.json()
        assert len(qa) == 6
        expected = {"pre_approve_visitor", "add_vehicle", "schedule_vendor",
                    "expecting_delivery", "generate_qr_pass", "my_deliveries"}
        assert {q["id"] for q in qa} == expected
        for q in qa:
            assert q["route"].startswith("/")

    def test_stats_requires_auth(self, session):
        assert session.get(f"{BASE_URL}/api/dashboard/stats", timeout=10).status_code == 401


# ---------- resource endpoints ----------
@pytest.mark.parametrize("endpoint,min_count", [
    ("/api/weather", None),
    ("/api/vehicles", 3),
    ("/api/visitors", 5),
    ("/api/pre-approvals", 3),
    ("/api/deliveries", 5),
    ("/api/access-logs", 6),
    ("/api/notices", 5),
    ("/api/amenities", 6),
    ("/api/notifications", 5),
    ("/api/profile", None),
])
def test_resource_endpoint_success(session, auth_headers, endpoint, min_count):
    r = session.get(f"{BASE_URL}{endpoint}", headers=auth_headers, timeout=10)
    assert r.status_code == 200, f"{endpoint} -> {r.status_code} {r.text}"
    data = r.json()
    if min_count is not None:
        assert isinstance(data, list)
        assert len(data) >= min_count, f"{endpoint} expected >= {min_count}"


@pytest.mark.parametrize("endpoint", [
    "/api/weather", "/api/vehicles", "/api/visitors", "/api/pre-approvals",
    "/api/deliveries", "/api/access-logs", "/api/notices",
    "/api/amenities", "/api/notifications", "/api/profile",
])
def test_resource_requires_auth(session, endpoint):
    r = session.get(f"{BASE_URL}{endpoint}", timeout=10)
    assert r.status_code == 401, f"{endpoint} should require auth"


# ---------- data integrity ----------
class TestDataIntegrity:
    def test_visitors_have_tabs(self, session, auth_headers):
        r = session.get(f"{BASE_URL}/api/visitors", headers=auth_headers, timeout=10)
        data = r.json()
        tabs = {v["tab"] for v in data}
        assert "upcoming" in tabs and "past" in tabs
        statuses = {v["status"] for v in data}
        assert statuses.issubset({"approved", "pending", "denied"})

    def test_deliveries_couriers(self, session, auth_headers):
        r = session.get(f"{BASE_URL}/api/deliveries", headers=auth_headers, timeout=10)
        couriers = {d["courier"] for d in r.json()}
        expected = {"Amazon", "Flipkart", "Zomato", "BlueDart", "FedEx"}
        assert expected.issubset(couriers)

    def test_notifications_unread_count(self, session, auth_headers):
        r = session.get(f"{BASE_URL}/api/notifications", headers=auth_headers, timeout=10)
        data = r.json()
        assert len(data) == 5
        unread = sum(1 for n in data if n["unread"])
        assert unread == 3

    def test_amenities_have_image(self, session, auth_headers):
        r = session.get(f"{BASE_URL}/api/amenities", headers=auth_headers, timeout=10)
        for a in r.json():
            assert a.get("image", "").startswith("http")
            assert "id" in a and "name" in a

    def test_profile_has_household(self, session, auth_headers):
        r = session.get(f"{BASE_URL}/api/profile", headers=auth_headers, timeout=10)
        d = r.json()
        assert d["name"] == "Rahul Sharma"
        assert isinstance(d.get("household"), list)
        assert len(d["household"]) >= 1
