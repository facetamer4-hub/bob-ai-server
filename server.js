
const express = require("express");
const OpenAI = require("openai");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.post("/ask", async (req, res) => {
  try {
    const question = req.body.message;

    const response = await client.responses.create({
      model: "gpt-5-mini",
      instructions: "أنت بوب، مساعد صوتي ذكي. تحدث باللغة العربية المصرية بطريقة ودودة ومختصرة.",
      input: question
    });

    res.json({
      answer: response.output_text
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "حصل خطأ، حاول مرة تانية"
    });
  }
});

app.get("/", (req, res) => {
  res.send("BOB AI is running");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log("BOB is ready");
});
