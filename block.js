/*
const EC = require('elliptic').ec; 
const ec = new EC('secp256k1');

class Wallet { 
    constructor() { 
        
        this.keypair = ec.genKeyPair(); 
        
       
        this.privateKey = this.keypair.getPrivate('hex'); 
        this.publicKey = this.keypair.getPublic('hex');
    }

    getAddress() {
        return this.publicKey;
    }
}


const myWallet = new Wallet();
console.log('Address :', myWallet.getAddress());
console.log('Private Key :', myWallet.getPrivate)
console.log('Public key :',myWallet.getPublic);



*/

const EC = require('elliptic').ec;
const ec = new EC('secp256k1');

class Wallet {
    constructor() {
        
        this.keypair = ec.genKeyPair(); 
        
       
        this.privateKey = this.keypair.getPrivate('hex'); 
        this.publicKey = this.keypair.getPublic('hex');
    }

    getAddress() {
        return this.publicKey;
    }
}

const myWallet = new Wallet();
/*
console.log("Address :", myWallet.getAddress());
console.log("Private Key :", myWallet.privateKey);
console.log("Public Key :", myWallet.publicKey);
*/