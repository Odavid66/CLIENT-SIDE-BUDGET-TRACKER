import { addTransaction } from "./data.js";
import { transactions } from "./data.js";
import { updateBalance } from "./ui.js";
import { updateTransactions } from "./ui.js";


const descriptionInput = document.getElementById("note");
const amountInput = document.getElementById("amount");
const typeSelect = document.getElementById("type");
const addBtn = document.getElementById("add-btn");
const transactionList = document.getElementById("transaction-list");
const balance = document.getElementById("balance-amount");



let balanceAmount = 0;


addBtn.addEventListener("click", () =>
{
    const description = descriptionInput.value.trim();
    const amount = Number(amountInput.value);
    const type = typeSelect.value;

    if(!description || !amount)
        {
            return;
        }

    let newTransaction = 
    {
        description,
        amount,
        type
    }
    
    addTransaction(newTransaction);
    updateTransactions(transactionList, transactions);
    updateBalance(balance);





});