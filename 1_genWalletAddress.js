const { Keypair } = require('@stellar/stellar-sdk');

const keypair = Keypair.random();

const publicKey = keypair.publicKey();
const secretKey = keypair.secret();

console.log('public key', publicKey);
console.log('secret key', secretKey);
