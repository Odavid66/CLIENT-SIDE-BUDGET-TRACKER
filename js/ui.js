import { getTotalBalance } from "./data.js";


export function updateBalance(balancePlace)
{
    const finalBalance = getTotalBalance()
    balancePlace.textContent = `₦${finalBalance}`;
}


export function updateTransactions(listElement, transactions) {
  listElement.innerHTML = '';

  transactions.forEach(({ type, amount, description }) => {
    listElement.innerHTML += `
      <li class="${type}">
        ${type === 'income' ? '+' : '-'}₦${amount} - ${description}
      </li>
    `;
  });
}
