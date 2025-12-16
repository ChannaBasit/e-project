
// let light ="Green" 
// if (light==="Yellow")
// console.log(Solow)
// else if(light==="Green")
// console.log("Go")


// let name = prompt("enter your name")
// let last = prompt("enter your last name")
// console.log(name + last)


// let price = prompt("Enter your price");

// if(price === "500"){
//     console.log("Then sixe is XXL")
// }
// else if(price === "400"){
//     console.log("Then sixe is XL")
// }
// else if(price === "300"){
//     console.log("Then sixe is X")
// }
// else if(price === "200"){
//     console.log("Then sixe is L")
// }
// else{
//     console.log("You can not want to buy the popcorn")
// }

// for (let i = 0; i<=10; i++){
//     console.log(i)
// }

// for (let i = 1; i<=10; i=i+2){
//     console.log(i)
// }
// for (let i = 0; i<=10; i=i+2){
//     console.log(i)
// }

// for(let i = 1 ; i<= 10 ; i++){
//     console.log(`outer loop ${i}`)
//     for(let j = 1 ; j<= 10 ; j++){
//         console.log(j)
//     }
   
// }
        
// let arr = ["huzaifa", "musab", "nouman"]
// console.log(arr)

//  let start = ["Jan", "July", "March", "August"]

//  start.shift();
//  start.shift();

//  start.unshift("June")
//  start.unshift("July")

//  let fruits = ["apple", "orange", "mango", "banana"]

//  for(let i = 0; i<fruits.length; i++){
//     console.log(i, fruits[i])
//  }

// {
//    let A = 12
//    console.log(A)
// }

// {
//    let Z = 22
//    console.log(Z)
// }

// {
//    let M = 17
//    console.log(M)
// }

// let sum = 46;

// function calsum(a, b){
//    let sum = a+b;
//    console.log(sum)
// }

// calsum(2, 2)
// console.log(sum)


// let input=document.querySelector("input")
// input.addEventListener("keydown", function(){
//       console.log("key was down")
// })



// Create canvas dynamically
const canvas = document.createElement("canvas");
canvas.width = 400;
canvas.height = 400;
canvas.style.background = "#111";
canvas.style.border = "2px solid #0f0";
document.body.appendChild(canvas);

const ctx = canvas.getContext("2d");
const box = 20;

let snake = [{ x: 9 * box, y: 10 * box }];
let food = { x: Math.floor(Math.random() * 20) * box, y: Math.floor(Math.random() * 20) * box };
let direction = null;
let score = 0;

// Keyboard controls
document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp" && direction !== "DOWN") direction = "UP";
    else if (e.key === "ArrowDown" && direction !== "UP") direction = "DOWN";
    else if (e.key === "ArrowLeft" && direction !== "RIGHT") direction = "LEFT";
    else if (e.key === "ArrowRight" && direction !== "LEFT") direction = "RIGHT";
});

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw food
    ctx.fillStyle = "red";
    ctx.fillRect(food.x, food.y, box, box);

    // Draw snake
    ctx.fillStyle = "lime";
    snake.forEach(s => ctx.fillRect(s.x, s.y, box, box));

    // Move snake
    let headX = snake[0].x;
    let headY = snake[0].y;

    if (direction === "UP") headY -= box;
    if (direction === "DOWN") headY += box;
    if (direction === "LEFT") headX -= box;
    if (direction === "RIGHT") headX += box;

    // Check food collision
    if (headX === food.x && headY === food.y) {
        score++;
        food = { x: Math.floor(Math.random() * 20) * box, y: Math.floor(Math.random() * 20) * box };
    } else {
        snake.pop();
    }

    let newHead = { x: headX, y: headY };

    // Game over conditions
    if (
        headX < 0 || headY < 0 || headX >= canvas.width || headY >= canvas.height ||
        snake.some(s => s.x === headX && s.y === headY)
    ) {
        alert("Game Over! Score: " + score);
        document.location.reload();
    }

    snake.unshift(newHead);

    // Show score
    ctx.fillStyle = "white";
    ctx.font = "16px Arial";
    ctx.fillText("Score: " + score, 10, 20);
}

// Run the game
setInterval(draw, 100);
