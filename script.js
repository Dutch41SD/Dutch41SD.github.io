/*
  TacoCat — Palindrome Checker
  Reads the text input, strips out spaces, punctuation, and capitalization,
  reverses the cleaned string, and checks whether it reads the same backward.
*/
const tcInput = document.getElementById('tc-input');
const tcBtn = document.getElementById('tc-btn');
const tcResult = document.getElementById('tc-result');

function checkPalindrome() {
  const rawInput = tcInput.value.trim();

  // Keep only lowercase letters and numbers so phrases like "A man, a plan..." work
  const cleanString = rawInput.toLowerCase().replace(/[^a-z0-9]/g, '');

  if (cleanString === '') {
    tcResult.textContent = 'Please enter a word or phrase.';
    return;
  }

  // Split into individual characters, reverse the array, and join back into a string
  const reversedString = cleanString.split('').reverse().join('');

  if (cleanString === reversedString) {
    tcResult.textContent = `Success! "${rawInput}" is a palindrome.`;
  } else {
    tcResult.textContent = `Nope. "${rawInput}" is not a palindrome.`;
  }
}

if (tcBtn && tcInput && tcResult) {
  tcBtn.addEventListener('click', checkPalindrome);

  // Let visitors press Enter inside the text box instead of having to click Check
  tcInput.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
      checkPalindrome();
    }
  });
}

/*
  Loan Shark — Monthly Payment Calculator
  Takes the loan principal, annual interest rate, and term in months, then
  runs the standard amortization formula to calculate the monthly payment.
*/
const lsAmount = document.getElementById('ls-amount');
const lsRate = document.getElementById('ls-rate');
const lsMonths = document.getElementById('ls-months');
const lsBtn = document.getElementById('ls-btn');
const lsResult = document.getElementById('ls-result');

function calculateLoan() {
  const principal = parseFloat(lsAmount.value);
  const interestRate = parseFloat(lsRate.value);
  const months = parseInt(lsMonths.value, 10);

  // Stop early if any field is blank, zero/negative (for amount & term), or a negative rate
  if (
    isNaN(principal) ||
    isNaN(interestRate) ||
    isNaN(months) ||
    principal <= 0 ||
    interestRate < 0 ||
    months <= 0
  ) {
    lsResult.textContent = 'Please enter valid positive numbers.';
    return;
  }

  // Convert the annual percentage rate into a monthly decimal rate
  const monthlyRate = (interestRate / 100) / 12;
  let monthlyPayment = 0;

  if (monthlyRate === 0) {
    // 0% interest is just the principal divided evenly across all months
    monthlyPayment = principal / months;
  } else {
    const growthFactor = Math.pow(1 + monthlyRate, months);
    monthlyPayment = principal * (monthlyRate * growthFactor) / (growthFactor - 1);
  }

  const formattedPayment = monthlyPayment.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });

  lsResult.textContent = `Monthly Payment: $${formattedPayment}`;
}

if (lsBtn && lsAmount && lsRate && lsMonths && lsResult) {
  lsBtn.addEventListener('click', calculateLoan);

  // Allow pressing Enter in any of the three inputs to trigger the calculation
  [lsAmount, lsRate, lsMonths].forEach(function (inputEl) {
    inputEl.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        calculateLoan();
      }
    });
  });
}

/*
  Ticket Manager — Portfolio Modal Controller
  Opens and closes the popup window, locks background scrolling while open,
  switches between the written Breakdown and live Demo tabs, and lazy-loads
  the demo iframe only when the Demo tab is selected.
*/
function openTmWindow(initialTab) {
  const overlay = document.getElementById('tmWindowOverlay');
  if (!overlay) return;

  overlay.classList.add('is-open');
  document.body.style.overflow = 'hidden';
  switchTmTab(initialTab || 'breakdown');
}

function closeTmWindow() {
  const overlay = document.getElementById('tmWindowOverlay');
  if (!overlay) return;

  overlay.classList.remove('is-open');
  document.body.style.overflow = '';
}

function switchTmTab(tabName) {
  const tabs = document.querySelectorAll('.tm-tab');
  const breakdownPane = document.getElementById('tmPaneBreakdown');
  const demoPane = document.getElementById('tmPaneDemo');
  const title = document.getElementById('tmWindowHeading');

  // Highlight the active tab button
  tabs.forEach(function (btn) {
    btn.classList.toggle('is-active', btn.dataset.tmTab === tabName);
  });

  // Show the matching content pane and hide the other
  if (breakdownPane) breakdownPane.classList.toggle('is-active', tabName === 'breakdown');
  if (demoPane) demoPane.classList.toggle('is-active', tabName === 'demo');

  // Update the modal title bar text
  if (title) {
    title.textContent = tabName === 'demo'
      ? 'Ticket Manager — Interactive Demo'
      : 'Ticket Manager — Project Breakdown';
  }

  // Load the iframe the first time the Demo tab is clicked so the main page stays fast
  if (tabName === 'demo') {
    const frame = document.getElementById('tmDemoFrame');
    if (frame && !frame.getAttribute('src')) {
      frame.setAttribute('src', 'ticketmanager/index.html');
    }
  }
}

// Close the Ticket Manager modal when the user presses Escape
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') {
    const overlay = document.getElementById('tmWindowOverlay');
    if (overlay && overlay.classList.contains('is-open')) {
      closeTmWindow();
    }
  }
});