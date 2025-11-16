// console.log(Math.round(20.2));
// console.log(Math.ceil(20.5));
// console.log(Math.floor(20.8));
// console.log(Math.ceil(Math.random()*5));


// let num = 24.5678
// console.log(parseInt(num));
// console.log(parseFloat(num));

// console.log(num.toFixed(2));


const h1 = document.querySelector("#result");
const img = document.querySelector("#img")
function toss(selected){
    console.log(selected);
    let RandomNumber = Math.ceil(Math.random()*2)
    console.log(RandomNumber);
    
    if(selected === "heads" && RandomNumber === 1){
    console.log("You won the toss");
    h1.innerHTML = "You won the toss"
   
    
}else if (selected === "tail" && RandomNumber === 2){
    console.log("You won the toss");
    h1.innerHTML = "You won the toss"
}else{
    console.log("You loss the toss");
    h1.innerHTML = "You loss the toss"
}

if(RandomNumber === 1){
     img.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZFJz8fBdB152cD8Z-C7bNuZE9PJ-NqVF0hw&s"
}else{
    img.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnQdUzsQUAs4r94JoCtnBlHCs5_J5E_DnB0Yn4SxqHmoXiapje9Z9hR4-HfnrJHk7p1Ro&usqp=CAU"
}
}



 

