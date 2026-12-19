/* ===== Лабораторная №15: форма ===== */
export function initForm() {
const contactForm = document.getElementById('contact-form');
const nameInput = document.getElementById('contact-name');
const emailInput = document.getElementById('contact-email');
const phoneInput = document.getElementById('contact-phone');
const serviceSelect = document.getElementById('contact-service');
const messageInput = document.getElementById('contact-message');
const agreementInput = document.getElementById('contact-agreement');
const messageCount = document.getElementById('message-count');
const formStatus = document.getElementById('form-status');
/* Lab 14 — Promise, состояния формы и асинхронная отправка. */
const statusText = document.getElementById('status-text');
const spinner = formStatus.querySelector('.spinner');
const sendBtn = document.getElementById('send-btn');
let sending = false;

function setState(type, message = '') {
  formStatus.classList.remove('loading', 'success', 'error', 'form-success');
  formStatus.classList.add(type);
  formStatus.hidden = type === 'idle';
  spinner.hidden = type !== 'loading';
  statusText.textContent = message;
  sendBtn.disabled = type === 'loading';
}

function sendForm(success = true) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (success) resolve('Заявка принята!');
      else reject(new Error('Ошибка отправки. Попробуйте ещё раз.'));
    }, 2000);
  });
}

const nameError = document.getElementById('name-error');
const emailError = document.getElementById('email-error');
const phoneError = document.getElementById('phone-error');
const serviceError = document.getElementById('service-error');
const messageError = document.getElementById('message-error');
const agreementError = document.getElementById('agreement-error');

function showResult(input, error, message) {
  error.textContent = message;
  input.classList.toggle('invalid', message !== '');
  input.classList.toggle('valid', message === '');
  input.setAttribute('aria-invalid', String(message !== ''));
  return message === '';
}

const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRe = /^\+996\d{9}$/;

function validateName() {
  const value = nameInput.value.trim();
  const valid = value.length >= 2 && value.length <= 50 && nameRe.test(value);
  return showResult(nameInput, nameError,
    valid ? '' : 'Введите имя длиной 2–50 символов: только буквы, пробелы и дефис.');
}

function validateEmail() {
  const valid = emailRe.test(emailInput.value.trim());
  return showResult(emailInput, emailError,
    valid ? '' : 'Введите email в формате name@example.com.');
}

function validatePhone() {
  const phone = phoneInput.value.trim().replace(/[\s()-]/g, '');
  const valid = phoneRe.test(phone);
  return showResult(phoneInput, phoneError,
    valid ? '' : 'Введите номер Кыргызстана: +996 и 9 цифр.');
}

// Код +996 вводится вручную; маска применяется только к национальной части.
function formatPhoneNumber(rawValue) {
  if (!rawValue.startsWith('+996')) return rawValue;

  const digits = rawValue.slice(4).replace(/\D/g, '').slice(0, 9);
  let result = '+996';
  if (digits.length > 0) result += ` (${digits.slice(0, 3)}`;
  if (digits.length > 3) result += `) ${digits.slice(3, 6)}`;
  if (digits.length > 6) result += `-${digits.slice(6, 9)}`;
  return result;
}

phoneInput.addEventListener('input', () => {
  phoneInput.value = formatPhoneNumber(phoneInput.value);
  phoneInput.setSelectionRange(phoneInput.value.length, phoneInput.value.length);
  validatePhone();
});

// Backspace на разделителе удаляет предыдущую цифру, а не только знак маски.
phoneInput.addEventListener('keydown', event => {
  const caret = phoneInput.selectionStart;
  if (event.key !== 'Backspace' || caret !== phoneInput.selectionEnd || caret <= 4) {
    return;
  }

  const previousCharacter = phoneInput.value[caret - 1];
  if (!/[\s()-]/.test(previousCharacter)) return;

  event.preventDefault();
  let digits = phoneInput.value.slice(4).replace(/\D/g, '');
  const digitsBeforeCaret = phoneInput.value.slice(4, caret).replace(/\D/g, '').length;
  const removeIndex = Math.max(0, digitsBeforeCaret - 1);
  digits = digits.slice(0, removeIndex) + digits.slice(removeIndex + 1);
  phoneInput.value = formatPhoneNumber(`+996${digits}`);
  phoneInput.setSelectionRange(phoneInput.value.length, phoneInput.value.length);
  validatePhone();
});

function validateService() {
  const valid = serviceSelect.value !== '';
  return showResult(serviceSelect, serviceError,
    valid ? '' : 'Выберите услугу.');
}

function validateMessage() {
  const length = messageInput.value.trim().length;
  const valid = length >= 10 && length <= 500;
  return showResult(messageInput, messageError,
    valid ? '' : 'Сообщение должно содержать от 10 до 500 символов.');
}

function validateAgreement() {
  const valid = agreementInput.checked;
  return showResult(agreementInput, agreementError,
    valid ? '' : 'Подтвердите согласие, чтобы отправить заявку.');
}

/* Lab 14 — восстановление и сохранение черновика сообщения. */
messageInput.value = localStorage.getItem('draft') ?? '';
messageCount.textContent = `${messageInput.value.length}/500`;
messageInput.addEventListener('input', () => {
  localStorage.setItem('draft', messageInput.value);
  messageCount.textContent = `${messageInput.value.length}/500`;
  if (messageInput.value.trim() !== '') validateMessage();
});

const serviceMessageTemplates = {
  landing: 'Здравствуйте, хочу заказать лендинги под ключ.',
  responsive: 'Здравствуйте, хочу заказать адаптивную вёрстку.',
  interactive: 'Здравствуйте, хочу заказать интерактивность на сайте.',
  'web-app': 'Здравствуйте, хочу заказать веб-приложение.'
};
let generatedServiceMessage = '';

function fillServiceMessage() {
  const template = serviceMessageTemplates[serviceSelect.value];
  const currentMessage = messageInput.value.trim();
  if (!template || (currentMessage !== '' && currentMessage !== generatedServiceMessage)) return;

  messageInput.value = template;
  generatedServiceMessage = template;
  messageCount.textContent = `${messageInput.value.length}/500`;
  validateMessage();
}

serviceSelect.addEventListener('change', fillServiceMessage);

// Кнопки карточек передают выбранную услугу по dataset прямо в форму.
document.getElementById('services-list').addEventListener('click', event => {
  const button = event.target.closest('.service-order');
  if (!button) return;
  serviceSelect.value = button.dataset.service;
  validateService(); fillServiceMessage();
  contactForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
  nameInput.focus();
});

contactForm.addEventListener('submit', async event => {
  event.preventDefault();
  if (sending) return;
  setState('idle');

  const nameValid = validateName();
  const emailValid = validateEmail();
  const phoneValid = validatePhone();
  const serviceValid = validateService();
  const messageValid = validateMessage();
  const agreementValid = validateAgreement();
  if (!(nameValid && emailValid && phoneValid && serviceValid && messageValid && agreementValid)) {
    return;
  }

  const data = Object.fromEntries(new FormData(contactForm).entries());
  console.log('Заявка обработана локально:', data);
  sending = true;
  sendBtn.disabled = true;
  setState('loading', 'Отправляем заявку…');
  try {
    const result = await sendForm(Math.random() > 0.3);
    contactForm.reset();
    messageInput.value = '';
    messageCount.textContent = '0/500';
    [
      [nameInput, nameError], [emailInput, emailError], [phoneInput, phoneError],
      [serviceSelect, serviceError], [messageInput, messageError], [agreementInput, agreementError]
    ].forEach(([input, error]) => {
      error.textContent = '';
      input.classList.remove('invalid', 'valid');
      input.removeAttribute('aria-invalid');
    });
    localStorage.removeItem('draft');
    setState('success', result);
  } catch (error) {
    setState('error', error.message);
  } finally {
    sending = false;
    sendBtn.disabled = false;
  }
});


}
