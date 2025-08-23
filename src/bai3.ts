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

export {Car}