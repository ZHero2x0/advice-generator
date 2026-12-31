const adviceId = document.querySelector('#advice-num span');
const advice = document.querySelector('#advice');
const adviceText = document.querySelector('#advice span');
const button = document.querySelector('button');

let userClicked = false;

function genAdvice() {
  if (userClicked) return;

  userClicked = true;

  fetch('https://api.adviceslip.com/advice')
    .then((response) => response.json())
    .then((data) => {
      advice.classList.add('fade-out');

      setTimeout(() => {
        adviceId.textContent = data.slip.id;
        adviceText.textContent = data.slip.advice;

        advice.classList.remove('fade-out');
      }, 300);
    })
    .catch((error) => {
      console.error('Error generating advice:', error);
    })
    .finally(() => {
      userClicked = false;
    });
}

let spinTimeOut;

button.addEventListener('click', () => {
  genAdvice();

  button.classList.add('stop-spin');

  clearTimeout(spinTimeOut);

  spinTimeOut = setTimeout(() => {
    button.classList.remove('stop-spin');
  }, 2000);
});

genAdvice();
