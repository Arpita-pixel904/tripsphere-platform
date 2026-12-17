from datetime import timedelta
from app.schemas import (
    PricingQuoteRequest,
    PricingBreakdown,
    PropertyAnalyticsRequest,
    PropertyAnalyticsResponse,
)

SEASON_MULTIPLIERS = {
    "LOW": 0.90,
    "SHOULDER": 1.00,
    "PEAK": 1.25,
}


def count_weekend_nights(check_in, check_out) -> int:
    """Count Friday (4) and Saturday (5) nights in the stay."""
    current = check_in
    weekend_nights = 0
    while current < check_out:
        if current.weekday() in (4, 5):
            weekend_nights += 1
        current += timedelta(days=1)
    return weekend_nights


def calculate_dynamic_quote(payload: PricingQuoteRequest) -> PricingBreakdown:
    nights = (payload.check_out - payload.check_in).days
    weekend_nights = count_weekend_nights(payload.check_in, payload.check_out)

    base_subtotal = round(payload.base_price_per_night * nights, 2)
    season_mult = SEASON_MULTIPLIERS[payload.season]

    if payload.occupancy_rate >= 0.80:
        occ_mult = 1.20
    elif payload.occupancy_rate >= 0.60:
        occ_mult = 1.10
    else:
        occ_mult = 1.00

    adjusted_base = base_subtotal * season_mult * occ_mult
    weekend_surcharge = round(weekend_nights * payload.base_price_per_night * 0.15, 2)

    pre_discount = adjusted_base + weekend_surcharge
    discount_rate = 0.10 if nights >= 5 else (0.05 if nights >= 3 else 0.0)
    los_discount = round(pre_discount * discount_rate, 2)

    dynamic_subtotal = round(pre_discount - los_discount, 2)
    taxes = round(dynamic_subtotal * 0.12, 2)
    total_amount = round(dynamic_subtotal + taxes, 2)
    effective_nightly = round(dynamic_subtotal / nights, 2)

    return PricingBreakdown(
        nights=nights,
        weekend_nights=weekend_nights,
        base_subtotal=base_subtotal,
        season_multiplier=season_mult,
        occupancy_multiplier=occ_mult,
        weekend_surcharge=weekend_surcharge,
        length_of_stay_discount=los_discount,
        dynamic_subtotal=dynamic_subtotal,
        taxes_gst_12_pct=taxes,
        total_amount=total_amount,
        effective_nightly_rate=effective_nightly,
    )


def compute_property_analytics(
    payload: PropertyAnalyticsRequest,
) -> PropertyAnalyticsResponse:
    occ_ratio = payload.rooms_sold / payload.total_rooms_available
    occupancy_pct = round(occ_ratio * 100, 2)
    adr = (
        round(payload.gross_room_revenue / payload.rooms_sold, 2)
        if payload.rooms_sold > 0
        else 0.0
    )
    revpar = round(payload.gross_room_revenue / payload.total_rooms_available, 2)

    if occ_ratio >= 0.75:
        signal = "HIGH"
    elif occ_ratio >= 0.45:
        signal = "MODERATE"
    else:
        signal = "LOW"

    return PropertyAnalyticsResponse(
        property_id=payload.property_id,
        occupancy_rate_pct=occupancy_pct,
        adr=adr,
        revpar=revpar,
        demand_signal=signal,
    )