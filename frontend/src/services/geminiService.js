// Talks to the Python AI microservice — never to Gemini directly from the browser.
const AI_SERVICE_URL = "http://localhost:5000"; // swap for your deployed ai-service URL

export async function askGemini(query, language, appContext = {}) {
  try {
    const res = await fetch(`${AI_SERVICE_URL}/api/ask-gemini`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query, language, appContext }),
    });
    if (!res.ok) throw new Error(`AI service returned ${res.status}`);
    const { reply } = await res.json();
    return reply;
  } catch (err) {
    console.error(err);
    return "Sorry, StadiumIQ AI's brain (the Python service) isn't reachable right now — is it running on port 5000?";
  }
}

export async function predictDensity(history, minutesAhead = 15) {
  const res = await fetch(`${AI_SERVICE_URL}/api/predict-density`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ history, minutesAhead }),
  });
  const { predictedDensity } = await res.json();
  return predictedDensity;
}

export async function validateTicket(ticketId, signature) {
  const res = await fetch(`${AI_SERVICE_URL}/api/validate-ticket`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ticketId, signature }),
  });
  const { valid } = await res.json();
  return valid;
}
