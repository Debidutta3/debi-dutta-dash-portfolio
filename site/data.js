/*
  PORTFOLIO CONTENT
  Edit this file to update your profile links, certificates, projects, and skill groups.
  Keep URLs inside quotes. No build tools are required for this static website.
*/
window.PORTFOLIO_DATA = {
  profile: {
    name: 'Debi Dutta Dash',
    role: 'AI / ML Engineer',
    email: 'debidattadash2002@gmail.com',
    github: 'https://github.com/Debidutta3',
    linkedin: 'https://www.linkedin.com/in/debi-dutta-dash-5a4512273',
    publication: 'https://ieeexplore.ieee.org/document/11478989',
    education: {
      degree: 'B.Tech, Information Technology',
      institution: 'Institute of Technical Education and Research (ITER)',
      location: 'Bhubaneswar, India',
      dates: '2022 — 2026'
    }
  },
  certificates: [
    {
      name: 'Samsung PRISM Internship Certificate',
      issuer: 'Samsung R&D',
      url: 'https://drive.google.com/file/d/1qGTezJbuiIaWqqkZIvb3eaGQTH5ksPSJ/view?usp=drive_link'
    },
    {
      name: 'The Ultimate Job-Ready Data Science Course',
      issuer: 'CodeWithHarry',
      url: 'https://drive.google.com/file/d/1FkaQaja4r9R6lOZPbVBinEyihq7cGwsS/view?usp=sharing'
    }
  ],
  skillGroups: [
    { title: 'PROGRAMMING & QUERYING', items: ['Python', 'SQL'] },
    { title: 'MACHINE LEARNING & NLP', items: ['scikit-learn', 'TensorFlow', 'RAG', 'LLMs', 'Llama', 'Ollama', 'Whisper', 'Conformer'] },
    { title: 'DATA & PIPELINES', items: ['Pandas', 'NumPy', 'PySpark', 'Apache Airflow', 'Docker', 'SQLAlchemy', 'ChromaDB'] },
    { title: 'DEVELOPMENT ENVIRONMENTS', items: ['VS Code', 'PyCharm', 'Google Colab', 'Jupyter Notebook', 'Linux'] }
  ],
  projects: [
    {
      id: 'rag-teaching-assistant', number: '01', title: 'RAG-Based AI Teaching Assistant', kind: 'Applied AI', category: 'ai', status: 'Repository available',
      summary: 'A searchable knowledge layer for lecture audio and video, designed to answer questions with the lecture material as context.',
      approach: 'Lecture media is transcribed with Whisper, split into overlapping text chunks, embedded with BGE-M3 and stored in ChromaDB. At query time, the system retrieves the top five semantic matches and grounds a locally hosted Llama 3.1 8B model through Ollama.',
      stack: ['Python', 'Whisper', 'BGE-M3', 'ChromaDB', 'Ollama', 'Llama 3.1 8B'], metric: 'TOP 5', metricLabel: 'semantic retrieval',
      repo: 'https://github.com/Debidutta3/RAG-Based-AI-Teaching-Assistant', demo: '', note: ''
    },
    {
      id: 'disease-prediction', number: '02', title: 'Disease Prediction ML App', kind: 'Machine Learning', category: 'ml', status: 'Live application',
      summary: 'An end-to-end classification app that turns user-provided symptoms into ranked predictions with confidence scores.',
      approach: 'A Random Forest classifier is used across 35 disease classes. The workflow covers preprocessing, feature encoding, model training and evaluation, with a Streamlit interface returning the top three predictions.',
      stack: ['Python', 'scikit-learn', 'Random Forest', 'Pandas', 'Streamlit'], metric: '95%', metricLabel: 'reported model accuracy',
      repo: 'https://github.com/Debidutta3/disease-prediction-ml', demo: 'https://disease-prediction-ml-b3pdqhkcdrjcylgpfgzdxo.streamlit.app/',
      note: 'Educational machine-learning demonstration; not a medical diagnostic tool.'
    },
    {
      id: 'conformer-lid', number: '03', title: 'Multilingual Language Identification', kind: 'Research · Samsung R&D', category: 'research', status: 'Private research project',
      summary: 'A Conformer-based language identification model developed as part of multilingual speech research at Samsung PRISM.',
      approach: 'Built and trained on hybrid real and synthetic datasets. Data balancing and preprocessing were used to improve generalization when evaluating unseen languages. The internship also involved multilingual TTS work for English, Hindi and Mandarin Chinese.',
      stack: ['Python', 'Conformer', 'Speech Processing', 'Synthetic Data'], metric: '97.2%', metricLabel: 'reported LID accuracy',
      repo: '', demo: '', note: 'Source code is not publicly available. The related research publication is linked in the Publications section.'
    }
  ]
};
