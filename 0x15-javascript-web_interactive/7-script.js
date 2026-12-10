document.addEventListener('DOMContentLoaded', async () => {
  const characterDiv = document.querySelector('#character');
  if (!characterDiv) {
    return;
  }

  try {
    const response = await fetch('https://swapi-api.alx-tools.com/api/people/5/?format=json');
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }
    const data = await response.json();
    characterDiv.textContent = data.name || 'Character not found';
  } catch (error) {
    characterDiv.textContent = 'Failed to load character.';
  }
});
