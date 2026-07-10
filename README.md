# FirstMed Hospitals

**Live Demo:** [https://first-med-hospitals-u268.vercel.app/](https://first-med-hospitals-u268.vercel.app/)

FirstMed Hospitals provides premium, elegant, and trusted healthcare services with world-class facilities and expert doctors.

## 🚀 Features

- **Modern & Responsive Design**: Built with Tailwind CSS for a seamless experience across all devices.
- **Smooth Animations**: Powered by Framer Motion for elegant transitions and micro-interactions.
- **Form Validation**: Robust form handling with React Hook Form and Zod.
- **Routing**: Seamless client-side routing using React Router v6.
- **Backend Integration**: Configured with Firebase for backend services.

## 🛠️ Tech Stack

- **Frontend Framework**: [React 18](https://reactjs.org/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Routing**: [React Router](https://reactrouter.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Forms & Validation**: [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/)
- **Backend**: [Firebase](https://firebase.google.com/)

## 📦 Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <your-github-repo-url>
   ```
2. Navigate into the project directory:
   ```bash
   cd FirstMed
   ```
3. Install the dependencies:
   ```bash
   npm install
   ```

### Development

To start the development server, run:

```bash
npm run dev
```

This will start the application locally using Vite. Open your browser and visit `http://localhost:5173` (or the port specified in your console).

### Building for Production

To build the application for production, run:

```bash
npm run build
```

This command will type-check the project and build it into the `dist` folder.

To preview the production build locally:

```bash
npm run preview
```

## 📁 Project Structure

```text
src/
├── components/   # Reusable UI components
├── contexts/     # React Context providers for global state
├── data/         # Static data files or mock data
├── lib/          # Utility functions and library configurations
├── pages/        # Route components representing pages
├── App.tsx       # Main application component with routing
├── index.css     # Global styles and Tailwind configuration
└── main.tsx      # Application entry point
```

## 📄 License

This project is licensed under the MIT License.
