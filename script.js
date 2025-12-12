let b11 = document.querySelectorAll(".b1");

let msg1=document.querySelector(".msg-container")
let msg=document.querySelector("#msg")
let turn = true;
let win = [[0, 1, 2],[3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];

b11.forEach((b1)=>{
    b1.addEventListener("click",()=>{
        console.log("clicked");

      if(turn){
       b1.innerText="X";
        turn=false;
      }
      else{
        b1.innerText="O";
        turn=true;
      }
    b1.disabled=true;
    checkWinner();

    });
});
   const  checkWinner=()=>{
        for(let pattern of win){
let p1=b11[pattern[0]].innerText;
let p2=b11[pattern[1]].innerText;
let p3=b11[pattern[2]].innerText;
if(p1 !=""&& p2 !=""&& p3!=""){



if(p1==p2&&p2==p3){
    console.log("winner",p1);
   showWinner(p1);
}}
        
   }
        }
    const showWinner=(winner)=>{
        msg.innerText=`the winner is ${winner}`;
        msg1.classList.remove("hide")
    }