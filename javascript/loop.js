// While loop
let n = 0;
while(n < 91) {
    console.log(n);
    n += 10;
}

// The do ... while loop
let condition = false;
 
while (condition) {
    console.log("A while loop iteration."); 
}
 
do {
    console.log("A do ... while loop iteration."); 
} while (condition);

// The for loop
for (let i = 0; i < 10; i++) {
    console.log(i);
}

// Loops and Arrays
let names = [];
let isOver = false;
while (!isOver) {
    let name = prompt("Enter another name or press cancel");
    if (name != null) {
        names.push(name);
    } else {
        isOver = true;
    }
}
for (let i = 0; i < names.length; i++){
    console.log(names[i]);
}

// The for ... of loop
let cities = [
    { name: "New York", population: 18.65e6 },
    { name: "Cairo", population: 18.82e6 },
    { name: "Mumbai", population: 19.32e6 },
    { name: "São Paulo", population: 20.88e6 },
    { name: "Mexico City", population: 21.34e6 },
    { name: "Shanghai", population: 23.48e6 },
    { name: "Delhi", population: 25.87e6 },
    { name: "Tokyo", population: 37.26e6 }
];
 
for (let city of cities) {
    if (city.population > 20e6) {
        console.log(`${city.name} (${city.population})`);
    }
}

// The for ... in 
let user = {
    name: "Calvin",
    surname: "Hart",
    age: 66,
    email: "CalvinMHart@teleworm.us"
};
 
for (let key in user) {
    console.log(key); // -> name, surname, age, email
};

// The break and continue statements
let i = 0;
// An infinite loop
while (true){
    console.log(i);
    i++;
    if (i >= 5) {
        break;
    }
}
 
alert(`Exited the loop with a break (${i}).`);
