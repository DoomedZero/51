
const ctx = document.getElementById('coinProbabilityChart').getContext('2d');

const cpc = new Chart(ctx, {
    type: 'line',
    data: {
        labels: [],
        datasets: [
            {
                label: 'Heads (Experimental)', data: [], borderColor: '#2563eb',
                borderWidth: 2, pointRadius: 0, tension: 0.1
            },
            {
                label: 'Tails (Experimental)', data: [], borderColor: '#ef4444',
                borderWidth: 2, pointRadius: 0, tension: 0.1
            },
            {
                label: 'Theoretical (0.5)', data: [], borderColor: '#10b981',
                borderDash: [10, 5], borderDashOffset: 0, borderWidth: 2, pointRadius: 0, fill: false
            }
        ]
    },
    options: {
        animation: false,
        scales: {
            x: {
                title: { display: true, text: 'Number of Tosses' }
            },
            y: {
                min: 0,
                max: 1,
                title: { display: true, text: 'Probability' }
            }
        },
        responsive: true,
        maintainAspectRatio: false
    }
});

const freqCtx = document.getElementById('coinFrequencyChart').getContext('2d');

const cfc = new Chart(freqCtx, {
    type: 'bar',
    data: {
        labels: ['Heads', 'Tails'],
        datasets: [{
            label: 'Total Count',
            data: [], // Matches cCounts[0] and cCounts[1]
            backgroundColor: [
                'rgba(37, 99, 235, 0.7)', // Blue for Heads
                'rgba(239, 68, 68, 0.7)'  // Red for Tails
            ],
            borderColor: ['#2563eb', '#ef4444'],
            borderWidth: 2
        }]
    },
    options: {
        animation: false,
        scales: {
            y: {
                beginAtZero: true,
                ticks: { precision: 0 }, // Keeps counts as whole numbers
                title: { display: true, text: 'Frequency (Count)' }
            }
        },
        plugins: {
            legend: { display: false } // Hidden since X-axis already labels Heads/Tails
        },
        responsive: true,
        maintainAspectRatio: false
    }
});


const dtx = document.getElementById('diceProbabilityChart').getContext('2d');

const dpc = new Chart(dtx, {
    type: 'line',
    data: {
        labels: [],
        datasets: [
            {
                label: 'Face 1', data: [], borderColor: 'rgba(37, 99, 235, 0.85)',
                borderWidth: 1.8, pointRadius: 0, tension: 0.1
            },
            {
                label: 'Face 2', data: [], borderColor: 'rgba(239, 68, 68, 0.85)',
                borderWidth: 1.8, pointRadius: 0, tension: 0.1
            },
            {
                label: 'Face 3', data: [], borderColor: 'rgba(245, 158, 11, 0.85)',
                borderWidth: 1.8, pointRadius: 0, tension: 0.1
            },
            {
                label: 'Face 4', data: [], borderColor: 'rgba(139, 92, 246, 0.85)',
                borderWidth: 1.8, pointRadius: 0, tension: 0.1
            },
            {
                label: 'Face 5', data: [], borderColor: 'rgba(6, 182, 212, 0.85)',
                borderWidth: 1.8, pointRadius: 0, tension: 0.1
            },
            {
                label: 'Face 6', data: [], borderColor: 'rgba(236, 72, 153, 0.85)',
                borderWidth: 1.8, pointRadius: 0, tension: 0.1
            },
            {
                label: 'Theoretical (1/6 ≈ 0.167)',
                data: [],
                borderColor: '#10b981',
                borderDash: [10, 5],
                borderDashOffset: 0,
                borderWidth: 2,
                pointRadius: 0,
                fill: false
            }
        ]
    },
    options: {
        animation: false,
        scales: {
            x: {
                title: { display: true, text: 'Number of Rolls' }
            },
            y: {
                min: 0,
                max: 1,
                title: { display: true, text: 'Probability' }
            }
        },
        responsive: true,
        maintainAspectRatio: false
    }
});

const dFreqCtx = document.getElementById('diceFrequencyChart').getContext('2d');

const dfc = new Chart(dFreqCtx, {
    type: 'bar',
    data: {
        labels: ['Face 1', 'Face 2', 'Face 3', 'Face 4', 'Face 5', 'Face 6'],
        datasets: [{
            label: 'Roll Count',
            data: [], // Matches dCounts[0..5]
            backgroundColor: [
                'rgba(37, 99, 235, 0.7)',  // Face 1 (Blue)
                'rgba(239, 68, 68, 0.7)',  // Face 2 (Red)
                'rgba(245, 158, 11, 0.7)', // Face 3 (Amber)
                'rgba(139, 92, 246, 0.7)', // Face 4 (Purple)
                'rgba(6, 182, 212, 0.7)',  // Face 5 (Cyan)
                'rgba(236, 72, 153, 0.7)'  // Face 6 (Pink)
            ],
            borderColor: [
                'rgba(37, 99, 235, 1)',
                'rgba(239, 68, 68, 1)',
                'rgba(245, 158, 11, 1)',
                'rgba(139, 92, 246, 1)',
                'rgba(6, 182, 212, 1)',
                'rgba(236, 72, 153, 1)'
            ],
            borderWidth: 2
        }]
    },
    options: {
        animation: false,
        scales: {
            x: {
                title: { display: true, text: 'Dice Face' }
            },
            y: {
                beginAtZero: true,
                ticks: { precision: 0 }, // Keeps counts as whole numbers
                title: { display: true, text: 'Frequency (Count)' }
            }
        },
        plugins: {
            legend: { display: false } // Hidden since X-axis labels each face
        },
        responsive: true,
        maintainAspectRatio: false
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

    clogs.push({ csno, num, res: result });

    cpc.data.labels.push(csno);
    cpc.data.datasets[0].data.push(cCounts[0] / csno);
    cpc.data.datasets[1].data.push(cCounts[1] / csno);
    cpc.data.datasets[2].data.push(0.5);

    return result;
}

function updateCProb() {

    const cells = document.querySelectorAll('.cpr');
    cells.forEach((cell, index) => {
        cell.textContent = (cCounts[index] / csno).toFixed(7);
    })
}

function execCoin() {

    const startIdx = clogs.length;
    let lastresult = 0;

    for (let i = 0; i < ctv; i++) {
        lastresult = tossCoin();
    }

    coin.textContent = lastresult ? 'H' : 'T';
    updateCProb();
    renderCoinLogs(startIdx);
    cpc.update();
    cfc.data.datasets[0].data = [cCounts[0], cCounts[1]];
    cfc.update();
}

function renderCoinLogs(startIdx) {
    const tbody = document.getElementById('ctbody');
    const fragment = document.createDocumentFragment();

    for (let i = startIdx; i < clogs.length; i++) {
        const { csno, num, res } = clogs[i];
        const newRow = document.createElement('tr');
        newRow.innerHTML = `
            <td>${csno}</td>
            <td>${num.toFixed(7)}</td>
            <td>${res ? 'H' : 'T'}</td>
        `;
        fragment.appendChild(newRow);
    }

    tbody.appendChild(fragment);

    while (tbody.rows.length > 100) {
        tbody.deleteRow(0);
    }

    const wrapper = document.getElementById('tw1');
    wrapper.scrollTop = wrapper.scrollHeight;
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

    dlogs.push({ dsno, num, res: result });

    dpc.data.labels.push(dsno);
    for (let i = 0; i < 6; i++) {
        dpc.data.datasets[i].data.push(dCounts[i] / dsno);
    }
    dpc.data.datasets[6].data.push(1 / 6);

    return result;
}

function updateDProb() {

    const cells = document.querySelectorAll('.dpr');

    cells.forEach((cell, index) => {
        cell.textContent = (dCounts[index] / dsno).toFixed(7);
    })
}

function execDice() {

    const startIdx = dlogs.length;
    let lr;

    for (let i = 0; i < drv; i++) {
        lr = rollDice();
    }

    dice.textContent = lr;
    updateDProb();
    renderDiceLogs(startIdx);
    dpc.update();
    dfc.data.datasets[0].data = [...dCounts];
    dfc.update();
}

function renderDiceLogs(startIdx) {
    const tbody = document.getElementById('dtbody');
    const fragment = document.createDocumentFragment();

    for (let i = startIdx; i < dlogs.length; i++) {
        const { dsno, num, res } = dlogs[i];
        const newRow = document.createElement('tr');
        newRow.innerHTML = `
            <td>${dsno}</td>
            <td>${num.toFixed(7)}</td>
            <td>${res}</td>
        `;
        fragment.appendChild(newRow);
    }

    tbody.appendChild(fragment);

    while (tbody.rows.length > 100) {
        tbody.deleteRow(0);
    }

    const wrapper = document.getElementById('tw2');
    wrapper.scrollTop = wrapper.scrollHeight;
}

rollButton.addEventListener('click', () => {

    execDice();

})