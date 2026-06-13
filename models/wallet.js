const {ec} = require('../utils/crypto');

class Wallet {

    constructor(){

        this.keyPair = ec.genKeyPair();
        this.privateKey = this.keyPair.getPrivate('hex');
        this.publicKey = this.keyPair.getPublic('hex');

    }


getAddress(){
    return this.publicKey;
}
}

module.exports = Wallet;