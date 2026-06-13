const { DIFFICULTY } = require('../config/config');
const {SHA256} = require('../utils/crypto');

class Block{    
    
    
    constructor(timestamp, transactions, previousHash = ''){

        this.timestamp = timestamp;
        this.transactions = transactions;
        this.previousHash = previousHash;
        this.nonce = 0;
        this.hash = this.calculateHash();

    }

    calculateHash() {

        return SHA256(
            this.previousHash + 
            this.timestamp +
            JSON.stringify(this.transactions) + 

            this.nonce).toString();

        
    }
        mineBlock(difficulty) {
            const target = Array(difficulty + 1).join("0");

            while (!this.hash.startsWith(target)) {
                this.nonce ++;
                this.hash = this.calculateHash();

            }

            console.log('Hash:',this.hash);


        }
    }


module.exports = Block;