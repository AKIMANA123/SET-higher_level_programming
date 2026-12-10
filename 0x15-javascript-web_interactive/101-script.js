document.addEventListener('DOMContentLoaded', () => {
  const addBtn = document.querySelector('#add_item');
  const removeBtn = document.querySelector('#remove_item');
  const clearBtn = document.querySelector('#clear_list');
  const listEl = document.querySelector('ul.my_list');

  let items = ['Item'];

  function render () {
    if (!listEl) {
      return;
    }
    listEl.innerHTML = '';
    items.forEach((itemText) => {
      const li = document.createElement('li');
      li.textContent = itemText;
      listEl.appendChild(li);
    });
  }

  if (addBtn) {
    addBtn.addEventListener('click', () => {
      items.push('Item');
      render();
    });
  }

  if (removeBtn) {
    removeBtn.addEventListener('click', () => {
      if (items.length > 0) {
        items.pop();
        render();
      }
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      items = [];
      render();
    });
  }

  render();
});
