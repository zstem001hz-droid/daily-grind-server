# Daily Grind Server

A Node.js/Express server built for a local coffee shop, developed as part of the PerScholas Full Stack Development curriculum to demonstrate static file serving and server-to-server API communication.

---

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Dev Tools:** Nodemon
- **HTTP Client:** Axios

---

## What It Does

Serves static HTML pages for a fictional local coffee shop, "The Daily Grind." The server handles incoming HTTP GET requests and responds with the appropriate HTML file from the `public` directory.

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

| Method | Path            | Response                  |
| :----- | :---------------| :------------------------ |
| GET    | `/`             | Serves `index.html`       |
| GET    | `/contact`      | Serves `contact.html`     |
| GET    | `/api/fun-fact` | Returns a random fun fact |

---

## Reflections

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
