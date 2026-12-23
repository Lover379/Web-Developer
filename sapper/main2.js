
const size = 12;
const mineCount = 20;

const grid = document.getElementById('grid');
const status = document.getElementById('status');
const restart = document.getElementById('restart');
const mineCounter = document.getElementById('mineCount');
const flagCounter = document.getElementById('flagCount');

let cells = [];
let started = false;
let finished = false;
let openedCount = 0;
let flagCount = 0;
let activeCell = null;

function newGame() {
    grid.replaceChildren();

    cells = [];
    started = false;
    finished = false;
    openedCount = 0;
    flagCount = 0;

    for (let y = 0; y < size; y++) {
        const row = [];

        for (let x = 0; x < size; x++) {
            const button = document.createElement('button');

            button.type = 'button';
            button.className = 'cell';
            button.tabIndex = -1;

            const cell = {
                x: x,
                y: y,
                button: button,
                mine: false,
                open: false,
                flag: false,
                nearby: 0
            };

            button.addEventListener('focus', function() {
                selectCell(cell);
            });

            button.addEventListener('click', function() {
                openCell(cell);
            });

            button.addEventListener('contextmenu', function(event) {
                event.preventDefault();
                button.focus();
                toggleFlag(cell);
            });

            row.push(cell);
            grid.append(button);
        }

        cells.push(row);
    }

    activeCell = cells[0][0];
    activeCell.button.tabIndex = 0;

    updateCounters();
    showStatus('Открой любую клетку, чтобы начать игру.');
}

function showStatus(message) {
    status.textContent = message;
}

function updateCounters() {
    mineCounter.textContent = mineCount;
    flagCounter.textContent = flagCount;
}

function drawCell(cell, exploded = false) {
    const button = cell.button;

    button.className = 'cell';
    button.textContent = '';

    let label = 'закрыта';

    if (cell.open) {
        button.classList.add('open');

        if (cell.mine) {
            button.classList.add('mine');
            button.textContent = '💣';
            label = 'мина';
        } else if (cell.nearby > 0) {
            button.textContent = cell.nearby;
            button.classList.add('number-' + cell.nearby);
            label = 'мин рядом: ' + cell.nearby;
        } else {
            label = 'пустая';
        }
    } else if (cell.flag) {
        button.textContent = '🚩';
        button.classList.add('flagged');
        label = 'помечена флагом';
    }

    if (exploded) {
        button.textContent = '💥';
    }

    button.setAttribute(
        'aria-label',
        'Строка ' + (cell.y + 1) +
        ', столбец ' + (cell.x + 1) +
        ', ' + label
    );
}

function getNeighbors(cell) {
    const result = [];

    for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
            if (dx === 0 && dy === 0) {
                continue;
            }

            const y = cell.y + dy;
            const x = cell.x + dx;

            if (y >= 0 && y < size && x >= 0 && x < size) {
                result.push(cells[y][x]);
            }
        }
    }

    return result;
}

function placeMines(firstCell) {
    let currentMineCount = 0;

    while (currentMineCount < mineCount) {
        const x = Math.floor(Math.random() * size);
        const y = Math.floor(Math.random() * size);

        const cell = cells[y][x];

        if (cell !== firstCell && !cell.mine) {
            cell.mine = true;
            currentMineCount++;
        }
    }

    calculateNumbers();
}

function calculateNumbers() {
    for (const row of cells) {
        for (const cell of row) {
            cell.nearby = getNeighbors(cell).filter(function(neighbor) {
                return neighbor.mine;
            }).length;
        }
    }
}

function openCell(cell) {
    if (finished || cell.open || cell.flag) {
        return;
    }

    const detail = {
        x: cell.x,
        y: cell.y
    };

    if (!started) {
        grid.dispatchEvent(new CustomEvent('mine.start', {
            detail: detail
        }));
    }

    grid.dispatchEvent(new CustomEvent('mine.step', {
        detail: detail
    }));
}

function toggleFlag(cell) {
    if (finished || cell.open) {
        return;
    }

    cell.flag = !cell.flag;

    flagCount += cell.flag ? 1 : -1;

    drawCell(cell);
    updateCounters();

    showStatus(started ? 'Игра идёт.' : 'Открой любую клетку, чтобы начать игру.');
}

function openArea(cell) {
    if (cell.open || cell.flag || cell.mine) {
        return;
    }

    cell.open = true;
    openedCount++;

    drawCell(cell);

    if (cell.nearby === 0) {
        for (const neighbor of getNeighbors(cell)) {
            openArea(neighbor);
        }
    }
}

function endGame(win, explodedCell = null) {
    grid.dispatchEvent(new CustomEvent('mine.end', {
        detail: {
            result: win ? 'win' : 'loss',
            x: explodedCell ? explodedCell.x : null,
            y: explodedCell ? explodedCell.y : null
        }
    }));
}

grid.addEventListener('mine.start', function(event) {
    const x = event.detail.x;
    const y = event.detail.y;

    placeMines(cells[y][x]);

    started = true;

    showStatus('Игра началась!');
});

grid.addEventListener('mine.step', function(event) {
    if (finished) {
        return;
    }

    const x = event.detail.x;
    const y = event.detail.y;

    const cell = cells[y][x];

    if (cell.mine) {
        endGame(false, cell);
        return;
    }

    openArea(cell);

    if (openedCount === size * size - mineCount) {
        endGame(true);
    } else {
        showStatus('Игра идёт. Удачи!');
    }
});

grid.addEventListener('mine.end', function(event) {
    finished = true;

    const result = event.detail.result;
    const x = event.detail.x;
    const y = event.detail.y;

    if (result === 'win') {
        showStatus('Победа! Все безопасные клетки открыты!');
        return;
    }

    const explodedCell = cells[y][x];

    for (const row of cells) {
        for (const cell of row) {
            if (cell.mine) {
                cell.open = true;
                drawCell(cell, cell === explodedCell);
            }
        }
    }

    showStatus('Ты открыл мину! Игра окончена.');
});

function selectCell(cell) {
    if (activeCell) {
        activeCell.button.tabIndex = -1;
    }

    activeCell = cell;
    activeCell.button.tabIndex = 0;
}

function moveCursor(dx, dy) {
    const x = activeCell.x + dx;
    const y = activeCell.y + dy;

    if (x >= 0 && x < size && y >= 0 && y < size) {
        cells[y][x].button.focus();
    }
}

grid.addEventListener('keydown', function(event) {
    if (event.key === 'ArrowLeft') {
        event.preventDefault();
        moveCursor(-1, 0);
    }

    if (event.key === 'ArrowRight') {
        event.preventDefault();
        moveCursor(1, 0);
    }

    if (event.key === 'ArrowUp') {
        event.preventDefault();
        moveCursor(0, -1);
    }

    if (event.key === 'ArrowDown') {
        event.preventDefault();
        moveCursor(0, 1);
    }

    if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();

        if (event.repeat) {
            return;
        }

        if (event.ctrlKey) {
            toggleFlag(activeCell);
        } else {
            openCell(activeCell);
        }
    }
});

restart.addEventListener('click', function() {
    newGame();
    activeCell.button.focus();
});

newGame();
