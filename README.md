# LocalVault

**A minimal, local-first password manager.** Your vault is encrypted and stored on your device—nothing is sent to the cloud by design.

Built with React, Vite, and Electron (optional Windows `.exe` build).

**Repository:** [github.com/yafet-dev/localvault-desktop](https://github.com/yafet-dev/localvault-desktop)

## Prerequisites

- **Node.js** (LTS recommended): [https://nodejs.org](https://nodejs.org) — install the Windows installer and confirm in a terminal:

  ```bash
  node -v
  npm -v
  ```

- **Git** (optional, if you clone the repo): [https://git-scm.com](https://git-scm.com)

## Install

### 1. Get the project

**Option A — Git clone**

SSH:

```bash
git clone git@github.com:yafet-dev/localvault-desktop.git
cd localvault-desktop
```

HTTPS:

```bash
git clone https://github.com/yafet-dev/localvault-desktop.git
cd localvault-desktop
```

**Option B — ZIP**

Download and extract the project ZIP, then open a terminal in the extracted folder (the one that contains `package.json`).

### 2. Install dependencies

From the project root:

```bash
npm install
```

### 3. Environment (optional)

Copy the example env file and edit if needed:

```bash
copy .env.example .env
```

On macOS/Linux:

```bash
cp .env.example .env
```

- **`PORT`** — port for the Vite dev server (default `3000`). Used by `npm run dev` and `npm run electron:dev`.

You can leave other variables as placeholders unless you use features that need them.

## Run in the browser (development)

```bash
npm run dev
```

Open the URL printed in the terminal (for example `http://localhost:3000` if `PORT=3000`).

## Run as a desktop app (Windows, development)

Starts Vite and opens the app in an Electron window:

```bash
npm run electron:dev
```

Use the same **`PORT`** in `.env` as the dev server (default `3000`).

## Build a Windows installer (`.exe`)

From the project root:

```bash
npm run electron:build
```

When it finishes:

- **Installer:** `release/LocalVault Setup 1.0.0.exe` (version matches `package.json`) — run this to install LocalVault like a normal Windows program.
- **Portable folder:** `release/win-unpacked/LocalVault.exe` — run without using the installer if you prefer.

> **Note:** First-time builds download Electron and NSIS tooling; allow a few minutes and a stable network connection.

## Production web build (no Electron)

```bash
npm run build
npm run preview
```

Serves the built static site locally for a quick check (not required for the Windows desktop app).

## License

MIT — see [LICENSE](LICENSE).
