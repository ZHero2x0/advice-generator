const adviceId = document.querySelector('#advice-num span');
const advice = document.querySelector('#advice span');
const button = document.querySelector('button');

function genAdvice() {
  button.disabled = true;
  fetch('https://api.adviceslip.com/advice')
    .then((response) => response.json())
    .then((data) => {
      console.log(data);
      console.log(data.slip.advice);
      console.log(data.slip.id);
      adviceId.textContent = data.slip.id;
      advice.textContent = data.slip.advice;
    })
    .catch((error) => {
      console.error('Error generating advice:', error);
    })
    .finally(() => {
      button.disabled = false;
    });
}

button.addEventListener('click', genAdvice);

genAdvice();
