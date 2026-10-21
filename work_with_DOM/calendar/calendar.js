const today = new Date();
const year = today.getFullYear();
const month = today.getMonth(); // 0-11

const monthNames = [
    'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
    'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'
];
const weekDays = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

const title = document.createElement('h2');
title.textContent = `${monthNames[month]} ${year}`;
document.body.appendChild(title);

const table = document.createElement('table');

const thead = document.createElement('thead');
const headerRow = document.createElement('tr');
weekDays.forEach(day => {
    const th = document.createElement('th');
    th.textContent = day;
    headerRow.appendChild(th);
});
thead.appendChild(headerRow);
table.appendChild(thead);

const tbody = document.createElement('tbody');

const firstDay = new Date(year, month, 1);
const daysInMonth = new Date(year, month + 1, 0).getDate();

let startDay = firstDay.getDay();
// Смещение воскресенья в конец
startDay = (startDay === 0) ? 6 : startDay - 1;

let row = document.createElement('tr');

for (let i = 0; i < startDay; i++) {
    row.appendChild(document.createElement('td'));
}

for (let day = 1; day <= daysInMonth; day++) {
    const td = document.createElement('td');
    td.textContent = day;
    row.appendChild(td);

    if ((startDay + day) % 7 === 0) {
        tbody.appendChild(row);
        row = document.createElement('tr');
    }
}

if (row.children.length > 0) {
    tbody.appendChild(row);
}

table.appendChild(tbody);
document.body.appendChild(table);