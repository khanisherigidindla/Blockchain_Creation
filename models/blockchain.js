

const Block = require('./block');
const { DIFFICULTY } = require('../config/config');

class Blockchain {
    constructor(token) {
        this.chain = [this.createGenesisBlock()];
        this.pendingTransactions = [];
        this.difficulty = DIFFICULTY;
        this.token = token;
    }

    createGenesisBlock() {
        return new Block(Date.now(), [], "0");
    }

    getLatestBlock() {
        return this.chain[this.chain.length - 1];
    }

    addTransaction(transaction) {
        if (!transaction.isValid()) {
            throw new Error("Invalid transaction");
        }

        this.pendingTransactions.push(transaction);
    }

    minePendingTransactions() {
        const block = new Block(
            Date.now(),
            this.pendingTransactions,
            this.getLatestBlock().hash
        );

        block.mineBlock(this.difficulty);

        // Apply transactions
        for (const tx of this.pendingTransactions) {
            this.token.transfer(tx.fromAddress, tx.toAddress, tx.amount);
        }

        this.chain.push(block);
        this.pendingTransactions = [];
    }
}

module.exports = Blockchain;