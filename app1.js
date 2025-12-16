// Qs1: Create input and button elements
let input = document.createElement("input");
let button = document.createElement("button");
button.textContent = "Click me";

// Add them to the page
document.body.appendChild(input);
document.body.appendChild(button);

// Qs2: Add attributes
input.setAttribute("placeholder", "username");
button.setAttribute("id", "btn");

// Qs3: Access button by id using querySelector and change styles
let btn = document.querySelector("#btn");
btn.style.backgroundColor = "blue";
btn.style.color = "white";

// Qs4: Create an h1 element, set text, underline it, and change color
let heading = document.createElement("h1");
heading.innerHTML = "<u>DOM Practice</u>";
heading.style.color = "purple";
document.body.appendChild(heading);

// Qs5: Create a paragraph with bold text for “Garden”
let para = document.createElement("p");
para.innerHTML = "Aptech <b>Garden</b> Practice";
document.body.appendChild(para);