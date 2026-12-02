# React Course in One Hour

Learn React from scratch, then build EventHub, a real events app with search, filters, a saved "Interested" list and a live countdown.

1. **Get the copy of the code here:**
   - [EventHub Project Starter (ZIP)](https://github.com/ashucodinglab/react-course-in-one-hour/raw/main/react-course-in-one-hour.zip): the project already set up with Vite, React and Pico CSS, plus the event data, so you can start coding right away
   - [Finished Project (ZIP)](https://github.com/ashucodinglab/react-course-in-one-hour/raw/main/react-course-in-one-hour-complete.zip): the complete EventHub app
2. **Get the exercises and solutions here:** [React Exercises and Solutions](https://ashucodinglab.com/free-resources/react-exercises-and-solutions/)
3. **Get the course summary here:** [React Course Notes](https://ashucodinglab.com/free-resources/react-course-notes/)

## Which folder do I need?

| Part of the course | Open this folder | What is inside |
|---|---|---|
| Follow along with the EventHub project (from 30:11 in the video) | `eventhub-starter` | the Vite + React project with Pico CSS linked, the starter files already removed, `App.jsx` showing the 🎟️ EventHub heading, and `src/events.js` with the six events, so you don't have to type the data |
| See the finished app | `eventhub-complete` | the complete EventHub code from the end of the video |
| Stuck at one step | `steps/01_hello` … `steps/17_final_focus_ref` | `index.html` and the `src` folder exactly as they are after each step in the video (see [STEPS.md](STEPS.md)) |

## How to run it

You need [Node.js](https://nodejs.org) (the LTS version). Check it with `node -v` and `npm -v` in a terminal.

1. Unzip the ZIP file.
2. Open the folder (`eventhub-starter` or `eventhub-complete`) in VS Code: **File → Open Folder…**
3. Open the terminal in VS Code (**Terminal → New Terminal**) and type:

   ```bash
   npm install
   ```

4. Then start the development server:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:5173](http://localhost:5173) in your browser.

Every time you save a file, the page updates by itself. Stop the server with `Ctrl + C` in the terminal.

## Want to start from an empty folder, like in the video?

```bash
npm create vite@latest eventhub -- --template react
cd eventhub
npm install
npm run dev
```

Then delete `App.css`, `index.css` and the `assets` folder, remove the `index.css` import from `main.jsx`, and in `index.html` add the Pico CSS link in the `<head>` and change `<div id="root">` into `<main id="root">`:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@picocss/pico@2.1.1/css/pico.classless.min.css" />
```

Stuck? Compare your code with the `eventhub-complete` folder, or with the step folder where you are in `steps/`.
