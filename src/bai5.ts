class BankAccount{
    balance: number;

    constructor(balance: number){
        this.balance = balance;

    }

    deposit(amount: number){
        this.balance += amount
    }

    withdraw(amount: number){
        this.balance -= amount
    }

    print(){
        console.log(`BAI 5: BankAccount: balance: ${this.balance}`);
    }

}

export {BankAccount}