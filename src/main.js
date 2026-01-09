import './style.scss';

import { DateTime } from 'luxon';
import Modal from 'bootstrap/js/dist/modal'; // импортируем только modal (не весь bootstrap)

const btn = document.getElementById('showTimeBtn');
const timeText = document.getElementById('timeText');
const modalEl = document.getElementById('timeModal');

const modal = new Modal(modalEl);

btn.addEventListener('click', () => {
  const now = DateTime.local()
    .setLocale('ru')
    .toFormat('dd.LL.y HH:mm:ss');

  timeText.textContent = now;
  modal.show();
});
