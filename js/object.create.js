// Object create Method in JS

// 1.  Object literal Syntax    --> commonly used method for create object using key value pair.

// const car = {
//   name: "Toyota",
//   color: "Red",
//   model: "Innova",
//   subModel: "Crysta",
// };

// console.log(car);

// 2. object constructor
//3.  Object create method

// let vechile = {
//   wheel: "4",
//   color: "Black",
// };

// let vechileProp = {
//   name: "Ram",
// };
// const Car = Object.create(vechile);

// console.log(Car);

// var obj = Object.create(null);
// console.log(obj, "obj");

//4. function constructor

// function Car(name) {
//   ((this.name = name), (this.weight = "400 Kg"));
// }

// const tata = new Car("TATA");
// console.log(tata);

// 5. Fuction constrcutor with prototype

// function Car() {}

// Car.prototype.name = "TATA";
// let tata = new Car();
// console.log(tata);

// 6. Assgin Method

// let org = { name: "TATA" };
// let orgType = { type: "IT Consultancy" };

// let comapny = Object.assign({}, org, orgType);
// console.log(comapny);

// ES-6 Class syntax;

// class Person {
//   constrcutor(name) {
//     this.name = name;
//   }
// }

// let person1 = new Person("Rahul");
// console.log(person1);

// Singleton pattern

// class Config {
//   constructor() {
//     this.setting = { theme: "dark" };
//   }
// }

// const instance = new Config();
// Object.freeze(instance);

// console.log(instance);

// ----------------------------------------------------------------------------------------------------------------

// 2. Array Create method

// // 1 array literal syntax
// const arr = [1, 2, 3, 4, 5, 6];

// console.log(arr);

// // 2. constructor or new keyword

// let ar = new Array(1, 2);
// console.log(ar);

// -------------------------------------------------------------------------------------------------------

// Prototype chain

// function car() {}

// const myCar = new car();

// console.log(Object.getPrototypeOf(myCar) === car.prototype);

// Call ,apply,bind
