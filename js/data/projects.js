// Each project has a coloured side panel holding either bar groups or a flow.
//   tone:  blue | pink | yellow | night
//   bars:  value is drawn as a share of max; main: true highlights the bar
export const projects = [
  {
    id: "deepfake-voice-guard",
    title: "Deepfake Voice Guard: banking call security",
    meta: "Imagine Cup 2026. Mar 2026 – ongoing",
    repo: "https://github.com/Aniruddha-Ray/deepfake-voice-guard",
    points: [
      "A streaming voice-risk system built on fine-tuned WavLM-Base+. It flags AI-cloned voices from the first 2 seconds and recommends allow, verify or escalate; it never rejects a caller automatically.",
      "Trained and evaluated on ASVspoof 5 and 2019 with simulated telephony impairments, plus external phone-channel sets.",
      "SHAP explanations are checked for faithfulness, then phrased by an LLM whose wording is verified, with a template fallback. Scam intent in the transcript can raise the risk decision but never lower it.",
      "Runs on FastAPI/WebSocket and Kafka with CPU and GPU Docker images, Prometheus/Grafana monitoring, 200+ tests and GitHub Actions CI. GPU inference takes about 63 ms per 10 s call.",
    ],
    stack: ["Python", "PyTorch", "WavLM", "SHAP", "FastAPI", "Kafka"],
    panel: {
      tone: "blue",
      groups: [
        {
          title: "Equal error rate (lower is better)",
          max: 15,
          bars: [
            { label: "In-the-Wild", value: 4.5, text: "4.5%", main: true },
            { label: "ASVspoof 2021", value: 9.1, text: "9.1%", main: true },
          ],
        },
      ],
      note: "3–11% across all test sets. Evaluated on recorded and simulated calls, not deployed on live calls.",
    },
  },
  {
    id: "multi-agent-pipeline",
    title: "Adaptive multi-agent data science pipeline",
    meta: "ISI Kolkata internship. May 2026 – Aug 2026",
    repo: "https://github.com/Aniruddha-Ray/Multi-Agent-Autonomous-Pipeline-for-Data-Science",
    points: [
      "A LangGraph system in which LLM-driven planning automates the data science workflow from exploration to evaluation.",
      "A critic evaluates each experiment and feeds the result back to refine the workflow over successive iterations.",
      "FastAPI backend and Streamlit frontend, with PostgreSQL for structured storage and FAISS for vector memory and retrieval.",
    ],
    stack: ["Python", "LangGraph", "Groq", "FastAPI", "Streamlit", "PostgreSQL", "FAISS"],
    panel: {
      tone: "pink",
      flow: {
        title: "One pass through the agents",
        steps: ["Plan with an LLM", "Explore and preprocess", "Engineer features", "Train and evaluate", "Critic reviews, then the loop repeats"],
      },
    },
  },
  {
    id: "parking-pricing",
    title: "Dynamic pricing for urban parking lots",
    meta: "ETL and streaming",
    repo: "https://github.com/Aniruddha-Ray/Dynamic-Pricing-for-Urban-Parking-Lots",
    points: [
      "A real-time engine that re-prices 14 parking lots on every sensor reading, using a Pathway streaming pipeline with per-lot state and daily window aggregation.",
      "Three models: linear, weighted demand (occupancy, queue, traffic, special days, vehicle type) and competitive rerouting.",
      "Cleaned 18K+ readings, catching 86 duplicates, 241 over-capacity readings and one lot mis-geocoded by about 1,500 km.",
      "Ships with a Bokeh/Panel dashboard, a FastAPI service, 49 tests and Docker packaging.",
    ],
    stack: ["Python", "Pandas", "NumPy", "Pathway", "Bokeh", "Panel", "FastAPI", "Docker", "Pytest"],
    panel: {
      tone: "yellow",
      groups: [
        {
          title: "How closely price follows occupancy (correlation)",
          max: 1,
          bars: [
            { label: "Before", value: 0.7, text: "0.70" },
            { label: "After", value: 0.94, text: "0.94", main: true },
          ],
        },
      ],
      note: "Prices stay within a fixed $5–$20 band.",
    },
  },
  {
    id: "momentum-strategy",
    title: "Long-only momentum trading strategy",
    meta: "Dec 2025 – Jan 2026",
    repo: "https://github.com/Aniruddha-Ray/ML-Based-Momentum-Trading-Strategy",
    points: [
      "A weekly strategy for 10 NIFTY large caps (2015–2025): an XGBoost/LightGBM ensemble with low-volatility, reversal and momentum signals, holding the top 2 stocks at equal weight.",
      "17 technical features as weekly cross-sectional ranks, with leak-free walk-forward validation: yearly refits with a purge gap, selected on 2018–2022 and tested once on 2023–2025.",
      "Audited the original notebook, fixed test-set leakage and faulty RSI/MACD calculations, and refactored it into a reproducible Python package.",
    ],
    stack: ["Python", "XGBoost", "LightGBM", "Pandas", "Walk-forward backtesting"],
    panel: {
      tone: "night",
      groups: [
        {
          title: "Maximum drawdown",
          max: 20,
          bars: [
            { label: "Strategy", value: 11.7, text: "−11.7%", main: true },
            { label: "Equal-weight benchmark", value: 17.8, text: "−17.8%" },
          ],
        },
        {
          title: "Annualized return",
          max: 20,
          bars: [
            { label: "Strategy", value: 18.1, text: "18.1%", main: true },
            { label: "Equal-weight benchmark", value: 17.8, text: "17.8%" },
          ],
        },
      ],
      note: "Out-of-sample backtest, 2023–2025, after 10 bps costs.",
    },
  },
];
