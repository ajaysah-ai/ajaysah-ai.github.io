# Ajay Sah - Services Website

A light, fast website that shows my services, skills and projects, and lets customers contact me.
Plain HTML, CSS and JavaScript. No build step. No install.

## Folder map
```
index.html                  Home page
api/chat.js                 Priyanka's brain: talks to Groq (keeps your key secret)
knowledge/ajay-knowledge.md EVERYTHING Priyanka knows. Add new facts here.
vercel.json, .env.example   Vercel settings
services/                   One page per service (small files, content comes from data.js)
assets/
  css/style.css             All styles (colours, layout, animation)
  js/data.js                ALL text and settings  <-- edit this most
  js/main.js                Shared: loader, header, footer, search, FAQ, query form
  js/home.js                Home page only: services, skills, GitHub projects
  js/service-page.js        Draws each service page
  js/chatbot.js             Priyanka's chat window
  images/ajay.jpg           Your photo (add this file)
  images/services/*.png     Optional picture for each service
  ajay-sah-cv.pdf           CV download
```

## 1. Add your photo
Save it as `assets/images/ajay.jpg` (square, about 800x800). Without it, the site shows "AS".

## 2. Turn on the query form (free)
1. Go to https://web3forms.com and enter `ajaysah.aieng@outlook.in`.
2. Copy the access key you get by email.
3. Open `assets/js/data.js` and replace `PASTE_YOUR_WEB3FORMS_ACCESS_KEY_HERE`.

## 3. Turn on Priyanka (AI chatbot)
Your website stays on **GitHub Pages** (`ajaysah-ai.github.io`). It cannot keep a secret key, so Priyanka's brain runs on **Vercel** (free) and your website calls it. She uses Groq with `openai/gpt-oss-120b`.
1. Get a key at https://console.groq.com/keys
2. Put all these files in your GitHub repo named `ajaysah-ai.github.io` (this is what keeps your address the same).
3. Go to vercel.com, sign in with GitHub, and import the same repo. Do not change any setting.
4. In Vercel: Settings > Environment Variables > add `GROQ_API_KEY` = your key. Then Deployments > Redeploy.
5. Copy your Vercel address (for example `https://ajaysah-ai-github-io.vercel.app`).
6. Open `assets/js/data.js`, find `CHATBOT`, and set `endpoint` to that address plus `/api/chat`. Commit it.
Your site address does not change. Vercel is only used for Priyanka. Never write the key in any file.

**Teach her new things:** open `knowledge/ajay-knowledge.md`, add plain sentences, commit to GitHub. Vercel updates by itself in about a minute.
You can also add more `.md` or `.txt` files in the `knowledge` folder. Her name and quick questions are in `data.js` > `CHATBOT`.

## 4. Change text, phone, email, links
Open `assets/js/data.js`. Everything is there and has comments.

## 5. Add a new service
1. In `data.js`, copy one item inside `SERVICES` and change the words (use a new `slug`).
2. In `services/`, copy any file, rename it to `<slug>.html`, and change `data-service="..."` to the same slug.
The service appears on the home page, in the footer and in search by itself.

## 6. Projects
Projects load live from `github.com/ajaysah-ai`, newest first. Private repos cannot be shown.
Hide a repo with `hideRepos` in `data.js`.

## 7. Put it online
- **GitHub Pages (your site):** repo name `ajaysah-ai.github.io`, then Settings > Pages > Deploy from branch > main > root.
- **Vercel (Priyanka only):** see step 3. Her function is `api/chat.js`.
Check the LinkedIn link in `data.js` is your exact profile URL.
