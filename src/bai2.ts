import { Person } from "./baituan1";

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

export {Student}