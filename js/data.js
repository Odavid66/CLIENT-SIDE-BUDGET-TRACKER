export let transactions = [];

export function addTransaction(transaction)
{
    transactions.push(transaction);
}


export function getTotalBalance()
{
    if(transactions.length == 1)
        {
            console.log(transactions[0].amount);
            return transactions[0].amount;
        }
    else
        {
            let total = 0
            for (let index = 0; index < transactions.length; index++) {
                if (transactions[index].type == "income") {
                    total = total + transactions[index].amount;
                } else {
                    total = total - transactions[index].amount;
                }
            }

            return total
        }
}
    

