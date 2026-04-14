const refs = {
  loginForm: document.querySelector('.login-form'),
};
function onFormSubmit(event) {
  event.preventDefault();

  const elements = refs.loginForm.elements;

  const emailValue = elements.email.value.trim();
  const passwordValue = elements.password.value.trim();

  if (!emailValue || !passwordValue) {
    alert('All form fields must be filled in');
    return;
  }
  const formData = {
    email: emailValue,
    password: passwordValue,
  };
  console.log(formData);
  refs.loginForm.reset();
}
refs.loginForm.addEventListener('submit', onFormSubmit);
