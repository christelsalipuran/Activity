const sectionA = ["Anna", "Brian", "Charlie"];
const sectionB = ["Diana", "Ethan"];

const car = {
  brand: "Toyota",
  model: "Corolla",
  year: 2020,
  owner: {
    name: "Alex",
    age: 30,
  },
};

const grades = [75, 80, 90];


//ANSWERS

//1. Spread Operator
let allStudents = [...sectionA, ...sectionB , "Faith"];

console.log("All Students:", allStudents );

// 2. Destructuring
const { brand, model, year, owner: { name, age } } = car;


console.log(`Car: ${brand} ${model} (${year})`);

// 3. Mapping + arrow Function
const updatedGrades = grades.map(grade => grade + 5);

console.log(`Owner: ${name}, Age: ${age}`);
console.log("Updated Grades:", updatedGrades);


