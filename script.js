let coins = 0;

let energy = 100;

let coinText = document.getElementById("coins");

let energyText = document.getElementById("energyText");

let energyFill = document.getElementById("energyFill");

let tap = document.getElementById("tapButton");


tap.onclick=function(){

if(energy<=0){

return;

}

coins++;

energy--;

coinText.innerHTML=coins;

energyText.innerHTML="⚡ Energy : "+energy+" / 100";

energyFill.style.width=energy+"%";

};


setInterval(function(){

if(energy<100){

energy++;

energyText.innerHTML="⚡ Energy : "+energy+" / 100";

energyFill.style.width=energy+"%";

}

},1000);
