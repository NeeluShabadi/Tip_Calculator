const billInput = document.getElementById('bill-input');
const tipButtons = document.querySelectorAll('.tip-percent-btn');
const customTipInput = document.getElementById('custom-tip-input');
const peopleInput = document.getElementById('people-input');
const tipAmountDisplay = document.getElementById('tip-amount-display');
const totalAmountDisplay = document.getElementById('total-amount-display');
const resetButton = document.getElementById('reset-button');


// Event Listeners
billInput.addEventListener('input', calculateTip);

tipButtons.forEach(button => {
    button.addEventListener('click', event => {
        tipButtons.forEach(btn => btn.classList.remove('active'));
        event.target.classList.add('active');

        customTipInput.value = '';
        calculateTip();
    });
});

customTipInput.addEventListener('input', () => {
    tipButtons.forEach(btn => btn.classList.remove('active'));
    calculateTip();
});

peopleInput.addEventListener('input', calculateTip);

resetButton.addEventListener('click', resetCalculator);


// Core Calculation Function
function calculateTip() {

    const billAmount = parseFloat(billInput.value);
    const numberOfPeople = parseFloat(peopleInput.value);
    const customTipValue = parseFloat(customTipInput.value);

    const isBillValid = !isNaN(billAmount) && billAmount >= 0;
    const isPeopleValid = !isNaN(numberOfPeople) && numberOfPeople > 0;

    let actualTipPercent = 0;

    // Custom tip takes priority
    if (!isNaN(customTipValue) && customTipValue >= 0 && customTipInput.value !== "") {
        actualTipPercent = customTipValue;
    } else {
        const activeButton = document.querySelector('.tip-percent-btn.active');
        if (activeButton) {
            actualTipPercent = parseFloat(activeButton.dataset.tip);
        }
    }

    const isTipValid = !isNaN(actualTipPercent) && actualTipPercent >= 0;

    let totalTip = 0;
    let totalBill = 0;

    if (isBillValid && isTipValid) {
        totalTip = billAmount * (actualTipPercent / 100);
        totalBill = billAmount + totalTip;
    }

    let tipPerPerson = 0;
    let totalPerPerson = 0;

    if (isBillValid && isTipValid && isPeopleValid) {
        tipPerPerson = totalTip / numberOfPeople;
        totalPerPerson = totalBill / numberOfPeople;
    }

    tipAmountDisplay.textContent = `$${tipPerPerson.toFixed(2)}`;
    totalAmountDisplay.textContent = `$${totalPerPerson.toFixed(2)}`;

    billInput.classList.toggle('error', !isBillValid);
    peopleInput.classList.toggle('error', !isPeopleValid);
}



// RESET FUNCTION
function resetCalculator() {
    billInput.value = '';
    customTipInput.value = '';
    peopleInput.value = '';

    tipButtons.forEach(btn => btn.classList.remove('active'));

    tipAmountDisplay.textContent = '$0.00';
    totalAmountDisplay.textContent = '$0.00';

    billInput.classList.remove('error');
    customTipInput.classList.remove('error');
    peopleInput.classList.remove('error');
}


// Initialize
document.addEventListener('DOMContentLoaded', calculateTip);
