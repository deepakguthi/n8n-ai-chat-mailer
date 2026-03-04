# n8n AI Chat Mailer

A small React-based UI for querying an AI assistant via an n8n webhook. This repository contains the source code for the web interface.

## Workflow Architecture

Below is the reference workflow used by the frontend to communicate with the n8n webhook.

![n8n Workflow](public/image.png)

## Getting started

1. Create a `.env` file in the project root and set the webhook URL:

   ```env
   VITE_WEBHOOK_URL=https://your-domain.com/webhook-endpoint
   ```

   (a sample `.env` is already included with the previous URL you used).

1. Install dependencies:

```bash
npm install
# or yarn / pnpm install
```

2. Run the development server:

```bash
npm run dev
```

3. Open the URL printed by Vite (usually http://localhost:8081) in your browser.


### Building for production

```bash
npm run build
npm run preview
```

## Project structure

- `src/` – application source, with pages, components, and hooks
- `public/` – static assets
- `vite.config.ts` – Vite configuration

## Technologies

- Vite
- React
- TypeScript
- Tailwind CSS

## Notes

- Remove the default storyboard code or images as needed.
- The webhook URL is defined in `src/pages/Index.tsx`.

Feel free to customize this README further for your own workflows.
