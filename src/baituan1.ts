// bai 1
class Person{
    name: string;
    age: number;
    constructor(name: string, age: number){
        this.name = name;
        this.age = age;
    }
    introdce(){
        console.log(`BAI 1: Person: name: ${this.name}, age: ${this.age}`);
    }
}
// bai 2
class Student extends Person{
    grade: number;
    constructor(name: string, age: number, grade: number){
        super(name, age);
        this.grade = grade
    }
    introdce(){
        console.log(`BAI 2: Student extended Person: name: ${this.name}, age: ${this.age}, grade: ${this.grade}`);
    }

}
// bai 3
class Car{
    brand: string;
    model: string;
    year: Date
    constructor(brand: string, model: string, year: Date){
        this.brand = brand;
        this.model = model;
        this.year = year
    }
    introdce(){
        console.log(`BAI 3: Car: brand: ${this.brand}, model: ${this.model}, year: ${this.year}`);
    }

}
// bai 4
class Rectangle{
    width: number;
    height: number;
    constructor(width: number, height: number){
        this.width = width;
        this.height = height;
    }
    calculate(){
        console.log(`BAI 4: Rectangle: width: ${this.width}, height: ${this.height}. Area: ${this.width * this.height}, Perimeter: ${(this.width + this.height) *2}`);
    }

}
// bai 5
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
// bai 6
class Book{
    title: string;
    author: Person;
    year: Date

    constructor(title: string, author: Person, year: Date){
        this.title = title;
        this.author = author;
        this.year = year

    }

    print(){
        console.log(`BAI 6: Book: title: ${this.title}, author: ${this.author}, year: ${this.year}`);
    }

}
// bai 7
class User{
    name: string;

    constructor(name: string){
        this.name = name;

    }

    getName(): string{
        return this.name
    }

    setName(name: string){
        this.name = name
    }

    print(){
        console.log(`BAI 7: User: name: ${this.name}`);
    }

}

// bai 8
class Product{
    name: string;
    price: number

    constructor(name: string, price: number){
        this.name = name;
        this.price = price

    }


    print(){
        console.log(`BAI 8: Product: name: ${this.name}, price: ${this.price}`);
    }

}

// bai 9
interface Animal{
    name?: string;
    sound(): void;
}

// bai 10
class Account {
    public username: string;
    private age: number;
    readonly password: string;

    constructor(username: string,age: number ,password: string){
        this.username = username
        this.age = age
        this.password = password
    }
    print(){
        console.log(`BAI 10: Account: username: ${this.username}, age: ${this.age}, password: ${this.password}`);
    }
}

// bai 11
class BaseAnimal implements Animal {
    name?: string | undefined;
    sound(): void {
        console.log('bai 11: baseAnimal');
        
    }
    
}

class Dog extends BaseAnimal {
    bark(): void{
        console.log('bai 11: dog bark')
    }
}

class Cat extends BaseAnimal {
    meow(): void{
        console.log('bai 11: cat meow');
        
    }
}


// bai 12
interface Flyable {

}
interface Swimable {

}

class Bird implements Flyable{

}
class Fish implements Swimable{

}

// bai 13
abstract class Shape{
    area(): number {
        return 0;
    }
}

class Square implements Shape{
    length: number;
    constructor(length: number){
        this.length = length
    }
    area(): number {
        return this.length * this.length
    }
    
}


class Circle implements Shape{
    R: number;
    constructor(R: number){
        this.R = R
    }
    area(): number {
        return this.R * this.R
    }
}

// bai 14
class Employee {
    id: string;
    constructor(id: string){
        this.id = id
    }
}

class Manager extends Employee {
    salary: number;
    constructor(id: string, salary:number){
        super(id)
        this.salary = salary
    }
    print(): void{
        console.log(`bai 14: manager: id: ${this.id}, salary: ${this.salary}`);
        
    }
}

class Developer extends Employee{
    computer: string;
    constructor(id: string, computer: string){
        super(id)
        this.computer = computer
    }
    print(): void{
        console.log(`bai 14: developer: id: ${this.id}, computer: ${this.computer}`);
        
    }
}

// bai 15
class Library {
    books: Array<Book>;
    users: Array<User>;
    constructor( ){
        this.books = new Array<Book>;
        this.users = new Array<User>;
    }
    addBook(book: Book): void{
        this.books.push(book)
    }
}

// bai 16
class Box {
    value: any
    constructor(value: any){
        this.value = value
    }
    print(): void{
        console.log(this.value);
        
    }
}

// bai 17
class Logger {
    private static instance: Logger
    constructor(){
        console.log('singleton');
        
    }
    public static getInstance(): Logger {
    if (!Logger.instance) {
      Logger.instance = new Logger();
    }
    return Logger.instance;
  }

  public log() {
    console.log("Logger");
  }
}

// bai 18
class MathUtil {
    static add(a: number, b: number): number{
        return a + b
    }
    static subtract(a: number, b: number): number{
        return a - b
    }
    static multiply(a: number, b: number): number{
        return a * b
    }
    static divide(a: number, b: number): number{
        return a / b
    }
}

export {Person, 
    Student, Car, Rectangle, BankAccount, Book,
    User, Product, Animal, Account, BaseAnimal, Dog, Cat,
    Bird, Fish, Shape, Square, Circle, Manager, Developer,
    Library, Box, Logger, MathUtil
}