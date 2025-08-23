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

export {Rectangle}