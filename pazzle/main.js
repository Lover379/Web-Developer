
const cols = 9;
const rows = 6;
const size = 50;

const tray = document.querySelector("#tray");
const board = document.querySelector("#board");
const status = document.querySelector("#status");

let dragged = null;

function startGame() {
    tray.innerHTML = "";
    board.innerHTML = "";
    status.textContent = "";
    board.classList.remove("solved");

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            let num = r * cols + c;

            let cell = document.createElement("div");
            cell.className = "cell";
            cell.dataset.index = num;

            cell.addEventListener("dragover", function(e) {
                e.preventDefault();
                cell.classList.add("over");
            });

            cell.addEventListener("dragleave", function() {
                cell.classList.remove("over");
            });

            cell.addEventListener("drop", function(e) {
                e.preventDefault();
                cell.classList.remove("over");

                if (!dragged) return;

                let old = cell.firstElementChild;
                let parent = dragged.parentElement;

                if (old) {
                    if (parent.classList.contains("cell")) {
                        parent.append(old);
                    } else {
                        old.classList.remove("placed");
                        old.style.left = dragged.style.left;
                        old.style.top = dragged.style.top;
                        tray.append(old);
                    }
                }

                dragged.classList.add("placed");
                dragged.style.left = "";
                dragged.style.top = "";
                cell.append(dragged);

                checkGame();
            });

            board.append(cell);

            let tile = document.createElement("div");
            tile.className = "tile";
            tile.draggable = true;
            tile.dataset.index = num;

            tile.style.backgroundPosition =
                -c * size + "px " + -r * size + "px";

            tile.style.left = Math.random() * Math.max(0, tray.clientWidth - size) + "px";
            tile.style.top = Math.random() * Math.max(0, tray.clientHeight - size) + "px";

            tile.addEventListener("dragstart", function() {
                dragged = tile;
            });

            tile.addEventListener("dragend", function() {
                dragged = null;
            });

            tray.append(tile);
        }
    }
}

function checkGame() {
    for (let i = 0; i < board.children.length; i++) {
        let cell = board.children[i];
        let tile = cell.firstElementChild;

        if (!tile || tile.dataset.index != cell.dataset.index) {
            board.classList.remove("solved");
            status.textContent = "";
            return;
        }
    }

    board.classList.add("solved");
    status.textContent = "Пазл собран!";
}

tray.addEventListener("dragover", function(e) {
    e.preventDefault();
});

tray.addEventListener("drop", function(e) {
    e.preventDefault();

    if (!dragged) return;

    let rect = tray.getBoundingClientRect();

    let x = e.clientX - rect.left - size / 2;
    let y = e.clientY - rect.top - size / 2;

    x = Math.max(0, Math.min(x, tray.clientWidth - size));
    y = Math.max(0, Math.min(y, tray.clientHeight - size));

    dragged.classList.remove("placed");
    dragged.style.left = x + "px";
    dragged.style.top = y + "px";

    tray.append(dragged);

    board.classList.remove("solved");
    status.textContent = "";
});

startGame();
