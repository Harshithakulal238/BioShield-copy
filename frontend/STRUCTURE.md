# Project Structure

```
invasive-plant-identifier/
│
├── public/                          # Static files
│   ├── index.html                   # HTML template
│   ├── favicon.ico                  # Site icon
│   └── manifest.json                # PWA manifest
│
├── src/                             # Source code
│   │
│   ├── components/                  # Reusable components
│   │   ├── Navbar.js               # Navigation bar
│   │   ├── Navbar.css              # Navbar styles
│   │   ├── Footer.js               # Footer component
│   │   └── Footer.css              # Footer styles
│   │
│   ├── pages/                       # Page components
│   │   ├── Home.js                 # Home page
│   │   ├── Home.css                # Home page styles
│   │   ├── Upload.js               # Upload/Analysis page
│   │   ├── Upload.css              # Upload page styles
│   │   ├── Awareness.js            # Awareness page
│   │   ├── Awareness.css           # Awareness page styles
│   │   ├── Report.js               # Report page
│   │   └── Report.css              # Report page styles
│   │
│   ├── App.js                       # Main app component (routing)
│   ├── App.css                      # Global app styles
│   ├── index.js                     # App entry point
│   └── index.css                    # Global styles
│
├── package.json                     # Dependencies & scripts
├── README.md                        # Project documentation
├── PROJECT_SUMMARY.md               # Detailed feature list
├── QUICK_START.md                   # Quick setup guide
└── STRUCTURE.md                     # This file

```

## Component Hierarchy

```
App
├── Navbar
│   └── Links (Home, Upload, Awareness, Report)
├── Router
│   ├── Home Page
│   │   ├── Hero Section
│   │   └── Feature Cards
│   ├── Upload Page
│   │   ├── Image Upload
│   │   ├── Analysis Button
│   │   └── Results Display
│   ├── Awareness Page
│   │   ├── Hero Section
│   │   ├── Information Sections
│   │   └── Plant Cards
│   └── Report Page
│       ├── Form Fields
│       └── Success Message
└── Footer
```

## File Purposes

### Components
- **Navbar**: Top navigation with links and logo
- **Footer**: Bottom section with credits and copyright

### Pages
- **Home**: Landing page with overview and feature cards
- **Upload**: Image upload and simulated AI analysis
- **Awareness**: Educational content about invasive plants
- **Report**: Form for submitting plant sightings

### Root Files
- **App.js**: Main component with routing logic
- **index.js**: Application entry point
- **index.css**: Global styles including Google Fonts import

## Styling Organization

Each component has its own CSS file following the naming convention:
- Component.js → Component.css
- Page.js → Page.css

This keeps styles modular and maintainable.

