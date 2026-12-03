const canvas=document.getElementById("snow");
const ctx=canvas.getContext("2d");

canvas.width=window.innerWidth;
canvas.height=window.innerHeight;

let copos=[];

for(let i=0;i<180;i++){

copos.push({

x:Math.random()*canvas.width,
y:Math.random()*canvas.height,
r:Math.random()*4+1,
v:Math.random()*2+1

});

}

function dibujar(){

ctx.clearRect(0,0,canvas.width,canvas.height);

ctx.fillStyle="white";

for(let i=0;i<copos.length;i++){

let c=copos[i];

ctx.beginPath();

ctx.arc(c.x,c.y,c.r,0,Math.PI*2);

ctx.fill();

c.y+=c.v;

if(c.y>canvas.height){

c.y=0;
c.x=Math.random()*canvas.width;

}

}

requestAnimationFrame(dibujar);

}

dibujar();