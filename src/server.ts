import express from "express";
import { emailQueue } from "./emailQueue";

const app = express();
app.use(express.json());

app.post("/send-email", async (req, res) => {
  const { email, subject, body } = req.body;

  if (!email || !subject || !body) {
    return res.status(400).json({ error: "Missing fields" });
  }

  // Adding the job to the queue
  await emailQueue.add("sendEmail", { email, subject, body });

  res.json({ message: "Email job added to queue!" });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
