# Medora — Modern Healthcare & Medical Center Website

A clean, modern, and responsive healthcare landing page built with semantic HTML5, pure CSS3, and vanilla JavaScript. Designed for medical clinics, hospitals, and healthcare providers to present departments, medical staff, blog articles, and appointment booking with a calm, trustworthy visual identity.

<p align="center">
  <img src="imgs/carousel-1.jpg" alt="Medora Healthcare Website Preview" width="100%">
</p>

## ✨ Features

- **Clean Medical Brand Identity** — Calming blue (`#3b82f6`) and deep slate (`#0f172a`) color palette tailored for healthcare trust and clarity.
- **Interactive Navigation & Dropdown** — Smooth multi-level dropdown menu for internal pages (Blog, Doctors, Features, Testimonials) and quick appointment CTA.
- **Responsive Mobile Drawer** — Smooth height-animated burger menu for seamless browsing on tablets and mobile devices (`< 992px`).
- **Custom CSS Reset & Utility Framework** — Modular architecture combining `reset.css` and a custom `framework.css` for rapid layout, spacing, and component styling.
- **Vanilla JavaScript Interactivity** — Lightweight, dependency-free DOM manipulation for dropdown toggles and mobile navigation.
- **Font Awesome 7 Icons** — Crisp medical and UI iconography (`fa-heart-pulse`, navigation controls, and service icons).

## 🛠️ Built With

| Technology | Purpose |
|---|---|
| HTML5 | Semantic page structure (`header`, `nav`) and accessibility |
| CSS3 | Modern styling, CSS nesting, custom properties, and smooth transitions |
| CSS Grid & Flexbox | Responsive layout alignment and multi-column utility grids |
| Vanilla JavaScript | Interactive dropdown menu and mobile navigation toggle |
| Font Awesome 7 | Medical and interface vector icons |

## 📁 Project Structure

```text
Medora/
├── css/
│   ├── all.min.css        # Font Awesome 7 core stylesheet
│   ├── framework.css      # Custom reusable CSS utility classes & layout helpers
│   ├── reset.css          # Cross-browser box-sizing & element normalization
│   └── style.css          # Main header, dropdown, theme variables & responsive rules
│
├── img/                   # Medical staff, clinic & blog post imagery
├── js/
│   └── main.js            # Interactive dropdown & mobile burger menu logic
│
├── webfonts/              # Font Awesome 7 icon font files
├── index.html             # Main semantic HTML5 entry point
├── README.md              # Project documentation
└── .gitignore             # Git ignored files configuration (excludes demo assets)
```

## 🚀 Getting Started

### Prerequisites

You only need:

- A modern web browser (Chrome, Edge, Firefox, Safari).
- A code editor such as Visual Studio Code.

### Installation

1. Clone the repository:

```bash
git clone https://github.com/abdAlazez-99/Medora.git
```

2. Navigate to the project directory:

```bash
cd Medora
```

3. Open the project:

Open `index.html` directly in your browser, or run it using the **Live Server** extension in Visual Studio Code.

**No build tools, npm packages, or external JS frameworks are required.**

## 🎨 Design System

The project uses a clean medical color palette defined via CSS custom properties in `css/style.css`:

| Variable | Value | Description |
|---|---|---|
| `--c-primary` | `#3b82f6` | Trustworthy medical blue accent |
| `--c-secondary` | `#475569` | Muted slate secondary tone |
| `--c-dark` | `#0f172a` | Deep navy-slate for text & contrast |
| `--c-grey` | `#6c757d` | Neutral border & subtle text tone |
| `--c-white` | `#ffffff` | Clean clinical background |

## 📱 Responsive Design

- **Flexbox & CSS Grid Utilities** via `framework.css` (`.flex-bt`, `.flex-center`, `.two-columns`, `.three-columns`, `.four-columns`).
- **Modern Media Queries** (`@media (width < 992px)`) transforming the desktop navigation into an animated collapsible mobile menu.

## 🌐 Live Demo

Check out the live website:

[Medora — Live Demo](https://abdAlazez-99.github.io/Medora/)

## 🔧 Customization

1. Edit `index.html` to update navigation links, medical departments, and page sections.
2. Adjust color variables inside `css/style.css` (`:root`) to match your clinic's branding.
3. Leverage or extend utility classes in `css/framework.css` for consistent spacing and layout.
4. Customize interactive behaviors inside `js/main.js`.
