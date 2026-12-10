document.addEventListener('DOMContentLoaded', () => {
  const langInput = document.querySelector('#language_code');
  const btnTranslate = document.querySelector('#btn_translate');
  const helloDiv = document.querySelector('#hello');

  async function translateHello () {
    if (!helloDiv) {
      return;
    }
    const langCode = langInput ? langInput.value.trim() : '';
    const url = `https://hellosalut.stefanbohacek.dev/?lang=${encodeURIComponent(langCode)}`;

    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }
      const data = await response.json();
      helloDiv.textContent = data.hello || 'Hello';
    } catch (error) {
      helloDiv.textContent = 'Failed to fetch translation.';
    }
  }

  if (btnTranslate) {
    btnTranslate.addEventListener('click', translateHello);
  }

  if (langInput) {
    langInput.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        translateHello();
      }
    });
  }
});
