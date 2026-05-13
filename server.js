// Dependencies
const express = require("express");
const axios = require("axios");
const path = require("path");
const app = express();
const port = 3000;

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public/index.html"));
});

app.get("/contact", (req, res) => {
  res.sendFile(path.join(__dirname, "public/contact.html"));
});

app.listen(port, () => {
  console.log(`Server is runnung on Port ${port}`);
});

// Fun Fact of the Day
app.get("/api/fun-fact", async (req, res) => {
  try {
    // Fetch a rondom fun fact from the Useless Facts API
    const response = await axios.get(
      "https://uselessfacts.jsph.pl/api/v2/facts/random",
    );

    // Extract only the text from the response
    res.json({ fact: response.data.text });
  } catch (error) {
    console.error("Error fetching fun fact:", error.message);
    res.status(500).json({ error: "Could not fetch fun fact" });
  }
});
