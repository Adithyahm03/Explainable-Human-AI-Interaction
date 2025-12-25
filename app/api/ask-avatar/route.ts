import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { question, language } = await request.json();

  const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
  if (!GEMINI_API_KEY) {
    return NextResponse.json(
      { answer: "Server misconfigured: GEMINI_API_KEY is missing." },
      { status: 500 },
    );
  }

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${GEMINI_API_KEY}`;

  const languageNameMap: Record<string, string> = {
    en: "English",
    hi: "Hindi",
    ta: "Tamil",
    te: "Telugu",
    bn: "Bengali",
    kn: "Kannada",
    ml: "Malayalam",
    mr: "Marathi",
    gu: "Gujarati",
    pa: "Punjabi",
    ur: "Urdu",
  };

  const langName = languageNameMap[language] || "English";
  const today = new Date().toISOString().slice(0, 10);

  // Short, token-efficient prompt to reduce latency while keeping behavior
  const expertPrompt = `You are a professional career counselor for students and freshers.
Today is ${today}. Give practical, realistic advice based on current industry trends.
Focus only on: skills to learn, step-by-step roadmap, rough salary expectations, and growth.
Answer in clear, simple ${langName}. Be concise but specific, and structure the answer as:
1) Your understanding of the user's goal
2) Recommended path(s)
3) Skill roadmap
4) Salary + growth (approximate)
5) Short motivation

User question: ${question}`;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000); // 15s safety timeout

  try {
    const aiRes = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: expertPrompt }] }],
      }),
      signal: controller.signal,
    });

    clearTimeout(timeout);

    const data = await aiRes.json();
    return NextResponse.json({
      answer:
        data?.candidates?.[0]?.content?.parts?.[0]?.text ||
        "No answer found.",
    });
  } catch (error) {
    const message =
      (error as Error).name === "AbortError"
        ? "The AI response took too long. Please try again."
        : "Error fetching answer.";

    return NextResponse.json({ answer: message }, { status: 500 });
  }
}
