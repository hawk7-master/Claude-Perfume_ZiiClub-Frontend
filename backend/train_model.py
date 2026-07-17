"""
Cloudé Perfumes — Linear Regression Model Training Script
=========================================================
Generates synthetic training data (5000 rows per perfume) and trains
a LinearRegression model for each of the 30 fragrances.

Exports model weights to ../netlify/functions/model_weights.json

Features (X):
  0: sweet_pref      (1-10)
  1: fresh_pref      (1-10)
  2: woody_pref      (1-10)
  3: floral_pref     (1-10)
  4: spicy_pref      (1-10)
  5: longevity_imp   (1-10)  — how important longevity is
  6: projection_imp  (1-10)  — how important projection is
  7: occasion_code   (1-5)   — 1=daily, 2=office, 3=date, 4=party, 5=formal
  8: season_code     (1-4)   — 1=spring, 2=summer, 3=autumn, 4=winter
  9: temperature     (5-45)  — °C
  10: budget_code    (1-5)   — 1=low, 2=medium-low, 3=medium, 4=high, 5=luxury

Target (Y): preference_score (0-100)

Usage:
  pip install scikit-learn numpy
  python train_model.py
"""

import json
import os
import numpy as np
from sklearn.linear_model import Ridge

np.random.seed(42)

NUM_SAMPLES = 5000
NUM_FEATURES = 11

# ══════════════════════════════════════════════════════════════════
# PERFUME DEFINITIONS — Scent DNA profiles
# Each perfume has affinities to each feature dimension
# ══════════════════════════════════════════════════════════════════
PERFUMES = {
    1:  {"name": "L'Air Rosé",      "family": "floral",    "sweet": 4, "fresh": 5, "woody": 2, "floral": 9, "spicy": 2, "longevity": 7, "projection": 6, "ideal_occasion": 3, "ideal_season": 1, "ideal_temp": 22, "price_tier": 3},
    2:  {"name": "Velvet Oud",       "family": "oud",       "sweet": 5, "fresh": 1, "woody": 8, "floral": 3, "spicy": 7, "longevity": 10, "projection": 9, "ideal_occasion": 5, "ideal_season": 4, "ideal_temp": 12, "price_tier": 5},
    3:  {"name": "Petal Whisper",    "family": "floral",    "sweet": 3, "fresh": 4, "woody": 4, "floral": 8, "spicy": 2, "longevity": 7, "projection": 6, "ideal_occasion": 3, "ideal_season": 1, "ideal_temp": 22, "price_tier": 3},
    4:  {"name": "Silk Reverie",     "family": "sweet",     "sweet": 9, "fresh": 2, "woody": 3, "floral": 4, "spicy": 3, "longevity": 8, "projection": 7, "ideal_occasion": 3, "ideal_season": 4, "ideal_temp": 15, "price_tier": 3},
    5:  {"name": "Blossom Aura",     "family": "floral",    "sweet": 4, "fresh": 7, "woody": 2, "floral": 8, "spicy": 1, "longevity": 6, "projection": 5, "ideal_occasion": 1, "ideal_season": 1, "ideal_temp": 25, "price_tier": 2},
    6:  {"name": "Rouge Désir",      "family": "oriental",  "sweet": 4, "fresh": 1, "woody": 5, "floral": 5, "spicy": 9, "longevity": 10, "projection": 9, "ideal_occasion": 5, "ideal_season": 4, "ideal_temp": 10, "price_tier": 5},
    7:  {"name": "Lune de Miel",     "family": "sweet",     "sweet": 8, "fresh": 3, "woody": 2, "floral": 3, "spicy": 2, "longevity": 8, "projection": 7, "ideal_occasion": 3, "ideal_season": 3, "ideal_temp": 18, "price_tier": 3},
    8:  {"name": "Jardin Secret",    "family": "fresh",     "sweet": 2, "fresh": 8, "woody": 3, "floral": 6, "spicy": 1, "longevity": 6, "projection": 5, "ideal_occasion": 2, "ideal_season": 1, "ideal_temp": 24, "price_tier": 2},
    9:  {"name": "Éclat Doré",       "family": "oriental",  "sweet": 4, "fresh": 2, "woody": 6, "floral": 4, "spicy": 6, "longevity": 9, "projection": 8, "ideal_occasion": 5, "ideal_season": 3, "ideal_temp": 14, "price_tier": 5},
    10: {"name": "Nuage Rose",       "family": "floral",    "sweet": 3, "fresh": 5, "woody": 4, "floral": 7, "spicy": 5, "longevity": 7, "projection": 7, "ideal_occasion": 2, "ideal_season": 1, "ideal_temp": 20, "price_tier": 3},
    11: {"name": "Onyx Nuage",       "family": "oud",       "sweet": 3, "fresh": 1, "woody": 9, "floral": 1, "spicy": 8, "longevity": 10, "projection": 10, "ideal_occasion": 5, "ideal_season": 4, "ideal_temp": 8,  "price_tier": 5},
    12: {"name": "Midnight Ember",   "family": "oud",       "sweet": 3, "fresh": 1, "woody": 8, "floral": 1, "spicy": 6, "longevity": 9, "projection": 8, "ideal_occasion": 4, "ideal_season": 4, "ideal_temp": 10, "price_tier": 4},
    13: {"name": "Noir Absolut",     "family": "oud",       "sweet": 2, "fresh": 1, "woody": 9, "floral": 1, "spicy": 7, "longevity": 10, "projection": 10, "ideal_occasion": 5, "ideal_season": 4, "ideal_temp": 6,  "price_tier": 5},
    14: {"name": "Titan Musk",       "family": "fresh",     "sweet": 2, "fresh": 8, "woody": 3, "floral": 2, "spicy": 2, "longevity": 8, "projection": 7, "ideal_occasion": 2, "ideal_season": 1, "ideal_temp": 26, "price_tier": 3},
    15: {"name": "Storm Breaker",    "family": "fresh",     "sweet": 1, "fresh": 9, "woody": 3, "floral": 1, "spicy": 1, "longevity": 6, "projection": 6, "ideal_occasion": 1, "ideal_season": 2, "ideal_temp": 32, "price_tier": 2},
    16: {"name": "Royal Agar",       "family": "oud",       "sweet": 4, "fresh": 1, "woody": 8, "floral": 4, "spicy": 8, "longevity": 10, "projection": 10, "ideal_occasion": 5, "ideal_season": 4, "ideal_temp": 10, "price_tier": 5},
    17: {"name": "Cuir Sauvage",     "family": "oriental",  "sweet": 2, "fresh": 1, "woody": 7, "floral": 1, "spicy": 8, "longevity": 9, "projection": 8, "ideal_occasion": 4, "ideal_season": 3, "ideal_temp": 14, "price_tier": 4},
    18: {"name": "Bois Impérial",    "family": "oud",       "sweet": 2, "fresh": 3, "woody": 9, "floral": 1, "spicy": 5, "longevity": 8, "projection": 7, "ideal_occasion": 2, "ideal_season": 3, "ideal_temp": 16, "price_tier": 4},
    19: {"name": "Éclipse Noire",    "family": "fresh",     "sweet": 2, "fresh": 7, "woody": 4, "floral": 2, "spicy": 2, "longevity": 6, "projection": 6, "ideal_occasion": 2, "ideal_season": 1, "ideal_temp": 28, "price_tier": 2},
    20: {"name": "Fumée d'Or",       "family": "oriental",  "sweet": 5, "fresh": 1, "woody": 6, "floral": 1, "spicy": 9, "longevity": 10, "projection": 10, "ideal_occasion": 5, "ideal_season": 4, "ideal_temp": 8,  "price_tier": 5},
    21: {"name": "Azur Haze",        "family": "fresh",     "sweet": 1, "fresh": 8, "woody": 3, "floral": 2, "spicy": 1, "longevity": 6, "projection": 5, "ideal_occasion": 1, "ideal_season": 2, "ideal_temp": 30, "price_tier": 2},
    22: {"name": "Cloud Nine",       "family": "fresh",     "sweet": 2, "fresh": 8, "woody": 2, "floral": 4, "spicy": 1, "longevity": 6, "projection": 5, "ideal_occasion": 1, "ideal_season": 1, "ideal_temp": 24, "price_tier": 2},
    23: {"name": "Golden Attar",     "family": "oud",       "sweet": 5, "fresh": 1, "woody": 8, "floral": 3, "spicy": 8, "longevity": 10, "projection": 9, "ideal_occasion": 5, "ideal_season": 4, "ideal_temp": 10, "price_tier": 5},
    24: {"name": "Aether Blanc",     "family": "fresh",     "sweet": 1, "fresh": 7, "woody": 5, "floral": 4, "spicy": 3, "longevity": 8, "projection": 7, "ideal_occasion": 2, "ideal_season": 1, "ideal_temp": 22, "price_tier": 3},
    25: {"name": "Solstice",         "family": "floral",    "sweet": 4, "fresh": 5, "woody": 3, "floral": 8, "spicy": 3, "longevity": 8, "projection": 7, "ideal_occasion": 3, "ideal_season": 1, "ideal_temp": 24, "price_tier": 3},
    26: {"name": "Terra Firma",      "family": "fresh",     "sweet": 1, "fresh": 6, "woody": 7, "floral": 2, "spicy": 2, "longevity": 7, "projection": 6, "ideal_occasion": 1, "ideal_season": 2, "ideal_temp": 28, "price_tier": 2},
    27: {"name": "Zen Garden",       "family": "fresh",     "sweet": 2, "fresh": 7, "woody": 5, "floral": 3, "spicy": 1, "longevity": 7, "projection": 6, "ideal_occasion": 1, "ideal_season": 1, "ideal_temp": 22, "price_tier": 2},
    28: {"name": "Ambre Céleste",    "family": "oriental",  "sweet": 7, "fresh": 1, "woody": 4, "floral": 2, "spicy": 6, "longevity": 9, "projection": 8, "ideal_occasion": 3, "ideal_season": 4, "ideal_temp": 12, "price_tier": 4},
    29: {"name": "Brume Sacrée",     "family": "oriental",  "sweet": 3, "fresh": 2, "woody": 5, "floral": 5, "spicy": 7, "longevity": 8, "projection": 7, "ideal_occasion": 4, "ideal_season": 3, "ideal_temp": 14, "price_tier": 4},
    30: {"name": "Prisme",           "family": "floral",    "sweet": 3, "fresh": 3, "woody": 5, "floral": 7, "spicy": 6, "longevity": 8, "projection": 7, "ideal_occasion": 4, "ideal_season": 3, "ideal_temp": 18, "price_tier": 4},
}


def generate_synthetic_data(perfume_profile, n=NUM_SAMPLES):
    """
    Generate synthetic (features, rating) pairs for one perfume.
    
    The rating is computed as a deterministic function of how well
    the user's preferences align with the perfume's DNA, plus noise.
    """
    X = np.zeros((n, NUM_FEATURES))
    y = np.zeros(n)

    p = perfume_profile

    for i in range(n):
        # Random user profile
        sweet_pref     = np.random.randint(1, 11)
        fresh_pref     = np.random.randint(1, 11)
        woody_pref     = np.random.randint(1, 11)
        floral_pref    = np.random.randint(1, 11)
        spicy_pref     = np.random.randint(1, 11)
        longevity_imp  = np.random.randint(1, 11)
        projection_imp = np.random.randint(1, 11)
        occasion_code  = np.random.randint(1, 6)
        season_code    = np.random.randint(1, 5)
        temperature    = np.random.uniform(5, 45)
        budget_code    = np.random.randint(1, 6)

        X[i] = [sweet_pref, fresh_pref, woody_pref, floral_pref, spicy_pref,
                longevity_imp, projection_imp, occasion_code, season_code,
                temperature, budget_code]

        # ── Compute ground-truth preference score ─────────────
        score = 50.0  # baseline

        # Scent preference alignment (each contributes up to ~5 points)
        # Positive when user pref matches perfume DNA, negative when mismatched
        score += (sweet_pref - 5) * (p["sweet"] - 5) * 0.5
        score += (fresh_pref - 5) * (p["fresh"] - 5) * 0.5
        score += (woody_pref - 5) * (p["woody"] - 5) * 0.5
        score += (floral_pref - 5) * (p["floral"] - 5) * 0.5
        score += (spicy_pref - 5) * (p["spicy"] - 5) * 0.5

        # Longevity alignment
        if longevity_imp >= 7 and p["longevity"] >= 8:
            score += 5
        elif longevity_imp <= 3 and p["longevity"] >= 9:
            score -= 3  # user doesn't want long-lasting, but perfume is

        # Projection alignment
        if projection_imp >= 7 and p["projection"] >= 8:
            score += 4
        elif projection_imp <= 3 and p["projection"] >= 9:
            score -= 3

        # Occasion match
        occasion_dist = abs(occasion_code - p["ideal_occasion"])
        score -= occasion_dist * 2.5

        # Season match
        season_dist = abs(season_code - p["ideal_season"])
        if season_dist > 2:
            season_dist = 4 - season_dist  # circular distance
        score -= season_dist * 3

        # Temperature alignment
        temp_diff = abs(temperature - p["ideal_temp"])
        score -= temp_diff * 0.15

        # Budget compatibility
        budget_dist = abs(budget_code - p["price_tier"])
        score -= budget_dist * 2

        # Add realistic noise
        noise = np.random.normal(0, 4)
        score += noise

        # Clamp to 0-100
        y[i] = max(0, min(100, score))

    return X, y


def train_all_models():
    """Train a Ridge regression model per perfume and export weights."""
    all_weights = {
        "feature_names": [
            "sweet_pref", "fresh_pref", "woody_pref", "floral_pref", "spicy_pref",
            "longevity_imp", "projection_imp", "occasion_code", "season_code",
            "temperature", "budget_code"
        ],
        "perfumes": {}
    }

    for pid, profile in PERFUMES.items():
        X, y = generate_synthetic_data(profile)
        
        # Ridge regression (L2 regularized) for stability
        model = Ridge(alpha=1.0)
        model.fit(X, y)
        
        # Store coefficients and intercept
        all_weights["perfumes"][str(pid)] = {
            "name": profile["name"],
            "family": profile["family"],
            "coefficients": [round(c, 6) for c in model.coef_.tolist()],
            "intercept": round(float(model.intercept_), 6),
            "ideal_occasion": profile["ideal_occasion"],
            "ideal_season": profile["ideal_season"],
            "ideal_temp": profile["ideal_temp"],
            "price_tier": profile["price_tier"],
            "longevity": profile["longevity"],
            "projection": profile["projection"]
        }

        # Quick evaluation
        y_pred = model.predict(X)
        r2 = 1 - np.sum((y - y_pred) ** 2) / np.sum((y - np.mean(y)) ** 2)
        print(f"  [{pid:2d}] {profile['name']:20s}  R2={r2:.4f}  "
              f"coefs_range=[{model.coef_.min():.3f}, {model.coef_.max():.3f}]")

    return all_weights


if __name__ == "__main__":
    print("=" * 60)
    print("  Cloude Perfumes - Training Linear Regression Models")
    print("=" * 60)
    print(f"  Samples per perfume: {NUM_SAMPLES}")
    print(f"  Features: {NUM_FEATURES}")
    print(f"  Perfumes: {len(PERFUMES)}")
    print("-" * 60)

    weights = train_all_models()

    # Export to JSON
    output_path = os.path.join(
        os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
        "netlify", "functions", "model_weights.json"
    )
    with open(output_path, "w") as f:
        json.dump(weights, f, indent=2)

    print("-" * 60)
    print(f"  [OK] Model weights exported to: {output_path}")
    print(f"  [OK] Total perfume models: {len(weights['perfumes'])}")
    print("=" * 60)
