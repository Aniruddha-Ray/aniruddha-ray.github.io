// Each group holds [label, skills] rows. Leave the label empty for a single plain row.
export const skills = [
  { group: "Machine learning", rows: [
    ["Classical ML", "Scikit-learn, XGBoost, LightGBM, SVM, ensembles, feature engineering, time-series modeling, walk-forward validation"],
    ["Deep learning", "PyTorch, TensorFlow, Keras, CNNs, LSTMs, Transformers, Vision Transformers"],
    ["Applied", "Medical image segmentation (nnU-Net v2, UNETR), audio deepfake detection (WavLM)"],
  ] },
  { group: "AI engineering", rows: [
    ["LLM systems", "LLMs, LangGraph, agentic AI, multi-agent systems, RAG, FAISS vector search, prompt engineering, Groq API"],
    ["Model engineering", "Fine-tuning (WavLM), real-time inference, model evaluation, explainability (SHAP)"],
    ["MLOps", "Docker (CPU/GPU), GitHub Actions CI/CD, Prometheus, Grafana, Oracle Cloud Infrastructure"],
    ["Familiar with", "LLM fine-tuning, LLM caching, guardrails, agent harnesses"],
  ] },
  { group: "Data science", rows: [
    ["Analysis", "Pandas, NumPy, EDA, statistical analysis, hypothesis testing, bootstrap confidence intervals"],
    ["Data pipelines", "ETL, data cleaning, stream processing (Pathway)"],
    ["Visualization", "Matplotlib, Seaborn, Power BI"],
  ] },
  { group: "Full-stack development", rows: [
    ["Backend", "FastAPI, REST APIs, WebSockets, Apache Kafka"],
    ["Databases", "PostgreSQL, MySQL, SQLite"],
    ["Web UI", "Streamlit, Panel, Bokeh"],
    ["Familiar with", "System design"],
  ] },
  { group: "Programming", rows: [
    ["Languages", "Python, C++, C, SQL"],
    ["Tools", "Git, GitHub, Linux, Pytest, Jupyter"],
  ] },
  { group: "Core computer science", rows: [
    ["", "Data structures and algorithms, OOP, DBMS, computer architecture, software engineering"],
  ] },
];
