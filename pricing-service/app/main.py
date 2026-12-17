from fastapi import FastAPI
from app.schemas import (
    PricingQuoteRequest,
    PricingQuoteResponse,
    PropertyAnalyticsRequest,
    PropertyAnalyticsResponse,
)
from app.engine import calculate_dynamic_quote, compute_property_analytics

app = FastAPI(
    title="TripSphere Dynamic Pricing & Analytics Service",
    version="1.0.0",
)


@app.get("/health")
def health_check():
    return {
        "status": "ok",
        "service": "tripsphere-pricing-service",
    }


@app.post("/api/pricing/quote", response_model=PricingQuoteResponse)
def get_pricing_quote(payload: PricingQuoteRequest):
    breakdown = calculate_dynamic_quote(payload)
    return PricingQuoteResponse(
        property_id=payload.property_id,
        room_id=payload.room_id,
        season=payload.season,
        breakdown=breakdown,
    )


@app.post("/api/analytics/summary", response_model=PropertyAnalyticsResponse)
def get_analytics_summary(payload: PropertyAnalyticsRequest):
    return compute_property_analytics(payload)