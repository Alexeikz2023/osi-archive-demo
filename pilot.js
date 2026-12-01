'use strict';

// State belongs to this tab only. This is not application authorization.
const cards = [
  ['Офис ОСИ', 'Учебная заявка', 'Оператор сверяет учебную запись. Вводить личные данные не нужно.', 'Не выдан', 'Оформить заявку', 'Начните с оформления заявки.'],
  ['Администратор', 'Заявка на рассмотрении', 'В рабочем кабинете администратор сверяет право собственности в Казахстане.', 'Ожидает решения', 'Одобрить и выдать доступ', 'Учебная заявка оформлена.'],
  ['Собственник', 'Вход в архив', 'Тестовый доступ выдан. На этой странице не используются настоящие токены или коды.', 'Действует', 'Открыть архив', 'Доступ выдан.'],
  ['Собственник', 'Документ доступен', 'Прочитайте образец, затем отзовите доступ от имени администратора.', 'Действует', 'Отозвать доступ', 'Учебный документ открыт.'],
  ['Собственник', 'Доступ отозван', 'Повторите запрос из того же учебного сеанса.', 'Отозван', 'Попробовать открыть снова', 'Документ скрыт. Проверьте повторное открытие.'],
  ['Собственник', 'Проверка завершена', 'Интерфейс показал отказ. Чтобы повторить тест, начните заново.', 'Отозван', 'Доступ закрыт', 'Отказано: доступ к документу отозван.'],
];
let state = 0;
const el = id => document.getElementById(id);
const fields = ['role', 'stage', 'detail', 'access', 'primary', 'status'];
const steps = [...el('steps').children];
function render() {
  fields.forEach((id, i) => { el(id).textContent = cards[state][i]; });
  el('document').hidden = state !== 3;
  el('status').classList.toggle('denied', state === 5);
  steps.forEach((step, i) => {
    if (i === Math.min(state, 3)) step.setAttribute('aria-current', 'step');
    else step.removeAttribute('aria-current');
  });
  el('primary').disabled = state === cards.length - 1;
}
el('primary').addEventListener('click', () => {
  if (state < cards.length - 1) state++;
  render();
  if (state === cards.length - 1) el('reset').focus();
});
el('reset').addEventListener('click', () => {
  state = 0;
  render();
  el('primary').focus();
});
render();
