const flame=document.getElementById("flame");
const smoke=document.getElementById("smoke");
const msg=document.getElementById("message");
const music=document.getElementById("music");
const btn=document.getElementById("start");

btn.onclick=function(){

music.play();

btn.style.display="none";

}

// Hiệu ứng cánh hoa

function createPetal(){

const petal=document.createElement("img");

petal.src="images/petal.png";

petal.classList.add("petal");

petal.style.position="fixed";

petal.style.width=(20+Math.random()*30)+"px";

petal.style.left=Math.random()*window.innerWidth+"px";

petal.style.top="-50px";

petal.style.pointerEvents="none";

petal.style.zIndex=5;

document.body.appendChild(petal);

let y=-50;

let x=parseFloat(petal.style.left);

let speed=1+Math.random()*3;

let drift=Math.random()*2-1;

let rotate=0;

function fall(){

y+=speed;

x+=drift;

rotate+=2;

petal.style.top=y+"px";

petal.style.left=x+"px";

petal.style.transform="rotate("+rotate+"deg)";

if(y<window.innerHeight+100){

requestAnimationFrame(fall);

}else{

petal.remove();

}

}

fall();

}

setInterval(createPetal,200);

// Thổi bằng Microphone

navigator.mediaDevices.getUserMedia({audio:true})

.then(stream=>{

const audioContext=new AudioContext();

const microphone=audioContext.createMediaStreamSource(stream);

const analyser=audioContext.createAnalyser();

microphone.connect(analyser);

const data=new Uint8Array(analyser.frequencyBinCount);

function detect(){

analyser.getByteFrequencyData(data);

let volume=data.reduce((a,b)=>a+b)/data.length;

if(volume>40){

blow();

}

requestAnimationFrame(detect);

}

detect();

});

let done=false;

function blow(){

if(done)return;

done=true;

flame.style.display="none";

smoke.style.display="block";

msg.style.display="block";

}