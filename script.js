// get form
const form = document.getElementById("userForm");

// load saved data when page opens
window.onload = function(){
let storedName = localStorage.getItem("name");
let storedAge = localStorage.getItem("age");

if(storedName && storedAge){
displayData(storedName, storedAge);
}
}

form.addEventListener("submit", function(event){

event.preventDefault();

let name = document.getElementById("name").value;
let age = document.getElementById("age").value;

// store data in localStorage
localStorage.setItem("name", name);
localStorage.setItem("age", age);

displayData(name, age);

});

// function to display everything
function displayData(name, age){

// greeting using template literals
document.getElementById("greeting").innerHTML =
`Hello ${name}! Welcome to your personalized webpage.`;

// age in months
let months = calculateMonths(age);

document.getElementById("ageMonths").innerHTML =
`You are approximately ${months} months old.`;

// if else for adult content
if(age >= 18){
document.getElementById("adultMessage").innerHTML =
"You can access adult content.";
}else{
document.getElementById("adultMessage").innerHTML =
"You are too young for adult content.";
}

// motivational quote loop
let quote = "Keep pushing forward and never give up!";
let quoteSection = document.getElementById("quotes");

quoteSection.innerHTML = "";

for(let i = 0; i < 5; i++){
quoteSection.innerHTML += `<p>${quote}</p>`;
}

}

// function to calculate months
function calculateMonths(age){
return age * 12;
}