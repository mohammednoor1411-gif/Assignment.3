// const box1 = Document-getElementById(box-1);
// box-1,innerText="RED";

document.getElementByid('box-1').innerText="RED";

function myfunction(){
    let name = document.getElementById("name").value;

    document.getElementById("heading").textContent = name;
}

function box1(){
    document.getElementById("box-1").style.backgroundColor = "red";
}

function box2(){
    document.getElementById("box-2").style.backgroundColor = "blue";
}

function box3(){
    document.getElementById("box-3").style.backgroundColor = "green";
}

function box4(){
    document.getElementById("box-4").style.backgroundColor = "yellow";
}