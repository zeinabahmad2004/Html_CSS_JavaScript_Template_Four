const counterEl = document.querySelector(".container .counter");
const frontBarEl = document.querySelector(".container .loading-bar-front");

let idx = 0;

updateNum();

function updateNum (){
    counterEl.innerText = idx + "%";
    frontBarEl.style.width = idx + "%";
    idx++;
    if(idx <101){
        setTimeout(updateNum,20);
    }
}