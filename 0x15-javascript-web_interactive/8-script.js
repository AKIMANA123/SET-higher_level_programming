document.addEventListener('DOMContentLoaded', async () => {
  const listMovies = document.querySelector('#list_movies');
  if (!listMovies) {
    return;
  }

  try {
    const response = await fetch('https://swapi-api.alx-tools.com/api/films/?format=json');
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }
    const data = await response.json();
    const movies = Array.isArray(data.results) ? data.results : [];

    listMovies.innerHTML = '';
    movies.forEach((movie) => {
      const li = document.createElement('li');
      li.textContent = movie.title;
      listMovies.appendChild(li);
    });
  } catch (error) {
    listMovies.innerHTML = '';
    const li = document.createElement('li');
    li.textContent = 'Failed to load movies.';
    listMovies.appendChild(li);
  }
});
