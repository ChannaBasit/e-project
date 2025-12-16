let n = prompt( "enter yur number")
n = parseInt(n)
for ( let i=n;i<=n*10; i=i+n){
    console.log(i); 
}
 
let moive = "N"
let guess = prompt ("guess the right movie")
while( guess !== moive && guess !== "quit"){
    console.log("wrong")
    guess = prompt("try again")
}
if(guess === moive){
    console.log("congrats")
}
else{
    console.log("try again after 5 hour ")
}