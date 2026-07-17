// ===== Chat Routes for DeepSeek Assistant =====
const express = require('express');
const router = express.Router();

// Fallback response database for offline mode
const FALLBACK_RESPONSES = [
  { keywords: ['hello', 'hi', 'hey'], response: "Greetings, scent connoisseur. Welcome to Cloudé Perfumes. I am your AI Scent Advisor. Tell me about your favorite scents or describe the mood you want to capture today." },
  { keywords: ['notes', 'ingredients'], response: "Cloudé perfumes are crafted with raw luxury ingredients. We use premium Damask Rose, dark Cambodian Oud, Calabrian Bergamot, and warm Madagascar Vanilla in our blends." },
  { keywords: ['recommend', 'suggest', 'gift'], response: "If you're looking for recommendations, try our Discover My Scent mode! It analyzes your personality and occasion to compute the perfect match." },
  { keywords: ['price', 'cost'], response: "Our luxury Eau de Parfums range from $115 to $185, while our Extrait de Parfums start at $210, reflecting their extreme concentration." },
  { keywords: ['layering', 'layer'], response: "Layering is the art of scent blending. I recommend combining our fresh Azur Haze (sea salt/bergamot) with L'Air Rosé (rose/musk) for a bright, romantic transition." }
];

router.post('/', async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || messages.length === 0) {
      return res.status(400).json({ success: false, message: 'Messages array is required' });
    }

    const userPrompt = messages[messages.length - 1].content || '';

    // Check if API key is present
    const apiKey = process.env.DEEPSEEK_API_KEY;
    if (!apiKey) {
      // Local fallback advisor (Offline Mode)
      const matched = FALLBACK_RESPONSES.find(item => 
        item.keywords.some(kw => userPrompt.toLowerCase().includes(kw))
      );
      const reply = matched ? matched.response : "I can help you discover your fragrance identity. Try describing what note you want to wear (Oud, Rose, Vanilla) or whether you prefer fresh or warm perfumes.";
      return res.json({ success: true, message: reply });
    }

    // Call DeepSeek API
    try {
      const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: 'deepseek-chat',
          messages: [
            { 
              role: 'system', 
              content: 'You are Cloudé Perfumes\' luxury AI Fragrance Advisor. Answer in a sophisticated, storytelling tone. Keep it under 4 sentences. Make sure to reference specific Cloudé scents (like L\'Air Rosé for floral, Velvet Oud for woody/rich, Azur Haze for fresh) when relevant.' 
            },
            ...messages
          ],
          temperature: 0.7
        })
      });

      const data = await response.json();
      if (data && data.choices && data.choices[0] && data.choices[0].message) {
        return res.json({ success: true, message: data.choices[0].message.content });
      } else {
        throw new Error('Invalid response format from DeepSeek API');
      }
    } catch (apiErr) {
      console.warn('DeepSeek API connection failed, falling back to local responses:', apiErr.message);
      const matched = FALLBACK_RESPONSES.find(item => 
        item.keywords.some(kw => userPrompt.toLowerCase().includes(kw))
      );
      const reply = matched ? matched.response : "Based on our luxury scent profiling, I recommend trying Velvet Oud if you prefer deep, mysterious woody scents, or L'Air Rosé for a fresh floral aroma.";
      return res.json({ success: true, message: reply });
    }

  } catch (err) {
    console.error('Chat Route Error:', err);
    res.status(500).json({ success: false, message: 'Unable to communicate with the Fragrance Concierge.' });
  }
});

module.exports = router;
