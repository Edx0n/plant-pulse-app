# Plant Pulse

![badge0](https://img.shields.io/badge/React-18-61dafb?logo=react&logoColor=white)
![badge1](https://img.shields.io/badge/Vite-5-646cff?logo=vite&logoColor=white)
![badge2](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)
![badge3](https://img.shields.io/badge/Zustand-5-2d3748)
![badge4](https://img.shields.io/badge/TailwindCSS-3-38bdf8?logo=tailwindcss&logoColor=white)

Plant Pulse is a polished houseplant care tracker designed to help urban gardeners keep their green friends thriving. It features smart watering schedules, fertilizer reminders, and a care activity heatmap to visualize your gardening consistency.

## Features

- **Plant Collection Management**: Add and track different species with specific care requirements.
- **Smart Care Reminders**: Visual indicators when a plant is "thirsty" based on its species' specific watering interval.
- **Activity Heatmap**: A GitHub-style calendar visualization of your care actions over the last 30 days.
- **Species Database**: Pre-configured data for popular houseplants including light and humidity needs.
- **Persistent Storage**: Your plant collection is saved locally using Zustand persistence.
- **Responsive Design**: Modern, botanical-themed UI that works beautifully on mobile and desktop.

## Tech Stack

- **Frontend**: React 18 with Vite
- **State Management**: Zustand (with Persist middleware)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Date Handling**: date-fns

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Run

Start the development server:
```bash
npm run dev
```

## Project Structure

```
src/
├── components/     # UI Components (Heatmap, PlantCard, Modals)
├── data/           # Mock species data
├── lib/            # Utilities and helper functions
├── store/          # Zustand store definitions
├── types/          # TypeScript interfaces
├── App.tsx         # Main application layout
└── main.tsx        # Entry point
```

## Available Scripts

- `npm run dev`: Starts development server
- `npm run build`: Builds for production
- `npm run lint`: Runs ESLint checks
- `npm run preview`: Previews production build locally

## License

MIT

## Author

Built by [@Edx0n](https://github.com/Edx0n)