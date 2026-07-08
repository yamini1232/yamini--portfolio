
// Welcome Alert
window.onload = function () {
    alert("Welcome to Yamini's Portfolio Website");
};

// Typing Effect
const text = "Full Stack Developer | MERN Stack Learner";
let index = 0;

function typeWriter() {

    if (index < text.length) {

        document.getElementById("typing").innerHTML += text.charAt(index);

        index++;

        setTimeout(typeWriter, 80);

    }

}

typeWriter();

// Hire Me
function showMessage(){

document.getElementById("message").innerHTML="Thank you for visiting my portfolio ❤️";

}

// Background Color

function changeColor(){

const colors=["#dbeafe","#fef3c7","#dcfce7","#fce7f3","#ede9fe"];

let random=Math.floor(Math.random()*colors.length);

document.body.style.background=colors[random];

}

// Current Time

function showTime(){

const now=new Date();

document.getElementById("time").innerHTML=now.toLocaleString();

}

// Dark Mode

function toggleTheme(){

document.body.classList.toggle("dark");

}