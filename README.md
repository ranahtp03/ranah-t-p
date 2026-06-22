# Personal Portfolio

A modern, responsive, and fully-featured personal portfolio built with React.js, Tailwind CSS, and Framer Motion.

## Features
- **Dark/Light Mode**: Seamlessly switch between themes.
- **Smooth Animations**: High-performance animations powered by Framer Motion.
- **Particle Background**: Interactive particle effects in the Hero section.
- **Fully Responsive**: Mobile, tablet, and desktop friendly.
- **Contact Form**: Integrated with EmailJS for direct messaging.

## Getting Started

### Prerequisites
Since the workspace did not have Node.js installed, you will need to install it first.
1. Download and install Node.js from [nodejs.org](https://nodejs.org/). This will automatically install `npm`.
2. Ensure `npm` is in your system PATH by restarting your terminal.

### Installation

1. Open your terminal in this directory.
2. Install the dependencies:
   ```bash
   npm install
   ```

### Running Locally

To start the Vite development server:
```bash
npm run dev
```

### Building for Production
```bash
npm run build
```

## EmailJS Setup

To make the Contact Form work:
1. Create an account at [EmailJS](https://www.emailjs.com/).
2. Add an Email Service (e.g., Gmail).
3. Create an Email Template.
4. Replace the placeholders in `src/sections/Contact.jsx` with your `SERVICE_ID`, `TEMPLATE_ID`, and `PUBLIC_KEY`.
