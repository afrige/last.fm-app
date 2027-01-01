# Last.fm Desktop

A desktop music companion for Last.fm, built with Electron. Track your listening activity, explore your music statistics, and enjoy your Last.fm experience in a dedicated desktop application.

## Features

- Native desktop application powered by Electron.
- Last.fm API integration.
- Music listening statistics and insights.
- Desktop-focused user interface.
- Cross-platform architecture.

## Requirements

Before getting started, make sure you have:

- [Node.js](https://nodejs.org/) (LTS recommended)
- npm (included with Node.js)
- Git (optional, for cloning the repository)

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/afrige/last.fm-app
```

### 2. Navigate into the project

```bash
cd 
```

### 3. Install dependencies

```bash
npm install
```

This installs all required dependencies listed in `package.json`.


### 4. Start the application

```bash
npm start
```

If your project uses a different development script, check the `scripts` section in `package.json`.

## Building the Application

Build the Electron application for distribution using the configured build scripts.

### Windows

```bash
npm run build:win
```

### macOS

```bash
npm run build:mac
```

### Linux

```bash
npm run build:linux
```

**Note:** These commands depend on the build scripts configured in `package.json`. If they aren't configured, use the project's actual build command.

## Development

For development, run:

```bash
npm install
npm start
```

After making changes to the source code, restart the application if necessary.

## Project Structure

```text
lastfm-desktop/
├── src/
│   ├── main/
│   ├── renderer/
│   └── preload/
├── assets/
├── package.json
├── package-lock.json
├── .env.example
├── .gitignore
└── README.md
```

*The structure above is an example. Your actual project may differ.*

## Troubleshooting

**Application doesn't start**

- Make sure Node.js and npm are installed.
- Run `npm install` again.
- Check the terminal for errors.

**Build fails**

- Verify that all dependencies are installed.
- Check that the build script exists in `package.json`.
- Make sure your Electron packaging configuration is correct.

**Last.fm API isn't working**

- Verify your API credentials.
- Check your internet connection.
- Ensure your API requests are correctly configured.

## Security

- Never expose API secrets in frontend code.
- Keep sensitive credentials out of version control.
- Use secure Electron settings and a restricted preload bridge.

## License

Specify your project's license here.

---

**Built with Electron and the Last.fm API.**
