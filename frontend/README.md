# Frontend Documentation

The Karyam.ai frontend is a modern web application built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**.

## Structure

```
frontend/
├── src/
│   ├── app/            # Next.js App Router Pages
│   ├── components/     # React Components
│   │   ├── ui/         # Shadcn/Radix Primitives
│   │   └── ...
│   ├── lib/            # Utilities (api client, utils)
│   ├── types/          # TypeScript Interfaces
│   └── styles/         # Global CSS
```

## Development

```bash
# Install dependencies
npm install

# Run dev server
npm run dev
```

## Key Technologies

-   **Next.js 14**: App Router, Server Components.
-   **Tailwind CSS**: Utility-first styling.
-   **Framer Motion**: Animations.
-   **Recharts**: Data visualization.
-   **React Hook Form**: Form handling.
-   **Zod**: Schema validation.

## Conventions

1.  **Strict Mode**: TypeScript strict mode is enabled. No `any`.
2.  **Components**: Functional components only.
3.  **Data Fetching**: Use Server Components where possible, otherwise SWR or React Query client-side.
4.  **Styling**: Use Tailwind utility classes. Avoid custom CSS unless necessary for complex animations.

## Environment Variables

Create `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```
