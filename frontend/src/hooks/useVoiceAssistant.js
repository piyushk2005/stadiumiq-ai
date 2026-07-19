export function listen(onResult, lang = "en-US") {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Recognition) {
    alert("Voice input isn't supported in this browser.");
    return;
  }
  const recognition = new Recognition();
  recognition.lang = lang;
  recognition.onresult = (e) => onResult(e.results[0][0].transcript);
  recognition.start();
}

export function speak(text, lang = "en-US") {
  if (!("speechSynthesis" in window)) return;
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang;
  speechSynthesis.speak(utterance);
}
