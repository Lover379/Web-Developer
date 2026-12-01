
const applyButton = document.getElementById("apply");

// ========================================
// Добавление телефона
// ========================================

document.getElementById("addPhone").addEventListener("click", function () {
    const phones = document.getElementById("phones");

    const input = document.createElement("input");

    input.type = "text";
    input.className = "phone";
    input.placeholder = "Введите телефон";

    phones.appendChild(input);
});

// ========================================
// Выравнивание текста
// ========================================

document.querySelectorAll(".align-buttons").forEach(function (group) {
    const targetId = group.dataset.target;

    group.querySelectorAll("button").forEach(function (button) {
        button.addEventListener("click", function () {

            group.querySelectorAll("button").forEach(function (item) {
                item.classList.remove("active");
            });

            button.classList.add("active");

            const align = button.dataset.align;

            if (targetId === "nameAlign") {
                document.getElementById("cardName").style.textAlign = align;
            }

            if (targetId === "positionAlign") {
                document.getElementById("cardPosition").style.textAlign = align;
            }
        });
    });
});

// ========================================
// Размер текста
// ========================================

document.querySelectorAll(".size-buttons").forEach(function (group) {
    const targetId = group.dataset.target;

    group.querySelectorAll("button").forEach(function (button) {
        button.addEventListener("click", function () {

            group.querySelectorAll("button").forEach(function (item) {
                item.classList.remove("selected");
            });

            button.classList.add("selected");

            const size = button.dataset.size;

            if (targetId === "nameSize") {
                document.getElementById("cardName").style.fontSize = size + "px";
            }

            if (targetId === "positionSize") {
                document.getElementById("cardPosition").style.fontSize = size + "px";
            }
        });
    });
});

// ========================================
// Цвет текста
// ========================================

document.querySelectorAll(".color-palette").forEach(function (palette) {
    const targetId = palette.dataset.target;

    palette.querySelectorAll(".color").forEach(function (button) {
        button.addEventListener("click", function () {

            palette.querySelectorAll(".color").forEach(function (item) {
                item.classList.remove("active");
            });

            button.classList.add("active");

            const color = button.dataset.color;

            if (targetId === "nameColor") {
                document.getElementById("cardName").style.color = color;
            }

            if (targetId === "positionColor") {
                document.getElementById("cardPosition").style.color = color;
            }
        });
    });
});

// ========================================
// Применение настроек
// ========================================

applyButton.addEventListener("click", function () {

    // Организация
    const company = document.getElementById("company").value;

    document.getElementById("cardCompany").textContent = company;

    // ФИО
    const name = document.getElementById("name").value;

    document.getElementById("cardName").textContent = name;

    // Должность
    const position = document.getElementById("position").value;

    document.getElementById("cardPosition").textContent = position;

    // Телефоны
    const phoneInputs = document.querySelectorAll(".phone");
    const cardPhones = document.getElementById("cardPhones");

    cardPhones.innerHTML = "";

    phoneInputs.forEach(function (input) {

        const phone = input.value.trim();

        if (phone !== "") {
            const phoneElement = document.createElement("div");

            phoneElement.textContent = phone;

            cardPhones.appendChild(phoneElement);
        }

    });

    cardPhones.style.display =
        cardPhones.children.length > 0 ? "block" : "none";

    // E-mail
    const email = document.getElementById("email").value;
    const showEmail = document.getElementById("showEmail").checked;

    const cardEmail = document.getElementById("cardEmail");

    cardEmail.textContent = email;
    cardEmail.style.display = showEmail && email.trim() !== ""
        ? "block"
        : "none";

    // Адрес
    const address = document.getElementById("address").value;
    const showAddress = document.getElementById("showAddress").checked;

    const cardAddress = document.getElementById("cardAddress");

    cardAddress.textContent = address;
    cardAddress.style.display = showAddress && address.trim() !== ""
        ? "block"
        : "none";

});
