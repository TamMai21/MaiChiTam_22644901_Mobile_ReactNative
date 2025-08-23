"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Car = void 0;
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
