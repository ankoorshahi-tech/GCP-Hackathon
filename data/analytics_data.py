import random


def get_analytics_data(country):
    """
    Returns analytics data for the specified country.
    Uses UK data as base and applies random variations for other countries.
    """

    # Base UK data
    base_data = {
        "Cost": {"last_month": 35994, "previous_month": 60941, "mom_change": -41, "forecast": 32832,
                 "forecast_change": 10, "last_year": 40322, "yoy_change": -11, "currency": "£"},
        "Impressions": {"last_month": 415990, "previous_month": 507450, "mom_change": -18, "forecast": 353126,
                        "forecast_change": 18, "last_year": 445254, "yoy_change": -7, "currency": ""},
        "Clicks": {"last_month": 26103, "previous_month": 33349, "mom_change": -22, "forecast": 29945,
                   "forecast_change": -13, "last_year": 36299, "yoy_change": -28, "currency": ""},
        "Avg. CPC": {"last_month": 1.38, "previous_month": 1.83, "mom_change": -25, "forecast": 1.10,
                     "forecast_change": 26, "last_year": 1.11, "yoy_change": 24, "currency": "£"},
        "GA4 Leads": {"last_month": 185, "previous_month": None, "mom_change": -20, "forecast": 122,
                      "forecast_change": 52, "last_year": 0, "yoy_change": 0, "currency": ""},
        "GA4 CPL": {"last_month": 195, "previous_month": 263, "mom_change": -26, "forecast": 269,
                    "forecast_change": -28, "last_year": 0, "yoy_change": 0, "currency": "£"},
        "GA4 CVR": {"last_month": 0.71, "previous_month": 0.70, "mom_change": 2, "forecast": 0.41,
                    "forecast_change": 74, "last_year": 0.00, "yoy_change": 0, "currency": "%"},
        "FL Leads": {"last_month": 190, "previous_month": 189, "mom_change": 1, "forecast": 122, "forecast_change": 56,
                     "last_year": 131, "yoy_change": 45, "currency": ""},
        "FL CPL": {"last_month": 189, "previous_month": 322, "mom_change": -41, "forecast": 269, "forecast_change": -30,
                   "last_year": 308, "yoy_change": -38, "currency": "£"},
        "FL CVR": {"last_month": 0.73, "previous_month": 0.57, "mom_change": 28, "forecast": 0.41,
                   "forecast_change": 79, "last_year": 0.36, "yoy_change": 102, "currency": "%"}
    }

    if country == 'UK':
        return base_data

    # Currency mapping for different countries
    currency_map = {
        'US': '$',
        'Germany': '€',
        'France': '€',
        'Spain': '€',
        'Italy': '€'
    }

    # Generate variations for other countries
    data = {}
    for metric, values in base_data.items():
        data[metric] = {}
        for key, value in values.items():
            if key == 'currency':
                if value == '£':
                    data[metric][key] = currency_map.get(country, '£')
                else:
                    data[metric][key] = value
            elif isinstance(value, (int, float)) and value is not None:
                # Apply random variation between -30% to +30%
                variation = random.uniform(0.7, 1.3)
                if isinstance(value, int):
                    data[metric][key] = int(value * variation)
                else:
                    data[metric][key] = round(value * variation, 2)
            else:
                data[metric][key] = value

    return data


def get_insights(country):
    """
    Returns insights for the specified country.
    """
    insights = [
        "Cost Efficiency Skyrockets: Spend is down significantly MoM & YoY, with CPC/CPL far exceeding forecast reductions.",
        "Impressions Up, Clicks Down: More reach than expected (impressions beating forecast), but fewer clicks MoM/YoY and against forecast.",
        "Lead Generation Booms: GA4 and FL leads are beating forecast, especially FL's YoY growth, despite some MoM dips.",
        "Conversion Excellence: CVR for both GA4 and FL are outperforming forecasts, with FL showing massive YoY gains."
    ]

    # You could customize insights per country here if needed
    country_specific_insights = {
        'US': insights + [f"US market showing strong performance in digital advertising efficiency."],
        'Germany': insights + [f"German market demonstrates excellent cost optimization strategies."],
        'France': insights + [f"French market showing robust lead generation performance."],
        'Spain': insights + [f"Spanish market displaying strong conversion rate improvements."],
        'Italy': insights + [f"Italian market exhibiting excellent cost per lead optimization."]
    }

    return country_specific_insights.get(country, insights)


def get_actions(country):
    """
    Returns action items for the specified country.
    """
    actions = [
        "Boost Clicks: Analyze/optimize creatives and targeting for GA4/FL to improve click-through rates.",
        "Double Down on FL: Increase investment in the FL channel due to its strong lead volume and conversion efficiency.",
        "Leverage GA4 Success: Understand GA4's lead/CVR outperformance and consider increased investment, addressing click performance.",
        "Refine Forecasting: Review forecasting models for clicks and impressions based on recent performance.",
        "Maintain Cost Control: Continue optimizing bids and targeting to sustain reduced CPC/CPL."
    ]

    # You could customize actions per country here if needed
    country_specific_actions = {
        'US': actions + [f"Consider timezone-specific bidding strategies for the US market."],
        'Germany': actions + [f"Implement German-language ad copy optimizations."],
        'France': actions + [f"Explore French social media platforms for additional reach."],
        'Spain': actions + [f"Test mobile-first strategies for the Spanish market."],
        'Italy': actions + [f"Investigate local Italian search trends and seasonality."]
    }

    return country_specific_actions.get(country, actions)