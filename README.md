# Portfolio - Saboor Ul Hassan

A modern, cyberpunk-inspired Next.js portfolio website showcasing iOS development expertise and professional experience.

## Features

- 🎨 Modern cyberpunk/neon design with smooth animations
- 📱 Fully responsive design
- ⚡ Built with Next.js 14 and TypeScript
- 🎯 SEO optimized
- 🚀 Fast performance with server-side rendering

## Sections

- **Hero Section**: Introduction with stats card
- **Experience**: Timeline of work experience with detailed responsibilities
- **Projects**: Showcase of iOS projects and applications
- **Skills & Education**: Technical skills with progress bars, education, and training courses
- **Contact**: Contact information with encrypted theme

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
# or
yarn install
```

2. Run the development server:
```bash
npm run dev
# or
yarn dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── layout.tsx       # Root layout with metadata
│   ├── page.tsx         # Main page component
│   └── globals.css      # Global styles
├── components/
│   ├── Navbar.tsx       # Navigation component
│   ├── Hero.tsx         # Hero section
│   ├── Experience.tsx   # Experience timeline
│   ├── Projects.tsx     # Projects showcase
│   ├── Skills.tsx       # Skills and education
│   └── Contact.tsx      # Contact section
└── data/
    └── portfolio.ts     # Portfolio data and types
```

## Customization

All portfolio data is stored in `data/portfolio.ts`. Update the following to customize:

- Personal information
- Work experience
- Projects
- Skills
- Skills and education
- Contact information

## Technologies Used

- Next.js 14
- React 18
- TypeScript
- CSS3 (Custom animations and effects)

## License

This project is private and proprietary.
