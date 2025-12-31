# Resume Craft 📝

A premium, AI-powered ATS resume builder designed for professional excellence. Create perfectly formatted, A4-native resumes with real-time AI content optimization.

## ✨ Features

- **Standard A4 Perfection**: Strictly enforced **210mm x 297mm** dimensions for perfect PDF exports with zero margin issues.
- **AI Content Optimization**: Powered by **Google Gemini AI** to refine your summaries and experience descriptions for maximum ATS impact.
- **4 Professional Templates**: Choose between **Modern**, **Classic**, **Minimalist**, and **Executive** designs.
- **Data Persistence**: Save and restore your progress via **JSON Import/Export**—your data never leaves your system.
- **Auto-Zoom Preview**: Responsive "scaled preview" that maintains fixed layout proportions across all devices (PC & Mobile).
- **Premium UI**: Glassmorphism-inspired header with a modern, high-performance editing experience.

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **AI Engine**: [Google Generative AI](https://ai.google.dev/) (Gemini API)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Layout Engine**: Absolute A4/Millimeter-based architecture.

## 🚀 Getting Started

### Prerequisites

- Node.js
- **Gemini API Key** ([Get it here](https://aistudio.google.com/app/apikey))

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the root and add your API key:
   ```env
   VITE_GEMINI_API_KEY=your_actual_key_here
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

## 📐 Exporting

For the best results, click **"Download PDF"**. This triggers specialized print rules that ensure a 1:1 A4 layout, removing browser headers and footers automatically.

---
Empowering professionals through generative design.
