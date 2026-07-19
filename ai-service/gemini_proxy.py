import os
from google import genai
from google.genai import types

client = genai.Client(api_key=os.environ["GEMINI_API_KEY"])

def ask_gemini(query: str, language: str, app_context: dict) -> str:
    system_instruction = f"""
You are StadiumIQ AI, an assistant inside a FIFA World Cup 2026 stadium app.
Answer ONLY using the live context below plus general stadium knowledge.
Reply in this language code: {language}.
Keep answers under 3 sentences unless directions are requested.

LIVE CONTEXT:
{app_context}
"""
    response = client.models.generate_content(
        model="gemini-3.5-flash",
        contents=query,
        config=types.GenerateContentConfig(system_instruction=system_instruction),
    )
    return response.text
