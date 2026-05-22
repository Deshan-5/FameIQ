# FAMEIQ | Digital Marketing & Creative Agency

FAMEIQ is a full-service creative agency offering digital marketing, branding, content creation, website design, videography, photography, and 3D/CGI animation solutions.

This repository hosts the static front-end website for FAMEIQ.

---

## Project Structure

The project has been organized with standard root-level folders to ensure maximum compatibility:

```
fameiq/
├── css/
│   └── style.css      # Core styles for the entire website
├── js/
│   └── main.js       # Core interactivity (mobile menus, smooth scrolling)
├── images/
│   └── logo.png       # Branding logos and graphics
├── index.html             # Main entrypoint
├── .gitignore             # Standard gitignore configurations
└── README.md              # Documentation
```

---

## Local Development & Preview

Since this is a static website, you can run a local web server to preview and test changes.

### Quick Start with Node.js
If you have Node.js installed, you can serve the project using `npx serve`:

```bash
npx serve .
```

This will run a local development server at `http://localhost:3000`.

### Opening Directly
For simple testing, you can also open `index.html` directly in any web browser (by double-clicking the file). All styles and scripts use relative paths, so they will load correctly without requiring a web server.
