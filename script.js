
const ctx = document.getElementById('probabilityChart').getContext('2d');

// Initialize the chart
const probChart = new Chart(ctx, {
    type: 'line',
    data: {
        labels: [], // X-axis: Total tosses (1, 2, 3...)
        datasets: [
            {
                label: 'Experimental Probability',
                data: [], // Y-axis: Running average (Heads / Total)
                borderColor: '#2563eb',
                backgroundColor: 'rgba(37, 99, 235, 0.1)',
                borderWidth: 2,
                pointRadius: 0, // Hides dots so large numbers of tosses look smooth
                tension: 0.1
            },
            {
                label: 'Theoretical Probability (0.5)',
                data: [], // Y-axis: Always 0.5
                borderColor: '#ef4444',
                borderWidth: 2,
                pointRadius: 0,
                fill: false
            }
        ]
    },
    options: {
        animation: false, // Disabling animation makes rapid updates much faster
        scales: {
            x: {
                title: { display: true, text: 'Number of Tosses' }
            },
            y: {
                min: 0,
                max: 1,
                title: { display: true, text: 'Probability of Heads' }
            }
        }
    }
});

const tossInput = document.getElementById('ctv');
const tossButton = document.getElementById('toss-button');
const coin = document.getElementById('coin');

let clogs = [];
let csno = 0;
let cCounts = [0, 0];

let ctv = 1;

tossInput.addEventListener('change', () => {
    ctv = tossInput.value;
})

tossInput.addEventListener('keydown', function (event) {
    if (event.key === 'Enter') {
        event.preventDefault();
        tossInput.blur();
        execCoin();
        tossInput.focus();
    }
})

function tossCoin() {

    csno++;

    const num = Math.random();
    const result = num < 0.50 ? 0 : 1;
    cCounts[result]++;

    pushCLog(csno, num, result);
    updateCProb();

    const experimentalProb = cCounts[1] / csno;
    probChart.data.labels.push(csno);
    probChart.data.datasets[0].data.push(experimentalProb);
    probChart.data.datasets[1].data.push(0.5);

    return result;
}

function pushCLog(csno, num, res) {

    clogs.push({ csno, num, res });

    const tbody = document.getElementById('ctbody');
    const newRow = tbody.insertRow(-1);

    const csnoCell = newRow.insertCell(0);
    const numCell = newRow.insertCell(1);
    const resCell = newRow.insertCell(2);

    csnoCell.textContent = csno;
    numCell.textContent = num.toFixed(7);
    resCell.textContent = res ? 'H' : 'T';

    const wrapper = document.getElementById('tw1');
    wrapper.scrollTop = wrapper.scrollHeight;
}

function updateCProb() {

    const cells = document.querySelectorAll('.cpr');
    cells.forEach((cell, index) => {
        cell.textContent = (cCounts[index] / csno).toFixed(7);
    })
}

function execCoin() {
    for (let i = 0; i < ctv; i++) {
        coin.textContent = tossCoin() ? 'H' : 'T';
    }
    probChart.update();
}

tossButton.addEventListener('click', () => {
    execCoin();
})

//
// DICE
//

const diceInput = document.getElementById('drv')
const rollButton = document.getElementById('roll-button');
const dice = document.getElementById('dice');

let dlogs = [];
let dsno = 0;
let dCounts = [0, 0, 0, 0, 0, 0];

let drv = 1;

diceInput.addEventListener('change', () => {
    drv = diceInput.value
})

diceInput.addEventListener('keydown', function (event) {
    if (event.key === 'Enter') {
        event.preventDefault();
        diceInput.blur();
        execDice();
        diceInput.focus();
    }
})

function rollDice() {

    dsno++;

    const num = Math.random();
    const index = Math.floor(num * 6);
    const result = index + 1;
    dCounts[index]++;

    pushDLog(dsno, num, result);
    updateDProb();

    return result;
}

function pushDLog(dsno, num, res) {

    dlogs.push({ dsno, num, res });

    const tbody = document.getElementById('dtbody');
    const newRow = tbody.insertRow(-1);

    const csnoCell = newRow.insertCell(0);
    const numCell = newRow.insertCell(1);
    const resCell = newRow.insertCell(2);

    csnoCell.textContent = dsno;
    numCell.textContent = num.toFixed(7);
    resCell.textContent = res;

    const wrapper = document.getElementById('tw2');
    wrapper.scrollTop = wrapper.scrollHeight;
}

function updateDProb() {

    const cells = document.querySelectorAll('.dpr');

    cells.forEach((cell, index) => {
        cell.textContent = (dCounts[index] / dsno).toFixed(7);
    })
}

function execDice() {
    for (let i = 0; i < drv; i++) {
        dice.textContent = rollDice();
    }
}

rollButton.addEventListener('click', () => {

    execDice();

})