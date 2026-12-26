// Edit this file to update the site. Anything left as '' or [] is simply not shown.

export const links = {
  email: 'psheth8@stevens.edu',
  linkedin: 'https://www.linkedin.com/in/prathamsheth3011',
  github: '',     // 'https://github.com/...'
  resume: '',     // 'resume.pdf' (put the file next to index.html)
};

// Each project can also have: image: 'images/name.jpg', alt: 'What the picture shows',
// code: 'link to the GitHub repository', demo: 'link to a live version'
export const projects = [
  {
    title: 'Company Policy RAG Assistant',
    demo: 'projects/company-policy-rag-assistant.html',
    image: 'images/company-policy-rag-assistant.jpg',
    alt: 'The assistant answering a question about calling in sick, with the policy section it used',
    summary: 'An AI assistant that answers staff questions from company policies and shows the section each answer came from. Built for a made-up pharmacy.',
    points: [
      'Understands typos, slang and follow-up questions.',
      'Checks each answer: it can only cite policy sections it was given, and unsupported numbers are replaced with the policy text.',
      'Says when a person has to decide, such as a raise, instead of guessing.',
    ],
    stats: [['161/162', 'test questions, written for this project, got the right policy or type of response'], ['67', 'sample policy sections it can search']],
  },
  {
    title: 'Multi League Football Prediction Model',
    demo: 'projects/multi-league-football-prediction-model.html',
    image: 'images/multi-league-football-prediction-model.png',
    alt: 'The match predictor, with league tabs and home and away team menus',
    summary: 'A Dixon-Coles Poisson goals model that predicts match results and goal totals for the Premier League, La Liga, Bundesliga, Serie A and Champions League.',
    points: [
      'Refit monthly and tested only on matches it had not seen.',
      'Beat the most-common-result baseline in all five competitions, by about 5 to 14 points.',
      'Found and removed data leakage in an earlier version, then added a human-in-the-loop layer for context the model can\'t see.',
    ],
    stats: [['53%', 'of results called correctly across five competitions, against a 44% baseline'], ['2,489', 'unseen matches in the test']],
  },
  {
    title: 'Hawaii Airbnb Pricing & Revenue Optimization',
    demo: 'projects/hawaii-airbnb-pricing-revenue-optimization.html',
    image: 'images/hawaii-airbnb-pricing-revenue-optimization.png',
    alt: 'The pricing tool recommending a nightly price for a home in Maui',
    summary: 'A gradient boosting model that estimates nightly Airbnb prices, inside an interactive tool for testing pricing decisions. It began as a group project at Stevens and was later rebuilt with a trained model.',
    points: [
      'Split training and test data by host, so the scores are not inflated by listings from the same owner.',
      'Beat a baseline built from island and room type.',
      'Built a pricing tool that runs the trained model, with a price elasticity simulator and a revenue heatmap.',
    ],
    stats: [['0.70', 'R\u00b2 on hosts held out of training'], ['34,730', 'Hawaii listings'], ['21%', 'median price error, approximately']],
  },
  {
    title: 'StageView 3D',
    demo: 'projects/stageview-3d.html',
    image: 'images/stageview-3d/11-pit.jpg',
    alt: 'The view from the VIP Pit during the show, with the price and view details for that spot',
    summary: 'A 3D concert ticketing demo that lets you see the stage from a seat before you pay for it. Set in a made-up stadium.',
    points: [
      'Sit or stand in any place, look around, and compare two or three views side by side.',
      'Recommends seats for a budget and gives the reason for each one, with fees included.',
      'Works out how much of the performer and screens you can see, and names what is in the way.',
    ],
    stats: [['43,320', 'places to see the stage from'], ['6', 'ticket areas, each with its own prices']],
  },
];

export const jobs = [
  {
    role: 'Teaching Assistant', place: 'Stevens Institute of Technology, Hoboken', dates: 'Sep 2025 \u2013 Dec 2026',
    points: ['Independently taught 150+ undergraduates across five recitation sections, covering Excel, Tableau, Power BI and DAX from the ground up.',
      'Used real-world datasets to teach students to build dashboards.', 'Created and graded exams and assignments, with one-on-one feedback.'],
  },
  {
    role: 'Student Outreach Team Member', place: 'Stevens Institute of Technology, Hoboken', dates: 'Feb 2026 \u2013 May 2026',
    points: ['Founding member of the business school\'s yielding team. Called 600+ admitted students across 8+ countries.',
      'Primary contact for the Business Analytics and AI program.'],
  },
  {
    role: 'Business Analyst Intern', place: 'Jay Shyam Spices, Mumbai', dates: 'Jan 2025 \u2013 Jun 2025',
    points: ['Analyzed company sales data to show how much revenue depended on a few large clients, and recommended ways to keep them.',
      'Managed the company\'s databases in SQL, including its sales data.', 'Built reports and interactive dashboards in Excel and Power BI, and presented insights in team meetings.'],
  },
];
