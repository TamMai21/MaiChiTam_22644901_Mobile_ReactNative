"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Student = void 0;
const baituan1_1 = require("./baituan1");
class Student extends baituan1_1.Person {
    constructor(name, age, grade) {
        super(name, age);
        this.grade = grade;
    }
    introdce() {
        console.log(`BAI 2: Student extended Person: name: ${this.name}, age: ${this.age}, grade: ${this.grade}`);
    }
}
exports.Student = Student;
