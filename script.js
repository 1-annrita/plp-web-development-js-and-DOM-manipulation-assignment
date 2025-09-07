// Variable declarations and conditionals (Part 1)

let country = "Kenya";
if (country === "Tanzania") {
  console.log("Your dialling code is +254.");
} else {
  console.log("search for the dialling code online.");
}

// At least 2 custom functions (Part 2)

// Function Declaration
function studentName(name) {
  return `Hello, ${name}! Welcome to the JavaScript world.`;
}
console.log(studentName("Ann Rita"));

// Arrow Function
const areaOfTriangle = (base, height) => {
  return 0.5 * base * height;
};

console.log(areaOfTriangle(5, 10));

// At least 2 loop examples (Part 3)

// for loop example

let listOfBooks = ["Legend", "Toothless", "MasterMind"];

for (let i = 0; i < listOfBooks.length; i++) {
  console.log(listOfBooks[i]);
}

// while loop example
let x = 20;
while (x >= 10) {
  if (x > 10) {
    console.log(`${x} is greater than 10`);
  } else {
    console.log(`${x} is equal to 10`);
  }
  x--;
}

// At least 3 DOM interactions (Part 4)

// Changing Styles 🎨
const headerTitle = document.querySelector(".header-title");
headerTitle.style.color = "blue";
headerTitle.style.textAlign = "center";

//  Changing Text Content ✍️
const headerSubtitle = document.querySelector(".header-subtitle");
headerSubtitle.style.fontStyle = "italic";
headerSubtitle.style.textAlign = "center";
headerSubtitle.textContent = "Upskill with PLP scholarship!";

// Changing HTML Structure 🏗️
const bookList = document.getElementById("book-list");
const books = ["Legend", "Toothless", "MasterMind"];
let ul = document.createElement("ul");
books.forEach((book) => {
  let li = document.createElement("li");
  li.textContent = book;
  ul.appendChild(li);
});

bookList.appendChild(ul);
