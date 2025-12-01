# Campus Student Management System (Front-End)

Modern React front-end for a microservices-based Campus Student Management System. It ships with REST + GraphQL integrations, Tailwind UI, and mock data fallbacks so you can work offline while the gateway services come online.

## Tech Stack

- React 19 with Hooks and Vite
- React Router v7 for navigation + breadcrumbs
- Axios REST client (`src/services/api.js`)
- Apollo Client for GraphQL (`src/services/graphql.js`)
- Tailwind CSS for styling
- Lucide React icons

## Getting Started

```bash
npm install
npm run dev
```

Then visit http://localhost:5173. Update `API_BASE_URL` and the Apollo `uri` once the API gateway is ready.

## Project Structure

```
src/
├── components/      # Navbar, Student/Course UI, Chatbot, dialogs, etc.
├── pages/           # Students, Courses, Enrollments (GraphQL), AI Assistant
├── services/        # axios + Apollo client configurations
├── data/            # mock datasets (universities, students, courses)
├── utils/           # helpers like CSV export
├── App.jsx          # layout + routes
└── main.jsx         # app bootstrap (Router + ApolloProvider)
```

## Key Features

- Students: searchable, sortable, paginated table with modals, CSV export, print view, course sidebar, and keyboard shortcut `Ctrl/Cmd + N`.
- Courses: card layout with search, filters, multi-select enrollment, CSV export, and detail sidebar.
- Enrollments: Apollo-driven expandable cards combining students + courses with enrollment actions and GraphQL fallback data.
- AI Assistant: Translate & Summarize modes with chat history powered by the Chatbot microservice (mock responses until the backend is live).
- Global UX: Breadcrumbs, responsive navbar, confirmation dialogs, toast notifications, loading states, and graceful error handling.

## Testing Without Backend

Mock data lives in `src/data/mocks.js`. When REST or GraphQL calls fail, the UI automatically falls back to these datasets and surfaces an informational toast so the experience stays interactive.

## Next Steps

1. Hook the REST endpoints inside `src/services/api.js` to the API gateway.
2. Point Apollo Client to the deployed GraphQL endpoint in `src/services/graphql.js`.
3. Add real-time updates or WebSocket subscriptions if needed.
4. Integrate form-level validation libraries (React Hook Form / Zod) for heavier requirements.

Happy building!
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
