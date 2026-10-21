"use strict";

const size = 10;

const table = document.createElement('table');

for (let row = 0; row < size; row++) {
    const tr = document.createElement('tr');
    for (let col = 0; col < size; col++) {
        const th = document.createElement('th');
        if (row === 0) {
            th.textContent = col;
        }
        else if (col === 0) {
            th.textContent = row;
        }
        else {
            th.textContent = row * col;
        }
        tr.append(th);
    }
    table.append(tr);
}
document.body.appendChild(table);