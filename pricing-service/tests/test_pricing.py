from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_health_check():
    res = client.get("/health")
    assert res.status_code == 200
    assert res.json() == {"status": "ok", "service": "tripsphere-pricing-service"}


def test_dynamic_pricing_quote_peak_weekend_with_discount():
    res = client.post(
        "/api/pricing/quote",
        json={
            "property_id": "prop-goa-01",
            "room_id": "room-goa-deluxe",
            "base_price_per_night": 7500,
            "check_in": "2026-12-18",
            "check_out": "2026-12-21",
            "occupancy_rate": 0.85,
            "season": "PEAK",
        },
    )
    assert res.status_code == 200
    data = res.json()["breakdown"]
    assert data["nights"] == 3
    assert data["weekend_nights"] == 2
    assert data["season_multiplier"] == 1.25
    assert data["occupancy_multiplier"] == 1.20
    assert data["length_of_stay_discount"] > 0
    assert data["total_amount"] > data["dynamic_subtotal"]


def test_pricing_quote_rejects_invalid_dates():
    res = client.post(
        "/api/pricing/quote",
        json={
            "property_id": "prop-goa-01",
            "room_id": "room-goa-deluxe",
            "base_price_per_night": 7500,
            "check_in": "2026-12-25",
            "check_out": "2026-12-22",
        },
    )
    assert res.status_code == 422


def test_analytics_summary_calculates_adr_and_revpar():
    res = client.post(
        "/api/analytics/summary",
        json={
            "property_id": "prop-goa-01",
            "total_rooms_available": 20,
            "rooms_sold": 16,
            "gross_room_revenue": 120000,
        },
    )
    assert res.status_code == 200
    body = res.json()
    assert body["occupancy_rate_pct"] == 80.0
    assert body["adr"] == 7500.0
    assert body["revpar"] == 6000.0
    assert body["demand_signal"] == "HIGH"