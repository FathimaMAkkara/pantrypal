# PantryPal

PantryPal is a responsive food-waste reduction app for households. It helps people keep a lightweight inventory, notice groceries that need using soon, and turn those ingredients into practical recipe ideas.

## Problem and users

Households often forget what is in the fridge until food has spoiled. PantryPal makes best-by dates visible and gives people a useful next step: cook with ingredients they already own. The target users are individuals and families who want to reduce avoidable food waste without adopting a complicated inventory system.

## Features

- Pantry CRUD: add items with category, quantity, unit, and best-by date; adjust quantities; remove items; and filter/search the pantry.
- Shared pantry state using React Context, with browser local storage persistence.
- Expiry-aware dashboard and a short list of items to use first.
- AI sous chef: uses Groq or OpenAI to suggest one practical recipe that prioritizes items expiring soon, with clear ingredients, steps, and a waste-reduction tip.
- Recipe lookup REST endpoint backed by TheMealDB.
- Loading, validation, and error states for forms and API requests.
- Responsive desktop sidebar and mobile navigation.

## Tech stack

Next.js App Router, React, TypeScript, Tailwind CSS v4, React Context API, Fetch API, Groq, OpenAI, and TheMealDB.

## Run locally

1. Install Node.js 20 or newer.
2. Install dependencies: `npm install`
3. To enable AI recipe generation, copy `.env.example` to `.env.local` and set `GROQ_API_KEY` (recommended) or `OPENAI_API_KEY`. Pantry management and TheMealDB recipe lookup work without an AI key.
4. Start the development server: `npm run dev`
5. Open `http://localhost:3000`.

Groq is used whenever `GROQ_API_KEY` is present, with `GROQ_MODEL` defaulting to `openai/gpt-oss-20b`. Otherwise the app uses `OPENAI_API_KEY` and `OPENAI_MODEL` (default `gpt-4o-mini`). Keep `.env.local` private; it is ignored by Git. The API key is used only in the server route and is never sent to the browser.

## API routes

- `POST /api/ai` — accepts `{ "items": [{ "name": "Spinach", "quantity": 1, "unit": "bag", "expires": "2026-12-09" }], "preferences": "..." }` and returns a structured recipe.
- `GET /api/recipes?ingredient=spinach` — returns matching meals from TheMealDB.

## Deployment

Deploy as a Node.js Next.js app (for example, on Vercel). Add `GROQ_API_KEY` and optionally `GROQ_MODEL` (or the OpenAI variables) to the deployment's server-side environment variables, then deploy the repository. Pantry inventory is stored in the user's browser in this milestone; a production multi-device version should move pantry persistence to an authenticated database.

## Submission checklist

- GitHub repository: publish this project to your GitHub account and add the repository URL here.
- Live application: deploy the project and add its public URL here.
- Screenshots: capture the dashboard and the AI recipe view after configuring a key; add the images to `screenshots/` and link them here.

These links and screenshots need to be supplied after the repository is published and the app is deployed.
