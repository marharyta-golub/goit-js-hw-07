function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}

const refs = {
  body: document.body,
  colorSpan: document.querySelector('.color'),
  changeColorBtn: document.querySelector('.change-color'),
};

function onChangeColorClick() {
  const newColor = getRandomHexColor();
  refs.body.style.backgroundColor = newColor;
  refs.colorSpan.textContent = newColor;
}
refs.changeColorBtn.addEventListener('click', onChangeColorClick);
