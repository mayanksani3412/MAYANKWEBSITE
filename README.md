# Mayank Saini — VLSI Portfolio
<img width="1535" height="692" alt="image" src="https://github.com/user-attachments/assets/e3fb2419-60a5-40a7-91c8-dfd7289c676b" />

A responsive, multi-page portfolio built with plain HTML, CSS, and JavaScript. No build step is required.

## Portfolio Features

- **Home:** Personal introduction, academic statistics, Guide & Mentor section with a Bhagavad Gita verse interpretation, and resume cards.
- **About:** Background and career interests.
- **Education:** Academic journey and a public copy of the sixth-semester result with personal identifiers redacted.
- **Experience:** Professional and practical experience.
- **Skills:** Technical and programming skills.
- **Projects:** Project cards and detail pages, including the Neon Highway game banner.
- **Certificates:** Courses and certifications.
- **Connections:** Professional connections.
- **Roadmap:** Future learning goals.
- **My Resumes:** Two independently viewable and downloadable resume PDFs.
- **Contact:** Contact form with an email-app fallback; server-side delivery is optional.

The shared stylesheet provides the site's compact responsive layout, and the navigation and page interactions use vanilla JavaScript.

## Technologies

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling, animation, and responsive design |
| JavaScript | Navigation and interactive functionality |
| Supabase Edge Functions | Optional server-side contact email delivery |
| Git & GitHub | Version control |

## Project Structure

```text
MAYANKWEBSITE/
├── assets/
│   └── results/
├── backend/
├── css/
│   └── style.css
├── database/
├── js/
├── pages/
│   └── projects/
├── about.html
├── certifications.html
├── contact.html
├── education.html
├── experience.html
├── index.html
├── projects.html
├── roadmap.html
├── skills.html
└── README.md
```

## Run Locally

1. Clone the repository:

   ```bash
   git clone https://github.com/mayanksani3412/MAYANKWEBSITE.git
   ```

2. Open the project folder in Visual Studio Code.
3. Use the Live Server extension to open `index.html`, or run a local static server from the project root:

   ```bash
   python -m http.server 8000
   ```

4. Visit `http://localhost:8000`.

## Contact Backend

The contact form uses the visitor's email app by default. Optional server-side email delivery is implemented in `supabase/functions/contact-message/` and is inactive until a contact endpoint is configured. Keep API keys, service-role keys, passwords, environment files, and private documents out of the public repository. Do not commit unredacted academic records.

## Featured Projects

- [CHIPVERSE](https://github.com/mayanksani3412/CHIPVERSE)
- [Parameterized Verilog adder](https://github.com/mayanksani3412/verilog-full-adder-or-n-bit-adder-verilog)
- [Neon Highway — Car Racing Game](https://github.com/mayanksani3412/Car-Racing-Game)

<p align="center">
  © 2026 Mayank Saini. All Rights Reserved.
</p>
