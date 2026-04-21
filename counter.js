const decrease = document.getElementById("dec_bt ");
const increase = document.getElementById("inc_bt");
const reset = document.getElementById("res_bt");
const label = document.getElementById("label1");
let count =0;

decrease.onclick = function(){
    count--;
   label.textContent = count;
}

increase.onclick = function(){
    count++;
   label.textContent = count;
}

reset.onclick = function(){
    count = 0;
   label.textContent = count;
}  