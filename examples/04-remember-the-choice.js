const saved = localStorage.getItem('theme');
if (saved) document.querySelector('[value="' + saved + '"]').checked = true;

document.querySelector('.themes').addEventListener('change', (event) => {
  localStorage.setItem('theme', event.target.value);
});
