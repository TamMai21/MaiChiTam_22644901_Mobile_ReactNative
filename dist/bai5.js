"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BankAccount = void 0;
class BankAccount {
    constructor(balance) {
        this.balance = balance;
    }
    deposit(amount) {
        this.balance += amount;
    }
    withdraw(amount) {
        this.balance -= amount;
    }
    print() {
        console.log(`BAI 5: BankAccount: balance: ${this.balance}`);
    }
}
exports.BankAccount = BankAccount;
