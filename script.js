const adviceId = document.querySelector('#advice-num span');
const advice = document.querySelector('#advice');
const adviceText = document.querySelector('#advice span');
const button = document.querySelector('button');

function genAdvice() {
  button.disabled = true;
  fetch('https://api.adviceslip.com/advice')
    .then((response) => response.json())
    .then((data) => {
      console.log(data);
      console.log(data.slip.advice);
      console.log(data.slip.id);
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
      button.disabled = false;
    });
}

button.addEventListener('click', () => {
  genAdvice();
  button.classList.add('stop-spin');
});

button.addEventListener('mouseleave', () => {
  button.classList.remove('stop-spin');
});

genAdvice();
