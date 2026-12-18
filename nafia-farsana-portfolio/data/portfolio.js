// Edit this file to update the portfolio. All content comes from the resume.
export const profile = {
  name: "Nafia Farsana MP",
  title: "Data Scientist Intern",
  positioning:
    "I turn raw data into dashboards and prediction models that make patterns easy to see and act on.",
  intro:
    "AI and Data Science graduate with a strong interest in data analysis, machine learning and artificial intelligence. I work in Python and SQL, clean and explore data, and build visualizations and models to understand problems and generate meaningful insights.",
  about: [
    "I completed a Diploma in AI & Data Science and have applied it in two hands-on projects: a Power BI dashboard on road accident data and a Random Forest model for used-car price prediction, deployed as a web app.",
    "I am looking for a data science internship where I can keep developing my skills and contribute to data analysis and data science projects.",
  ],
  location: "Kottakkal, Kerala",
  email: "nafinafia757@gmail.com",
  phone: "+91-9446030701",
  github: "https://github.com/nafinafia757-gif",
  linkedin:
    "https://www.linkedin.com/in/nafia-farsana-mp-27688937b?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  resume: "/Nafia_Farsana_MP_Resume.pdf",
};

export const projects = [
  {
    name: "Used Car Price Prediction",
    type: "Machine learning",
    problem: "Estimate the price of a used car from its features.",
    solution:
      "A Random Forest model wrapped in an interactive Streamlit web app for real-time price prediction.",
    contribution: [
      "Preprocessed the data, selected features, and applied scaling and encoding with Pandas and Scikit-learn.",
      "Trained the Random Forest model and saved it with Joblib.",
      "Built the Streamlit interface and deployed it on Streamlit Community Cloud.",
    ],
    outcome: "A deployed app where anyone can enter car details and get a predicted price.",
    tech: ["Python", "Pandas", "Scikit-learn", "Random Forest", "Streamlit", "Joblib"],
    link: { label: "See code on GitHub", href: "https://github.com/nafinafia757-gif" },
  },
  {
    name: "Road Accident Data Analysis",
    type: "Data visualization",
    problem: "Understand accident trends, locations and main causes.",
    solution: "A Power BI dashboard built on cleaned accident data, using KPIs and charts.",
    contribution: [
      "Cleaned and prepared the data in Microsoft Excel.",
      "Designed KPIs and charts to compare locations, causes and times of day.",
    ],
    outcome:
      "Identified high-risk areas and busy accident times, giving a clearer view of road safety issues.",
    tech: ["Power BI", "Microsoft Excel", "KPIs", "Dashboard design"],
    link: { label: "See code on GitHub", href: "https://github.com/nafinafia757-gif" },
  },
];

export const skills = [
  { group: "Programming and data", items: ["Python", "SQL", "Pandas", "NumPy", "Data Cleaning", "EDA"] },
  { group: "Visualization", items: ["Power BI", "Matplotlib", "Seaborn"] },
  { group: "Machine learning", items: ["Regression", "Classification", "Clustering", "Model Evaluation"] },
  { group: "Deep learning", items: ["ANN", "CNN", "RNN", "LSTM"] },
  { group: "NLP", items: ["Text Preprocessing", "Sentiment Analysis"] },
  { group: "Working style", items: ["Analytical Thinking", "Problem Solving", "Attention to Detail", "Communication"] },
];

export const education = [
  { title: "Diploma in AI & Data Science", place: "IQJITA Innovative LLP" },
  { title: "Higher Secondary Education", place: "" },
];

export const certifications = [
  { title: "Data Analytics Job Simulation", issuer: "Deloitte Australia" },
  { title: "Python for Data Analysis", issuer: "Simplilearn" },
  { title: "Introduction to MS Excel", issuer: "Simplilearn" },
];
