"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MathUtil = exports.Logger = exports.Box = exports.Library = exports.Developer = exports.Manager = exports.Circle = exports.Square = exports.Shape = exports.Fish = exports.Bird = exports.Cat = exports.Dog = exports.BaseAnimal = exports.Account = exports.Product = exports.User = exports.Book = exports.BankAccount = exports.Rectangle = exports.Car = exports.Student = exports.Person = void 0;
// bai 1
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
// bai 2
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
// bai 3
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
// bai 4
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
// bai 5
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
// bai 6
class Book {
    constructor(title, author, year) {
        this.title = title;
        this.author = author;
        this.year = year;
    }
    print() {
        console.log(`BAI 6: Book: title: ${this.title}, author: ${this.author}, year: ${this.year}`);
    }
}
exports.Book = Book;
// bai 7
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
// bai 8
class Product {
    constructor(name, price) {
        this.name = name;
        this.price = price;
    }
    print() {
        console.log(`BAI 8: Product: name: ${this.name}, price: ${this.price}`);
    }
}
exports.Product = Product;
// bai 10
class Account {
    constructor(username, age, password) {
        this.username = username;
        this.age = age;
        this.password = password;
    }
    print() {
        console.log(`BAI 10: Account: username: ${this.username}, age: ${this.age}, password: ${this.password}`);
    }
}
exports.Account = Account;
// bai 11
class BaseAnimal {
    sound() {
        console.log('bai 11: baseAnimal');
    }
}
exports.BaseAnimal = BaseAnimal;
class Dog extends BaseAnimal {
    bark() {
        console.log('bai 11: dog bark');
    }
}
exports.Dog = Dog;
class Cat extends BaseAnimal {
    meow() {
        console.log('bai 11: cat meow');
    }
}
exports.Cat = Cat;
class Bird {
}
exports.Bird = Bird;
class Fish {
}
exports.Fish = Fish;
// bai 13
class Shape {
    area() {
        return 0;
    }
}
exports.Shape = Shape;
class Square {
    constructor(length) {
        this.length = length;
    }
    area() {
        return this.length * this.length;
    }
}
exports.Square = Square;
class Circle {
    constructor(R) {
        this.R = R;
    }
    area() {
        return this.R * this.R;
    }
}
exports.Circle = Circle;
// bai 14
class Employee {
    constructor(id) {
        this.id = id;
    }
}
class Manager extends Employee {
    constructor(id, salary) {
        super(id);
        this.salary = salary;
    }
    print() {
        console.log(`bai 14: manager: id: ${this.id}, salary: ${this.salary}`);
    }
}
exports.Manager = Manager;
class Developer extends Employee {
    constructor(id, computer) {
        super(id);
        this.computer = computer;
    }
    print() {
        console.log(`bai 14: developer: id: ${this.id}, computer: ${this.computer}`);
    }
}
exports.Developer = Developer;
// bai 15
class Library {
    constructor() {
        this.books = new Array;
        this.users = new Array;
    }
    addBook(book) {
        this.books.push(book);
    }
}
exports.Library = Library;
// bai 16
class Box {
    constructor(value) {
        this.value = value;
    }
    print() {
        console.log(this.value);
    }
}
exports.Box = Box;
// bai 17
class Logger {
    constructor() {
        console.log('singleton');
    }
    static getInstance() {
        if (!Logger.instance) {
            Logger.instance = new Logger();
        }
        return Logger.instance;
    }
    log() {
        console.log("Logger");
    }
}
exports.Logger = Logger;
// bai 18
class MathUtil {
    static add(a, b) {
        return a + b;
    }
    static subtract(a, b) {
        return a - b;
    }
    static multiply(a, b) {
        return a * b;
    }
    static divide(a, b) {
        return a / b;
    }
}
exports.MathUtil = MathUtil;
