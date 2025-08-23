"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Rectangle = void 0;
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
