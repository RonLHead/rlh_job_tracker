# Job Tracker UI Kit

A small React + TypeScript + Tailwind component library for tracking job applications, documented in Storybook.

## Components

| Component | Stories |
| --- | --- |
| `StatusBadge` | Applied, Interviewing, Offer, Rejected, Ghosted, All |
| `ApplicationCard` | With notes, Minimal, Overdue follow-up, Offer, Rejected, Ghosted, Long text, Read-only |
| `ApplicationList` | Populated, Loading, Empty, No filter results, Single item |
| `FilterBar` | Default, With counts, Active filter, With search, Interactive |
| `AddApplicationForm` | Empty, Prefilled, Validation errors (play test), Submitting (play test), Without cancel |
| `JobTracker` (page) | Default, First visit, Loading |

## Setup (fresh project, ~10 minutes)

```bash
# 1. New Vite project
npm create vite@latest job-tracker -- --template react-ts
cd job-tracker
npm install

# 2. Tailwind v4
npm install tailwindcss @tailwindcss/vite
```

Add the plugin to `vite.config.ts`:

```ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
```

Replace everything in `src/index.css` with:

```css
@import "tailwindcss";
```

Delete `src/App.css` and its import.

```bash
# 3. Copy this kit's src/ files into your src/ (overwrite App.tsx)

# 4. Storybook
npm create storybook@latest
```

Accept the defaults, then replace `.storybook/preview.ts` with the one in this kit (it imports the Tailwind CSS). Delete the generated `src/stories/` folder.

```bash
npm run dev        # the app
npm run storybook  # the component library on :6006
```

## Deploy

```bash
npm run build-storybook   # outputs storybook-static/
```

Drag `storybook-static/` onto Netlify Drop, or deploy it to Vercel or GitHub Pages.

## Ideas for next steps

- Persist applications to `localStorage`
- Edit/delete flow (the cards already expose `onEdit`)
- Kanban view grouped by status
- `npx storybook add @storybook/addon-a11y` for accessibility checks on every story
