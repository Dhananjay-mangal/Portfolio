# Dhananjay Mangal — Portfolio

A modern, responsive developer portfolio built with **React**, **Vite**, **Tailwind CSS**, and **Material UI** to showcase full-stack engineering projects, technical skills, competitive programming profiles, education, and contact information.

- **Live Portfolio:** [dhananjay-mangal-portfolio.vercel.app](https://dhananjay-mangal-portfolio.vercel.app/)
- **Resume:** [Google Drive Folder](https://drive.google.com/drive/folders/161t-N7Z9grD4Xjtgpa8wPfSFvVhEv-XG?usp=sharing)

---

## Features

- **Home & Hero Section**: Animated role typing effect (`react-type-animation`), concise bio, direct Contact anchor, and updated Resume link.
- **About Me Section**: Concise overview covering IIIT Kota B.Tech CSE background, full-stack & backend focus, and GPA.
- **Skills Section**: Continuous multi-row CSS marquee displaying programming languages, web technologies, databases, and developer tools.
- **Projects Section**: Responsive equal-sized project cards ordered by priority, with tech-stack icons, GitHub links, and live deployment links.
- **Developer & Coding Profiles Section**: Direct profile cards placed after Projects for GitHub, LinkedIn, LeetCode, Codeforces, and CodeChef.
- **Education Timeline**: Interactive vertical timeline (`react-vertical-timeline-component`) detailing academic milestones.
- **Contact Form**: Integrated with **EmailJS** (`@emailjs/browser`) with client-side validation and Material UI Snackbar notifications.
- **Smooth Animations**: Scroll-triggered animations with **AOS** and vector animations with **Lottie**.

---

## Tech Stack

- **Frontend:** React 18, Vite, Tailwind CSS, Material UI (`@mui/material`, `@mui/icons-material`, `@mui/lab`)
- **Animations & UI:** AOS, Lottie (`lottie-react`), Framer Motion, React Icons, React Type Animation, React Loader Spinner, React Vertical Timeline Component
- **Contact & Utilities:** `@emailjs/browser`

---

## Project Structure

```text
Portfolio/
├── public/
│   ├── edu/                 # Education institution logos
│   ├── skillsicon/          # Skill & technology icon assets
│   ├── icons.css            # Social icon hover styles
│   ├── project.css          # Equal-height project card & animated border styles
│   └── styles.css           # Skills marquee animation styles
├── src/
│   ├── assets/
│   │   ├── project/         # Project preview screenshots
│   │   └── constant.js      # Prioritized project data & tech stacks
│   ├── components/
│   │   ├── Hero.jsx         # Hero banner, bio, CTA & resume link
│   │   ├── Icons.jsx        # Footer social icons
│   │   ├── Loader.jsx       # Initial loading spinner
│   │   ├── Navbar.jsx       # Fixed responsive navigation bar
│   │   ├── ProjectCard.jsx  # Uniform project card component
│   │   └── Timeline.jsx     # Education timeline component
│   ├── sections/
│   │   ├── About.jsx          # Concise About Me section
│   │   ├── CodingProfiles.jsx # Developer & coding profile links
│   │   ├── Contact.jsx        # EmailJS contact form & toast alerts
│   │   ├── Education.jsx      # Education section wrapper
│   │   ├── Footer.jsx         # Footer section
│   │   ├── Home.jsx           # Home section wrapper
│   │   ├── Projects.jsx       # Equal-sized project grid section
│   │   └── Skills.jsx         # Animated skills marquee section
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

---

## Getting Started

### Prerequisites

- **Node.js** (v18+ recommended)
- **npm**

### Installation & Local Development

1. Clone the repository:
   ```bash
   git clone https://github.com/Dhananjay-mangal/Portfolio.git
   cd Portfolio
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Build for production:
   ```bash
   npm run build
   ```

5. Preview the production build locally:
   ```bash
   npm run preview
   ```

6. Run ESLint:
   ```bash
   npm run lint
   ```

---

## Customization

- **Projects:** Edit `src/assets/constant.js` to add, reorder, or update project entries, tech stack icons, GitHub repositories, and live URLs.
- **Bio, Resume & Coding Profiles:** Update `src/components/Hero.jsx` and `src/sections/About.jsx`.
- **Contact Form:** Update EmailJS `serviceId`, `templateId`, and `publicKey` in `src/sections/Contact.jsx`.

---

## Profiles

- **GitHub:** [github.com/Dhananjay-mangal](https://github.com/Dhananjay-mangal)
- **LinkedIn:** [linkedin.com/in/dhananjay-mangal-857a75325](https://www.linkedin.com/in/dhananjay-mangal-857a75325/)
- **LeetCode:** [leetcode.com/u/Dhananjay_coder](https://leetcode.com/u/Dhananjay_coder/)
- **Codeforces:** [codeforces.com/profile/dhananjaymangalkrl](https://codeforces.com/profile/dhananjaymangalkrl)
- **CodeChef:** [codechef.com/users/witty_otter_85](https://www.codechef.com/users/witty_otter_85)
