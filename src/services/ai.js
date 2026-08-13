const API_URL =
  "https://ai-api.userfacet.com/v1/chat/completions"

export async function generateAIResponse(messages) {
  const response = await fetch(API_URL, {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${import.meta.env.VITE_AI_API_TOKEN}`,
    },

    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages,
      max_tokens: 1000,
      temperature: 0.7,
    }),
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(
      data?.error?.message || "AI request failed"
    )
  }

  return data.choices[0].message.content
}