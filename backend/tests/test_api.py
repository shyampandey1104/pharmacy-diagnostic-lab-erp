from fastapi.testclient import TestClient
from app.main import app


def test_health_and_dashboard():
    with TestClient(app) as client:
        res = client.get("/health")
        assert res.status_code == 200
        assert res.json()["status"] == "ok"

        dash = client.get("/api/dashboard")
        assert dash.status_code == 200
        assert "inventory" in dash.json()["counts"]


def test_crud_inventory():
    with TestClient(app) as client:
        payload = {'batch_no': 'BCH-9901', 'medicine_name': 'Augmentin 625 Duo (10s)', 'expiry_date': '2027-08-30', 'stock_qty': 420, 'mrp': 223, 'status': 'Active'}
        created = client.post("/api/inventory", json=payload)
        assert created.status_code == 201
        item_id = created.json()["id"]

        listed = client.get("/api/inventory")
        assert listed.status_code == 200
        assert any(r["id"] == item_id for r in listed.json())

        deleted = client.delete(f"/api/inventory/{item_id}")
        assert deleted.status_code == 204
