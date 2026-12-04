const tossButton = document.getElementById('toss-button');
const coin = document.getElementById('coin');

function chance(probability){

    const num = Math.random();
    console.log(num);

    return num < probability;
    
}

tossButton.addEventListener('click', () => {

    if (chance(0.50)) {
        coin.textContent = 'H';
    }
    else {
        coin.textContent = 'T';
    }

})