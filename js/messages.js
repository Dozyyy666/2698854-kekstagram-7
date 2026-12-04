// Модуль отвечает за показ и скрытие сообщений об успехе/ошибке
const successTemplate = document.querySelector('#success').content;
const errorTemplate = document.querySelector('#error').content;
const dataErrorTemplate = document.querySelector('#data-error').content;

// Универсальная функция показа сообщения
const showMessage = (template, buttonSelector) => {
  //Удаляем все существующие сообщения чтобы не было наложений
  document.querySelectorAll('.success, .error, .data-error').forEach((el) => el.remove());

  const messageElement = template.cloneNode(true);
  const messageBlock = messageElement.firstElementChild;
  const closeButton = messageBlock.querySelector(buttonSelector);

  document.body.appendChild(messageElement);

  //Максимальный z-index, чтобы переопределить stacking context от transform
  messageBlock.style.zIndex = '2147483647';

  // Функция закрытия сообщения
  const closeMessage = () => {
    messageBlock.remove();
    document.removeEventListener('keydown', onEscKey);
    document.removeEventListener('click', onOutsideClick);
  };

  //Клик по кнопке
  closeButton.addEventListener('click', closeMessage);

  //Esc
  const onEscKey = (event) => {
    if (event.key === 'Escape') {
      closeMessage();
    }
  };
  document.addEventListener('keydown', onEscKey);

  //Клик вне внутреннего блока (по подложке) — закрываем
  const onOutsideClick = (event) => {
    const isButtonClick = event.target.closest('.success__button, .error__button');
    const isInnerContent = event.target.closest('.success__inner, .error__inner');
    if (!isButtonClick && !isInnerContent && messageBlock.contains(event.target)) {
      closeMessage();
    }
  };
  document.addEventListener('click', onOutsideClick);
};

const showSuccessMessage = () => {
  showMessage(successTemplate, '.success__button');
};

const showErrorMessage = () => {
  showMessage(errorTemplate, '.error__button');
};

const showDataErrorMessage = () => {
  showMessage(dataErrorTemplate, '.error__button');
};

export { showSuccessMessage, showErrorMessage, showDataErrorMessage };
