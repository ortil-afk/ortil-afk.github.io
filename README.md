# Luis Ortiz — Personal Career Website

Static personal portfolio hosted on GitHub Pages (`ortil-afk.github.io`), built on the HTML5 UP **Massively** visual theme with a modular data-driven architecture and animated scene transitions between tabs.

## Architecture Overview

No build step or package manager is required. All content lives in plain JavaScript data files under `data/`, and the site renders dynamically in the browser (works both on GitHub Pages and when opening `index.html` locally).

```text
├── index.html                 # Unified multi-scene shell (whoami, projects, certs, blog)
├── generic.html               # Compatibility redirect -> index.html#projects
├── elements.html              # Compatibility redirect -> index.html#certs
├── blog.html                  # Compatibility redirect -> index.html#blog
├── data/
│   ├── profile.js             # Name, tagline, bio, skills, resume PDF link, socials, tabs
│   ├── experience.js          # Career roles (2-column Work Experience grid)
│   ├── education.js           # Degrees, academies, and lab platforms (compact vertical stack)
│   ├── projects.js            # GitHub repositories and tooling
│   ├── certifications.js      # Certifications, CTF wins, and career milestones
│   └── blog.js                # CTF write-ups and security articles (with inline reader)
├── assets/
│   ├── css/
│   │   ├── main.css           # Base Massively theme styles
│   │   └── custom.css         # Scene transitions, nav indicator, card layout, filters, lightbox
│   └── js/
│       ├── app.js             # Data renderer, directional scene router, filters, lightbox
│       └── main.js            # Base Massively parallax, intro scroll, mobile nav panel
└── images/                    # Personal photos, certification badges, and artwork
```

## How to Add Career Updates (No HTML Needed)

Each file in `data/` includes a copy-paste template comment at the top.

### 1. Update Your Bio, Skills, or Resume PDF
Open `data/profile.js`:
- Edit `tagline`, `featured.headline`, `featured.summary`, or `featured.skills`.
- To enable a **Download Resume** button, drop your PDF into the repo (for example `assets/Luis_Ortiz_Resume.pdf`) and set `featured.resumePdfUrl` to that path.

### 2. Add a New Job or Role
Open `data/experience.js` and add a new object at the top of `items`:

```js
{
  date: 'January 2024 - Present',
  title: 'Penetration Tester',
  organization: 'Company Name',
  category: 'experience',
  image: 'images/my-new-photo.jpg', // Optional
  imageFit: 'cover',                // 'cover' for photos, 'contain' for logos
  alt: 'Description of photo',
  summary: 'Short overview of the role.',
  highlights: [
    'Key accomplishment or assessment delivered.',
    'Tools, automation, or methodologies led.'
  ],
  tags: ['Penetration Testing', 'Active Directory', 'Python']
}
```

### 3. Add a Degree, Academy, or Lab Platform
Open `data/education.js` and add a new object to `items` (stacked compactly under **Education & Hands-On Training** — e.g., PortSwigger Academy, PentesterLab, Hack The Box, CryptoHack, or new courses).

### 4. Add a New GitHub Project
Open `data/projects.js` and add a new object at the top of `items` with `title`, `url`, `category` (`security`, `automation`, `networking`, or `hardware`), `language`, `summary`, `tags`, and an optional `image`.

### 5. Add a New Certification, CTF Win, or Milestone
Open `data/certifications.js`:
1. Place the badge or photo in `images/`.
2. Add a new object at the top of `items` with `date`, `title`, `issuer`, `category` (`certification`, `ctf`, or `milestone`), `image`, `imageFit` (`'contain'` for certificates so edges are never cropped, `'cover'` for photos), and `verifyUrl` (optional).

### 6. Add a Blog Post or External Write-up Link
Open `data/blog.js` and add a new object at the top of `posts`:
- Set `title`, `url` (the link to your external post on Medium, GitHub, Substack, etc.), `date`, `category` (`'ctf'`, `'appsec'`, or `'article'`), `source`, `summary`, `tags`, and an optional `image`.
- Clicking the entry opens your external post cleanly in a new tab (and inline posts with `slug` + `sections` are also supported if you ever want to host a post directly on the site).

### 7. Adding Your Own Photos Later
Every entry in `data/experience.js`, `data/projects.js`, and `data/certifications.js` supports an optional `image` field:
- Drop your image file into `images/`.
- Set `image: 'images/your-file.jpg'` and `imageFit: 'cover'` (for photos) or `'contain'` (for logos and certificates) on the matching item in `data/*.js`.
- Roles or projects with `image: ''` render cleanly without an image placeholder until you choose to add one.
