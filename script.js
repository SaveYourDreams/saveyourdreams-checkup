const form = document.getElementById('financeForm');
const errorBox = document.getElementById('formError');
const resultSection = document.getElementById('resultSection');

const euro = new Intl.NumberFormat('it-IT', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 0
});

function valueOf(id) {
  const raw = document.getElementById(id).value;
  const value = Number(raw);
  return Number.isFinite(value) && value > 0 ? value : 0;
}

function formatDatePlus90() {
  const date = new Date();
  date.setDate(date.getDate() + 90);
  return date.toLocaleDateString('it-IT', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });
}

function getPriority({ badDebt, emergencyFund, essentialExpenses, cash, futureAmount }) {
  const emergencyTargetMin = essentialExpenses > 0 ? essentialExpenses * 3 : 0;
  const hasLowEmergency = emergencyFund === 'no' || emergencyFund === 'partial' || (emergencyTargetMin > 0 && cash < emergencyTargetMin);

  if (badDebt === 'yes') {
    return {
      title: 'Riduci i debiti ad alto costo',
      text: 'Prima di cercare rendimento, controlla i debiti con interessi elevati. Possono consumare più risorse di quanto immagini. La quota futuro può aiutarti a ridurli con metodo, senza improvvisare.'
    };
  }

  if (hasLowEmergency) {
    return {
      title: 'Costruisci il fondo emergenza',
      text: `La priorità è proteggerti dagli imprevisti. Valuta di destinare circa ${euro.format(futureAmount)} al mese al fondo emergenza finché non arrivi almeno a 3-6 mesi di spese essenziali.`
    };
  }

  return {
    title: 'Fai lavorare il tuo futuro finanziario',
    text: `Hai già una base di protezione. Puoi valutare di destinare circa ${euro.format(futureAmount)} al mese al tuo futuro finanziario, informandoti su strumenti coerenti con obiettivi, orizzonte temporale e rischio.`
  };
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  errorBox.textContent = '';

  const cash = valueOf('cash');
  const investments = valueOf('investments');
  const assets = valueOf('assets');
  const debts = valueOf('debts');
  const income = valueOf('income');
  const debtPayment = valueOf('debtPayment');
  const essentialExpenses = valueOf('essentialExpenses');
  const badDebt = document.getElementById('badDebt').value;
  const emergencyFund = document.getElementById('emergencyFund').value;

  if (income <= 0) {
    errorBox.textContent = 'Inserisci almeno lo stipendio netto mensile per calcolare il risultato.';
    return;
  }

  const netWorth = cash + investments + assets - debts;
  const essentials = income * 0.65;
  const lifestyle = income * 0.20;
  const future = income * 0.15;

  const priority = getPriority({ badDebt, emergencyFund, essentialExpenses, cash, futureAmount: future, debtPayment });

  document.getElementById('netWorth').textContent = euro.format(netWorth);
  document.getElementById('nextCheck').textContent = formatDatePlus90();
  document.getElementById('essentials').textContent = euro.format(essentials);
  document.getElementById('lifestyle').textContent = euro.format(lifestyle);
  document.getElementById('future').textContent = euro.format(future);
  document.getElementById('priorityTitle').textContent = priority.title;
  document.getElementById('priorityText').textContent = priority.text;

  resultSection.classList.remove('hidden');
  resultSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
});
