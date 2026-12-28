# RotaRadar — Organized Multi-Day Adventures

![Version](https://img.shields.io/badge/version-v4.0-0284c7?style=flat-square)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

**RotaRadar** is a modern, responsive multi-day tour booking web application inspired by TourRadar. Built with **vanilla HTML, CSS, and JavaScript**, it provides a seamless experience for discovering, filtering, comparing, and reserving guided adventures worldwide.

---

## Features

- **Smart Search & Multi-Faceted Filtering:** Search tours by destination, title, route, or operator. Filter simultaneously by travel style (`Cultural`, `Adventure`, `Coastal`, `Luxury`), group type, trip duration, max price slider, and active deals.
- **Quick-Filter Category Chips:** One-click chips above the results list for instant filtering, including a dedicated **Top Deals** toggle.
- **Multi-Currency Switcher:** Live price conversion across **USD (\$)**, **EUR (€)**, and **TRY (₺)**.
- **Interactive Tour Details Modal:**
  - High-level overview with verified ratings and review counts.
  - Clear **What's Included / Not Included** breakdown.
  - Collapsible **Day-by-Day Itinerary Accordion**.
  - Live reservation calculator (adjust departure date and traveler count with dynamic total pricing).
- **Persistent Favorites (Wishlist):** Save or remove tours from either the listing cards or the detail modal. Favorites are stored locally using `localStorage`.
- **Toast Notifications:** Smooth, non-intrusive feedback banners replacing standard browser alerts.
- **Responsive Design & Graceful Fallbacks:** Adapts smoothly from desktop horizontal cards to single-column mobile views with a collapsible filter drawer and gradient image fallbacks.
- **Ocean Blue Design System:** Clean visual hierarchy built around `#0284c7` (Primary), `#0369a1` (Hover), `#e0f2fe` (Light Surface), and `#e85d04` (Accent Orange).


## Design Assets (Figma Kit)

A companion design kit is included in the [`figma/`](./figma) folder containing editable SVG frames for:
- Style Guide (Colors, Typography, Spacing, Grid)
- Home Desktop (`1440px`)
- Tour Detail Modal
- UI Components Library
- Mobile View (`390px`)
- `design-tokens.json` (compatible with Tokens Studio for Figma

## Author
-Developed by Muhammed Faris Hamvi.

## License
-This project is open source and available under the MIT License.

---

## Project Structure

```text
rota-radar-v4/
├── index.html                  # Main semantic HTML layout
├── style.css                   # Responsive styling & Ocean Blue CSS variables
├── data.js                     # Tour catalog data & currency exchange rates
├── app.js                      # Filtering, sorting, modal, favorites & toast logic
├── README.md                   # Project documentation
├── assets/
│   ├── icons/
│   │   ├── logo.svg            # RotaRadar brand wordmark & compass icon
│   │   └── favicon.svg         # Browser tab favicon
│   └── images/                 # Local destination photos (optional)
│       └── README.txt          # Expected image filenames
└── figma/                      # Editable design kit ready for Figma import
    ├── README.md               # Step-by-step Figma import guide
    ├── pages/
    │   ├── 01-style-guide.svg  # Colors, typography, spacing & grid specs
    │   ├── 02-home-desktop.svg # Desktop landing & results view (1440px)
    │   ├── 03-tour-detail-modal.svg # Tour details & booking modal
    │   ├── 04-components.svg   # UI components library (buttons, chips, toast)
    │   └── 05-mobile-view.svg  # Responsive mobile layout (390px)
    └── tokens/
        └── design-tokens.json  # Design tokens (Tokens Studio compatible)
