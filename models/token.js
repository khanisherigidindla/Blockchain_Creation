class PAYOToken {

    constructor(totalSupply, ownerAddress){

        this.totalSupply = totalSupply;
        this.owner = ownerAddress;
        this.balances = {};
        this.paused = false;
        this.balances[ownerAddress] = totalSupply;

    }
    balanceOf(address){
        return this.balances[address] || 0;

    }

    transfer(from,to,amount){

        if(this.paused) throw Error("Transfers Paused");
        if(this.balanceOf(from) < amount ){
            throw new Error("Insufficient Balance");

        }

        this.balances[from] -= amount;
        this.balances[to] = (this.balances[to] || 0)+ amount;
        console.log(`${from.slice(0,10)}... to ${to.slice(0,10)}... | ${amount}`)


    }

    pause(){

        this.paused = true;

    }

    unpause(){

        this.paused = false;

    }

    totalSupplyFn() {

        return this.totalSupply;
    }
}
module.exports = PAYOToken;

