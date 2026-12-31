# Vibe Coding Workshop

A follow-along website for a one-hour vibe coding workshop. Students with little or no technical background use it to build their first website and their own project with AI, step by step.

**Live site:** https://YOUR-USERNAME.github.io/YOUR-REPO/

![Nine robots, one for each AI coding tool, standing together](assets/gang.webp)

## Pages

| Page | What it covers |
| --- | --- |
| **Build along** (`index.html`) | 10 steps, ready prompts and skill files |
| **How it works** (`illustration.html`) | How an app works, 9 AI tools, common limits and 3 real incidents |

## What students build

1. **A café website in Lovable.** They work in pairs: one builds without an AI skill, the other builds with one, then they compare the results.
2. **Their own AI skill.** They edit a few simple rules and use them on their website.
3. **Their own project in Lovable or Bolt.** An application that solves a real problem, improves a process or makes a business more efficient, then gets published.

## Features

- Three language views: English + Arabic, English only and Arabic only, with right-to-left layout
- Dark and light themes
- Copy buttons for every prompt and skill link
- Student A and Student B roles that change the prompt to match
- Progress, language, theme and role saved in the browser
- Works on phones, tablets and desktops
- Plain HTML, CSS and JavaScript, with nothing to install or build

## Run it on your computer

Download the repository and open `index.html` in a browser.

Copy buttons work best from a web server. If you have Python, run this in the project folder:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Publish it with GitHub Pages

1. Upload the files so that `index.html` is at the top level of the repository.
2. Open **Settings**, then **Pages**.
3. Choose **Deploy from a branch**, then **main** and **/ (root)**, and save.

## Files

```text
.
├── index.html            Build along page
├── illustration.html     How it works page
├── assets/
│   ├── style.css         Styles for both themes
│   ├── app.js            Language, theme, roles, progress and copy buttons
│   ├── fonts/            Montserrat and Alexandria
│   └── *.webp            Group picture and robot portraits
└── skills/
    ├── cafe-style.zip    Example skill, ready to upload
    └── cafe-style/
        └── SKILL.md      The same skill as text
```

## Credits

- AI skills linked from the site: [frontend-design](https://github.com/anthropics/skills/tree/main/skills/frontend-design) by Anthropic and [web-design-guidelines](https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines) by Vercel
- Fonts: [Montserrat](https://fonts.google.com/specimen/Montserrat) and [Alexandria](https://fonts.google.com/specimen/Alexandria)
- Product names belong to their owners. This workshop is not affiliated with them.

## Author

**Mohamed Hany Elshazly**, full-stack developer from Cairo

[Connect on LinkedIn](https://www.linkedin.com/in/mohamedelshazly-dev)
