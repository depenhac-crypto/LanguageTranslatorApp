function displayTranslation(response) {
  const translationElement = document.querySelector("#translation");
  const translationText = document.querySelector("#translation-text");
  const submitButton = document.querySelector(".submit-button");

  translationText.textContent = response.data.answer;
  translationElement.classList.remove("hidden");
  submitButton.disabled = false;
  submitButton.firstChild.textContent = "Translate ";
}

function generateTranslation(event) {
  event.preventDefault();

  const instructionsInput = document.querySelector("#user-instructions");
  const sourceLanguage = document.querySelector("#source-language").value;
  const targetLanguage = document.querySelector("#target-language").value;
  const translationElement = document.querySelector("#translation");
  const text = instructionsInput.value.trim();
  const submitButton = document.querySelector(".submit-button");

  if (!text) return;

  const apiKey = window.SHECODES_API_KEY;
  if (!apiKey) {
    translationElement.classList.remove("hidden");
    translationElement.textContent =
      "Translation is not configured. Configure the API key securely before using the translator.";
    return;
  }
  const sourceInstruction =
    sourceLanguage === "auto" ?
      "Detect the source language automatically."
    : `The source language is ${sourceLanguage}.`;
  const context =
    "You are an accurate professional translator. Preserve the original meaning, tone, names, and cultural context. Return only the translated text, with no labels or explanations.";
  const prompt = `Translate this text into ${targetLanguage}. ${sourceInstruction}\n\nText: ${text}`;
  const apiUrl = `https://api.shecodes.io/ai/v1/generate?prompt=${encodeURIComponent(prompt)}&context=${encodeURIComponent(context)}&key=${apiKey}`;

  translationElement.classList.remove("hidden");
  document.querySelector("#translation-text").innerHTML =
    '<div class="generating">Crafting your translation…</div>';
  submitButton.disabled = true;
  submitButton.firstChild.textContent = "Translating ";

  axios
    .get(apiUrl)
    .then(displayTranslation)
    .catch(() => {
      document.querySelector("#translation-text").textContent =
        "Sorry, the translation could not be completed. Please try again.";
      submitButton.disabled = false;
      submitButton.firstChild.textContent = "Translate ";
    });
}

function swapLanguages() {
  const sourceLanguage = document.querySelector("#source-language");
  const targetLanguage = document.querySelector("#target-language");

  if (sourceLanguage.value === "auto") {
    sourceLanguage.value = targetLanguage.value;
  } else {
    const previousSource = sourceLanguage.value;
    sourceLanguage.value = targetLanguage.value;
    targetLanguage.value = previousSource;
  }

  const instructionsInput = document.querySelector("#user-instructions");
  const translationElement = document.querySelector("#translation");
  if (!translationElement.classList.contains("hidden")) {
    instructionsInput.value = document
      .querySelector("#translation-text")
      .textContent.trim();
    updateCharacterCount();
  }
}

function updateCharacterCount() {
  const instructionsInput = document.querySelector("#user-instructions");
  document.querySelector("#character-count").textContent =
    `${instructionsInput.value.length} / 2000`;
}

async function copyTranslation() {
  const translationText = document.querySelector("#translation-text").textContent;
  const copyButton = document.querySelector("#copy-translation");
  if (!translationText) return;

  await navigator.clipboard.writeText(translationText);
  copyButton.querySelector("span").textContent = "Copied";
  setTimeout(() => {
    copyButton.querySelector("span").textContent = "Copy";
  }, 1600);
}

const translatorForm = document.querySelector("#translator-form");
translatorForm.addEventListener("submit", generateTranslation);
document
  .querySelector("#swap-languages")
  .addEventListener("click", swapLanguages);
document
  .querySelector("#user-instructions")
  .addEventListener("input", updateCharacterCount);
document
  .querySelector("#copy-translation")
  .addEventListener("click", copyTranslation);
