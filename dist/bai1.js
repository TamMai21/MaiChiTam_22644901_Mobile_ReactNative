"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = exports.Book = exports.BankAccount = exports.Rectangle = exports.Car = exports.Student = exports.Person = void 0;
class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    introdce() {
        console.log(`BAI 1: Person: name: ${this.name}, age: ${this.age}`);
    }
}
exports.Person = Person;
class Student extends Person {
    constructor(name, age, grade) {
        super(name, age);
        this.grade = grade;
    }
    introdce() {
        console.log(`BAI 2: Student extended Person: name: ${this.name}, age: ${this.age}, grade: ${this.grade}`);
    }
}
exports.Student = Student;
class Car {
    constructor(brand, model, year) {
        this.brand = brand;
        this.model = model;
        this.year = year;
    }
    introdce() {
        console.log(`BAI 3: Car: brand: ${this.brand}, model: ${this.model}, year: ${this.year}`);
    }
}
exports.Car = Car;
class Rectangle {
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }
    calculate() {
        console.log(`BAI 4: Rectangle: width: ${this.width}, height: ${this.height}. Area: ${this.width * this.height}, Perimeter: ${(this.width + this.height) * 2}`);
    }
}
exports.Rectangle = Rectangle;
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
class Book {
    constructor(title, author, year) {
        this.title = title;
        this.author = author;
        this.year = year;
    }
    print() {
        console.log(`BAI 6: Book: title: ${this.title}, author: ${this.author.introdce()}, year: ${this.year}`);
    }
}
exports.Book = Book;
class User {
    constructor(name) {
        this.name = name;
    }
    getName() {
        return this.name;
    }
    setName(name) {
        this.name = name;
    }
    print() {
        console.log(`BAI 7: User: name: ${this.name}`);
    }
}
exports.User = User;
