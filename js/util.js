const DEFAULT_DEBOUNCE_DELAY = 500;

/**
 * Проверяет, нажата ли клавиша Escape.
 * @param {KeyboardEvent} evt - Событие клавиатуры.
 * @returns {boolean} true, если нажата клавиша Escape.
 */
function isEscapeKey(evt) {
  return evt.key === 'Escape';
}

/**
 * Устраняет дребезг вызовов функции.
 * @param {Function} callback - Целевая функция.
 * @param {number} [timeoutDelay=DEFAULT_DEBOUNCE_DELAY] - Задержка в миллисекундах.
 * @returns {Function} Обёртка с задержкой.
 */
function debounce(callback, timeoutDelay = DEFAULT_DEBOUNCE_DELAY) {
  let timeoutId;

  return (...rest) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => callback.apply(this, rest), timeoutDelay);
  };
}

export { isEscapeKey, debounce };
