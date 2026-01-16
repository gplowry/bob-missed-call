const express = require("express");
const twilio = require("twilio");

const app = express();
app.use(express.urlencoded({ extended: false }));

// Health check
app.get("/", (req, res) => {
  res.send("Bob is alive");
});

// Voice webhook
app.post("/voice", (req, res) => {
  console.log("Incoming call from:", req.body.From);
  res.type("text/xml");
  res.send("<Response></Response>");
});

// SMS webhook
app.post("/sms", (req, res) => {
  const message = req.body.Body?.toLowerCase().trim();
  const from = req.body.From;

  console.log("SMS from", from, ":", message);

  // Send reply
  const twiml = new twilio.twiml.MessagingResponse();
  twiml.message("Hi! Thanks for contacting us. We'll get back to you soon.");

  res.type("text/xml");
  res.send(twiml.toString());
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
