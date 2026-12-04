// Модуль отвечает за показ и скрытие сообщений об успехе/ошибке

const successTemplate = document.querySelector('#success').content;
const errorTemplate = document.querySelector('#error').content;
const dataErrorTemplate = document.querySelector('#data-error').content;

// Универсальная функция показа сообщения
const showMessage = (template, buttonSelector) => {
  const messageElement = template.cloneNode(true);

  const messageBlock = messageElement.firstElementChild; // <section class="error"> или <section class="success">
  const closeButton = messageBlock.querySelector(buttonSelector);

  document.body.appendChild(messageElement);
  messageBlock.style.zIndex = '10000';

  messageBlock.querySelectorAll('*').forEach(el => {
    el.style.zIndex = '10000';
  });

  // Функция закрытия сообщения
  const closeMessage = () => {
    messageBlock.remove();
    document.removeEventListener('keydown', onEscKey);
    document.removeEventListener('click', onOutsideClick);
  };

  closeButton.addEventListener('click', closeMessage);

  const onEscKey = (event) => {
    if (event.key === 'Escape') {
      closeMessage();
    }
  };
  document.addEventListener('keydown', onEscKey);

  const onOutsideClick = (event) => {
    const isButtonClick = event.target.closest('.success__button, .error__button');
    const isInnerContent = event.target.closest('.success__inner, .error__inner');
    const clickedMessage = event.target.closest('.success, .error');

    if (clickedMessage === messageBlock && !isButtonClick && !isInnerContent) {
      closeMessage();
    }
  };
};

const showSuccessMessage = () => {
  showMessage(successTemplate, '.success__button'); //успех
};

const showErrorMessage = () => {
  showMessage(errorTemplate, '.error__button');//ошибка
};

const showDataErrorMessage = () => {
  showMessage(dataErrorTemplate, '.error__button');
};

export { showSuccessMessage, showErrorMessage, showDataErrorMessage };
