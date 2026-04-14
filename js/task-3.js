const refs = {
  nameInput: document.querySelector('#name-input'),
  nameOutput: document.querySelector('#name-output'),
};

refs.nameInput.addEventListener('input', onNameInputChange);
function onNameInputChange() {
  const inputValue = refs.nameInput.value.trim();
  if (inputValue === '') {
    refs.nameOutput.textContent = 'Anonymous';
  } else {
    refs.nameOutput.textContent = inputValue;
  }
}
