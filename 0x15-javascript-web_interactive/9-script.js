document.addEventListener('DOMContentLoaded', async () => {
  const helloDiv = document.querySelector('#hello');
  if (!helloDiv) {
    return;
  }

  try {
    const response = await fetch('https://hellosalut.stefanbohacek.dev/?lang=fr');
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }
    const data = await response.json();
    helloDiv.textContent = data.hello || 'Bonjour';
  } catch (error) {
    helloDiv.textContent = 'Failed to load greeting.';
  }
});
