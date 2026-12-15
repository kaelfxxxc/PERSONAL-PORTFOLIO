
  # PORTFOLIO

  This is a code bundle for PORTFOLIO. The original project is available at https://www.figma.com/design/LLjXEQasdX9gdsDrc6O3fx/PORTFOLIO.

  ## Running the code

  Run `npm i` to install the dependencies.

  Run `npm run dev` to start the development server.

  ## Visitor counter

  The `/api/visitor` serverless function stores the total in Upstash Redis so it
  survives deployments and cold starts. One-time setup:

  1. In the Vercel dashboard, open **Storage → Marketplace** and create a free
     **Upstash Redis** database, then connect it to this project. Vercel adds
     `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` automatically.
  2. Redeploy the project (env vars are read at runtime).

  For local API testing, copy `.env.example` to `.env.local`, fill in the values,
  and run `vercel dev` (the plain `vite` dev server does not serve `/api`).

  A visitor is counted once per 30 minutes per IP; IPs are hashed before storage.

  ## CV

  The "Download CV" button links to `public/Alvin_Beldad_Resume.pdf`. Replace
  that file (or update `resumeUrl` in `src/data.ts`) to change the CV.

  