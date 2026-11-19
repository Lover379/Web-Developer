
const date = new Date();

const year = date.getFullYear();
const month = date.getMonth();
const today = date.getDate();

const monthNames = [
    "Январь", "Февраль", "Март",
    "Апрель", "Май", "Июнь",
    "Июль", "Август", "Сентябрь",
    "Октябрь", "Ноябрь", "Декабрь"
];

document.getElementById("month").textContent =
    monthNames[month] + " " + year;

const firstDay = new Date(year, month, 1).getDay();
const daysInMonth = new Date(year, month + 1, 0).getDate();

let startDay = firstDay === 0 ? 6 : firstDay - 1;

const calendarBody = document.getElementById("calendar-body");

let row = document.createElement("tr");

for (let i = 0; i < startDay; i++) {
    row.appendChild(document.createElement("td"));
}

for (let day = 1; day <= daysInMonth; day++) {
    const cell = document.createElement("td");

    cell.textContent = day;

    if (day === today) {
        cell.classList.add("today");
    }

    row.appendChild(cell);

    if ((startDay + day) % 7 === 0) {
        calendarBody.appendChild(row);
        row = document.createElement("tr");
    }
}

if (row.children.length > 0) {
    calendarBody.appendChild(row);
}
