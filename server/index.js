import "dotenv/config";
import express from "express";
import { rateLimit } from "express-rate-limit";
import nodemailer from "nodemailer";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { existsSync } from "node:fs";

const app = express();
const currentDirectory = path.dirname(fileURLToPath(import.meta.url));
const projectDirectory = path.resolve(currentDirectory, "..");
const buildDirectory = path.join(projectDirectory, "dist");
const port = Number(process.env.PORT || (process.env.NODE_ENV === "development" ? 3001 : 3000));
const host = process.env.HOST || "0.0.0.0";
const trustProxy = process.env.TRUST_PROXY || "loopback";

app.disable("x-powered-by");
app.set("trust proxy", trustProxy === "1" ? 1 : trustProxy);
app.use(express.json({ limit: "10kb" }));

const formLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: { error: "Too many requests. Please try again later." },
});

function readText(value, maxLength) {
  if (typeof value !== "string") return null;
  const text = value.trim();
  return text.length > 0 && text.length <= maxLength ? text : null;
}

function isEmail(value) {
  return typeof value === "string" &&
    value.length <= 254 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function createTransporter() {
  const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS } = process.env;
  const portNumber = Number(SMTP_PORT);
  if (!SMTP_HOST || !Number.isInteger(portNumber) || portNumber < 1 || portNumber > 65535) {
    throw new Error("Email delivery is not configured. Set SMTP_HOST and SMTP_PORT.");
  }
  if (!process.env.SMTP_FROM || !process.env.CONTACT_TO) {
    throw new Error("Email delivery is not configured. Set SMTP_FROM and CONTACT_TO.");
  }
  if ((SMTP_USER && !SMTP_PASS) || (!SMTP_USER && SMTP_PASS)) {
    throw new Error("Configure both SMTP_USER and SMTP_PASS, or leave both empty.");
  }

  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: portNumber,
    secure: SMTP_SECURE === "true" || portNumber === 465,
    ...(SMTP_USER ? { auth: { user: SMTP_USER, pass: SMTP_PASS } } : {}),
  });
}

async function sendEmail({ subject, text, replyTo }) {
  const transporter = createTransporter();
  await transporter.sendMail({
    from: process.env.SMTP_FROM,
    to: process.env.CONTACT_TO,
    subject,
    text,
    ...(replyTo ? { replyTo } : {}),
  });
}

function handleMailError(error, response) {
  console.error("Email submission failed:", error.message);
  const configurationError = error.message.startsWith("Email delivery is not configured") ||
    error.message.startsWith("Configure both SMTP_USER");
  response.status(configurationError ? 503 : 502).json({
    error: configurationError
      ? "Email delivery is not configured on the server."
      : "Your request could not be sent. Please try again later.",
  });
}

app.post("/api/contact", formLimiter, async (request, response) => {
  const name = readText(request.body?.name, 120);
  const email = readText(request.body?.email, 254);
  const subject = readText(request.body?.subject, 160)?.replace(/[\r\n]+/g, " ");
  const message = readText(request.body?.message, 5000);

  if (!name || !email || !subject || !message || !isEmail(email)) {
    response.status(400).json({ error: "Enter a valid name, email, subject, and message." });
    return;
  }

  try {
    await sendEmail({
      subject: `Website contact: ${subject}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      replyTo: email,
    });
    response.json({ message: "Your message has been sent. Thank you!" });
  } catch (error) {
    handleMailError(error, response);
  }
});

app.post("/api/newsletter", formLimiter, async (request, response) => {
  const email = readText(request.body?.email, 254);
  if (!email || !isEmail(email)) {
    response.status(400).json({ error: "Enter a valid email address." });
    return;
  }

  try {
    await sendEmail({
      subject: "New Arkenix newsletter subscription",
      text: `Newsletter subscription request: ${email}`,
      replyTo: email,
    });
    response.json({ message: "Your subscription request has been sent. Thank you!" });
  } catch (error) {
    handleMailError(error, response);
  }
});

app.use("/api", (_request, response) => {
  response.status(404).json({ error: "API endpoint not found." });
});

if (existsSync(path.join(buildDirectory, "index.html"))) {
  app.use(express.static(buildDirectory));
  app.get(/.*/, (_request, response) => {
    response.sendFile(path.join(buildDirectory, "index.html"));
  });
}

export { app };

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  app.listen(port, host, () => {
    console.log(`Arkenix server listening on ${host}:${port}`);
  });
}
