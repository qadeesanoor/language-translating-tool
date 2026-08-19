// Language list: code -> display name. BCP-47 codes used for both translation API and speech synthesis.
const languages = {
  "en": "English", "ur": "Urdu", "es": "Spanish", "fr": "French",
  "de": "German", "ar": "Arabic", "hi": "Hindi", "zh": "Chinese",
  "ja": "Japanese", "ko": "Korean", "ru": "Russian", "pt": "Portuguese",
  "it": "Italian", "tr": "Turkish", "bn": "Bengali", "pa": "Punjabi",
  "fa": "Persian", "nl": "Dutch", "id": "Indonesian", "sw": "Swahili"
};

const fromSelect = document.getElementById('fromLang');
const toSelect = document.getElementById('toLang');
const inputText = document.getElementById('inputText');
const outputText = document.getElementById('outputText');
const translateBtn = document.getElementById('translateBtn');
const swapBtn = document.getElementById('swapBtn');
const statusEl = document.getElementById('status');
const charCount = document.getElementById('charCount');
const speakInputBtn = document.getElementById('speakInputBtn');
const speakOutputBtn = document.getElementById('speakOutputBtn');

// Populate dropdowns
for (const [code, name] of Object.entries(languages)) {
  fromSelect.add(new Option(name, code));
  toSelect.add(new Option(name, code));
}
fromSelect.value = "en";
toSelect.value = "ur";

inputText.addEventListener('input', () => {
  charCount.textContent = inputText.value.length;
});

swapBtn.addEventListener('click', () => {
  const temp = fromSelect.value;
  fromSelect.value = toSelect.value;
  toSelect.value = temp;
});

async function translateText() {
  const text = inputText.value.trim();
  if (!text) {
    statusEl.textContent = "Enter some text first.";
    return;
  }
  if (fromSelect.value === toSelect.value) {
    outputText.textContent = text;
    speakOutputBtn.disabled = false;
    statusEl.textContent = "Source and target languages are the same.";
    return;
  }

  translateBtn.disabled = true;
  statusEl.textContent = "Translating...";
  outputText.textContent = "";

  try {
    // Calls our own backend (app.py), which proxies to the MyMemory Translation API.
    const res = await fetch('/translate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        text: text,
        source: fromSelect.value,
        target: toSelect.value
      })
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.error || `Request failed: ${res.status}`);
    }

    outputText.textContent = data.translatedText;
    speakOutputBtn.disabled = false;
    statusEl.textContent = "Done.";
  } catch (err) {
    outputText.textContent = "";
    statusEl.textContent = "Error: " + err.message + " (check your internet connection or try again)";
    speakOutputBtn.disabled = true;
  } finally {
    translateBtn.disabled = false;
  }
}

translateBtn.addEventListener('click', translateText);

// Translate on Enter (Shift+Enter for new line)
inputText.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    translateText();
  }
});

// Text-to-speech using browser's built-in Web Speech API (no external service/key needed)
function speak(text, langCode) {
  if (!('speechSynthesis' in window)) {
    statusEl.textContent = "Text-to-speech is not supported in this browser.";
    return;
  }
  if (!text.trim()) return;
  window.speechSynthesis.cancel(); // stop any ongoing speech
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = langCode;
  window.speechSynthesis.speak(utterance);
}

speakInputBtn.addEventListener('click', () => {
  speak(inputText.value, fromSelect.value);
});

speakOutputBtn.addEventListener('click', () => {
  speak(outputText.textContent, toSelect.value);
});
