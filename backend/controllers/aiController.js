import { getGeminiClient, AI_MODEL } from "../lib/gemini.js";
import AiMessage from "../models/aiMessageModel.js";

export const getAiMessages = async (req, res) => {
  try {
    const { id } = req.params;
    const messages = await AiMessage.find({
      userId: req.user._id,
      receiverId: id,
    }).sort({ createdAt: 1 });

    res.status(200).json(messages);
  } catch (err) {
    console.error("Failed to fetch AI messages:", err.message);
    res.status(500).json({ status: false, message: "Failed to fetch AI messages" });
  }
};

export const sendAiMessage = async (req, res) => {
  try {
    const { id } = req.params;
    const { content } = req.body;

    if (!id) {
      return res.status(400).json({ status: false, message: "Missing receiver id in params" });
    }
    if (!content || typeof content !== "string") {
      return res.status(400).json({ status: false, message: "Missing or invalid content in request body" });
    }

    await AiMessage.create({
      userId: req.user._id,
      receiverId: id,
      role: "user",
      content,
    });

    const gemini = getGeminiClient();
    const completion = await gemini.chat.completions.create({
      model: AI_MODEL,
      messages: [
        {
          role: "system",
          content: `You are a helpful AI assistant.

Rules:
- Keep responses concise by default.
- Answer in 2-5 sentences unless the user explicitly asks for details.
- If the user asks to fix grammar, return only the corrected text without explaining how to do it.
- Use bullet points only when helpful.
- If the user asks to "explain", "teach me", or asks "in detail", provide a longer answer.`,
        },
        {
          role: "user",
          content,
        },
      ],
    });

    const reply = completion.choices[0]?.message?.content || "";
    const aiMessage = await AiMessage.create({
      userId: req.user._id,
      receiverId: id,
      role: "assistant",
      content: reply,
    });

    res.status(201).json(aiMessage);
  } catch (err) {
    console.error("AI message error:", err.message);
    const status = err?.status || err?.response?.status || 500;
    const message =
      status === 429
        ? "AI service rate limit exceeded. Please wait and try again."
        : err?.message || "Failed to send AI message";
    res.status(status).json({ status: false, message });
  }
};
