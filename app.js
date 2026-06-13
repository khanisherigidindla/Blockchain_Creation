const Wallet = require('./models/wallet');
const PAYOToken = require('./models/token');
const Blockchain = require('./models/blockchain');
const Backend = require('./services/backend');
const { INITIAL_SUPPLY } = require('./config/config');

// Create wallets
const treasury = new Wallet();
const user1 = new Wallet();
const user2 = new Wallet();

// Create token
const token = new PAYOToken(INITIAL_SUPPLY, treasury.getAddress());

// Create blockchain
const blockchain = new Blockchain(token);

// Backend
const backend = new Backend(blockchain);

// Initial transfer
backend.sendToken(treasury, user1.getAddress(), 500);

// User1 → User2
backend.sendToken(user1, user2.getAddress(), 200);

// Balances
console.log("\n Balances:");
console.log("Treasury:", token.balanceOf(treasury.getAddress()));
console.log("User1:", token.balanceOf(user1.getAddress()));
console.log("User2:", token.balanceOf(user2.getAddress()));