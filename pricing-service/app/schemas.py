from datetime import date
from typing import Literal
from pydantic import BaseModel, Field, model_validator


class PricingQuoteRequest(BaseModel):
    property_id: str = Field(..., min_length=1)
    room_id: str = Field(..., min_length=1)
    base_price_per_night: float = Field(..., gt=0)
    check_in: date
    check_out: date
    occupancy_rate: float = Field(0.5, ge=0.0, le=1.0)
    season: Literal["LOW", "SHOULDER", "PEAK"] = "SHOULDER"

    @model_validator(mode="after")
    def validate_dates(self) -> "PricingQuoteRequest":
        if self.check_out <= self.check_in:
            raise ValueError("check_out must be after check_in")
        return self


class PricingBreakdown(BaseModel):
    nights: int
    weekend_nights: int
    base_subtotal: float
    season_multiplier: float
    occupancy_multiplier: float
    weekend_surcharge: float
    length_of_stay_discount: float
    dynamic_subtotal: float
    taxes_gst_12_pct: float
    total_amount: float
    effective_nightly_rate: float


class PricingQuoteResponse(BaseModel):
    property_id: str
    room_id: str
    season: str
    breakdown: PricingBreakdown


class PropertyAnalyticsRequest(BaseModel):
    property_id: str = Field(..., min_length=1)
    total_rooms_available: int = Field(..., gt=0)
    rooms_sold: int = Field(..., ge=0)
    gross_room_revenue: float = Field(..., ge=0)

    @model_validator(mode="after")
    def validate_rooms_sold(self) -> "PropertyAnalyticsRequest":
        if self.rooms_sold > self.total_rooms_available:
            raise ValueError("rooms_sold cannot exceed total_rooms_available")
        return self


class PropertyAnalyticsResponse(BaseModel):
    property_id: str
    occupancy_rate_pct: float
    adr: float
    revpar: float
    demand_signal: Literal["LOW", "MODERATE", "HIGH"]