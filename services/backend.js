
const Transaction = require('../models/transaction');
const { ec } = require('../utils/crypto');

class Backend {
    constructor(blockchain) {
        this.blockchain = blockchain;
        this.db = [];
    }

    sendToken(senderWallet, receiverAddress, amount) {
        const tx = new Transaction(
            senderWallet.getAddress(),
            receiverAddress,
            amount
        );

        const signingKey = ec.keyFromPrivate(senderWallet.privateKey);
        tx.signTransaction(signingKey);

        this.blockchain.addTransaction(tx);
        this.blockchain.minePendingTransactions();

        const record = {
            from: senderWallet.getAddress(),
            to: receiverAddress,
            amount,
            timestamp: Date.now()
        };

        this.db.push(record);

        return record;
    }
}

module.exports = Backend;