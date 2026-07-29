let coins = 0;

let tap = document.getElementById("tap");
let coinText = document.getElementById("coins");


tap.onclick = function(){

    coins++;

    coinText.innerHTML = coins;

};
