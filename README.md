# ☕️ Daily Grind Server

A Node.js/Express server built for a local coffee shop, developed as part of the PerScholas Full Stack Development curriculum to demonstrate static file serving and server-to-server API communication.

---

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **HTTP Client:** Axios
- **Dev Tools:** Nodemon

---

## What It Does

Serves static HTML pages for a fictional local coffee shop, "The Daily Grind," and provides a live "Fun Fact of the Day" API endpoint. The server handles incoming HTTP GET requests — responding with static HTML files from the `public` directory and fetching external data via Axios for the fun fact route.

---

## Getting Started

### Prerequisites

- Node.js v20+
- npm

### Installation

```bash
git clone <your-repo-url>
cd daily-grind-server
npm install
```

### Running the Server

```bash
nodemon server.js
```

Visit `http://localhost:3000` in your browser.

---

## File Structure

```
daily-grind-server/
├── public/
│   ├── index.html
│   └── contact.html
├── server.js
├── package.json
└── README.md
```

---

## Routes

| Method | Path            | Response                    |
| :----- | :-------------- | :-------------------------- |
| GET    | `/`             | Serves `index.html`         |
| GET    | `/contact`      | Serves `contact.html`       |
| GET    | `/api/fun-fact` | Returns a random fun fact   |

---

## Reflections

### Lab 1: Build a Basic Express.js Server

**1. What is the difference between `res.send()` and `res.sendFile()`? When would you use one over the other?**

`res.send()` sends a plain string or data inline directly from the route handler — useful for quick responses or API data. `res.sendFile()` locates and delivers a complete file from the server's file system to the client. When building a server that needs to serve full HTML pages, `res.sendFile()` is the appropriate choice.

**2. Why is the `path` module necessary when serving files? What could go wrong if you just used a relative path?**

Node.js resolves relative paths based on the directory the `node` command was run from, not the location of `server.js` itself. This means a relative path like `'public/index.html'` could break depending on where the server is launched. Using `path.join(__dirname, 'public/index.html')` creates an absolute path anchored to the location of `server.js`, making it reliable regardless of where the server is started from.

**3. How would you add a third page to this server?**

Create a new HTML file in the `public` directory (e.g., `menu.html`) and add a corresponding GET route in `server.js` pointing to it:

```javascript
app.get("/menu", (req, res) => {
  res.sendFile(path.join(__dirname, "public/menu.html"));
});
```

---

### Lab 2: Server to Server Communication

**1. Why was it important to re-format the data from the Useless Facts API before sending it to your own client? What are the benefits of an API providing a clean, minimal response?**

The Useless Facts API returns a full object with fields like `id`, `source`, `source_url`, `language`, and `permalink` — most of which the client doesn't need. By extracting only `text` and wrapping it in `{ fact: "..." }`, the response is cleaner, smaller, and easier for a frontend to consume. A minimal, predictable response reduces payload size and decouples the client from the external API's data structure.

**2. In the `catch` block, why is it better to send a generic error message to the client instead of the actual error object from axios?**

The actual axios error object can expose internal details — stack traces, API URLs, and server configuration — that could give a malicious user information about how the system is built. A generic `{ "error": "Could not fetch fun fact" }` tells the client something went wrong without revealing anything sensitive. The full error is still logged server-side where it's useful for debugging.

**3. How might you modify this application to get a fact in a different language if the external API supported it?**

The Useless Facts API supports a `language` query parameter. You could accept a `lang` query parameter on your `/api/fun-fact` route and pass it through to the external API:

```javascript
const lang = req.query.lang || "en";
const response = await axios.get(
    `https://uselessfacts.jsph.pl/api/v2/facts/random?language=${lang}`
);
```

Then `http://localhost:3000/api/fun-fact?lang=de` would return a fact in German.
