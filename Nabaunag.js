const sectionA = ["Anna", "Brian", "Charlie"];
const sectionB = ["Diana", "Ethan"];


const combined = [...sectionA, ...sectionB];
console.log("All student", combined);

combined.push("Faith");
console.log(combined);

const car = {
    brand: "Toyota", 
    model: "corolla", 
    year: 2020,
    owner: {
        name: "Alex",
        age: 30,
    }
}

const { brand, model, year} = car;
console.log("car", car.brand, car.model, (car.year));
const {name, age} = car.owner;
console.log("owner", car.owner.name, car.owner.age);


const grades = [75, 80, 90];
const updategrades = grades.map(grades => grades + 5);
console.log("updategrades", updategrades);

