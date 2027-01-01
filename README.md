# Last.fm Desktop

A lightweight desktop application for Last.fm, built with Electron.

Enjoy your Last.fm experience directly from your desktop without constantly opening your browser.

---

## Features

- Dedicated desktop experience for Last.fm.
- Electron-powered application.
- Simple installation and setup.
- Lightweight desktop integration.

## Requirements

Before installing, make sure you have:

- [Node.js](https://nodejs.org/)
- npm
- Windows, macOS, or Linux

## Installation

### Clone the repository

```bash
git clone https://github.com/afrige/last.fm-app.git
```

### Enter the project directory

```bash
cd last.fm-app
```

### Install dependencies

```bash
npm install
```

## Running the Application

Start the application using:

```bash
npm start
```

The Electron application should launch in a desktop window.

## Building the Application

To create a distributable desktop application:

1. Install all dependencies:

```bash
npm install
```

2. Check the available build scripts:

```bash
npm run
```

3. Run the build command configured in `package.json`.

The output will depend on the configured Electron packaging tool and target platform.

## Project Structure

```text
last.fm-app/
├── main.js
├── package.json
├── package-lock.json
├── social.ico
├── social.png
└── README.md
```

## Troubleshooting

**Application won't launch**

- Make sure Node.js is installed.
- Run `npm install`.
- Check the terminal for errors.

**Dependencies aren't installing**

Try:

```bash
npm cache verify
npm install
```

**Application won't build**

- Check your Electron configuration.
- Verify the build scripts in `package.json`.
- Make sure all dependencies are installed.

## Contributing

Contributions, suggestions, and bug reports are welcome!

If you encounter an issue, please open a ticket in the repository's [Issues](https://github.com/afrige/last.fm-app/issues) section.

## License

See the repository for licensing information.

---

**Last.fm Desktop**  
Built with Electron.  
[GitHub Repository](https://github.com/afrige/last.fm-app)
