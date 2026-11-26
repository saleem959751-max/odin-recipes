var satic=document.querySelector(".satics")
var reset=document.getElementById("reset")
var box=document.querySelectorAll(".box")
let X="X";

let currentplayer='X';
const winningcombine=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];
var value=["","","","","","","","",""];
ini();
function ini(){
    box.forEach(box=>box.addEventListener('click',boxclicked))
    reset.addEventListener('click',reseted)
    satic.textContent=`${currentplayer} your turn`
    running=true;
    
}
function boxclicked(){
    let index=this.dataset.index;
    if(value[index]!="" || !running){
        return;
    }
    update(this,index);
    winner(); 
    
     if(running){
        changeplayer();
    }

}

function update(box,index){
    value[index]=currentplayer;
    box.innerHTML=currentplayer; 
    
     if(currentplayer=="X"){
        box.style.color="#ff0000";
        box.style.textShadow="0 0 5px #ff0000,0 0 10px #ff0000,0 0 20px #ff0000";
        
    }
    else{
            box.style.color="#00ffff";
            box.style.textShadow="0 0 5px #00ffff ,0 0 10px #00ffff ,0 0 20px #00ffff ";
        }
}
function changeplayer(){
    currentplayer=(currentplayer=="X")? "O":"X";
        satic.textContent=`${currentplayer} your turn`;
}
 function winner(){
    let iswin=false;
    for(let i=0; i<winningcombine.length; i++){
        const conditions=winningcombine[i]
        const box1=value[conditions[0]];
        const box2=value[conditions[1]];
        const box3=value[conditions[2]];
        if (box1=="" || box2==""|| box3==""){
            continue;
        }
        if (box1==box2 && box2==box3){
            iswin=true;

        }
    
    if(iswin){
                satic.textContent=`${currentplayer} WON...`;
                running=false;
    }
    else if(!value.includes("")){
        satic.textContent=`game draw`
    running=false;
    }


}
 }
 function reseted(){
    currentplayer="X";
    var value=["","","","","","","","",""];

    box.forEach(cell => {
        cell.innerHTML = "";
    });

    satic.textContent = `${currentplayer} your turn`;
}
