const interestRange = document.getElementById('interestRange');
const amountRange = document.getElementById('amountRange');
const durationRange = document.getElementById('durationRange');

const interestDisplay = document.getElementById('interestDisplay');
const amountDisplay = document.getElementById('amountDisplay');
const durationDisplay = document.getElementById('durationDisplay');

function formatAmount(val) {
    return '₹' + Number(val).toLocaleString('en-IN');
}

function updateDisplays() {
    interestDisplay.textContent = interestRange.value + '%';
    amountDisplay.textContent = formatAmount(amountRange.value);
    const yr = parseInt(durationRange.value);
    durationDisplay.textContent = yr === 1 ? '1 Year' : yr + ' Years';
}

interestRange.addEventListener('input', updateDisplays);
amountRange.addEventListener('input', updateDisplays);
durationRange.addEventListener('input', updateDisplays);

updateDisplays();

function calculate() {
    const p = parseFloat(amountRange.value);
    const r = parseFloat(interestRange.value);
    const t = parseFloat(durationRange.value);

    const interestEarned = (p * r * t) / 100;
    const maturity = p + interestEarned;

    document.getElementById('rPrincipal').textContent = formatAmount(p.toFixed(2));
    document.getElementById('rInterest').textContent = formatAmount(interestEarned.toFixed(2));
    document.getElementById('rMaturity').textContent = formatAmount(maturity.toFixed(2));

    const results = document.getElementById('results');
    results.style.display = 'flex';
    setTimeout(() => results.classList.add('visible'), 10);
}
