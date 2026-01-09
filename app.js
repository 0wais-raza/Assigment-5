// one
var multiArray = [[], [], [[], [], [[], [], []]]];

// two
var matrixArray = [[0, 1, 2, 3], [1, 0, 1, 2], [2, 1, 0, 1]];
document.writeln(matrixArray[0] + "<br>")
document.writeln(matrixArray[1] + "<br>")
document.writeln(matrixArray[2] + "<br>")

// three
for (var i = 1; i <= 10; i++) {
     document.writeln(i + "<br>")
}

//four
function table() {
     let num = prompt("Enter table number:");
     let length = prompt("Enter table length:");

     for (let i = 1; i <= length; i++) {
          document.write(num + " x " + i + " = " + (num * i) + "<br>");
     }
}

//five
let fruits = ["apple", "banana", "mango", "orange", "strawberry"];

for (let i = 0; i < fruits.length; i++) {
     document.write(fruits[i] + "<br>");
}

document.write("<br>");

for (let i = 0; i < fruits.length; i++) {
     document.write("Element at index " + i + " is " + fruits[i] + "<br>");
}

// six
for (let i = 1; i <= 15; i++) {
     document.write(i + ", ");
}
for (let i = 10; i >= 1; i--) {
     document.write(i + ", ");
}
for (let i = 0; i <= 20; i += 2) {
     document.write(i + ", ");
}
for (let i = 1; i <= 19; i += 2) {
     document.write(i + ", ");
}
for (let i = 2; i <= 20; i += 2) {
     document.write(i + "k, ");
}

// seven

let items = ["cake", "apple pie", "cookie", "chips", "patties"];
let userInput = prompt("What do you want to order?").toLowerCase();

let found = false;

for (let i = 0; i < items.length; i++) {
     if (items[i] === userInput) {
          document.write(userInput + " is available at index " + i);
          found = true;
          break;
     }
}

if (!found) {
     document.write("We are sorry. " + userInput + " is not available");
}

// eight
let numbers = [24, 53, 78, 91, 12];
let largest = numbers[0];

for (let i = 1; i < numbers.length; i++) {
  if (numbers[i] > largest) {
    largest = numbers[i];
  }
}

document.write("Largest number is " + largest);

// nine
let smallest = numbers[0];

for (let i = 1; i < numbers.length; i++) {
  if (numbers[i] < smallest) {
    smallest = numbers[i];
  }
}

document.write("Smallest number is " + smallest);

// ten
for (let i = 5; i <= 100; i += 5) {
  document.write(i + ", ");
}
