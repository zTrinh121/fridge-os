# Personal Fridge & Meal Planner

A React application for managing your fridge inventory and planning meals.

## Features

- **Fridge Management**: Add, edit, delete fridge items with categories, quantities, and expiry dates
- **Meal Planning**: Plan meals for specific dates and times, deducting from fridge inventory
- **Dashboard**: Overview of expiring items, low stock, and today's meals
- **Data Persistence**: All data saved to localStorage

## Tech Stack

- React 18 with TypeScript
- Vite for build tooling
- Zustand for state management
- TailwindCSS for styling
- React Router for navigation

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

### Build for Production

```bash
npm run build
```

### Deploy to Vercel

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy - the app is ready for static hosting

## Usage

- **Dashboard**: View summary of expiring items and today's meals
- **Fridge**: Manage your fridge inventory
- **Meal Planner**: Plan meals and automatically deduct from inventory

## Color Scheme

- Primary: #C44A3A
- Secondary: #D97A2B
- Accent: #F2D479
- Success: #6FAF4F
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
