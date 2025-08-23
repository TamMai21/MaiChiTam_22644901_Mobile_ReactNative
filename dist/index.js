"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const baituan1_1 = require("./baituan1");
// bai 1
var person1 = new baituan1_1.Person("A", 16);
person1.introdce();
// bai 2
var student2 = new baituan1_1.Student("B", 15, 10.0);
student2.introdce();
// bai 3
var car3 = new baituan1_1.Car("Mec", "S450", new Date());
car3.introdce();
// bai 4
var rec4 = new baituan1_1.Rectangle(20, 10);
rec4.calculate();
// bai 5
var bankAccount5 = new baituan1_1.BankAccount(100);
bankAccount5.print();
bankAccount5.deposit(10);
bankAccount5.print();
bankAccount5.withdraw(12);
bankAccount5.print();
// bai 6
var book6 = new baituan1_1.Book("Sach", person1, new Date());
book6.print();
// bai 7
var user7 = new baituan1_1.User("ABC");
console.log(user7.getName());
user7.setName("DEF");
user7.print();
// bai 8
var products8 = Array.of(new baituan1_1.Product("Ban phim", 100), new baituan1_1.Product("Chuot", 20), new baituan1_1.Product("PC", 1000), new baituan1_1.Product("Man hinh", 60));
products8.filter(p => p.price > 100);
products8.forEach(p => p.print());
// bai 9
// bai 10
var acc10 = new baituan1_1.Account('username10', 12, "123456");
acc10.print();
// bai 11
var dog11 = new baituan1_1.Dog();
dog11.bark();
var cat11 = new baituan1_1.Cat();
cat11.meow();
// bai 12
var bird12 = new baituan1_1.Bird();
var fish12 = new baituan1_1.Fish();
// bai 13
var square13 = new baituan1_1.Square(12);
var circle13 = new baituan1_1.Circle(12);
console.log(`bai 13: sqare: ${square13.area()}. Circle: ${circle13.area()}`);
// bai 14
var man14 = new baituan1_1.Manager("man1", 1000);
man14.print();
var dev14 = new baituan1_1.Developer("dev1", "macbook");
dev14.print();
// bai 15
var library15 = new baituan1_1.Library();
library15.addBook(book6);
library15.books.forEach(b => {
    b.print();
});
// bai 16
var box161 = new baituan1_1.Box(man14);
var box162 = new baituan1_1.Box(user7);
box161.print();
box162.print();
// bai 17
var logger17 = new baituan1_1.Logger();
logger17.log();
// bai 18
console.log(`bai 18 \n add: ${baituan1_1.MathUtil.add(1, 2)}`);
console.log(`sub: ${baituan1_1.MathUtil.subtract(5, 2)}`);
console.log(`multiply: ${baituan1_1.MathUtil.add(4, 3)}`);
console.log(`divide: ${baituan1_1.MathUtil.divide(15, 3)}`);
