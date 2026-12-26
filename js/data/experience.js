// Newest first. Optional: badge (yellow label), more (link to another section).
export const experience = [
  {
    org: "Neurologic AI",
    role: "AI engineer intern",
    when: "Jan 2027 – Mar 2027",
    where: "Bangalore, India",
    badge: "Incoming",
    points: ["Will work on full-stack development, distributed systems, API design and agentic AI development."],
  },
  {
    org: "IIT Bhubaneswar, VISMA Lab",
    role: "Winter research intern, multimodal medical AI",
    when: "Dec 2026 – Present",
    where: "Bhubaneswar, India",
    points: [
      "Researching boundary-aware multimodal deep learning to stratify malignancy risk in early-stage (I/II) ovarian tumors from ultrasound, CT and clinical-tabular data.",
      "Exploring tumor segmentation and boundary-aware features that capture shape, texture and radiomics despite ultrasound speckle noise and unclear tumor edges.",
      "Investigating how to fuse imaging representations with clinical attributes for benign-versus-malignant classification and early risk prediction.",
    ],
  },
  {
    org: "IIT (ISM) Dhanbad",
    role: "Summer research intern, Mathematics & Computing",
    when: "May 2026 – Jul 2026",
    where: "Dhanbad, India",
    points: [
      "Researched atlas-guided deep learning with anatomical priors and Vision Transformers for MRI and CT segmentation.",
      "Benchmarked UNETR and UNet3D on abdominal CT, reaching 0.65 validation Dice across 12 organs.",
      "Built a 3D CT pipeline for 12 abdominal organs: an nnU-Net v2 base model, organ-specific crop refiners, atlas-based organ recovery and learned decision gates.",
      "Worked in Python with PyTorch, nnU-Net v2, SimpleITK, scikit-learn and image registration.",
    ],
    more: { label: "What came out of it: guarded refinement", url: "#research" },
  },
  {
    org: "IDEAS Technology Innovation Hub, Indian Statistical Institute",
    role: "Summer intern, data science",
    when: "May 2026 – Aug 2026",
    where: "Kolkata, India (hybrid)",
    points: [
      "Trained intensively in statistics, machine learning, deep learning, computer vision, LLMs, agentic AI and cloud computing.",
      "Designed an adaptive multi-agent pipeline for automated ML experimentation, graded Excellent (22/30).",
      "Covered preprocessing, feature engineering, model development, evaluation, workflow automation and deployment under faculty mentorship.",
    ],
    more: { label: "See the multi-agent pipeline", url: "#multi-agent-pipeline" },
  },
  {
    org: "Bluestock™",
    role: "Data analyst intern",
    when: "May 2026 – Jul 2026",
    where: "Pune, India (remote)",
    points: [
      "Developed an end-to-end analytics platform for Nifty 100 companies: ETL pipelines, a SQLite database, a financial ratio engine, a stock screener and peer comparison.",
      "Built its Streamlit dashboard, valuation engine, NLP-based pros and cons generator, PDF reports and FastAPI backend with Python, SQL, Pandas and ReportLab.",
    ],
  },
];
