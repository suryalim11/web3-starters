// AI Companies Market Data
export const aiCompanies = [
  { id: 1, ticker: 'NVDA', name: 'NVIDIA Corp', price: 892.47, change: +3.24, changePct: +0.36, volume: '42.1M', marketCap: '$2.2T', sector: 'Hardware/GPU', signal: 'BUY' },
  { id: 2, ticker: 'MSFT', name: 'Microsoft', price: 478.22, change: +5.18, changePct: +1.09, volume: '28.3M', marketCap: '$3.5T', sector: 'Cloud/AI', signal: 'BUY' },
  { id: 3, ticker: 'GOOG', name: 'Alphabet Inc', price: 182.35, change: -1.42, changePct: -0.77, volume: '31.7M', marketCap: '$2.3T', sector: 'Search/AI', signal: 'HOLD' },
  { id: 4, ticker: 'META', name: 'Meta Platforms', price: 612.88, change: +8.91, changePct: +1.48, volume: '19.8M', marketCap: '$1.6T', sector: 'Social/AI', signal: 'BUY' },
  { id: 5, ticker: 'AMZN', name: 'Amazon.com', price: 218.74, change: +2.33, changePct: +1.08, volume: '35.2M', marketCap: '$2.3T', sector: 'Cloud/AI', signal: 'BUY' },
  { id: 6, ticker: 'TSM', name: 'Taiwan Semi', price: 178.92, change: -0.88, changePct: -0.49, volume: '15.4M', marketCap: '$928B', sector: 'Chips', signal: 'HOLD' },
  { id: 7, ticker: 'AAPL', name: 'Apple Inc', price: 242.56, change: +1.12, changePct: +0.46, volume: '52.1M', marketCap: '$3.7T', sector: 'Consumer/AI', signal: 'HOLD' },
  { id: 8, ticker: 'AMD', name: 'AMD Inc', price: 168.33, change: +4.67, changePct: +2.85, volume: '38.9M', marketCap: '$272B', sector: 'Hardware/GPU', signal: 'BUY' },
  { id: 9, ticker: 'PLTR', name: 'Palantir Tech', price: 78.44, change: +6.22, changePct: +8.61, volume: '88.2M', marketCap: '$178B', sector: 'AI Analytics', signal: 'SPEC' },
  { id: 10, ticker: 'CRM', name: 'Salesforce', price: 312.18, change: -2.44, changePct: -0.78, volume: '8.7M', marketCap: '$302B', sector: 'Enterprise AI', signal: 'HOLD' },
  { id: 11, ticker: 'SNOW', name: 'Snowflake', price: 188.92, change: +3.11, changePct: +1.67, volume: '6.2M', marketCap: '$62B', sector: 'Data/AI', signal: 'HOLD' },
  { id: 12, ticker: 'AI', name: 'C3.ai Inc', price: 34.56, change: +1.89, changePct: +5.78, volume: '12.4M', marketCap: '$4.3B', sector: 'Enterprise AI', signal: 'SPEC' },
];

// Private AI Companies Valuations
export const privateAICompanies = [
  { name: 'OpenAI', valuation: '$300B', lastRound: '$40B Series C', investors: 'SoftBank, Microsoft, Thrive', status: 'ACTIVE', focus: 'AGI / GPT Models' },
  { name: 'Anthropic', valuation: '$61.5B', lastRound: '$4B Series E', investors: 'Amazon, Google, Spark', status: 'ACTIVE', focus: 'Claude / Safety' },
  { name: 'xAI', valuation: '$50B', lastRound: '$6B Series C', investors: 'a16z, Sequoia, QIA', status: 'ACTIVE', focus: 'Grok / Reasoning' },
  { name: 'Databricks', valuation: '$62B', lastRound: '$10B Series J', investors: 'Thrive, a16z, DST', status: 'ACTIVE', focus: 'Data + AI Platform' },
  { name: 'Scale AI', valuation: '$14B', lastRound: '$1B Series F', investors: 'Accel, Tiger, Amazon', status: 'ACTIVE', focus: 'Data Labeling' },
  { name: 'Cohere', valuation: '$5.5B', lastRound: '$500M Series D', investors: 'PSP, Cisco, Nvidia', status: 'ACTIVE', focus: 'Enterprise LLM' },
  { name: 'Mistral AI', valuation: '$6.2B', lastRound: '$640M Series B', investors: 'a16z, Lightspeed, GS', status: 'ACTIVE', focus: 'Open-weight LLM' },
  { name: 'Perplexity', valuation: '$9B', lastRound: '$500M Series B', investors: 'IVP, NEA, Bezos', status: 'ACTIVE', focus: 'AI Search' },
];

// AI News Feed
export const aiNews = [
  {
    id: 1,
    time: '09:42',
    date: '2026-03-03',
    category: 'BREAKING',
    source: 'REUTERS',
    headline: 'OpenAI Announces GPT-5 Turbo With 1M Token Context Window, Multimodal Reasoning',
    summary: 'OpenAI unveiled GPT-5 Turbo at a special event, featuring native multimodal reasoning across text, image, audio, and video with a 1 million token context window. CEO Sam Altman called it "the most capable AI system ever built."',
    impact: 'HIGH',
    tags: ['OpenAI', 'GPT-5', 'LLM', 'Multimodal'],
  },
  {
    id: 2,
    time: '09:15',
    date: '2026-03-03',
    category: 'MARKETS',
    source: 'BLOOMBERG',
    headline: 'NVIDIA Shares Surge 4.2% Pre-Market on Record Q4 Data Center Revenue of $38.2B',
    summary: 'NVIDIA reported Q4 data center revenue of $38.2 billion, beating analyst estimates by 12%. CEO Jensen Huang highlighted surging demand for Blackwell Ultra GPUs from hyperscalers building AI infrastructure.',
    impact: 'HIGH',
    tags: ['NVIDIA', 'Earnings', 'GPU', 'Data Center'],
  },
  {
    id: 3,
    time: '08:58',
    date: '2026-03-03',
    category: 'RESEARCH',
    source: 'ARXIV',
    headline: 'Google DeepMind Publishes Gemini Ultra 2.0 Technical Report: Achieves 94.2% on MMLU',
    summary: 'DeepMind released the technical report for Gemini Ultra 2.0, showing state-of-the-art performance on 47 out of 52 academic benchmarks. The model introduces a novel "chain-of-thought distillation" technique.',
    impact: 'MEDIUM',
    tags: ['Google', 'Gemini', 'Research', 'Benchmarks'],
  },
  {
    id: 4,
    time: '08:30',
    date: '2026-03-03',
    category: 'FUNDING',
    source: 'TECHCRUNCH',
    headline: 'Anthropic Closes $4B Series E at $61.5B Valuation Led by Amazon',
    summary: 'Anthropic has closed a $4 billion Series E funding round, valuing the AI safety company at $61.5 billion. Amazon led the round, increasing its total investment in Anthropic to $12 billion.',
    impact: 'HIGH',
    tags: ['Anthropic', 'Funding', 'Amazon', 'Valuation'],
  },
  {
    id: 5,
    time: '08:12',
    date: '2026-03-03',
    category: 'POLICY',
    source: 'WSJ',
    headline: 'EU AI Act Phase 2 Enforcement Begins: High-Risk AI Systems Now Require Compliance',
    summary: 'The European Union has begun enforcing Phase 2 of the AI Act, requiring all high-risk AI systems to meet transparency, safety, and human oversight requirements. Companies face fines up to 7% of global revenue.',
    impact: 'HIGH',
    tags: ['EU', 'Regulation', 'AI Act', 'Compliance'],
  },
  {
    id: 6,
    time: '07:45',
    date: '2026-03-03',
    category: 'PRODUCT',
    source: 'VERGE',
    headline: 'Meta Releases Llama 4 Scout and Maverick: Open-Weight Models Rival GPT-4.5',
    summary: 'Meta has released Llama 4 Scout (17B active params) and Llama 4 Maverick (128 experts MoE), both open-weight. Benchmarks show Maverick matching GPT-4.5 on coding and reasoning tasks.',
    impact: 'HIGH',
    tags: ['Meta', 'Llama 4', 'Open Source', 'LLM'],
  },
  {
    id: 7,
    time: '07:22',
    date: '2026-03-03',
    category: 'RESEARCH',
    source: 'NATURE',
    headline: 'AlphaFold 4 Predicts Protein-Drug Interactions With 97% Accuracy',
    summary: 'DeepMind\'s AlphaFold 4 can now predict protein-drug interactions with unprecedented accuracy, potentially accelerating drug discovery timelines from years to months.',
    impact: 'MEDIUM',
    tags: ['DeepMind', 'AlphaFold', 'Biotech', 'Drug Discovery'],
  },
  {
    id: 8,
    time: '07:01',
    date: '2026-03-03',
    category: 'INDUSTRY',
    source: 'FT',
    headline: 'Global AI Infrastructure Spending to Exceed $500B in 2026, McKinsey Reports',
    summary: 'A new McKinsey report projects global AI infrastructure spending will surpass $500 billion in 2026, driven by data center construction, GPU procurement, and energy infrastructure investments.',
    impact: 'MEDIUM',
    tags: ['Infrastructure', 'Spending', 'Data Centers', 'McKinsey'],
  },
  {
    id: 9,
    time: '06:38',
    date: '2026-03-03',
    category: 'STARTUP',
    source: 'BLOOMBERG',
    headline: 'AI Coding Startup Cursor Raises $900M at $9.2B Valuation',
    summary: 'Cursor, the AI-powered code editor, has raised $900 million in a new funding round valuing the company at $9.2 billion. The company reports 2 million daily active developers.',
    impact: 'MEDIUM',
    tags: ['Cursor', 'Coding', 'Funding', 'Developer Tools'],
  },
  {
    id: 10,
    time: '06:15',
    date: '2026-03-03',
    category: 'HARDWARE',
    source: 'ANANDTECH',
    headline: 'AMD MI400 GPU Benchmarks Leak: 40% Faster Than MI350X in LLM Inference',
    summary: 'Leaked benchmarks of AMD\'s upcoming MI400 GPU show a 40% improvement over MI350X in large language model inference workloads, potentially challenging NVIDIA\'s dominance in AI training.',
    impact: 'MEDIUM',
    tags: ['AMD', 'GPU', 'Hardware', 'Inference'],
  },
  {
    id: 11,
    time: '05:50',
    date: '2026-03-03',
    category: 'ROBOTICS',
    source: 'IEEE',
    headline: 'Figure AI Demonstrates Humanoid Robot Performing 47 Distinct Warehouse Tasks',
    summary: 'Figure AI showcased its latest humanoid robot performing 47 distinct warehouse tasks autonomously, including picking, packing, and inventory management, in a live demonstration at BMW\'s facility.',
    impact: 'MEDIUM',
    tags: ['Figure AI', 'Robotics', 'Humanoid', 'Automation'],
  },
  {
    id: 12,
    time: '05:22',
    date: '2026-03-03',
    category: 'AUTONOMOUS',
    source: 'REUTERS',
    headline: 'Waymo Expands to 8 New US Cities, Completes 10 Million Autonomous Rides',
    summary: 'Waymo announced expansion to 8 new US cities and celebrated completing 10 million fully autonomous rides. The Alphabet subsidiary now operates in 15 metropolitan areas.',
    impact: 'LOW',
    tags: ['Waymo', 'Autonomous', 'Self-Driving', 'Expansion'],
  },
];

// Ticker News (scrolling)
export const tickerItems = [
  { text: 'NVDA +3.24% ($892.47)', type: 'positive' },
  { text: 'OpenAI GPT-5 Turbo announced with 1M context window', type: 'breaking' },
  { text: 'MSFT +1.09% ($478.22)', type: 'positive' },
  { text: 'Anthropic closes $4B Series E at $61.5B valuation', type: 'breaking' },
  { text: 'GOOG -0.77% ($182.35)', type: 'negative' },
  { text: 'EU AI Act Phase 2 enforcement begins today', type: 'alert' },
  { text: 'META +1.48% ($612.88) — Llama 4 released', type: 'positive' },
  { text: 'Global AI spending to exceed $500B in 2026', type: 'neutral' },
  { text: 'AMD +2.85% ($168.33) — MI400 benchmarks leak', type: 'positive' },
  { text: 'Cursor raises $900M at $9.2B valuation', type: 'breaking' },
  { text: 'PLTR +8.61% ($78.44)', type: 'positive' },
  { text: 'AlphaFold 4 achieves 97% protein-drug prediction accuracy', type: 'neutral' },
  { text: 'TSM -0.49% ($178.92)', type: 'negative' },
  { text: 'Figure AI humanoid robot performs 47 warehouse tasks', type: 'neutral' },
  { text: 'AI SECTOR INDEX +1.82% — Broad rally continues', type: 'positive' },
];

// AI Model Leaderboard
export const aiModels = [
  { rank: 1, name: 'GPT-5 Turbo', org: 'OpenAI', mmlu: 96.8, humaneval: 95.2, math: 94.1, reasoning: 97.3, context: '1M', released: '2026-03', license: 'Proprietary' },
  { rank: 2, name: 'Gemini Ultra 2.0', org: 'Google', mmlu: 94.2, humaneval: 93.8, math: 93.5, reasoning: 95.1, context: '2M', released: '2026-02', license: 'Proprietary' },
  { rank: 3, name: 'Claude 4 Opus', org: 'Anthropic', mmlu: 93.9, humaneval: 94.5, math: 92.8, reasoning: 96.2, context: '500K', released: '2026-01', license: 'Proprietary' },
  { rank: 4, name: 'Llama 4 Maverick', org: 'Meta', mmlu: 91.2, humaneval: 92.1, math: 89.4, reasoning: 91.8, context: '256K', released: '2026-03', license: 'Open Weight' },
  { rank: 5, name: 'Grok-3', org: 'xAI', mmlu: 90.8, humaneval: 91.5, math: 90.2, reasoning: 92.4, context: '256K', released: '2026-01', license: 'Proprietary' },
  { rank: 6, name: 'Mistral Large 3', org: 'Mistral', mmlu: 89.4, humaneval: 90.8, math: 88.1, reasoning: 89.7, context: '128K', released: '2026-02', license: 'Open Weight' },
  { rank: 7, name: 'DeepSeek-V4', org: 'DeepSeek', mmlu: 88.9, humaneval: 91.2, math: 91.8, reasoning: 88.5, context: '128K', released: '2026-02', license: 'Open Source' },
  { rank: 8, name: 'Command R+ Ultra', org: 'Cohere', mmlu: 87.2, humaneval: 86.5, math: 84.3, reasoning: 87.8, context: '128K', released: '2026-01', license: 'Proprietary' },
];

// AI Sector Performance Data (for charts)
export const sectorPerformance = [
  { month: 'Oct', aiIndex: 100, sp500: 100, nasdaq: 100 },
  { month: 'Nov', aiIndex: 108, sp500: 103, nasdaq: 105 },
  { month: 'Dec', aiIndex: 112, sp500: 101, nasdaq: 104 },
  { month: 'Jan', aiIndex: 118, sp500: 105, nasdaq: 109 },
  { month: 'Feb', aiIndex: 125, sp500: 107, nasdaq: 112 },
  { month: 'Mar', aiIndex: 134, sp500: 109, nasdaq: 115 },
];

// AI Investment by Category
export const investmentData = [
  { category: 'Foundation Models', amount: 48.2, color: '#00ff41' },
  { category: 'AI Infrastructure', amount: 35.8, color: '#ff8c00' },
  { category: 'AI Applications', amount: 28.4, color: '#4488ff' },
  { category: 'AI Chips/Hardware', amount: 22.1, color: '#00d4ff' },
  { category: 'Autonomous/Robotics', amount: 15.6, color: '#ff3333' },
  { category: 'AI Safety/Alignment', amount: 8.2, color: '#aa44ff' },
];

// Funding Rounds
export const recentFunding = [
  { company: 'OpenAI', amount: '$40B', round: 'Series C', valuation: '$300B', date: '2026-03', lead: 'SoftBank' },
  { company: 'Databricks', amount: '$10B', round: 'Series J', valuation: '$62B', date: '2026-02', lead: 'Thrive Capital' },
  { company: 'xAI', amount: '$6B', round: 'Series C', valuation: '$50B', date: '2026-01', lead: 'a16z' },
  { company: 'Anthropic', amount: '$4B', round: 'Series E', valuation: '$61.5B', date: '2026-02', lead: 'Amazon' },
  { company: 'Perplexity', amount: '$500M', round: 'Series B', valuation: '$9B', date: '2026-01', lead: 'IVP' },
  { company: 'Cursor', amount: '$900M', round: 'Series C', valuation: '$9.2B', date: '2026-03', lead: 'Thrive Capital' },
  { company: 'Mistral AI', amount: '$640M', round: 'Series B', valuation: '$6.2B', date: '2025-12', lead: 'General Catalyst' },
  { company: 'Figure AI', amount: '$675M', round: 'Series B', valuation: '$2.6B', date: '2025-12', lead: 'Microsoft' },
];

// System Status
export const systemMetrics = {
  uptime: '99.97%',
  latency: '12ms',
  feeds: 847,
  sources: 142,
  articlesProcessed: '2.4M',
  lastUpdate: new Date().toISOString(),
};

// Command suggestions
export const commandSuggestions = [
  'NEWS <ticker> — Show news for specific company',
  'QUOTE <ticker> — Get real-time quote',
  'MODEL <name> — Show model details',
  'FUND <company> — Show funding history',
  'SECTOR — AI sector overview',
  'LEADERBOARD — Model performance rankings',
  'ALERT SET <condition> — Set price/news alert',
  'HELP — Show all available commands',
];
