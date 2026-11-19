document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('.settings_form');
    const addPhoneBtn = form.querySelector('.add_phone');
    const MAX_PHONES = 2;

    // Элементы визитки
    const card = {
        org: document.querySelector('.visitka_org'),
        name: document.querySelector('.visitka_name'),
        position: document.querySelector('.visitka_jobtitle'),
        phone: document.querySelector('.visitka_phone'),
        email: document.querySelector('.visitka_email'),
        address: document.querySelector('.visitka_address'),
    };

    // Красим кружки выбора цвета: цвет берём из value радиокнопки (задаётся в index.html)
    form.querySelectorAll('.color input').forEach((input) => {
        input.nextElementSibling.style.background = input.value;
    });

    // Значение выбранного radio по имени группы
    const checkedValue = (name) =>
        form.querySelector(`input[name="${name}"]:checked`).value;

    // Текст из поля (без лишних пробелов по краям)
    const textValue = (id) => form.querySelector(`#${id}`).value.trim();

    // Применяет выравнивание, размер и цвет к блоку визитки
    function applyTextStyle(element, prefix) {
        element.style.textAlign = checkedValue(`${prefix}-align`);
        element.style.fontSize = `${checkedValue(`${prefix}-size`)}px`;
        element.style.color = checkedValue(`${prefix}-color`);
    }

    function getPhones() {
        return [...form.querySelectorAll('input[name="phone"]')]
            .map((input) => input.value.trim())
            .filter(Boolean);
    }

    // Выводит телефоны по одному в строке
    function renderPhones(phones) {
        const nodes = [];
        phones.forEach((phone, i) => {
            if (i > 0) nodes.push(document.createElement('br'));
            nodes.push(document.createTextNode(phone));
        });
        card.phone.replaceChildren(...nodes);
    }

    // Применение настроек
    function applySettings() {
        // Организация
        card.org.textContent = textValue('org');

        // ФИО
        card.name.textContent = textValue('fio');
        applyTextStyle(card.name, 'fio');

        // Должность
        card.position.textContent = textValue('position');
        applyTextStyle(card.position, 'position');

        // Телефоны
        renderPhones(getPhones());

        // E-mail и адрес
        const showEmail = form.querySelector('[name="email-show"]').checked;
        const showAddress = form.querySelector('[name="address-show"]').checked;

        card.email.textContent = showEmail ? textValue('email') : '';
        card.address.textContent = showAddress ? textValue('address') : '';
    }

    // Добавление ещё одного телефона
    // Прячем кнопку добавления, когда достигнут лимит
    function updateAddButton() {
        const count = form.querySelectorAll('input[name="phone"]').length;
        addPhoneBtn.style.display = count >= MAX_PHONES ? 'none' : '';
    }

    addPhoneBtn.addEventListener('click', () => {
        if (form.querySelectorAll('input[name="phone"]').length >= MAX_PHONES) return;

        const row = document.createElement('div');
        row.className = 'settings_row phone_row';

        const input = document.createElement('input');
        input.type = 'text';
        input.name = 'phone';
        input.setAttribute('aria-label', 'Телефон');

        const removeBtn = document.createElement('button');
        removeBtn.type = 'button';
        removeBtn.className = 'remove_phone';
        removeBtn.setAttribute('aria-label', 'Удалить телефон');

        removeBtn.addEventListener('click', () => {
            row.remove();
            updateAddButton();
        });

        row.append(input, removeBtn);
        addPhoneBtn.before(row);
        input.focus();
        updateAddButton();
    });

    // Кнопка "Применить"
    form.addEventListener('submit', (event) => {
        event.preventDefault(); // не перезагружаем страницу
        applySettings();
    });

    // Применяем значения по умолчанию при загрузке
    applySettings();
});