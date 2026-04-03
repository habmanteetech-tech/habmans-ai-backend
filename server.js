import express from "express";
import cors from "cors";
import fetch from "node-fetch";

const app = express();
app.use(cors());
app.use(express.json());

const OPENAI_KEY = "
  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";

app.post("/chat", async (req, res) => {
  const messages = req.body.messages;

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${OPENAI_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages
      })
    });

    const data = await response.json();
    res.json(data.choices[0].message);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(process.env.PORT || 3000);
