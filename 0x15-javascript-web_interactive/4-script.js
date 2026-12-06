const toggleHeader = document.querySelector('#toggle_header');
const header = document.querySelector('header');

toggleHeader.addEventListener('click', () => {
  if (header.classList.contains('red')) {
    header.classList.toggle('red', false);
    header.classList.toggle('green', true);
  } else {
    header.classList.toggle('green', false);
    header.classList.toggle('red', true);
  }
});
