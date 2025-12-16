import { NextResponse } from "next/server"
import { z } from "zod"
import { GoogleGenerativeAI } from "@google/generative-ai"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

const bodySchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().min(1),
      }),
    )
    .min(1),
})

type ChatMessage = z.infer<typeof bodySchema>["messages"][number]

function toGeminiRole(role: ChatMessage["role"]) {
  // Gemini SDK expects: "user" | "model"
  return role === "assistant" ? "model" : "user"
}

export async function POST(req: Request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY
    if (!apiKey) {
      return NextResponse.json(
        { error: "Missing GEMINI_API_KEY environment variable." },
        { status: 500 },
      )
    }

    const json = await req.json().catch(() => null)
    const parsed = bodySchema.safeParse(json)
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid request body.", details: parsed.error.flatten() },
        { status: 400 },
      )
    }

    // Gemini requires the conversation to start with a user turn.
    // Our UI includes an initial assistant greeting, so trim any leading assistant messages.
    const trimmedMessages = [...parsed.data.messages]
    while (trimmedMessages.length > 0 && trimmedMessages[0].role === "assistant") {
      trimmedMessages.shift()
    }

    if (trimmedMessages.length === 0) {
      return NextResponse.json(
        { error: "No user messages provided." },
        { status: 400 },
      )
    }

    const last = trimmedMessages[trimmedMessages.length - 1]
    if (last.role !== "user") {
      return NextResponse.json(
        { error: "Last message must be from the user." },
        { status: 400 },
      )
    }

    const genAI = new GoogleGenerativeAI(apiKey)

    // Some API keys/environments may not support every model name.
    // Allow overriding via GEMINI_MODEL; default to a broadly supported text model.
    const modelName = process.env.GEMINI_MODEL || "gemini-flash-latest"
    const model = genAI.getGenerativeModel({ model: modelName })

    const history = trimmedMessages.slice(0, -1).map((m) => ({
      role: toGeminiRole(m.role),
      parts: [{ text: m.content }],
    }))

    const chat = model.startChat({
      history,
      generationConfig: {
        temperature: 0.7,
      },
    })

    const result = await chat.sendMessage(last.content)
    const reply = result.response.text()

    return NextResponse.json({ reply })
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
