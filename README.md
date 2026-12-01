# Mayank Saini — VLSI Portfolio

A responsive, multi-page portfolio built with plain HTML, CSS, and JavaScript. No build step is required.

## 🌐 Portfolio Features

- **Home:** Personal introduction and professional highlights.
- **About Me:** Background and career interests.
- **Education:** Academic journey and qualifications.
- **Skills:** Technical and programming skills.
- **Experience:** Professional and practical experience.
- **Projects:** Academic and personal projects.
- **Certifications:** Courses and certifications.
- **Professional Connections:** Existing friends' profile photos and LinkedIn links.
- **Roadmap:** Future learning goals.
- **Contact:** Contact form and communication options.
- **Resume Library:** Multiple resume versions.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling and responsive design |
| JavaScript | Interactive functionality |
| Supabase Edge Functions | Optional server-side contact email delivery |
| Git & GitHub | Version control and hosting |

## 📂 Project Structure

```text
MAYANKWEBSITE/
│
├── assets/
├── backend/
├── css/
├── database/
├── js/
├── pages/
│   └── projects/
│
├── index.html
├── about.html
├── education.html
├── experience.html
├── skills.html
├── projects.html
├── certifications.html
├── contact.html
├── roadmap.html
│
├── supabase/
│   └── functions/
│
├── README.md
└── .gitignore
```

## 💻 Run Locally

To run this project on your computer:

1. Clone the repository:

```bash
git clone https://github.com/mayanksani3412/MAYANKWEBSITE.git
```

2. Open the project folder:

```bash
cd MAYANKWEBSITE
```

3. Open the folder in Visual Studio Code.

4. Install the Live Server extension.

5. Right-click `index.html` and select **Open with Live Server**.

Your portfolio website will open in your browser.

## ⚙️ Backend Configuration

The contact form opens the visitor's email app by default. Optional server-side email delivery uses the existing Supabase Edge Function under `supabase/functions/contact-message/`; configure `CONTACT_ENDPOINT` in `backend/config.js` only after deploying and securing that function.

**Security Note:** Never upload private API keys, service-role keys, passwords, or other sensitive credentials to GitHub.

The static portfolio has no visitor accounts, authentication flow, or database access from the browser.

## 🎯 My Technical Interests

- VLSI Design and Semiconductor Technology
- Digital Electronics
- Verilog HDL
- RTL Design and Verification
- FPGA and Hardware Design
- Embedded Systems
- Web Development

## 📌 Featured Projects

Explore my other projects:

- [CHIPVERSE](https://github.com/mayanksani3412/CHIPVERSE)
- [Parameterized Verilog adder](https://github.com/mayanksani3412/verilog-full-adder-or-n-bit-adder-verilog)
- [Neon Highway — Car Racing Game](https://github.com/mayanksani3412/Car-Racing-Game)

LinkedIn blocked automated access during preparation, so no additional claims were sourced from it. Project visuals that are not real project screenshots are labeled as illustrations. Planned roadmap items are not presented as completed skills.

## Deploy to Vercel

Import the existing GitHub repository into Vercel and deploy the repository root as a static site. No build command or output directory is required. Assign a stable production domain in **Project Settings → Domains**, and disable **Deployment Protection** for the production deployment if it is enabled. Generate `sitemap.xml` and add its URL to `robots.txt` after the production domain is verified.


<p align="center">
  © 2026 Mayank Saini. All Rights Reserved.
</p>
