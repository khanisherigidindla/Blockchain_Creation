const {SHA256, ec } = require('../utils/crypto');
class Transaction {
    constructor(fromAddress, toAddress, amount){

        this.fromAddress = fromAddress;
        this.toAddress = toAddress;
        this.amount = amount;

    }

    calculateHash(){

        return SHA256 (

            this.fromAddress +

            this.toAddress +

            this.amount

        ).toString();

        }

        signTransaction(signingKey){
            if(signingKey.getPublic('hex') !== this.fromAddress) {
                throw new Error("Unauthorized Transaction");
            }

            const hash = this.calculateHash();
            const signature = signingKey.sign(hash,'base64');
            this.signature = signature.toDER('hex');

        }

        isValid() {
            if(this.fromAddress === null ) return true;
             

            if(!this.signature) {

                throw new Error("No signature found");

            }
            const publicKey = ec.keyFromPublic(this.fromAddress, 'hex');
            return publicKey.verify(this.calculateHash(), this.signature);

         }
    }

module.exports = Transaction;


