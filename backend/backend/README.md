# Plant Pulse API

![badge0](https://img.shields.io/badge/Node.js-20-339933?logo=nodedotjs&logoColor=white)
![badge1](https://img.shields.io/badge/Express-4-000000?logo=express&logoColor=white)
![badge2](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)

Plant Pulse is the backend engine for houseplant care tracking. It manages plant schedules, care logs, and provides a dashboard of upcoming tasks.

## Tech Stack
- **Runtime:** Node.js 20+
- **Framework:** Express.js
- **Language:** TypeScript
- **Validation:** Zod
- **Store:** In-memory (pluggable service pattern)

## Getting Started

### Prerequisites
- Node.js (v20 or higher)
- npm or yarn

### Installation
1. `cd backend`
2. `npm install`

### Run
- Development: `npm run dev`
- Build: `npm run build`
- Production: `npm start`

## API Reference

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/plants` | List all tracked plants |
| `POST` | `/api/plants` | Add a new plant |
| `GET` | `/api/plants/:id` | Get plant details |
| `PATCH` | `/api/plants/:id` | Update plant settings |
| `DELETE` | `/api/plants/:id` | Remove a plant |
| `POST` | `/api/plants/:id/logs` | Record a care action (Water, Fertilize, etc.) |
| `GET` | `/api/dashboard/upcoming` | Get prioritized list of plants needing water |

## Project Structure
```
backend/
├── src/
│   ├── routes/     # Express route handlers
│   ├── services/   # Business logic
│   ├── schemas/    # Zod validation schemas
│   ├── store/      # In-memory data store
│   ├── types/      # TypeScript interfaces
│   ├── app.ts      # Express configuration
│   └── index.ts    # Server entry point
├── tsconfig.json
└── package.json
```

## License
MIT

## Author
Built by [@Edx0n](https://github.com/Edx0n)