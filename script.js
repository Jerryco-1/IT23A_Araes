// JavaScript to change background color when button is clicked
const button = document.getElementById('colorButton');
const colors = ['lightyellow', '#f5f7fa', '#e0f7fa', '#fff0f5', '#f0fff4']; // 5 nice light colors
let index = 0;

button.addEventListener('click', () => {
  document.body.style.backgroundColor = colors[index];
  index = (index + 1) % colors.length; // loops back to first color
});
