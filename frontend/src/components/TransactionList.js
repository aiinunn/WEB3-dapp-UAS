import {useEffect, useState} from 'react';

function TransactionList() {
    const [transactions, setTransactions] = useState([]);

    useEffect(() => {
        fetch("https://localhost:5000/api/transactions")
        .then(res => res.json())
        .then(data => setTransactions(data))
        .catch(err => console.error(err))
    }, []);

    return (
        <div>
            <h3>Daftar Transaksi</h3>
            <ul>
                {transactions.map(tx => (
                    <li key={tx.id}>
                        {tx.from} - {tx.to} | {tx.amount}
                    </li> 
                ))}
            </ul>
        </div>
    );
}

export default TransactionList;