// ═══════════════════════════════════════════════
// CLOUDÉ PERFUMES — ML Recommendation Route
// ═══════════════════════════════════════════════
const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// Fallback catalog of products if DB is empty or disconnected
const FALLBACK_PRODUCTS = [
  { id: 1, name: "L'Air Rosé", notes: "Rose · Peony · White Musk", family: "floral", gender: "her", price: 145, image: "assets/card-1-bottle.png", isBestseller: false },
  { id: 2, name: "Velvet Oud", notes: "Dark Oud · Vanilla · Sandalwood", family: "oriental", gender: "unisex", price: 185, image: "assets/card-4-bottle.png", isBestseller: true },
  { id: 3, name: "Azur Haze", notes: "Sea Salt · Bergamot · White Cedar", family: "fresh", gender: "her", price: 115, image: "assets/card-3-bottle.png", isBestseller: false },
  { id: 4, name: "Vanilla Orchid", notes: "Vanilla Orchid · Caramel · Sandalwood", family: "sweet", gender: "her", price: 155, image: "assets/card-1-bottle.png", isBestseller: false },
  { id: 5, name: "Sakura Drift", notes: "Cherry Blossom · Peach · Lily Musk", family: "floral", gender: "her", price: 160, image: "assets/card-1-bottle.png", isBestseller: false },
  { id: 6, name: "Onyx Nuage", notes: "Saffron · Red Rose · Oud Amber", family: "oriental", gender: "him", price: 210, image: "assets/card-2-bottle.png", isBestseller: true },
  { id: 7, name: "Golden Neroli", notes: "Neroli · Wildflower Honey · Tonka Bean", family: "sweet", gender: "unisex", price: 175, image: "assets/card-2-bottle.png", isBestseller: true },
  { id: 8, name: "Green Gardenia", notes: "Green Tea · Gardenia · White Cedar", family: "fresh", gender: "her", price: 120, image: "assets/card-3-bottle.png", isBestseller: false },
  { id: 9, name: "Iris Amber", notes: "Iris Pallida · Violet · Gold Amber", family: "oriental", gender: "unisex", price: 220, image: "assets/card-4-bottle.png", isBestseller: false },
  { id: 10, name: "Magnolia Pepper", notes: "Pink Pepper · Magnolia · Ambroxan", family: "floral", gender: "her", price: 145, image: "assets/card-1-bottle.png", isBestseller: false },
  { id: 11, name: "Black Saffron", notes: "Saffron · Black Oud · Vetiver", family: "oud", gender: "him", price: 250, image: "assets/card-6-bottle.png", isBestseller: true },
  { id: 12, name: "Cedar & Tobacco", notes: "Cardamom · Leather · Cedarwood", family: "woody", gender: "him", price: 165, image: "assets/card-5-bottle.png", isBestseller: false },
  { id: 13, name: "Black Oud Mystique", notes: "Black Oud · Cypriol · Smoke Vetiver", family: "oud", gender: "him", price: 280, image: "assets/card-6-bottle.png", isBestseller: true },
  { id: 14, name: "Titan Musk", notes: "Bergamot · White Musk · Suede", family: "fresh", gender: "him", price: 155, image: "assets/card-7-bottle.png", isBestseller: true },
  { id: 15, name: "Storm Accord", notes: "Ozone · Sea Salt · Driftwood", family: "fresh", gender: "him", price: 130, image: "assets/card-8-bottle.png", isBestseller: false },
  { id: 16, name: "Sacred Agarwood", notes: "Agarwood · Rose · Frankincense", family: "oud", gender: "unisex", price: 320, image: "assets/card-2-bottle.png", isBestseller: false },
  { id: 17, name: "Leather Nomad", notes: "Black Pepper · Leather · Patchouli", family: "woody", gender: "him", price: 180, image: "assets/card-5-bottle.png", isBestseller: false },
  { id: 18, name: "Sandalwood Forest", notes: "Cardamom · Sandalwood · Amber Moss", family: "woody", gender: "unisex", price: 160, image: "assets/card-5-bottle.png", isBestseller: false },
  { id: 19, name: "Riviera Morning", notes: "Grapefruit · Lavender · White Cedar", family: "fresh", gender: "him", price: 125, image: "assets/card-3-bottle.png", isBestseller: false },
  { id: 20, name: "Imperial Myrrh", notes: "Myrrh · Tobacco · Gold Amber", family: "oriental", gender: "unisex", price: 350, image: "assets/card-2-bottle.png", isBestseller: false }
];

router.post('/', async (req, res) => {
  try {
    const { features } = req.body;
    if (!features) {
      return res.status(400).json({ success: false, message: 'Missing profile features' });
    }

    // Load active products from MongoDB
    let dbProducts = [];
    try {
      dbProducts = await Product.find({ isActive: true });
    } catch (e) {
      // MongoDB failed/not connected, fallback to local catalog
    }

    // Map DB products or fallback catalog to scoring format
    const productsList = dbProducts.length > 0 ? dbProducts.map(p => ({
      id: p.id || p._id,
      name: p.title,
      notes: p.notes,
      family: p.scentFamily || 'floral',
      gender: p.category,
      price: p.price,
      image: p.images && p.images.length > 0 ? p.images[0] : 'assets/card-1-bottle.png',
      isBestseller: p.bestseller || false
    })) : FALLBACK_PRODUCTS;

    // Linear Regression Scorer Heuristics
    const scoredRecommendations = productsList.map(prod => {
      // 1. Preference Fit (35%)
      let prefScore = 50;
      const f = prod.family.toLowerCase();
      if (f === 'floral' && features.floral_pref) prefScore = features.floral_pref * 10;
      else if ((f === 'fresh' || f === 'citrus') && features.fresh_pref) prefScore = features.fresh_pref * 10;
      else if ((f === 'woody' || f === 'oud') && features.woody_pref) prefScore = features.woody_pref * 10;
      else if ((f === 'oriental' || f === 'spicy') && features.spicy_pref) prefScore = features.spicy_pref * 10;
      else if (f === 'sweet' && features.sweet_pref) prefScore = features.sweet_pref * 10;
      prefScore = Math.max(10, Math.min(100, prefScore));

      // 2. Mood Alignment (20%)
      let moodScore = 70;
      const m = (features.mood || 'elegant').toLowerCase();
      if (m === 'romantic' && f === 'floral') moodScore = 95;
      else if (m === 'powerful' && (f === 'woody' || f === 'oud')) moodScore = 95;
      else if (m === 'calm' && f === 'fresh') moodScore = 90;
      else if (m === 'attractive' && (f === 'sweet' || f === 'oriental')) moodScore = 90;
      else if (m === 'confident' && f === 'woody') moodScore = 85;

      // 3. Weather Suitability (15%)
      let weatherScore = 80;
      const w = (features.season || 'spring').toLowerCase();
      if (w === 'summer') {
        weatherScore = (f === 'fresh' || f === 'citrus') ? 95 : 55;
      } else if (w === 'winter') {
        weatherScore = (f === 'woody' || f === 'oud' || f === 'oriental') ? 95 : 55;
      }

      // 4. Occasion Suitability (20%)
      let occasionScore = 80;
      const o = (features.occasion || 'daily').toLowerCase();
      if (o === 'office') {
        occasionScore = (f === 'fresh' || f === 'floral') ? 90 : 60;
      } else if (o === 'date' || o === 'wedding') {
        occasionScore = (f === 'oriental' || f === 'oud' || f === 'woody') ? 95 : 65;
      }

      // 5. Budget Fit (10%)
      let budgetScore = 80;
      const budgetLimit = features.budget || 3; // 1-5 Scale
      if (budgetLimit <= 2 && prod.price > 160) budgetScore = 50;
      else if (budgetLimit >= 4 && prod.price < 150) budgetScore = 60;
      else budgetScore = 90;

      // Weighted combination matching Netlify ML brain exactly
      const finalScore = Math.round(
        (prefScore * 0.35) +
        (moodScore * 0.20) +
        (weatherScore * 0.15) +
        (occasionScore * 0.20) +
        (budgetScore * 0.10)
      );

      return {
        id: prod.id,
        name: prod.name,
        notes: prod.notes,
        finalScore: Math.min(100, Math.max(0, finalScore)),
        breakdown: {
          preference: Math.round(prefScore),
          mood: Math.round(moodScore),
          weather: Math.round(weatherScore),
          occasion: Math.round(occasionScore),
          budget: Math.round(budgetScore)
        }
      };
    });

    // Sort by descending score
    scoredRecommendations.sort((a, b) => b.finalScore - a.finalScore);

    res.json({
      success: true,
      recommendations: scoredRecommendations.slice(0, 3)
    });

  } catch (err) {
    console.error('ML Recommendation Route Error:', err);
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
