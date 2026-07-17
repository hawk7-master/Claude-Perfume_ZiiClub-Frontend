/* ==========================================================================
   CLOUDÉ FRAGRANCE CONCIERGE | Multi-Agent AI System
   10 Specialized Agents · 6 Consultation Modes · Fragrance Identity Passport
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const esc = (s) => {
    const d = document.createElement('div'); d.textContent = String(s || ''); return d.innerHTML;
  };

  // ══════════════════════════════════════════════════════════════════
  // DEEP PRODUCT KNOWLEDGE BASE
  // ══════════════════════════════════════════════════════════════════
  const KB = {
    1:  { story:"The first spray unfolds like a morning in a secret rose garden — delicate pink petals still damp with dew. Hours later, white musk settles into a whisper-soft signature that feels effortlessly romantic.", pyramid:{top:["Pink Pepper","Bergamot"],heart:["Damask Rose","Peony"],base:["White Musk","Cashmeran"]}, longevity:7, projection:6, sillage:6, seasons:["Spring","Summer"], occasions:["Date Night","Garden Party","Brunch"], moods:["Romantic","Soft","Elegant"], personalities:["dreamer","romantic","gentle"], complimentScore:8, layerWith:[5,25] },
    2:  { story:"A corridor of dark velvet opens before you — oud smoke curling through candlelit amber. This is the fragrance of someone who enters a room and owns it without speaking. Unapologetically luxurious.", pyramid:{top:["Saffron","Rose Absolute"],heart:["Oud Wood","Velvet Rose"],base:["Vanilla Absolute","Amber"]}, longevity:10, projection:9, sillage:9, seasons:["Autumn","Winter"], occasions:["Evening Gala","Luxury Dinner","Opera"], moods:["Powerful","Seductive","Royal"], personalities:["commanding","luxurious","mysterious"], complimentScore:10, layerWith:[11,23] },
    3:  { story:"Imagine wandering through a moonlit jasmine grove where every breath feels like silk against skin. Lily and sandalwood ground the dreaminess into something enduring and deeply personal.", pyramid:{top:["Lychee","Pink Pepper"],heart:["Jasmine Sambac","Lily of the Valley"],base:["Sandalwood","Musk"]}, longevity:7, projection:6, sillage:7, seasons:["Spring","Summer"], occasions:["Wedding","Romantic Dinner","Evening Walk"], moods:["Romantic","Elegant","Dreamy"], personalities:["romantic","elegant","gentle"], complimentScore:8, layerWith:[1,25] },
    4:  { story:"Like biting into a warm vanilla macaron in a Parisian salon while orchids bloom on the windowsill. Indulgent without guilt — a cozy embrace you never want to leave.", pyramid:{top:["Bergamot","Pear"],heart:["Vanilla Orchid","Caramel"],base:["Sandalwood","Tonka Bean"]}, longevity:8, projection:7, sillage:7, seasons:["Autumn","Winter"], occasions:["Cozy Night","Date Night","Shopping"], moods:["Seductive","Soft","Romantic"], personalities:["sensual","indulgent","warm"], complimentScore:9, layerWith:[7,28] },
    5:  { story:"A gust of spring wind carrying cherry blossom petals across a sun-dappled lake. Peach and musk create a youthful radiance that feels fresh all day.", pyramid:{top:["Cherry Blossom","Peach Nectar"],heart:["Peony","Lily"],base:["Musk","Cedarwood"]}, longevity:6, projection:5, sillage:5, seasons:["Spring","Summer"], occasions:["Daily Wear","Office","Brunch"], moods:["Fresh","Happy","Soft"], personalities:["youthful","bright","free"], complimentScore:7, layerWith:[1,22] },
    6:  { story:"A single red rose preserved in molten gold. Saffron ignites the opening like a match struck in a dark palace, while amber wraps the finale in imperial warmth. Not for the faint-hearted.", pyramid:{top:["Saffron","Grapefruit"],heart:["Red Rose Absolute","Oud"],base:["Amber","Leather"]}, longevity:10, projection:9, sillage:10, seasons:["Autumn","Winter"], occasions:["Black Tie","Power Meeting","Evening Gala"], moods:["Powerful","Royal","Bold"], personalities:["commanding","regal","fierce"], complimentScore:10, layerWith:[2,16] },
    7:  { story:"Golden honey drizzled over warm neroli under a Mediterranean sun. Tonka bean adds a velvety finish that lingers on cashmere scarves for days. Pure liquid warmth.", pyramid:{top:["Neroli","Mandarin"],heart:["Wildflower Honey","Ylang-Ylang"],base:["Tonka Bean","Benzoin"]}, longevity:8, projection:7, sillage:7, seasons:["Autumn","Spring"], occasions:["Date Night","Evening Out","Vacation"], moods:["Romantic","Seductive","Warm"], personalities:["warm","sensual","charming"], complimentScore:9, layerWith:[4,28] },
    8:  { story:"Stepping into a hidden garden at dawn where gardenia blooms exhale into cool green air. Moss and green tea dissolve into a clean, meditative calm that carries you through the day.", pyramid:{top:["Green Tea","Bergamot"],heart:["Gardenia","Freesia"],base:["Moss","White Cedar"]}, longevity:6, projection:5, sillage:5, seasons:["Spring","Summer"], occasions:["Office","Daily Wear","Yoga"], moods:["Calm","Fresh","Elegant"], personalities:["minimal","zen","refined"], complimentScore:6, layerWith:[22,26] },
    9:  { story:"An iris root unearthed in golden Florentine light, polished with amber that glows like a sunset trapped in crystal. Sophisticated, rare, and endlessly refined.", pyramid:{top:["Bergamot","Ginger"],heart:["Iris Pallida","Violet"],base:["Gold Amber","Sandalwood"]}, longevity:9, projection:8, sillage:8, seasons:["Autumn","Winter"], occasions:["Business Meeting","Gallery Opening","Luxury Dinner"], moods:["Elegant","Royal","Confident"], personalities:["refined","intellectual","distinguished"], complimentScore:9, layerWith:[23,30] },
    10: { story:"Pink pepper crackles like a first kiss — unexpected, thrilling, magnetic. Magnolia blooms with quiet femininity while cedar anchors everything in effortless sophistication.", pyramid:{top:["Pink Pepper","Pear"],heart:["Magnolia","Rose"],base:["Cedar","Ambroxan"]}, longevity:7, projection:7, sillage:7, seasons:["Spring","Autumn"], occasions:["Office","Date Night","Gallery Opening"], moods:["Elegant","Bold","Confident"], personalities:["chic","bold","modern"], complimentScore:8, layerWith:[3,25] },
    11: { story:"Liquid obsidian poured over smoldering amber. This is the scent of midnight power — when the world sleeps and you are the one making decisions. Saffron cuts through like a golden blade.", pyramid:{top:["Saffron","Black Pepper"],heart:["Oud Assam","Amber"],base:["Musk","Vetiver"]}, longevity:10, projection:10, sillage:10, seasons:["Autumn","Winter"], occasions:["Power Meeting","Evening Gala","Black Tie"], moods:["Powerful","Royal","Bold"], personalities:["commanding","dominant","luxurious"], complimentScore:10, layerWith:[2,13] },
    12: { story:"An old leather-bound journal discovered in a cedar-paneled study. Tobacco smoke curls through the air, mingling with the memory of a roaring fireplace. For the gentleman who needs no introduction.", pyramid:{top:["Cardamom","Bergamot"],heart:["Leather","Tobacco Leaf"],base:["Cedarwood","Vetiver"]}, longevity:9, projection:8, sillage:8, seasons:["Autumn","Winter"], occasions:["Business Meeting","Evening Out","Luxury Dinner"], moods:["Confident","Bold","Elegant"], personalities:["refined","intellectual","distinguished"], complimentScore:8, layerWith:[18,17] },
    13: { story:"Absolute darkness given form. Black oud descends like a velvet curtain while smoke and vetiver create a trail that commands every room you enter. The final word in authority.", pyramid:{top:["Black Pepper","Elemi"],heart:["Black Oud","Cypriol"],base:["Vetiver","Smoke Accord"]}, longevity:10, projection:10, sillage:10, seasons:["Winter"], occasions:["Evening Gala","Opera","Power Statement"], moods:["Powerful","Mysterious","Bold"], personalities:["dominant","mysterious","fearless"], complimentScore:10, layerWith:[11,20] },
    14: { story:"The confidence of a crisp white shirt meeting a Mediterranean breeze. Bergamot and musk create something impossibly clean yet magnetic — the kind of scent that draws people closer without trying.", pyramid:{top:["Bergamot","Grapefruit"],heart:["White Musk","Lavender"],base:["Suede","Ambergris"]}, longevity:8, projection:7, sillage:7, seasons:["Spring","Summer"], occasions:["Office","Daily Wear","Business Meeting"], moods:["Confident","Fresh","Elegant"], personalities:["clean","confident","modern"], complimentScore:8, layerWith:[15,19] },
    15: { story:"Standing at the edge of a cliff where ocean spray meets weathered driftwood. Each breath is salt, freedom, and infinite horizon. The scent of someone who cannot be contained.", pyramid:{top:["Ozone","Sea Salt"],heart:["Aquatic Accord","Geranium"],base:["Driftwood","Musk"]}, longevity:6, projection:6, sillage:6, seasons:["Summer"], occasions:["Vacation","Beach","Daily Wear"], moods:["Fresh","Happy","Free"], personalities:["adventurous","free","energetic"], complimentScore:7, layerWith:[14,21] },
    16: { story:"Ancient agarwood burning slowly in a gilded censer as rose petals fall through incense smoke. This is not a fragrance — it is a coronation. Reserved for those who understand true luxury.", pyramid:{top:["Rose Absolute","Bergamot"],heart:["Agarwood","Frankincense"],base:["Incense","Ambergris"]}, longevity:10, projection:10, sillage:10, seasons:["Autumn","Winter"], occasions:["Black Tie","Religious Ceremony","Evening Gala"], moods:["Royal","Powerful","Mysterious"], personalities:["regal","spiritual","commanding"], complimentScore:10, layerWith:[6,23] },
    17: { story:"Raw leather tanned by wind and sun, pepper cracking under a desert sky. Patchouli grounds the wildness into something deeply alluring. For the maverick who writes their own rules.", pyramid:{top:["Black Pepper","Elemi"],heart:["Leather","Geranium"],base:["Patchouli","Guaiac Wood"]}, longevity:9, projection:8, sillage:8, seasons:["Autumn","Winter"], occasions:["Evening Out","Adventure","Motorcycle Ride"], moods:["Bold","Mysterious","Powerful"], personalities:["rebel","bold","free"], complimentScore:8, layerWith:[12,13] },
    18: { story:"Walking through an ancient forest where sandalwood trees have stood for centuries. Cardamom and moss create a meditative calm — the scent of wisdom, patience, and quiet authority.", pyramid:{top:["Cardamom","Juniper"],heart:["Sandalwood","Cedarwood"],base:["Moss","Amber"]}, longevity:8, projection:7, sillage:7, seasons:["Autumn","Spring"], occasions:["Office","Daily Wear","Meditation"], moods:["Calm","Elegant","Confident"], personalities:["zen","refined","thoughtful"], complimentScore:7, layerWith:[12,27] },
    19: { story:"A sunrise cocktail on a terrace overlooking the sea — grapefruit, lavender, and the kind of cedar that smells like a yacht deck. Effortless masculinity distilled.", pyramid:{top:["Grapefruit","Lime"],heart:["Lavender","Geranium"],base:["Cedar","White Musk"]}, longevity:6, projection:6, sillage:6, seasons:["Spring","Summer"], occasions:["Office","Vacation","Brunch"], moods:["Fresh","Happy","Confident"], personalities:["modern","energetic","charming"], complimentScore:7, layerWith:[14,21] },
    20: { story:"Molten gold poured into a chalice of myrrh. Tobacco smoke rises like a prayer while amber glows with centuries of warmth. The rarest expression in the Cloudé collection.", pyramid:{top:["Cinnamon","Bergamot"],heart:["Myrrh","Tobacco Absolute"],base:["Gold Amber","Benzoin"]}, longevity:10, projection:10, sillage:10, seasons:["Winter"], occasions:["Grand Occasions","Opera","Coronation"], moods:["Royal","Powerful","Seductive"], personalities:["imperial","commanding","legendary"], complimentScore:10, layerWith:[13,16] },
    21: { story:"A morning when fog lifts from a coastal village to reveal cerulean sky and salt-kissed cedar. This is the scent of clarity — when everything feels possible and the air tastes like freedom.", pyramid:{top:["Bergamot","Lemon"],heart:["Sea Salt","White Tea"],base:["Cedar","Musk"]}, longevity:6, projection:5, sillage:5, seasons:["Spring","Summer"], occasions:["Daily Wear","Office","Beach"], moods:["Fresh","Calm","Happy"], personalities:["free","minimal","bright"], complimentScore:6, layerWith:[15,26] },
    22: { story:"Floating through clouds made of cotton and white tea, where iris petals catch the light. This is purity given a voice — impossibly clean, impossibly soft, impossibly you.", pyramid:{top:["White Tea","Bergamot"],heart:["Cotton Flower","Iris"],base:["Musk","Cashmeran"]}, longevity:6, projection:5, sillage:5, seasons:["Spring","Summer"], occasions:["Daily Wear","Office","Yoga"], moods:["Calm","Soft","Fresh"], personalities:["minimal","clean","zen"], complimentScore:6, layerWith:[5,8] },
    23: { story:"A vault of liquid gold hidden beneath a desert palace. Royal oud and saffron intertwine like ancient calligraphy while amber seals the legend. Opulence incarnate.", pyramid:{top:["Saffron","Rose"],heart:["Royal Oud","Amber"],base:["Sandalwood","Musk"]}, longevity:10, projection:9, sillage:10, seasons:["Autumn","Winter"], occasions:["Evening Gala","Luxury Dinner","Special Occasions"], moods:["Royal","Powerful","Elegant"], personalities:["regal","luxurious","commanding"], complimentScore:10, layerWith:[2,16] },
    24: { story:"A white marble gallery where light refracts through crystal. Iris and cedarwood create the architectural equivalent of scent — structured, modern, and impossibly refined.", pyramid:{top:["Aldehydes","Pink Pepper"],heart:["White Musk","Iris"],base:["Cedarwood","Ambroxan"]}, longevity:8, projection:7, sillage:7, seasons:["Spring","Autumn"], occasions:["Office","Business Meeting","Gallery Opening"], moods:["Elegant","Confident","Fresh"], personalities:["modern","refined","architectural"], complimentScore:8, layerWith:[22,14] },
    25: { story:"The precise moment when night surrenders to dawn — neroli and jasmine exhale their final nocturnal breath as amber catches the first golden ray. Timeless and transcendent.", pyramid:{top:["Neroli","Bergamot"],heart:["Jasmine","Orange Blossom"],base:["Amber","Vanilla"]}, longevity:8, projection:7, sillage:7, seasons:["Spring","Summer"], occasions:["Wedding","Vacation","Evening Out"], moods:["Romantic","Elegant","Happy"], personalities:["romantic","luminous","warm"], complimentScore:9, layerWith:[1,3] },
    26: { story:"Bare feet on sun-warmed earth after rain. Vetiver roots reach deep while fig leaves catch the light. This is the scent of someone who finds luxury in simplicity.", pyramid:{top:["Fig Leaf","Bergamot"],heart:["Vetiver","Geranium"],base:["Earth Accord","Moss"]}, longevity:7, projection:6, sillage:6, seasons:["Summer","Autumn"], occasions:["Daily Wear","Weekend","Nature Walk"], moods:["Calm","Fresh","Grounded"], personalities:["grounded","natural","minimal"], complimentScore:6, layerWith:[21,27] },
    27: { story:"A Zen monastery in Kyoto where matcha steam curls through bamboo screens and hinoki wood floors breathe ancient calm. Each spray is a meditation.", pyramid:{top:["Matcha","Yuzu"],heart:["Bamboo","Green Tea"],base:["Hinoki","White Musk"]}, longevity:7, projection:6, sillage:6, seasons:["Spring","Summer"], occasions:["Meditation","Office","Daily Wear"], moods:["Calm","Fresh","Elegant"], personalities:["zen","thoughtful","refined"], complimentScore:7, layerWith:[18,26] },
    28: { story:"Amber resin warmed by centuries of desert sun, softened by labdanum and finished with vanilla that feels like cashmere against skin. A second skin for cold nights.", pyramid:{top:["Cinnamon","Cardamom"],heart:["Amber","Labdanum"],base:["Vanilla","Benzoin"]}, longevity:9, projection:8, sillage:9, seasons:["Autumn","Winter"], occasions:["Date Night","Evening Out","Cozy Night"], moods:["Seductive","Romantic","Warm"], personalities:["sensual","warm","luxurious"], complimentScore:9, layerWith:[4,7] },
    29: { story:"Sacred frankincense rising through a rose-petal-strewn corridor. Musk closes the ceremony with a whisper that remains on skin long after the candles have burned down.", pyramid:{top:["Bergamot","Pink Pepper"],heart:["Frankincense","Rose"],base:["Musk","Oud"]}, longevity:8, projection:7, sillage:8, seasons:["Autumn","Winter"], occasions:["Special Occasions","Evening","Meditation"], moods:["Mysterious","Elegant","Calm"], personalities:["spiritual","deep","refined"], complimentScore:8, layerWith:[23,16] },
    30: { story:"A crystal prism splitting light into a thousand colors — violet and saffron create an unexpected harmony while sandalwood grounds the spectacle. Art you wear on your skin.", pyramid:{top:["Saffron","Cardamom"],heart:["Violet","Orris"],base:["Sandalwood","Cashmeran"]}, longevity:8, projection:7, sillage:8, seasons:["Autumn","Spring"], occasions:["Gallery Opening","Evening Out","Creative Event"], moods:["Elegant","Bold","Mysterious"], personalities:["creative","bold","artistic"], complimentScore:9, layerWith:[9,25] }
  };

  // ══════════════════════════════════════════════════════════════════
  // ARCHETYPE DEFINITIONS
  // ══════════════════════════════════════════════════════════════════
  const ARCHETYPES = [
    { name:"The Quiet Monarch", desc:"You rule without raising your voice. Your presence is felt before you enter and remembered long after you leave.", traits:["elegant","refined","confident","luxury"], families:["oriental","oud"], moods:["Elegant","Royal","Confident"] },
    { name:"The Velvet Rebel", desc:"Rules bore you. You wear leather like poetry and break conventions with a smile. Your scent is your declaration.", traits:["rebel","bold","fearless","free"], families:["oud","oriental"], moods:["Bold","Powerful","Mysterious"] },
    { name:"The Garden Dreamer", desc:"You see beauty where others see the ordinary. Petals, moonlight, and whispered promises are your language.", traits:["romantic","dreamer","gentle","warm"], families:["floral","sweet"], moods:["Romantic","Soft","Dreamy"] },
    { name:"The Night Emperor", desc:"The night belongs to you. Every room you enter becomes your throne room, every glance a command.", traits:["commanding","dominant","imperial","mysterious"], families:["oud","oriental"], moods:["Royal","Powerful","Seductive"] },
    { name:"The Ocean Spirit", desc:"You cannot be contained. Horizons call to you, salt air fills your lungs, and freedom is your only destination.", traits:["adventurous","free","energetic","bright"], families:["fresh"], moods:["Fresh","Happy","Free"] },
    { name:"The Silk Philosopher", desc:"You find luxury in stillness. A single perfect note matters more than a symphony. Less is your more.", traits:["minimal","zen","refined","thoughtful"], families:["fresh","floral"], moods:["Calm","Elegant","Fresh"] },
    { name:"The Golden Flame", desc:"Attention doesn't find you — you summon it. Warmth radiates from you like amber catching firelight.", traits:["sensual","warm","charming","luxurious"], families:["oriental","sweet"], moods:["Seductive","Romantic","Warm"] },
    { name:"The Cloud Walker", desc:"Effortless. Clean. Modern. You glide through life leaving only the faintest, most magnetic trace behind.", traits:["clean","modern","confident","minimal"], families:["fresh","floral"], moods:["Calm","Confident","Fresh"] }
  ];

  // ══════════════════════════════════════════════════════════════════
  // MEMORY AGENT (localStorage)
  // ══════════════════════════════════════════════════════════════════
  const MEM_KEY = 'cloude_concierge_memory';
  function loadMemory() {
    try { return JSON.parse(localStorage.getItem(MEM_KEY)) || {}; } catch { return {}; }
  }
  function saveMemory(m) { localStorage.setItem(MEM_KEY, JSON.stringify(m)); }
  function getMemory() {
    const m = loadMemory();
    if (!m.consultations) m.consultations = [];
    if (!m.viewedProducts) m.viewedProducts = [];
    if (!m.preferences) m.preferences = {};
    if (!m.visitCount) m.visitCount = 0;
    m.visitCount++;
    m.lastVisit = Date.now();
    saveMemory(m);
    return m;
  }
  const memory = getMemory();

  // ══════════════════════════════════════════════════════════════════
  // INJECT HTML
  // ══════════════════════════════════════════════════════════════════
  const conciergeHTML = `
    <div id="cloude-concierge-container">
      <button id="concierge-orb" class="concierge-orb" aria-label="Ask Cloudé">
        <div class="orb-glow"></div>
        <div class="orb-core">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2a10 10 0 0 1 10 10c0 5.52-4.48 10-10 10H8c-2.2 0-4-1.8-4-4V12A10 10 0 0 1 12 2z"/><path d="M12 8v4l3 3"/></svg>
        </div>
      </button>
      <div id="concierge-panel" class="concierge-panel">
        <div class="panel-bg-fog"></div>
        <div class="panel-header">
          <div class="header-branding">
            <div class="header-avatar"></div>
            <div><h3>Fragrance Concierge</h3><p>Your Luxury Scent Advisor</p></div>
          </div>
          <div style="display: flex; align-items: center; gap: 8px;">
            <button id="refresh-concierge" class="refresh-btn" aria-label="Restart" title="Start Over">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M16 3h5v5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 21H3v-5"/></svg>
            </button>
            <button id="close-concierge" class="close-btn" aria-label="Close">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
          </div>
        </div>
        <div class="panel-body" id="concierge-body">
          <div id="welcome-screen" class="welcome-screen">
            <div id="welcome-orb-container" class="welcome-orb-container"></div>
            <p class="welcome-title" id="welcome-title">Discover Your Fragrance Identity</p>
            <p class="welcome-subtitle" id="welcome-subtitle">A luxury consultation powered by 10 specialized fragrance agents.</p>
            <div class="concierge-modes" id="concierge-modes">
              <button class="mode-btn" data-mode="discover"><span class="mode-icon">🔮</span><span class="mode-label">Discover My Scent</span></button>
              <button class="mode-btn" data-mode="gift"><span class="mode-icon">🎁</span><span class="mode-label">Gift Advisor</span></button>
              <button class="mode-btn" data-mode="compare"><span class="mode-icon">⚖️</span><span class="mode-label">Compare</span></button>
              <button class="mode-btn" data-mode="layer"><span class="mode-icon">🧪</span><span class="mode-label">Layering Studio</span></button>
              <button class="mode-btn" data-mode="chat"><span class="mode-icon">💬</span><span class="mode-label">Ask Anything</span></button>
            </div>
          </div>
          <div class="chat-area hidden" id="concierge-chat"></div>
          <div class="oracle-area hidden" id="oracle-area">
            <div class="oracle-progress" id="oracle-progress"></div>
            <div class="oracle-step-content" id="oracle-step-content"></div>
          </div>
          <div class="oracle-result hidden" id="oracle-result"></div>
        </div>
        <div class="panel-footer hidden" id="concierge-footer">
          <div class="input-wrapper">
            <input type="text" id="concierge-input" placeholder="Describe what you're looking for..." autocomplete="off">
            <button id="concierge-send" aria-label="Send">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
            </button>
          </div>
        </div>
      </div>
    </div>`;
  document.body.insertAdjacentHTML('beforeend', conciergeHTML);

  // ── Elements ─────────────────────────────────────────────────────
  const orb = document.getElementById('concierge-orb');
  const panel = document.getElementById('concierge-panel');
  const closeBtn = document.getElementById('close-concierge');
  const welcomeScreen = document.getElementById('welcome-screen');
  const oracleArea = document.getElementById('oracle-area');
  const oracleResult = document.getElementById('oracle-result');
  const chatArea = document.getElementById('concierge-chat');
  const footer = document.getElementById('concierge-footer');
  const input = document.getElementById('concierge-input');
  const sendBtn = document.getElementById('concierge-send');

  let currentMode = null;
  let chatHistory = [];

  // ── Personalized Welcome ──────────────────────────────────────────
  if (memory.visitCount > 1 && memory.consultations.length > 0) {
    const wt = document.getElementById('welcome-title');
    const ws = document.getElementById('welcome-subtitle');
    if (wt) wt.textContent = "Welcome back, connoisseur.";
    if (ws) ws.textContent = "Your fragrance journey continues. What shall we explore?";
  }

  // ── Panel Toggle ─────────────────────────────────────────────────
  orb.addEventListener('click', () => {
    panel.classList.add('active');
    orb.classList.remove('visible');
    orb.style.pointerEvents = 'none';
  });
  closeBtn.addEventListener('click', () => {
    panel.classList.remove('active');
    orb.classList.add('visible');
    orb.style.pointerEvents = 'auto';
  });

  const refreshBtn = document.getElementById('refresh-concierge');
  if (refreshBtn) {
    refreshBtn.addEventListener('click', () => {
      if (currentMode === 'chat') startChatMode();
      else if (currentMode === 'discover') startDiscovery();
      else if (currentMode === 'gift') startGiftMode();
      else if (currentMode === 'compare') startCompareMode();
      else if (currentMode === 'layer') startLayeringMode();
      else window._conciergeHome();
    });
  }

  // ── Mode Buttons ─────────────────────────────────────────────────
  document.querySelectorAll('.mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.mode;
      if (mode === 'discover') startDiscovery();
      else if (mode === 'gift') startGiftMode();
      else if (mode === 'compare') startCompareMode();
      else if (mode === 'layer') startLayeringMode();
      else if (mode === 'chat') startChatMode();
    });
  });

  function hideAll() {
    welcomeScreen.style.display = 'none';
    oracleArea.classList.add('hidden');
    oracleResult.classList.add('hidden');
    chatArea.classList.add('hidden');
    footer.classList.add('hidden');
  }
  function showWelcome() {
    welcomeScreen.style.display = '';
    oracleArea.classList.add('hidden');
    oracleResult.classList.add('hidden');
    chatArea.classList.add('hidden');
    footer.classList.add('hidden');
  }
  // ── Built-in product catalog (always available, no localStorage needed) ──
  const BUILT_IN_PRODUCTS = [
    { id:1,  name:"L'Air Rosé",         type:"Eau de Parfum",     size:"50ml",  price:145, notes:"Rose · Peony · White Musk",           image:"assets/card-1-bottle.png",  gender:"her",  family:"floral",   isNew:true,  isBestseller:false },
    { id:2,  name:"Velvet Oud",          type:"Eau de Parfum",     size:"50ml",  price:185, notes:"Dark Oud · Vanilla · Sandalwood",     image:"assets/card-4-bottle.png",  gender:"all",  family:"oriental", isNew:false, isBestseller:true  },
    { id:3,  name:"Azur Haze",           type:"Eau de Toilette",   size:"100ml", price:115, notes:"Sea Salt · Bergamot · White Cedar",   image:"assets/card-3-bottle.png",  gender:"her",  family:"fresh",    isNew:false, isBestseller:false },
    { id:4,  name:"Vanilla Orchid",      type:"Eau de Parfum",     size:"50ml",  price:155, notes:"Vanilla Orchid · Caramel · Sandalwood",image:"assets/card-1-bottle.png", gender:"her",  family:"sweet",    isNew:false, isBestseller:false },
    { id:5,  name:"Sakura Drift",        type:"Eau de Parfum",     size:"50ml",  price:160, notes:"Cherry Blossom · Peach · Lily Musk",  image:"assets/card-1-bottle.png",  gender:"her",  family:"floral",   isNew:false, isBestseller:false },
    { id:6,  name:"Onyx Nuage",          type:"Extrait de Parfum", size:"75ml",  price:210, notes:"Saffron · Red Rose · Oud Amber",      image:"assets/card-2-bottle.png",  gender:"him",  family:"oriental", isNew:false, isBestseller:true  },
    { id:7,  name:"Golden Neroli",       type:"Eau de Parfum",     size:"75ml",  price:175, notes:"Neroli · Wildflower Honey · Tonka Bean",image:"assets/card-2-bottle.png",gender:"all",  family:"sweet",    isNew:false, isBestseller:true  },
    { id:8,  name:"Green Gardenia",      type:"Eau de Toilette",   size:"100ml", price:120, notes:"Green Tea · Gardenia · White Cedar",  image:"assets/card-3-bottle.png",  gender:"her",  family:"fresh",    isNew:true,  isBestseller:false },
    { id:9,  name:"Iris Amber",          type:"Extrait de Parfum", size:"50ml",  price:220, notes:"Iris Pallida · Violet · Gold Amber",  image:"assets/card-4-bottle.png",  gender:"all",  family:"oriental", isNew:false, isBestseller:false },
    { id:10, name:"Magnolia Pepper",     type:"Eau de Parfum",     size:"50ml",  price:145, notes:"Pink Pepper · Magnolia · Ambroxan",   image:"assets/card-1-bottle.png",  gender:"her",  family:"floral",   isNew:true,  isBestseller:false },
    { id:11, name:"Black Saffron",       type:"Extrait de Parfum", size:"75ml",  price:250, notes:"Saffron · Black Oud · Vetiver",       image:"assets/card-6-bottle.png",  gender:"him",  family:"oud",      isNew:false, isBestseller:true  },
    { id:12, name:"Cedar & Tobacco",     type:"Eau de Parfum",     size:"100ml", price:165, notes:"Cardamom · Leather · Cedarwood",      image:"assets/card-5-bottle.png",  gender:"him",  family:"woody",    isNew:false, isBestseller:false },
    { id:13, name:"Black Oud Mystique",  type:"Extrait de Parfum", size:"50ml",  price:280, notes:"Black Oud · Cypriol · Smoke Vetiver", image:"assets/card-6-bottle.png",  gender:"him",  family:"oud",      isNew:false, isBestseller:true  },
    { id:14, name:"Titan Musk",          type:"Eau de Parfum",     size:"100ml", price:155, notes:"Bergamot · White Musk · Suede",       image:"assets/card-7-bottle.png",  gender:"him",  family:"fresh",    isNew:false, isBestseller:true  },
    { id:15, name:"Storm Accord",        type:"Eau de Toilette",   size:"75ml",  price:130, notes:"Ozone · Sea Salt · Driftwood",        image:"assets/card-8-bottle.png",  gender:"him",  family:"fresh",    isNew:true,  isBestseller:false },
    { id:16, name:"Sacred Agarwood",     type:"Extrait de Parfum", size:"50ml",  price:320, notes:"Agarwood · Rose · Frankincense",      image:"assets/card-2-bottle.png",  gender:"all",  family:"oud",      isNew:false, isBestseller:false },
    { id:17, name:"Leather Nomad",       type:"Eau de Parfum",     size:"75ml",  price:180, notes:"Black Pepper · Leather · Patchouli",  image:"assets/card-5-bottle.png",  gender:"him",  family:"woody",    isNew:false, isBestseller:false },
    { id:18, name:"Sandalwood Forest",   type:"Eau de Parfum",     size:"100ml", price:160, notes:"Cardamom · Sandalwood · Amber Moss",  image:"assets/card-5-bottle.png",  gender:"all",  family:"woody",    isNew:false, isBestseller:false },
    { id:19, name:"Riviera Morning",     type:"Eau de Toilette",   size:"100ml", price:125, notes:"Grapefruit · Lavender · White Cedar",  image:"assets/card-3-bottle.png",  gender:"him",  family:"fresh",    isNew:true,  isBestseller:false },
    { id:20, name:"Imperial Myrrh",      type:"Extrait de Parfum", size:"50ml",  price:350, notes:"Myrrh · Tobacco · Gold Amber",        image:"assets/card-2-bottle.png",  gender:"all",  family:"oriental", isNew:false, isBestseller:false },
    { id:21, name:"Coastal Clarity",     type:"Eau de Toilette",   size:"100ml", price:115, notes:"Lemon · Sea Salt · Cedar Musk",       image:"assets/card-3-bottle.png",  gender:"all",  family:"fresh",    isNew:false, isBestseller:false },
    { id:22, name:"Cloud Cotton",        type:"Eau de Parfum",     size:"50ml",  price:140, notes:"White Tea · Cotton Flower · Iris Musk",image:"assets/card-1-bottle.png", gender:"her",  family:"fresh",    isNew:true,  isBestseller:false },
    { id:23, name:"Royal Oud Saffron",   type:"Extrait de Parfum", size:"75ml",  price:295, notes:"Saffron · Royal Oud · Amber Sandalwood",image:"assets/card-2-bottle.png",gender:"all",  family:"oud",      isNew:false, isBestseller:true  },
    { id:24, name:"White Iris Crystal",  type:"Eau de Parfum",     size:"50ml",  price:185, notes:"Aldehydes · White Musk · Iris Cedar", image:"assets/card-4-bottle.png",  gender:"her",  family:"floral",   isNew:false, isBestseller:false },
    { id:25, name:"Dawn Neroli",         type:"Eau de Parfum",     size:"75ml",  price:165, notes:"Neroli · Orange Blossom · Amber Vanilla",image:"assets/card-1-bottle.png",gender:"her", family:"floral",   isNew:false, isBestseller:true  },
    { id:26, name:"Fig & Vetiver",       type:"Eau de Toilette",   size:"100ml", price:130, notes:"Fig Leaf · Vetiver · Earth Accord",   image:"assets/card-3-bottle.png",  gender:"all",  family:"woody",    isNew:false, isBestseller:false },
    { id:27, name:"Kyoto Matcha",        type:"Eau de Parfum",     size:"75ml",  price:150, notes:"Matcha · Bamboo · Hinoki Musk",       image:"assets/card-3-bottle.png",  gender:"all",  family:"fresh",    isNew:true,  isBestseller:false },
    { id:28, name:"Desert Amber",        type:"Extrait de Parfum", size:"50ml",  price:230, notes:"Cinnamon · Amber · Vanilla Benzoin",  image:"assets/card-4-bottle.png",  gender:"all",  family:"oriental", isNew:false, isBestseller:true  },
    { id:29, name:"Sacred Smoke",        type:"Eau de Parfum",     size:"75ml",  price:195, notes:"Frankincense · Rose · Oud Musk",      image:"assets/card-2-bottle.png",  gender:"all",  family:"oriental", isNew:false, isBestseller:false },
    { id:30, name:"Violet Saffron",      type:"Extrait de Parfum", size:"50ml",  price:210, notes:"Saffron · Violet · Sandalwood",       image:"assets/card-4-bottle.png",  gender:"all",  family:"oriental", isNew:false, isBestseller:false },
  ];

  function getProducts() {
    // Try localStorage first (admin-managed products), fall back to built-in catalog
    const stored = JSON.parse(localStorage.getItem('cloud_products') || '[]');
    return stored.length > 0 ? stored : BUILT_IN_PRODUCTS;
  }
  function getKB(id) { return KB[id] || null; }

  // ══════════════════════════════════════════════════════════════════
  // AGENT 1: PERSONALITY AGENT — 4-Phase Consultation
  // ══════════════════════════════════════════════════════════════════
  const consultSteps = [
    {
      id:'personality', agent:'Personality Agent',
      question:"Which version of yourself do you enjoy becoming?",
      subtitle:"This reveals who you are at your core.",
      options:[
        {value:"Quiet Luxury", emoji:"🤍", traits:{elegant:3,refined:3,confident:2,luxury:3,minimal:2}},
        {value:"Attention", emoji:"🔥", traits:{bold:3,commanding:3,charming:2,sensual:2}},
        {value:"Mystery", emoji:"🌑", traits:{mysterious:3,deep:2,dominant:1,spiritual:1}},
        {value:"Confidence", emoji:"⚡", traits:{confident:3,modern:2,clean:2,bold:1}},
        {value:"Elegance", emoji:"👑", traits:{elegant:3,refined:3,romantic:1,regal:2}},
        {value:"Rebellion", emoji:"🖤", traits:{rebel:3,bold:2,fearless:3,free:2}}
      ]
    },
    {
      id:'emotion', agent:'Emotion Agent',
      question:"What feeling are you chasing today?",
      subtitle:"Perfume is emotion made visible.",
      options:[
        {value:"Calm", emoji:"🕊️", traits:{zen:2,minimal:2,gentle:1}},
        {value:"Attractive", emoji:"💋", traits:{sensual:3,charming:2,warm:1}},
        {value:"Powerful", emoji:"🦁", traits:{commanding:3,dominant:2,imperial:1}},
        {value:"Romantic", emoji:"💕", traits:{romantic:3,dreamer:2,gentle:1}},
        {value:"Happy", emoji:"☀️", traits:{bright:2,youthful:2,free:1,energetic:1}},
        {value:"Fresh", emoji:"🌿", traits:{clean:2,modern:1,free:1,minimal:1}},
        {value:"Mysterious", emoji:"🌙", traits:{mysterious:3,deep:2,spiritual:1}},
        {value:"Confident", emoji:"💎", traits:{confident:3,bold:1,modern:1}}
      ]
    },
    {
      id:'occasion', agent:'Occasion Agent',
      question:"Where will your scent speak?",
      subtitle:"Every setting demands a different fragrance language.",
      options:[
        {value:"Office", emoji:"💼"},
        {value:"Date Night", emoji:"🌹"},
        {value:"Wedding", emoji:"💍"},
        {value:"Vacation", emoji:"✈️"},
        {value:"Daily Wear", emoji:"☁️"},
        {value:"Luxury Dinner", emoji:"🥂"},
        {value:"Party", emoji:"🎉"},
        {value:"Special Event", emoji:"⭐"}
      ]
    },
    {
      id:'season', agent:'Weather Agent',
      question:"Which atmosphere calls to you?",
      subtitle:"Climate shapes how fragrance performs on your skin.",
      options:[
        {value:"Warm Summer Day", emoji:"☀️", season:"Summer"},
        {value:"Cool Autumn Evening", emoji:"🍂", season:"Autumn"},
        {value:"Crisp Winter Night", emoji:"❄️", season:"Winter"},
        {value:"Fresh Spring Morning", emoji:"🌸", season:"Spring"}
      ]
    }
  ];

  let discoverState = { step:0, profile:{}, traitScores:{} };

  function startDiscovery() {
    currentMode = 'discover';
    discoverState = { step:0, profile:{}, traitScores:{} };
    hideAll();
    oracleArea.classList.remove('hidden');
    renderDiscoverProgress();
    renderDiscoverStep();
  }

  function renderDiscoverProgress() {
    const el = document.getElementById('oracle-progress');
    el.innerHTML = consultSteps.map((s,i) =>
      `<div class="progress-dot ${i<discoverState.step?'done':''} ${i===discoverState.step?'active':''}" title="${esc(s.agent)}"></div>`
    ).join('') + `<span class="progress-label">${discoverState.step+1} / ${consultSteps.length}</span>`;
  }

  function renderDiscoverStep() {
    const step = consultSteps[discoverState.step];
    const content = document.getElementById('oracle-step-content');
    content.innerHTML = `
      <div class="oracle-step fade-in">
        <div class="step-agent-badge">${esc(step.agent)}</div>
        <h3 class="step-question">${esc(step.question)}</h3>
        <p class="step-subtitle">${esc(step.subtitle)}</p>
        <div class="oracle-options-grid ${step.options.length>6?'three-col':''}">
          ${step.options.map(o => `
            <button class="oracle-option-card" onclick="window._conciergeSelect('${step.id}','${esc(o.value)}')">
              <span class="option-emoji">${o.emoji}</span>
              <span class="option-label">${esc(o.value)}</span>
            </button>
          `).join('')}
        </div>
      </div>`;
  }

  window._conciergeSelect = function(stepId, value) {
    discoverState.profile[stepId] = value;
    // Accumulate trait scores
    const step = consultSteps.find(s=>s.id===stepId);
    const opt = step?.options.find(o=>o.value===value);
    if (opt?.traits) {
      for (const [k,v] of Object.entries(opt.traits)) {
        discoverState.traitScores[k] = (discoverState.traitScores[k]||0) + v;
      }
    }
    if (opt?.season) discoverState.profile.seasonValue = opt.season;
    discoverState.step++;
    if (discoverState.step >= consultSteps.length) {
      runAnalysis();
    } else {
      renderDiscoverProgress();
      renderDiscoverStep();
    }
  };

  // ══════════════════════════════════════════════════════════════════
  // AGENT 5: RECOMMENDATION AGENT — ML-Powered Brain
  // ══════════════════════════════════════════════════════════════════

  // Convert discovery profile to numerical features for the ML engine
  function profileToFeatures(profile, traits) {
    // ── Map personality/emotion to scent preferences ──
    const scentMap = {
      romantic: { sweet: 7, fresh: 4, woody: 3, floral: 9, spicy: 3 },
      powerful: { sweet: 3, fresh: 2, woody: 8, floral: 2, spicy: 9 },
      calm:     { sweet: 4, fresh: 8, woody: 4, floral: 5, spicy: 2 },
      confident:{ sweet: 3, fresh: 5, woody: 6, floral: 3, spicy: 5 },
      attractive:{ sweet: 7, fresh: 3, woody: 5, floral: 5, spicy: 6 },
      happy:    { sweet: 5, fresh: 7, woody: 2, floral: 6, spicy: 2 },
      fresh:    { sweet: 2, fresh: 9, woody: 3, floral: 3, spicy: 2 },
      mysterious:{ sweet: 4, fresh: 2, woody: 7, floral: 3, spicy: 8 },
    };
    const emotionKey = (profile.emotion || 'elegant').toLowerCase();
    const scent = scentMap[emotionKey] || { sweet: 5, fresh: 5, woody: 5, floral: 5, spicy: 5 };

    // Adjust scent based on personality traits
    const traitInfluence = {
      elegant: { floral: 1, spicy: 1 },
      refined: { woody: 1, floral: 1 },
      bold: { spicy: 1, woody: 1 },
      commanding: { spicy: 2, woody: 1 },
      romantic: { floral: 2, sweet: 1 },
      sensual: { sweet: 2, spicy: 1 },
      mysterious: { woody: 1, spicy: 2 },
      minimal: { fresh: 2 },
      rebel: { spicy: 1, woody: 1 },
      warm: { sweet: 1 }
    };
    for (const [trait, val] of Object.entries(traits)) {
      if (val > 0 && traitInfluence[trait]) {
        for (const [dim, boost] of Object.entries(traitInfluence[trait])) {
          scent[dim] = Math.min(10, (scent[dim] || 5) + boost);
        }
      }
    }

    // ── Map occasion ──
    const occasionMap = {
      'Office': 'office', 'Date Night': 'date', 'Wedding': 'wedding',
      'Vacation': 'daily', 'Daily Wear': 'daily', 'Luxury Dinner': 'wedding',
      'Party': 'party', 'Special Event': 'wedding'
    };

    // ── Map season ──
    const seasonMap = {
      'Spring': 'spring', 'Summer': 'summer', 'Autumn': 'autumn', 'Winter': 'winter'
    };
    const seasonTempMap = {
      'Spring': 22, 'Summer': 32, 'Autumn': 16, 'Winter': 8
    };

    // ── Infer longevity/projection from personality traits ──
    let longevityImp = 5, projectionImp = 5;
    if (traits.commanding || traits.dominant || traits.imperial) { longevityImp = 9; projectionImp = 9; }
    else if (traits.bold || traits.rebel || traits.luxurious) { longevityImp = 8; projectionImp = 8; }
    else if (traits.elegant || traits.refined) { longevityImp = 7; projectionImp = 7; }
    else if (traits.minimal || traits.zen || traits.clean) { longevityImp = 4; projectionImp = 4; }

    // ── Infer budget from personality traits ──
    let budget = 3;
    if (traits.luxurious || traits.imperial || traits.regal || traits.commanding) budget = 5;
    else if (traits.refined || traits.elegant) budget = 4;
    else if (traits.youthful || traits.bright || traits.free) budget = 2;

    // ── Mood mapping ──
    const moodMap = {
      'Calm': 'calm', 'Attractive': 'seductive', 'Powerful': 'powerful',
      'Romantic': 'romantic', 'Happy': 'happy', 'Fresh': 'fresh',
      'Mysterious': 'mysterious', 'Confident': 'confident'
    };

    const season = profile.seasonValue || 'Spring';

    return {
      sweet_pref: scent.sweet,
      fresh_pref: scent.fresh,
      woody_pref: scent.woody,
      floral_pref: scent.floral,
      spicy_pref: scent.spicy,
      longevity_imp: longevityImp,
      projection_imp: projectionImp,
      occasion: occasionMap[profile.occasion] || 'daily',
      season: seasonMap[season] || 'spring',
      temperature: seasonTempMap[season] || 25,
      budget: budget,
      mood: moodMap[profile.emotion] || 'elegant'
    };
  }

  function runAnalysis() {
    hideAll();
    oracleResult.classList.remove('hidden');
    oracleResult.innerHTML = `<div class="analyzing-screen"><div class="analyzing-orb"></div><p class="analyzing-text">Analyzing your fragrance profile...</p><p class="analyzing-agents">Personality · Mood · Occasion · Season</p></div>`;

    const isNetlify = window.location.hostname.includes('netlify') || window.location.hostname.includes('cloude');

    if (!isNetlify) {
      // Not on Netlify — skip API, use local intelligence directly
      setTimeout(() => {
        const result = generateLocalFallback();
        renderLocalFallback(result);
      }, 1800);
      return;
    }

    const features = profileToFeatures(discoverState.profile, discoverState.traitScores);
    fetch('/.netlify/functions/recommend', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ features })
    })
    .then(r => r.json())
    .then(data => {
      if (data.success && data.recommendations) {
        memory.consultations.push({ date: Date.now(), profile: discoverState.profile, topMatch: data.recommendations[0]?.name });
        saveMemory(memory);
        if (window.CloudeDB) {
          window.CloudeDB.saveScentProfile({ mood: discoverState.profile.emotion, environment: discoverState.profile.occasion, computed_aura: data.recommendations[0]?.name || '', ideal_family: data.recommendations[0]?.family || 'floral', top_notes: [], heart_notes: [], base_notes: [] });
        }
        renderMLResults(data.recommendations, features);
      } else { throw new Error('ML API failed'); }
    })
    .catch(err => {
      console.warn('ML API failed, falling back to local scoring:', err);
      const result = generateLocalFallback();
      renderLocalFallback(result);
    });
  }

  // ── Local fallback (uses old heuristic scoring) ──────────────
  function generateLocalFallback() {
    const p = discoverState.profile;
    const traits = discoverState.traitScores;
    let bestArch = ARCHETYPES[0], bestScore = -1;
    ARCHETYPES.forEach(arch => {
      let s = 0;
      arch.traits.forEach(t => { s += (traits[t]||0); });
      if (s > bestScore) { bestScore = s; bestArch = arch; }
    });
    const products = getProducts().filter(pr => pr.gender !== 'gifts');
    const scored = products.map(prod => {
      const kb = getKB(prod.id);
      let score = 0;
      if (kb) {
        kb.personalities.forEach(pt => { if (traits[pt]) score += traits[pt] * 5; });
        const emotion = p.emotion || '';
        if (kb.moods.some(m => m.toLowerCase() === emotion.toLowerCase())) score += 25;
        const occasion = p.occasion || '';
        if (kb.occasions.some(o => o.toLowerCase().includes(occasion.toLowerCase().split(' ')[0]))) score += 20;
        const season = p.seasonValue || 'Spring';
        if (kb.seasons.includes(season)) score += 10;
        if (memory.viewedProducts.includes(prod.id)) score += 5;
        score += kb.complimentScore;
      } else {
        if (bestArch.families.includes(prod.family)) score += 30;
        if (prod.isBestseller) score += 5;
      }
      return { ...prod, score, kb };
    });
    scored.sort((a,b) => b.score - a.score);
    return scored.slice(0,3);
  }

  function renderLocalFallback(topMatches) {
    const matchCards = topMatches.map((m,i) => {
      const kb = m.kb;
      const storyText = kb ? kb.story : '';
      const badge = i===0 ? '✦ Perfect Match' : `#${i+1} Match`;
      const badgeClass = i===0 ? 'match-badge' : 'match-badge secondary';
      return `
        <div class="result-product-card ${i===0?'top-match':''}" onclick="window._conciergeViewProduct(${m.id})">
          <div class="${badgeClass}">${badge}</div>
          <img src="${esc(m.image)}" alt="${esc(m.name)}" class="result-product-img" onerror="this.style.display='none'">
          <div class="result-product-info">
            <div class="result-product-brand">CLOUDÉ</div>
            <h4 class="result-product-name">${esc(m.name)}</h4>
            <p class="result-product-notes">${esc(m.notes)}</p>
            ${storyText ? `<p class="result-product-story">${esc(storyText.substring(0,120))}...</p>` : ''}
            <a href="product.html?id=${m.id}" class="result-product-btn">Discover This Scent →</a>
          </div>
        </div>`;
    }).join('');

    oracleResult.innerHTML = `
      <div class="result-container fade-in">
        <div class="result-section">
          <div class="result-section-label">Your Recommended Collection</div>
          ${matchCards}
        </div>
        <button class="oracle-restart-btn" onclick="window._conciergeHome()">✦ New Consultation</button>
      </div>`;
  }

  // ══════════════════════════════════════════════════════════════════
  // ML RESULTS RENDERING — With Score Breakdowns
  // ══════════════════════════════════════════════════════════════════
  function renderMLResults(recommendations, features) {
    const products = getProducts();

    const cards = recommendations.map((rec, i) => {
      const prod = products.find(p => p.id === rec.id);
      const kb = getKB(rec.id);
      const storyText = kb ? kb.story.substring(0,120) + '...' : '';
      const badge = i === 0 ? '✦ AI Top Match' : `#${i+1} Match`;
      const badgeClass = i === 0 ? 'match-badge' : 'match-badge secondary';
      const scoreColor = rec.finalScore >= 80 ? '#4CAF50' : rec.finalScore >= 60 ? '#FF9800' : '#9E9E9E';

      // Score ring SVG
      const pct = Math.min(rec.finalScore, 100);
      const circumference = 2 * Math.PI * 38;
      const dashoffset = circumference - (pct / 100) * circumference;

      return `
        <div class="result-product-card ml-card ${i===0?'top-match':''}" onclick="window._conciergeViewProduct(${rec.id})">
          <div class="${badgeClass}">${badge}</div>
          ${prod ? `<img src="${esc(prod.image)}" alt="${esc(rec.name)}" class="result-product-img" onerror="this.style.display='none'">` : ''}
          <div class="result-product-info">
            <div class="result-product-brand">CLOUDÉ</div>
            <h4 class="result-product-name">${esc(rec.name)}</h4>
            ${prod ? `<p class="result-product-notes">${esc(prod.notes)}</p>` : ''}
            ${storyText ? `<p class="result-product-story">${esc(storyText)}</p>` : ''}

            <div class="ml-score-section">
              <div class="ml-score-ring">
                <svg viewBox="0 0 84 84" class="score-ring-svg">
                  <circle cx="42" cy="42" r="38" fill="none" stroke="rgba(200,133,149,0.15)" stroke-width="5"/>
                  <circle cx="42" cy="42" r="38" fill="none" stroke="${scoreColor}" stroke-width="5"
                    stroke-dasharray="${circumference}" stroke-dashoffset="${dashoffset}"
                    stroke-linecap="round" transform="rotate(-90 42 42)"
                    style="transition: stroke-dashoffset 1.2s ease"/>
                </svg>
                <div class="score-ring-value">${Math.round(pct)}<span>%</span></div>
              </div>
              <div class="ml-score-bars">
                <div class="ml-bar-row"><span class="ml-bar-label">Preference</span><div class="ml-bar-track"><div class="ml-bar-fill" style="width:${rec.breakdown.preference}%;background:linear-gradient(90deg,#c98595,#e6a8b7)"></div></div><span class="ml-bar-val">${rec.breakdown.preference}%</span></div>
                <div class="ml-bar-row"><span class="ml-bar-label">Mood</span><div class="ml-bar-track"><div class="ml-bar-fill" style="width:${rec.breakdown.mood}%;background:linear-gradient(90deg,#a78bfa,#c4b5fd)"></div></div><span class="ml-bar-val">${rec.breakdown.mood}%</span></div>
                <div class="ml-bar-row"><span class="ml-bar-label">Weather</span><div class="ml-bar-track"><div class="ml-bar-fill" style="width:${rec.breakdown.weather}%;background:linear-gradient(90deg,#60a5fa,#93c5fd)"></div></div><span class="ml-bar-val">${rec.breakdown.weather}%</span></div>
                <div class="ml-bar-row"><span class="ml-bar-label">Occasion</span><div class="ml-bar-track"><div class="ml-bar-fill" style="width:${rec.breakdown.occasion}%;background:linear-gradient(90deg,#34d399,#6ee7b7)"></div></div><span class="ml-bar-val">${rec.breakdown.occasion}%</span></div>
                <div class="ml-bar-row"><span class="ml-bar-label">Budget</span><div class="ml-bar-track"><div class="ml-bar-fill" style="width:${rec.breakdown.budget}%;background:linear-gradient(90deg,#fbbf24,#fde68a)"></div></div><span class="ml-bar-val">${rec.breakdown.budget}%</span></div>
              </div>
            </div>

            ${prod ? `<a href="product.html?id=${rec.id}" class="result-product-btn">Discover This Scent →</a>` : ''}
          </div>
        </div>`;
    }).join('');

    oracleResult.innerHTML = `
      <div class="result-container fade-in">
        <div class="ml-engine-badge">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v4m0 12v4M4.93 4.93l2.83 2.83m8.48 8.48l2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48l2.83-2.83"/></svg>
          <span>Powered by AI + Linear Regression</span>
        </div>
        <div class="result-section">
          <div class="result-section-label">Your AI-Matched Collection</div>
          ${cards}
        </div>
        <button class="oracle-restart-btn" onclick="window._conciergeHome()">✦ New Consultation</button>
      </div>`;
  }

  window._conciergeHome = function() { showWelcome(); };
  window._conciergeViewProduct = function(id) {
    memory.viewedProducts.push(id);
    saveMemory(memory);
    window.location.href = 'product.html?id=' + id;
  };

  // ══════════════════════════════════════════════════════════════════
  // AGENT 8: GIFT AGENT — "Describe them"
  // ══════════════════════════════════════════════════════════════════
  function startGiftMode() {
    currentMode = 'gift';
    hideAll();
    chatArea.classList.remove('hidden');
    chatArea.innerHTML = '';
    footer.classList.remove('hidden');
    input.placeholder = "Describe the person...";
    addAiMsg("Let's find the perfect fragrance gift. <strong>Describe the person</strong> you're buying for — their personality, style, what they love, how they make you feel.",
      buildBubbles([
        {text:"They love quiet luxury",val:"elegant refined luxury"},
        {text:"Bold & confident",val:"bold confident powerful"},
        {text:"Romantic & dreamy",val:"romantic soft gentle"},
        {text:"Fresh & energetic",val:"fresh energetic modern"}
      ], '_giftDescribe'));
  }

  function runOfflineGiftRecommender(desc) {
    const products = getProducts().filter(p => p.gender !== 'gifts');
    const words = desc.toLowerCase().split(/\s+/);
    const traitWords = {
      elegant:['elegant','refined','classy','sophisticated','graceful'],
      bold:['bold','strong','confident','powerful','fierce','attention'],
      romantic:['romantic','soft','dreamy','gentle','sweet','love'],
      fresh:['fresh','clean','sporty','energetic','active','light'],
      luxury:['luxury','premium','expensive','rich','lavish','gold'],
      mysterious:['mysterious','dark','deep','enigmatic','quiet','introvert'],
      warm:['warm','cozy','comfort','coffee','books','novel','read'],
      rebel:['rebel','edgy','leather','rock','wild','free']
    };
    const scores = {};
    Object.entries(traitWords).forEach(([trait, synonyms]) => {
      scores[trait] = words.filter(w => synonyms.some(s => w.includes(s))).length;
    });
    const scored = products.map(prod => {
      const kb = getKB(prod.id);
      let s = 0;
      if (kb) kb.personalities.forEach(p => { s += (scores[p]||0)*10; });
      Object.entries(scores).forEach(([trait,count]) => {
        if (count > 0 && kb && kb.moods.some(m => m.toLowerCase().includes(trait))) s += count * 8;
      });
      if (prod.isBestseller) s += 3;
      return {...prod, score: s, kb};
    });
    scored.sort((a,b) => b.score - a.score);
    const pick = scored[0];
    const kb = pick?.kb;

    if (pick) {
      const narrative = kb ? kb.story.substring(0,150)+'...' : `A ${pick.family} fragrance with notes of ${pick.notes}.`;
      addAiMsg(`Based on your description, this person would adore <strong>${esc(pick.name)}</strong>. ${narrative}`,
        `<div class="chat-product-card luxury-reveal">
          <img src="${esc(pick.image)}" alt="${esc(pick.name)}" class="chat-product-img" onerror="this.style.display='none'">
          <div class="chat-product-info">
            <div class="reveal-badge">Gift Pick</div>
            <h4 class="chat-product-title">${esc(pick.name)}</h4>
            <p class="chat-product-notes">${esc(pick.notes)}</p>
            <button class="chat-product-btn" onclick="window.location.href='product.html?id=${pick.id}'">View Experience →</button>
          </div>
        </div>`);
      if (scored[1]) {
        setTimeout(()=>{
          addAiMsg(`Also consider <strong>${esc(scored[1].name)}</strong> — ${esc(scored[1].notes)}.`,
            `<button class="chat-product-btn" onclick="window.location.href='product.html?id=${scored[1].id}'" style="margin-top:8px">View ${esc(scored[1].name)} →</button>`);
        },1200);
      }
    } else {
      addAiMsg("Based on your description, I'd recommend exploring our <a href='shop.html' style='color:#c98595'>full collection</a>.");
    }
  }

  window._giftDescribe = function(desc) {
    hideBubbles();
    addUserMsg(desc);
    showTyping(async () => {
      try {
        const isLocalhost = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
        const endpoint = isLocalhost ? '/api/chat' : '/.netlify/functions/chat';
        
        const giftPrompt = `The customer is looking for a gift. They describe the recipient as: "${desc}". Recommend the perfect fragrance from our catalog and explain why in a luxury storytelling tone. Keep it under 4 sentences. Make sure to suggest a specific product name.`;
        
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            messages: [{ role: 'user', content: giftPrompt }]
          })
        });

        const data = await response.json();
        if (data && data.success && data.message) {
          addAiMsg(data.message);
          
          if (window.posthog) {
            window.posthog.capture('concierge_gift_recommendation', {
              recipient_description: desc,
              ai_recommendation: data.message
            });
          }
        } else {
          throw new Error('API response unsuccessful');
        }
      } catch (err) {
        console.warn('Gift API failed, falling back to local heuristics:', err);
        runOfflineGiftRecommender(desc);
      }
    });
  };

  // ══════════════════════════════════════════════════════════════════
  // AGENT 11: COMPARISON AGENT
  // ══════════════════════════════════════════════════════════════════
  let compareSlots = [null, null];

  function startCompareMode() {
    currentMode = 'compare';
    compareSlots = [null, null];
    hideAll();
    chatArea.classList.remove('hidden');
    chatArea.innerHTML = '';
    footer.classList.add('hidden');
    const products = getProducts().filter(p => p.gender !== 'gifts');
    addAiMsg("Choose <strong>two fragrances</strong> to compare side by side.");
    addAiMsg("Select the first fragrance:",
      `<div class="compare-product-grid">${products.map(p =>
        `<button class="compare-pick-btn" onclick="window._comparePick(1,${p.id})">${esc(p.name)}</button>`
      ).join('')}</div>`);
  }

  window._comparePick = function(slot, id) {
    const products = getProducts();
    const p = products.find(x => x.id === id);
    if (!p) return;
    compareSlots[slot-1] = p;
    hideBubbles();
    addUserMsg(p.name);

    if (slot === 1) {
      const remaining = products.filter(x => x.id !== id && x.gender !== 'gifts');
      showTyping(() => {
        addAiMsg("Now choose the second fragrance:",
          `<div class="compare-product-grid">${remaining.map(r =>
            `<button class="compare-pick-btn" onclick="window._comparePick(2,${r.id})">${esc(r.name)}</button>`
          ).join('')}</div>`);
      });
    } else {
      showTyping(() => renderComparison());
    }
  };

  function renderComparison() {
    const [a, b] = compareSlots;
    const ka = getKB(a.id) || { longevity:7,projection:6,sillage:6,complimentScore:7,seasons:['Spring'],occasions:['Daily Wear'],moods:['Elegant'] };
    const kb = getKB(b.id) || { longevity:7,projection:6,sillage:6,complimentScore:7,seasons:['Spring'],occasions:['Daily Wear'],moods:['Elegant'] };

    const rows = [
      ['Longevity', ka.longevity+'/10', kb.longevity+'/10'],
      ['Projection', ka.projection+'/10', kb.projection+'/10'],
      ['Sillage', ka.sillage+'/10', kb.sillage+'/10'],
      ['Compliments', ka.complimentScore+'/10', kb.complimentScore+'/10'],
      ['Seasons', ka.seasons.join(', '), kb.seasons.join(', ')],
      ['Best For', ka.occasions.slice(0,2).join(', '), kb.occasions.slice(0,2).join(', ')],
      ['Mood', ka.moods.slice(0,2).join(', '), kb.moods.slice(0,2).join(', ')]
    ];

    addAiMsg(`<strong>${esc(a.name)}</strong> vs <strong>${esc(b.name)}</strong>`, `
      <div class="compare-table">
        <div class="compare-header">
          <div class="compare-col-name">${esc(a.name)}</div>
          <div class="compare-col-label">VS</div>
          <div class="compare-col-name">${esc(b.name)}</div>
        </div>
        ${rows.map(([label, va, vb]) => `
          <div class="compare-row">
            <div class="compare-val">${va}</div>
            <div class="compare-label">${label}</div>
            <div class="compare-val">${vb}</div>
          </div>`).join('')}
      </div>
      <button class="oracle-restart-btn" style="margin-top:12px" onclick="window._conciergeHome()">← Back</button>`);
  }

  // ══════════════════════════════════════════════════════════════════
  // AGENT 8: LAYERING AGENT
  // ══════════════════════════════════════════════════════════════════
  function startLayeringMode() {
    currentMode = 'layer';
    hideAll();
    chatArea.classList.remove('hidden');
    chatArea.innerHTML = '';
    footer.classList.add('hidden');

    const products = getProducts().filter(p => p.gender !== 'gifts');
    addAiMsg("Select a fragrance and I'll suggest the perfect <strong>layering combination</strong>.",
      `<div class="compare-product-grid">${products.map(p =>
        `<button class="compare-pick-btn" onclick="window._layerPick(${p.id})">${esc(p.name)}</button>`
      ).join('')}</div>`);
  }

  window._layerPick = function(id) {
    hideBubbles();
    const products = getProducts();
    const p = products.find(x => x.id === id);
    if (!p) return;
    addUserMsg(p.name);
    const kb = getKB(id);
    showTyping(() => {
      if (kb && kb.layerWith && kb.layerWith.length > 0) {
        const pairId = kb.layerWith[0];
        const pair = products.find(x => x.id === pairId);
        const pkb = getKB(pairId);
        if (pair) {
          addAiMsg(`<strong>${esc(p.name)}</strong> layers beautifully with <strong>${esc(pair.name)}</strong>.`, `
            <div class="layer-suggestion">
              <div class="layer-card">
                <div class="layer-time">☀️ Morning</div>
                <div class="layer-name">${esc(p.name)}</div>
                <div class="layer-notes">${esc(p.notes)}</div>
              </div>
              <div class="layer-plus">+</div>
              <div class="layer-card">
                <div class="layer-time">🌙 Evening</div>
                <div class="layer-name">${esc(pair.name)}</div>
                <div class="layer-notes">${esc(pair.notes)}</div>
              </div>
            </div>
            ${pkb ? `<p class="layer-reason">${esc(pkb.story.substring(0,120))}...</p>` : ''}
            <button class="oracle-restart-btn" style="margin-top:12px" onclick="window._conciergeHome()">← Back</button>`);
        }
      } else {
        addAiMsg(`For <strong>${esc(p.name)}</strong>, I'd recommend layering with a contrasting family — try a fresh aquatic in the morning and this in the evening for a day-to-night transition.`,
          `<button class="oracle-restart-btn" style="margin-top:12px" onclick="window._conciergeHome()">← Back</button>`);
      }
    });
  };



  // ══════════════════════════════════════════════════════════════════
  // AGENT 10: SALES AGENT + FREEFORM CHAT
  // ══════════════════════════════════════════════════════════════════
  function startChatMode() {
    currentMode = 'chat';
    chatHistory = [];
    hideAll();
    chatArea.classList.remove('hidden');
    chatArea.innerHTML = '';
    footer.classList.remove('hidden');
    input.placeholder = "Ask me anything about fragrance...";
    const welcomeText = "I'm your personal fragrance advisor. Ask me anything — describe what you want, tell me what you <em>don't</em> like, or ask for recommendations.";
    addAiMsg(welcomeText);
    chatHistory.push({ role: 'assistant', content: welcomeText.replace(/<[^>]*>/g, '') });
  }

  async function getConciergeResponse(text) {
    try {
      const isNetlify2 = window.location.hostname.includes('netlify') || window.location.hostname.includes('cloude');
      if (!isNetlify2) throw new Error('No server — using local fallback');
      const chatEndpoint = '/.netlify/functions/chat';
      const recommendEndpoint = '/.netlify/functions/recommend';

      // Count user messages to decide if we should force extraction
      const userMsgCount = chatHistory.filter(m => m.role === 'user').length;
      const mode = userMsgCount >= 3 ? 'extract' : 'chat';

      const response = await fetch(chatEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: chatHistory, mode })
      });

      const data = await response.json();
      if (data && data.success && data.message) {
        let aiText = data.message;
        let extractedFeatures = null;

        // ── Parse hidden FEATURES_JSON block ────────────────
        const featureMatch = aiText.match(/<!--FEATURES_JSON\s*([\s\S]*?)\s*FEATURES_JSON-->/);
        if (featureMatch) {
          try {
            extractedFeatures = JSON.parse(featureMatch[1]);
          } catch (e) {
            console.warn('Failed to parse FEATURES_JSON:', e);
          }
          // Strip the JSON block from visible text
          aiText = aiText.replace(/<!--FEATURES_JSON[\s\S]*?FEATURES_JSON-->/, '').trim();
        }

        addAiMsg(aiText);
        chatHistory.push({ role: 'assistant', content: data.message });
        
        if (window.posthog) {
          window.posthog.capture('concierge_chat_response', {
            user_message: text,
            ai_response: aiText,
            features_extracted: !!extractedFeatures
          });
        }

        // ── If features extracted, call ML recommendation engine ──
        if (extractedFeatures) {
          try {
            const recResponse = await fetch(recommendEndpoint, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ features: extractedFeatures })
            });
            const recData = await recResponse.json();
            if (recData.success && recData.recommendations) {
              renderChatMLCards(recData.recommendations);
            }
          } catch (mlErr) {
            console.warn('ML recommendation failed:', mlErr);
          }
        }
      } else {
        throw new Error('API request unsuccessful');
      }
    } catch (err) {
      console.warn('Chat API failed, falling back to local heuristics:', err);
      salesAgentRespond(text);
    }
  }

  // Render ML recommendation cards inline in chat
  function renderChatMLCards(recommendations) {
    const products = getProducts();
    const top3 = recommendations.slice(0, 3);

    const cardsHTML = top3.map((rec, i) => {
      const prod = products.find(p => p.id === rec.id);
      const scoreColor = rec.finalScore >= 80 ? '#4CAF50' : rec.finalScore >= 60 ? '#FF9800' : '#9E9E9E';
      return `
        <div class="chat-ml-card" onclick="window.location.href='product.html?id=${rec.id}'">
          ${prod ? `<img src="${esc(prod.image)}" alt="${esc(rec.name)}" class="chat-ml-img" onerror="this.style.display='none'">` : ''}
          <div class="chat-ml-info">
            <div class="chat-ml-name">${esc(rec.name)}</div>
            ${prod ? `<div class="chat-ml-notes">${esc(prod.notes)}</div>` : ''}
            <div class="chat-ml-score">
              <div class="chat-ml-score-dot" style="background:${scoreColor}"></div>
              <span>${Math.round(rec.finalScore)}% match</span>
            </div>
            <div class="chat-ml-bars">
              <div class="chat-ml-mini-bar"><span>Pref</span><div class="mini-track"><div class="mini-fill" style="width:${rec.breakdown.preference}%;background:#c98595"></div></div></div>
              <div class="chat-ml-mini-bar"><span>Mood</span><div class="mini-track"><div class="mini-fill" style="width:${rec.breakdown.mood}%;background:#a78bfa"></div></div></div>
            </div>
          </div>
        </div>`;
    }).join('');

    addAiMsg(`<div class="chat-ml-results-label">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v4m0 12v4M4.93 4.93l2.83 2.83m8.48 8.48l2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48l2.83-2.83"/></svg>
      AI-Matched Fragrances
    </div>
    <div class="chat-ml-cards">${cardsHTML}</div>`);
  }

  const handleSend = () => {
    const text = input.value.trim();
    if (!text) return;
    if (currentMode === 'gift') { window._giftDescribe(text); input.value=''; return; }
    if (currentMode !== 'chat') {
      currentMode = 'chat';
      chatHistory = [];
      hideAll();
      chatArea.classList.remove('hidden');
      chatArea.innerHTML = '';
      footer.classList.remove('hidden');
    }
    addUserMsg(text);
    chatHistory.push({ role: 'user', content: text });
    input.value = '';
    showTyping(() => getConciergeResponse(text));
  };
  sendBtn.addEventListener('click', handleSend);
  input.addEventListener('keypress', e => { if (e.key==='Enter') handleSend(); });

  function salesAgentRespond(text) {
    const lw = text.toLowerCase();
    const products = getProducts().filter(p=>p.gender!=='gifts');

    // ── Hesitation detection ──────────────────────────────────
    if (lw.match(/i don'?t know|not sure|confused|help me|no idea/)) {
      addAiMsg("That's completely normal — fragrance is deeply personal. Let me narrow it down for you. Would you like me to find your scent based on just <strong>three questions</strong>?",
        buildBubbles([{text:"Yes, guide me",val:"discover"},{text:"Show bestsellers",val:"bestsellers"}], '_salesAction'));
      return;
    }
    // ── Dislikes ────────────────────────────────────────────
    const dislikes = [];
    if (lw.match(/don'?t like sweet|no sweet|hate sweet|too sweet/)) dislikes.push('sweet');
    if (lw.match(/don'?t like floral|no floral|hate floral|too floral/)) dislikes.push('floral');
    if (lw.match(/don'?t like oud|no oud|hate oud|too heavy/)) dislikes.push('oud','oriental');
    if (lw.match(/don'?t like fresh|no fresh|hate fresh/)) dislikes.push('fresh');

    if (dislikes.length > 0) {
      const filtered = products.filter(p => !dislikes.includes(p.family));
      const pick = filtered[0];
      if (pick) {
        const kb = getKB(pick.id);
        addAiMsg(`I understand. Let me steer away from ${dislikes.join(' and ')} fragrances. Instead, try <strong>${esc(pick.name)}</strong> — ${kb ? kb.story.substring(0,120)+'...' : pick.notes}`,
          productCard(pick));
      }
      return;
    }
    // ── Price sensitivity ──────────────────────────────────────
    if (lw.match(/too expensive|cheaper|budget|affordable|under \$?\d/)) {
      const sorted = [...products].sort((a,b)=>a.price-b.price);
      const pick = sorted[0];
      addAiMsg(`I appreciate you sharing that. Our most accessible luxury option is <strong>${esc(pick.name)}</strong> at $${pick.price}. Luxury doesn't require excess — it requires intention.`, productCard(pick));
      return;
    }
    // ── Keyword matching ──────────────────────────────────────
    const familyKeywords = {
      floral:['rose','floral','flower','petal','romantic','feminine','gentle'],
      oud:['oud','wood','power','strong','dark','intense','heavy','smoke','leather'],
      fresh:['fresh','clean','summer','light','citrus','ocean','sea','aqua','blue','beach'],
      sweet:['sweet','vanilla','caramel','gourmand','warm','cozy','chocolate','dessert','honey'],
      oriental:['oriental','amber','spice','incense','saffron','gold','luxury','royal','evening']
    };
    let bestFamily = null, bestCount = 0;
    Object.entries(familyKeywords).forEach(([fam, words]) => {
      const count = words.filter(w => lw.includes(w)).length;
      if (count > bestCount) { bestCount = count; bestFamily = fam; }
    });

    if (bestFamily && bestCount > 0) {
      const match = products.find(p => p.family === bestFamily);
      if (match) {
        const kb = getKB(match.id);
        addAiMsg(`I sense you're drawn to ${bestFamily} fragrances. Let me introduce <strong>${esc(match.name)}</strong>. ${kb ? kb.story.substring(0,150) : match.notes}`, productCard(match));
        return;
      }
    }

    // ── Product name search ──────────────────────────────────
    const nameMatch = products.find(p => lw.includes(p.name.toLowerCase()));
    if (nameMatch) {
      const kb = getKB(nameMatch.id);
      if (kb) {
        addAiMsg(`<strong>${esc(nameMatch.name)}</strong> — ${kb.story}`, `
          <div class="chat-mini-stats">
            <span>Longevity: ${kb.longevity}/10</span>
            <span>Projection: ${kb.projection}/10</span>
            <span>Compliments: ${kb.complimentScore}/10</span>
          </div>
          ${productCard(nameMatch)}`);
      } else {
        addAiMsg(`${esc(nameMatch.name)} — ${nameMatch.notes}`, productCard(nameMatch));
      }
      return;
    }

    // ── Fallback ────────────────────────────────────────────
    addAiMsg("I'd love to help you find your perfect scent. Try describing how you want to <em>feel</em>, where you'll <em>wear</em> it, or take our full consultation for the most personalized experience.",
      buildBubbles([{text:"Start consultation",val:"discover"},{text:"Show bestsellers",val:"bestsellers"}], '_salesAction'));
  }

  window._salesAction = function(action) {
    hideBubbles();
    addUserMsg(action === 'discover' ? "Guide me" : "Show bestsellers");
    if (action === 'discover') {
      setTimeout(() => startDiscovery(), 500);
    } else {
      showTyping(() => {
        const bs = getProducts().filter(p => p.isBestseller && p.gender !== 'gifts').slice(0,3);
        bs.forEach((p,i) => {
          setTimeout(()=> addAiMsg(`${i===0?'Our most loved fragrances:':''} <strong>${esc(p.name)}</strong> — ${p.notes}`, productCard(p)), i*600);
        });
      });
    }
  };

  // ══════════════════════════════════════════════════════════════════
  // CHAT HELPERS
  // ══════════════════════════════════════════════════════════════════
  function addUserMsg(t) {
    const d = document.createElement('div'); d.className='chat-message user';
    d.innerHTML=`<div class="message-bubble">${esc(t)}</div>`;
    chatArea.appendChild(d); scrollBot();
  }
  function addAiMsg(t, extra='') {
    const d = document.createElement('div'); d.className='chat-message ai';
    d.innerHTML=`<div class="message-bubble">${t}</div>${extra}`;
    chatArea.appendChild(d); scrollBot();
  }
  function showTyping(cb) {
    const d = document.createElement('div'); d.className='chat-message ai'; d.id='typing-ind';
    d.innerHTML=`<div class="message-bubble"><div class="typing-indicator"><div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div></div></div>`;
    chatArea.appendChild(d); scrollBot();
    setTimeout(()=>{ d.remove(); cb(); }, 1200);
  }
  function scrollBot() { const b = document.getElementById('concierge-body'); b.scrollTop = b.scrollHeight; }
  function hideBubbles() {
    const all = document.querySelectorAll('.chat-bubbles-container, .compare-product-grid');
    all.forEach(c => c.style.display='none');
  }
  function buildBubbles(opts, fn) {
    return `<div class="chat-bubbles-container">${opts.map(o =>
      `<button class="chat-bubble-btn" onclick="window.${fn}('${esc(o.val)}')">${esc(o.text)}</button>`
    ).join('')}</div>`;
  }
  function productCard(p) {
    return `<div class="chat-product-card"><img src="${esc(p.image)}" alt="${esc(p.name)}" class="chat-product-img" onerror="this.style.display='none'">
      <div class="chat-product-info"><h4 class="chat-product-title">${esc(p.name)}</h4>
      <p class="chat-product-notes">${esc(p.notes)}</p><p style="font-weight:600;color:#5a404b;margin:0 0 6px">$${p.price}</p>
      <button class="chat-product-btn" onclick="window.location.href='product.html?id=${p.id}'">Discover →</button></div></div>`;
  }

  // ══════════════════════════════════════════════════════════════════
  // THREE.JS 3D PARTICLE ORB
  // ══════════════════════════════════════════════════════════════════
  function createOrb3D(containerId, canvasSize, particleCount, pointSize) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const canvas = document.createElement('canvas');
    container.insertBefore(canvas, container.firstChild);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 1000);
    camera.position.z = 250;
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setSize(canvasSize, canvasSize);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const material = new THREE.PointsMaterial({ size: pointSize, vertexColors: true, transparent: true, opacity: 0.9, blending: THREE.NormalBlending, depthWrite: false });
    const points = new THREE.Points(geometry, material);
    scene.add(points);
    const clock = new THREE.Clock();
    const target = new THREE.Vector3();
    const colorObj = new THREE.Color();
    function animate() {
      requestAnimationFrame(animate);
      const time = clock.getElapsedTime();
      const posAttr = geometry.attributes.position;
      const colAttr = geometry.attributes.color;
      for (let i = 0; i < particleCount; i++) {
        const n = i / particleCount;
        const t = time * 0.5;
        const phi = Math.acos(1.0 - 2.0 * n);
        const theta = Math.PI * (1.0 + Math.sqrt(5.0)) * i;
        const pulse = 1.0 + Math.sin(t * 1.2) * 0.05;
        const r = 70 * pulse * (0.8 + Math.sin(theta * 8 + t) * 0.2 + Math.cos(phi * 8 - t) * 0.2);
        const x = r * Math.sin(phi) * Math.cos(theta);
        const y = r * Math.sin(phi) * Math.sin(theta);
        const z = r * Math.cos(phi);
        const sw = t * 0.5 + y * 0.02;
        target.set(x*Math.cos(sw)-z*Math.sin(sw), y+Math.sin(x*0.05+t)*5+Math.cos(z*0.05-t)*5, x*Math.sin(sw)+z*Math.cos(sw));
        colorObj.setHSL(0.88+Math.sin(n*Math.PI*8+t*0.5)*0.08, 0.4+Math.abs(Math.sin(theta))*0.3, 0.3+Math.abs(Math.cos(phi))*0.25);
        posAttr.setXYZ(i, target.x, target.y, target.z);
        colAttr.setXYZ(i, colorObj.r, colorObj.g, colorObj.b);
      }
      posAttr.needsUpdate = true; colAttr.needsUpdate = true;
      points.rotation.y = time * 0.1; points.rotation.z = Math.sin(time * 0.2) * 0.1;
      renderer.render(scene, camera);
    }
    animate();
  }
  if (typeof THREE !== 'undefined') {
    createOrb3D('concierge-orb', 120, 10000, 3.0);
    createOrb3D('welcome-orb-container', 150, 10000, 3.0);
  }

  // ── Orb Reveal Logic ───────────────────────────────────────────
  let isLoaderHidden = false;

  function updateOrbVisibility() {
    if (!orb || panel.classList.contains('active')) return;
    if (!isLoaderHidden) return;

    const heroEl = document.getElementById('hero') || 
                   document.querySelector('.hero') || 
                   document.getElementById('shop-hero') || 
                   document.querySelector('.shop-hero');

    if (heroEl) {
      const rect = heroEl.getBoundingClientRect();
      // Completely scrolled off means the bottom of the hero is <= 5px from the top of the viewport
      if (rect.bottom <= 5) {
        orb.classList.add('visible');
      } else {
        orb.classList.remove('visible');
      }
    } else {
      // No hero section on this page, show the orb immediately
      orb.classList.add('visible');
    }
  }

  function setLoaderHidden() {
    isLoaderHidden = true;
    updateOrbVisibility();
    window.addEventListener('scroll', updateOrbVisibility, { passive: true });
  }

  const hasLoader = document.getElementById('loader');
  if (hasLoader) {
    // Watch for loader to hide, then init visibility
    const obs = new MutationObserver(muts => {
      muts.forEach(m => {
        if (m.attributeName === 'class' && hasLoader.classList.contains('hide')) {
          setTimeout(setLoaderHidden, 600);
          obs.disconnect();
        }
      });
    });
    obs.observe(hasLoader, { attributes: true });
    // Hard fallback: show after 5 seconds no matter what
    setTimeout(setLoaderHidden, 5000);
  } else {
    setTimeout(setLoaderHidden, 800);
  }
});
