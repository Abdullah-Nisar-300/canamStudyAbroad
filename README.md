# Canam Study Abroad Landing Page

A professional, pixel-perfect React landing page for Canam Study Abroad, designed to match the provided Figma mockup.

## 🚀 Features

*   **Modern Tech Stack**: Built with **React** (Vite) and **Standard CSS Modules**.
*   **Zero UI Libraries**: No Bootstrap or Tailwind used, ensuring a lightweight and custom implementation.
*   **Fully Responsive**: optimized for Mobile, Tablet, and Desktop views.
*   **Component-Based**: Clean, modular architecture in `src/components`.
*   **Iconography**: Uses `lucide-react` for crisp, scalable SVG icons.

## 🛠 Prerequisites

*   **Node.js**: (Version 14.x or higher recommended)
*   **npm**: (Comes with Node.js)

## 📦 Setup & Installation

1.  **Clone or Download** the project folder.
2.  **Open Terminal** in the project directory (`d:\abdullah\canamStudyAbroad`).
3.  **Install Dependencies**:
    ```bash
    npm install
    ```

## 🏃‍♂️ Running the Project

### Development Mode
To start the local development server with hot-reload:
```bash
npm run dev
```
> Open **http://localhost:5173** in your browser.

### Production Build
To create an optimized deployment build (creates a `dist` folder):
```bash
npm run build
```
> **Note**: Do not modify files inside `dist/`. This folder is generated automatically.

## 📂 Project Structure

```
src/
├── assets/           # Images (Logo, Hero illustration, Service photos)
├── components/       # Reusable UI Blocks
│   ├── Header/       # Navigation and Logo
│   ├── Hero/         # Main Banner
│   ├── Features/     # "Why Choose Us" Grid
│   ├── Services/     # Service Offerings
│   ├── Programs/     # Academic Programs List
│   ├── FAQ/          # Accordion Questions
│   ├── Testimonials/ # Student Reviews Carousel
│   └── Footer/       # Copyright and Links
├── App.jsx           # Main Layout
└── index.css         # Global Styles & Variables (--primary-color, etc.)
```

## 🎨 Customization

*   **Colors**: Edit `src/index.css` to change variables like `--primary-color`.
*   **Images**: Place new images in `src/assets/` and import them in the relevant component files.
