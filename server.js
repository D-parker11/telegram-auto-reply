const express = require("express");

const app = express();
app.use(express.json());

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;

const AUTO_REPLY = `Hello 👋

Thank you for contacting me.

I may be busy at the moment, but I have received your message and will reply as soon as possible.

Thank you for your patience.`;

app.get("/", (req, res) => {
  res.send("Telegram Auto Reply is running ✅");
});

app.post("/telegram", async (req, res) => {
  const update = req.body;

  console.log("Telegram update:");
  console.log(JSON.stringify(update, null, 2));

  const message = update.business_message;

  if (!message || !message.text) {
    return res.sendStatus(200);
  }

  const incomingText = message.text.trim().toLowerCase();

  console.log("Received:", incomingText);

  // Only reply when someone says "Hello"
  if (incomingText === "hello") {
    try {
      const response = await fetch(
        `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            business_connection_id: message.business_connection_id,
            chat_id: message.chat.id,
            text: AUTO_REPLY
          })
        }
      );

      const result = await response.json();

      console.log("Telegram response:");
      console.log(result);

    } catch (error) {
      console.error("Auto reply error:", error);
    }
  }

  res.sendStatus(200);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});