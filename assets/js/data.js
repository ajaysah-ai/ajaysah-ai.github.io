/* ==========================================================================
   data.js  -  ALL the text and settings of the website live in this file.
   To change a title, a phone number, a service or an FAQ, edit it HERE.
   No other file needs to change for normal text updates.
   ========================================================================== */

window.SITE_DATA = {

  /* ---------- 1. Basic settings ---------- */
  SITE: {
    name: "Ajay Sah",
    role: "Junior AI Engineer | Generative AI & Agentic AI | Python Developer",
    phone: "+91 8969594358",
    whatsappNumber: "918969594358",   // country code + number, no "+" and no spaces
    email: "ajaysah.aieng@outlook.in",
    location: "Jamshedpur, Jharkhand, India",
    githubUser: "ajaysah-ai",         // used to load your repos automatically
    hideForkedRepos: true,            // true = do not show forked repos
    hideRepos: [],                    // repo names you do not want to show, e.g. ["old-test"]
    cvFile: "assets/ajay-sah-cv.pdf",
    photo: "assets/images/ajay.jpg",  // put your photo here (see README)
    // Query form: get a free key at https://web3forms.com (use your email) and paste it here.
    web3formsKey: "PASTE_YOUR_WEB3FORMS_ACCESS_KEY_HERE",
    social: {
      linkedin: "https://www.linkedin.com/in/ajaysah-ai",
      github: "https://github.com/ajaysah-ai",
      x: "https://x.com/ajaysah_ai"
    }
  },

  /* ---------- 2. About text ---------- */
  ABOUT: [
    "Hello, my name is Ajay Sah. I am 22 years old.",
    "I want to learn more and make my skills better. I love to solve real-world problems with my skills.",
    "My current goal is to learn new things that help me explore Artificial General Intelligence."
  ],
  OPEN_TO: "Open to relocation: Delhi NCR, Gurgaon, Pune, Chennai, Kolkata",

  EDUCATION: [
    { title: "Bachelor of Computer Applications (BCA)", place: "Indira Gandhi National Open University (IGNOU)", year: "2023 - 2026" },
    { title: "Intermediate in Commerce (I.Com)", place: "Abdul Bari Memorial College, Jamshedpur", year: "2022" },
    { title: "Matriculation", place: "Adivasi +2 High School, Jamshedpur", year: "2020" }
  ],

  CERTIFICATES: [
    { title: "Understanding Agentic AI", by: "agentacademy.ai | Digital Workforce Services Plc", date: "July 2026" },
    { title: "Make Agentic AI Work for You", by: "IBM SkillsBuild | IBM", date: "July 2026" }
  ],

  /* ---------- 3. Services ----------
     color: orange | blue | green | yellow | mix
     Each service becomes its own page: services/<slug>.html
     To add a new service: add an item here, then copy any file in /services
     and change the data-service value inside it. */
  SERVICES: [
    {
      slug: "digital-work-automation",
      title: "Digital Work Automation",
      icon: "⚙️",
      color: "orange",
      tagline: "Let software do your repeat work.",
      short: "I turn slow, boring computer tasks into automatic workflows, so your team saves hours every week.",
      intro: "Do you copy data between sheets, send the same emails, or fill the same forms every day? I build tools that do this work for you, without mistakes and without breaks.",
      features: [
        { t: "Spreadsheet and data work", d: "Clean, merge and update Excel, CSV and Google Sheets data automatically." },
        { t: "Auto reports and PDFs", d: "Make daily or weekly reports and send them to the right people on time." },
        { t: "Browser task automation", d: "Log in to websites, fill forms, download files and collect data with Playwright." },
        { t: "Desktop app automation", d: "Control Windows software that has no API, using PyAutoGUI and pywinauto." },
        { t: "Read documents and images", d: "Pull text and numbers out of scans, PDFs and screenshots with OCR." },
        { t: "Connect your apps", d: "Link your tools through APIs so data moves by itself." }
      ],
      tools: ["Python", "Playwright", "PyAutoGUI", "pywinauto", "OpenCV", "pytesseract", "FastAPI", "Docker"],
      goodFor: ["Offices with daily data entry", "Teams that make many reports", "Shops and institutes with old software", "Anyone who repeats the same task all day"],
      faqs: [
        { q: "Which tasks can be automated?", a: "Any task that follows clear steps on a computer. If you can explain the steps to a person, I can usually teach a program to do them." },
        { q: "Will it work with my old software?", a: "Most of the time, yes. If the software has no API, I can control it like a user would, with clicks and typing." },
        { q: "Is my data safe?", a: "Yes. I keep passwords encrypted, give only the access that is needed, and add approval steps for risky actions." }
      ]
    },
    {
      slug: "agentic-ai-integration",
      title: "Agentic AI Integration",
      icon: "🤖",
      color: "blue",
      tagline: "AI agents that plan, act and ask before big steps.",
      short: "I add AI agents to your business tools. They plan the work, use your apps, and wait for your approval on important actions.",
      intro: "An AI agent is more than a chatbot. It can decide the next step, use tools and finish a task. I build agents that stay under your control.",
      features: [
        { t: "Multi-agent workflows", d: "Planner, worker and reviewer agents that work together using LangGraph." },
        { t: "Tool calling", d: "Agents that use your apps, files, databases and APIs to finish real tasks." },
        { t: "Custom MCP servers", d: "Share your tools with any AI model in a clean, reusable way." },
        { t: "Human approval steps", d: "The agent stops and asks you before sensitive actions." },
        { t: "RAG on your documents", d: "Agents that find answers inside your own files with hybrid search." },
        { t: "Safe and recoverable", d: "Secure logins, saved progress and crash recovery for long tasks." }
      ],
      tools: ["LangGraph", "LangChain", "MCP", "FastAPI", "Groq API", "Google AI API", "PostgreSQL + pgvector", "Qdrant", "RAGAS"],
      goodFor: ["Teams with many manual steps", "Products that need an AI assistant", "Companies that want AI with human control", "Startups testing agent ideas"],
      faqs: [
        { q: "What is the difference between a chatbot and an agent?", a: "A chatbot answers questions. An agent also takes actions, like reading files, calling APIs and updating records, one step after another." },
        { q: "Can the agent act without asking me?", a: "Only if you want that. I usually add approval points for actions that change or delete things." },
        { q: "Do you have an example?", a: "Yes. My GitHub Automation Agent plans tasks, uses a custom MCP server, asks for human approval and recovers from crashes. See it in my projects." }
      ]
    },
    {
      slug: "website-application-building",
      title: "Website & Application Building",
      icon: "🌐",
      color: "green",
      tagline: "Fast, clean websites and apps that work on every screen.",
      short: "I build websites, web apps, dashboards and Android apps, with a secure backend and a clean design.",
      intro: "From a simple business website to a full app with login, dashboard and database, I build the front end and the back end, and I help you put it online.",
      features: [
        { t: "Business websites", d: "Clear, fast pages that look good on phone and computer." },
        { t: "Web applications", d: "Apps with login, roles, forms and dashboards using React and FastAPI." },
        { t: "Admin panels", d: "Tools to manage users, data, reports and access in one place." },
        { t: "Android apps", d: "Mobile apps built with Kotlin that connect to your backend." },
        { t: "Secure backend", d: "JWT login, password hashing, encryption and a PostgreSQL database." },
        { t: "Deployment", d: "Docker, Vercel and Hugging Face Spaces, so your app is live and ready." }
      ],
      tools: ["React", "Redux Toolkit", "JavaScript", "HTML5", "CSS3", "FastAPI", "PostgreSQL", "MySQL", "Firebase", "Kotlin", "Docker", "Vercel"],
      goodFor: ["Small shops and local businesses", "Startups that need a first product", "Teams that need an internal tool", "Agencies that need a build partner"],
      faqs: [
        { q: "Can you build both the website and the backend?", a: "Yes. I build the front end with React or plain HTML, CSS and JavaScript, and the back end with Python and FastAPI." },
        { q: "Will the site work on mobile?", a: "Yes. Every site is made to fit small screens first." },
        { q: "Can you also host it?", a: "I can set up hosting on Vercel, Hugging Face Spaces or Docker, and explain how to manage it." }
      ]
    },
    {
      slug: "custom-ai-mvp-building",
      title: "Custom AI MVP Building",
      icon: "🚀",
      color: "yellow",
      tagline: "Turn your idea into a working first version.",
      short: "Have an AI product idea? I help you build a small, working first version (MVP) that real people can try.",
      intro: "A good MVP is small, real and useful. We pick the one problem that matters, build only what is needed, and test it with real users.",
      features: [
        { t: "Idea to plan", d: "We talk about the problem, the user and the smallest version that is worth building." },
        { t: "Working prototype", d: "A real app you can click, test and show to customers or investors." },
        { t: "AI features", d: "LLM, RAG, agents or machine learning only where they truly help." },
        { t: "Full stack in one place", d: "Front end, back end, database and AI, all built by one person." },
        { t: "Test with users", d: "Quick changes after real feedback, so you do not waste time." },
        { t: "Room to grow", d: "A clean code base that can become a full product later." }
      ],
      tools: ["Python", "FastAPI", "React", "LangGraph", "PostgreSQL", "Redis", "Docker", "Hugging Face", "PyTorch", "Scikit-learn"],
      goodFor: ["First-time founders", "Students with a startup idea", "Small businesses that want a new AI tool", "Hackathon and demo projects"],
      faqs: [
        { q: "What is an MVP?", a: "MVP means minimum viable product. It is the smallest version of your idea that still solves one real problem." },
        { q: "How long does an MVP take?", a: "It depends on the idea. After we talk, I will give you a clear plan and a time estimate before we start." },
        { q: "What if my idea is not clear yet?", a: "That is fine. We start with a short talk, find the real problem, and shape the idea together." }
      ]
    },
    {
      slug: "ai-chatbots",
      title: "AI Chatbots",
      icon: "💬",
      color: "mix",
      tagline: "Chatbots that answer from your own information.",
      short: "I build chatbots that know your business, answer customers clearly, and pass hard questions to a human.",
      intro: "A good chatbot does not guess. It reads your documents, finds the right answer and shows it in simple words, any time of the day.",
      features: [
        { t: "Answers from your documents", d: "RAG chatbots that use your PDFs, FAQs and product data." },
        { t: "Website chat widget", d: "A chat box on your website that fits your colours and brand." },
        { t: "Lead capture", d: "Ask for name and phone, then save the lead for your team." },
        { t: "Hand-off to a human", d: "When the bot is not sure, it sends the chat to you." },
        { t: "Good answer quality", d: "Hybrid search and RAGAS tests to keep answers correct." },
        { t: "Easy to update", d: "Add new documents and the bot learns them, no coding needed." }
      ],
      tools: ["Python", "LangChain", "RAG", "BM25 + TF-IDF", "FAISS", "Qdrant", "Groq API", "FastAPI", "React", "Hugging Face Spaces"],
      goodFor: ["Shops with many customer questions", "Schools and institutes", "Service businesses", "Support teams with long FAQ lists"],
      faqs: [
        { q: "Can the chatbot use my own documents?", a: "Yes. I load your files and the bot answers from them. It can also say when it does not know." },
        { q: "Can it speak Hindi and English?", a: "Yes. I can set up the bot to answer in Hindi, English, or both." },
        { q: "Where will the chatbot live?", a: "On your website, in a web app, or as a separate page. I can set up any of these." }
      ]
    }
  ],

  /* ---------- 4. Skills (from the latest resume) ---------- */
  SKILLS: [
    { group: "Languages", items: ["Python", "SQL", "JavaScript"] },
    { group: "Generative AI & LLMs", items: ["LLM Applications", "Prompt Engineering", "RAG", "Hybrid Search (BM25, TF-IDF, RRF)", "RAGAS", "LangChain", "LangGraph", "Model Context Protocol (MCP)", "Hugging Face", "Groq API", "Google AI API"] },
    { group: "Agentic AI & Automation", items: ["AI Agents", "Multi-Agent Systems", "Tool Calling", "Workflow Orchestration", "Human-in-the-Loop", "Playwright", "PyAutoGUI", "pywinauto", "OpenCV", "pytesseract", "mss"] },
    { group: "Machine Learning & Deep Learning", items: ["PyTorch", "TensorFlow", "Scikit-learn", "NumPy", "Pandas", "Transformer Architecture", "EDA", "Feature Engineering", "Regression", "Classification", "Clustering", "Hyperparameter Tuning", "Model Evaluation"] },
    { group: "Backend & APIs", items: ["FastAPI", "REST APIs", "Backend Development", "API Integration", "JWT Authentication", "bcrypt", "Fernet Encryption"] },
    { group: "Databases & Vector Stores", items: ["PostgreSQL (pgvector)", "MySQL", "FAISS", "Qdrant", "Redis"] },
    { group: "Frontend", items: ["React", "Redux Toolkit", "JavaScript", "HTML5", "CSS3"] },
    { group: "DevOps & Tools", items: ["Docker", "Docker Compose", "Git", "GitHub", "Linux", "Vercel", "Hugging Face Spaces"] }
  ],

  /* ---------- 5. How I work (this is a real sequence) ---------- */
  STEPS: [
    { t: "Talk", d: "You tell me the problem. I ask simple questions and listen." },
    { t: "Plan", d: "I write a clear plan: what I will build, what it needs and how long it takes." },
    { t: "Build", d: "I build in small parts and show you progress, so there are no surprises." },
    { t: "Test", d: "We test with real data and real users, and fix what is not good." },
    { t: "Launch and support", d: "I put it online, explain how to use it, and stay available for help." }
  ],

  /* ---------- 6. General FAQ ---------- */
  FAQS: [
    { q: "How do I start working with you?", a: "Send me a message on WhatsApp, by email or with the query form. Tell me your problem in simple words and I will reply." },
    { q: "How much does it cost?", a: "Every project is different. Contact me for a quote after we talk about what you need." },
    { q: "Do you work with small businesses and startups?", a: "Yes. I work with small businesses, startups, agencies and individuals." },
    { q: "Do you work remotely?", a: "Yes. I work online with clients from anywhere. I am based in Jamshedpur, India." },
    { q: "Which languages do you speak?", a: "English and Hindi." },
    { q: "Who owns the code and the product?", a: "You do. We agree on this before the work starts." }
  ],

  /* ---------- 7. Chatbot "Priyanka" ----------
     What she knows is written in  /knowledge/ajay-knowledge.md  (edit that file).
     The secret Groq key is NOT here. It is a Vercel setting (see README). */
  CHATBOT: {
    name: "Priyanka",
    subtitle: "Ajay's AI assistant",
    // Your website stays on GitHub Pages. Priyanka's brain runs on Vercel.
    // After you deploy on Vercel, paste its address here, e.g. https://ajaysah-ai.vercel.app/api/chat
    endpoint: "https://PASTE-YOUR-VERCEL-URL.vercel.app/api/chat",
    placeholder: "Ask about Ajay's work...",
    greeting: "Hi! I am Priyanka, Ajay's AI assistant. I can tell you about his services, skills and projects. What would you like to know?",
    suggestions: ["What services does Ajay offer?", "What are his skills?", "Tell me about his projects", "How can I contact him?"]
  },
};
