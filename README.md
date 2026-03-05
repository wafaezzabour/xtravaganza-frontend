
  # Elemental Festival Quiz App

  This is a code bundle for Elemental Festival Quiz App. The original project is available at https://www.figma.com/design/6fh3M06Qd71VRIPO7DOFDx/Elemental-Festival-Quiz-App.

> 🚧 **Asset setup**
>
> The project was originally scaffolded from a Figma "Make" export, which references images using a custom `figma:asset/...` protocol. Those imports won't work at build time.
>
> To fix this, the repository now includes a local `src/assets` folder with placeholder PNGs. Replace each placeholder with the corresponding exported image from your Figma design, and update the file names if desired. The code imports the following files:
>
> - `src/assets/logo.png` (app logo / OG image)
> - `src/assets/bg-fire.png`, `bg-water.png`, `bg-air.png`, `bg-earth.png` (backgrounds used across screens)
>   - *Note:* `bg-air.png` currently duplicates the fire background because the original Figma export used the same file for both; swap in a true air image when you have one.
> - `src/assets/butterfly-sprite.png` (sprite sheet for the element orbs)
>
> After placing real assets in that directory, run `npm run dev` again and the images will load correctly.

  ## Running the code

Run `npm i` to install the dependencies.

Run `npm run dev` to start the development server.

### Backend connection

This frontend is intentionally dumb – all quiz data is stored locally – but
it's easy to wire up to a real backend once you have one running.

#### configuration

1. **Set the API base URL.** Create a `.env` file at the project root containing:
   ```
   VITE_API_URL=http://localhost:4000   # or your production API
   ```
   Vite exposes any `VITE_` prefixed variables via `import.meta.env`.

   If your backend lives in a sibling directory called `xtravaganza-backend`,
   you can run both with a simple script from the parent folder:
   ```bash
   # assume cwd is the parent that contains both repos
   cd xtravaganza-backend && npm run dev   # or whatever command starts it
   # leave it running, then in a new terminal:
   cd ../Elementalfestivalquizapp-main && npm run dev
   ```
   The frontend will automatically send requests to `http://localhost:4000` (or
   whatever port your backend listens on).

2. **Use the helper in `src/api.ts`.** It exports `postQuizResult` and
   `getQuestions` which wrap standard `fetch` calls. Components like
   `Calculating.tsx` already import and call `postQuizResult` for you; adapt or
   extend the API functions as needed for your endpoints.

3. **CORS note.** If the backend serves from a different origin than the
   front end you may need to enable CORS on the server (e.g. with
   [`cors`](https://www.npmjs.com/package/cors) in Express).

4. **Start your backend** separately (see step 1) so that `POST /quiz` and
   `GET /questions` endpoints are available. The frontend doesn't depend on any
   particular implementation details – only on the URL and JSON contract.

To load questions dynamically, replace the hardcoded `questions` array with
`await getQuestions()` during app initialization.

With the above set, the frontend will automatically hit your service; you can
inspect network traffic in the browser devtools to confirm.
  