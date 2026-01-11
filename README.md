# Purrlock

A browser extension that blocks distracting sites and replaces them with random cat-meme GIFs.

## Features

- Block distracting websites from the extension popup or context menu
- Blocked sites display random cat meme GIFs from Tenor API
- Solve logic puzzles to temporarily unblock sites for 5 minutes
- Cross-device sync via Chrome storage
- Clean, minimal design with no gradients or shadows

## Development

### Prerequisites

- Node.js (v18 or higher)
- pnpm
- Chrome browser

### Setup

1. Clone the repository:

```bash
git clone https://github.com/minagishl/purrlock.git
cd purrlock
```

2. Install dependencies:

```bash
pnpm install
```

### Build

#### Development Build

```bash
pnpm run dev
```

This will watch for changes and rebuild automatically.

#### Production Build

```bash
pnpm run build
```

The built extension will be in the `dist/` directory.

### Loading the Extension

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable "Developer mode" in the top right
3. Click "Load unpacked"
4. Select the `dist/` directory from your project

### Type Checking

```bash
pnpm run type-check
```

### Code Formatting and Linting

```bash
# Format code with Prettier
pnpm run format

# Check code formatting
pnpm run format:check

# Lint code with ESLint
pnpm run lint

# Lint and auto-fix issues
pnpm run lint:fix
```

## Project Structure

```
purrlock/
├── src/
│   ├── background/
│   │   └── service-worker.ts
│   ├── challenges/         # Logic puzzle system
│   │   ├── challenge-generator.ts
│   │   ├── logic-challenges.ts
│   │   ├── math-challenges.ts
│   │   └── pattern-challenges.ts
│   ├── components/         # React components
│   │   ├── BlockedPage.tsx
│   │   ├── CatMemeDisplay.tsx
│   │   ├── LogicChallenge.tsx
│   │   └── UnblockTimer.tsx
│   ├── content/
│   │   └── content-script.tsx
│   ├── popup/              # Extension popup
│   │   ├── AddSiteForm.tsx
│   │   ├── index.tsx
│   │   ├── Popup.tsx
│   │   ├── popup.html
│   │   └── SiteList.tsx
│   ├── services/           # Core services
│   │   ├── storage-service.ts
│   │   └── tenor-api.ts
│   ├── styles/
│   │   └── global.css
│   ├── types/              # TypeScript types
│   │   ├── blocked-site.ts
│   │   ├── challenge.ts
│   │   ├── messages.ts
│   │   └── unlock-session.ts
│   ├── utils/
│   │   ├── time-utils.ts
│   │   └── url-matcher.ts
│   └── manifest.ts         # Extension manifest
├── .editorconfig
├── .prettierignore
├── .prettierrc
├── eslint.config.js
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Usage

### Blocking a Site

1. Click the Purrlock extension icon
2. Enter a website URL (e.g., `facebook.com`)
3. Click "Block Site"

Or right-click on any page and select "Block this site" from the context menu.

### Unblocking a Site

When you visit a blocked site:

1. You'll see a cat meme GIF
2. Click "Unlock for 5 Minutes"
3. Solve the logic puzzle
4. The site will be accessible for 5 minutes

### Removing a Blocked Site

1. Click the Purrlock extension icon
2. Find the site in your blocked list
3. Click "Remove"

## Challenge Types

The extension includes three types of logic puzzles:

- **Math Puzzles** (30%): Simple arithmetic and number sequences
- **Logic Riddles** (40%): Classic riddles and brain teasers
- **Pattern Recognition** (30%): Letter sequences and pattern completion

## Technology Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS v4
- Chrome Extension Manifest V3
- Tenor API for cat GIFs

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
