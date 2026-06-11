# Study4React: Custom YouTube Video Library Web Application

A professional React-based web application designed as a custom video cataloging platform. Built to integrate seamlessly with the YouTube Data API to curate, search, and view specialized tech tutorials and developer videos in a clean, ad-free environment.

---

## 1. Project Showcase & Key Features

* **Custom Curation**: Curated lists of top developer channels, tech stacks, and specialized web design prep courses.
* **YouTube Data API Integration**: Real-time query fetching and playlist mapping from YouTube.
* **RapidAPI Integration**: High-speed secondary query feeds for developer profile content.
* **Responsive Video Player**: Implemented using `react-player` for smooth playback and custom layout controls.
* **Dynamic Search & Filtering**: Client-side filtering and keywords navigation for fast content access.

---

## 2. Technology Stack & Packages

This application is built with modern front-end libraries:
- **Core Framework**: React.js (v18)
- **Routing**: `react-router-dom` (v6) for seamless Single Page Application (SPA) navigation.
- **HTTP Client**: `axios` for standardizing asynchronous REST API requests to YouTube and RapidAPI.
- **Styling**: `Sass (SCSS)` for modular, clean, variables-based styling structures.
- **UI Components**: `react-icons` for clean inline SVG icons, and `swiper` for touch-responsive carousels.
- **SEO Optimization**: `react-helmet-async` for managing dynamic document metadata (title, descriptions) per page route.

---

## 3. Getting Started

### Prerequisites
Ensure you have Node.js (v16+) installed.

### Installation
1. Clone the repository and navigate to the directory:
   ```bash
   cd study4react
   ```
2. Install the project dependencies:
   ```bash
   npm install
   ```
3. Acquire a Google YouTube Data API Key and save it in a `.env` file at the root directory:
   ```env
   REACT_APP_YOUTUBE_API_KEY=your_youtube_api_key_here
   ```

### Execution
* Run the local development server:
   ```bash
   npm start
   ```
* Build for production:
   ```bash
   npm run build
   ```
