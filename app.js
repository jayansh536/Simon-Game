let gameSeq=[];
let userSeq=[];
let btns=["red","green","yellow","purple"];
let started=false;
let level=0;
let highScore = localStorage.getItem("hs") || 0;
let h2=document.querySelector("h2");

let start = document.querySelector("#start");
let note = document.querySelector(".note");
function startGame() {
    if (!started) {
        started = true;
        start.style.display = "none"; // for hiding button
        note.style.display = "none";
        levelUP();
    }
}
start.addEventListener("click", startGame);

document.addEventListener("keypress",function(){
    if( started==false){
        console.log("game is started");
        started=true;
        
        levelUP();
    }
});
 
function btnFlash(btn){ //34- btnFlash(randBtn);= btn
    btn.classList.add("flash"); //flash-background from css( flash is class name)
    setTimeout(function(){
        btn.classList.remove("flash");
    },250); //250 is milisecond
}
function levelUP(){
    userSeq=[];
    level++;
    h2.innerHTML="level "+level+" |High Score "+"<span style='color:red;'>" + highScore + "</span>";

    let randIdx=Math.floor(Math.random()*4);
    let randColor=btns[randIdx];
    let randBtn=document.querySelector("."+randColor);
    gameSeq.push(randColor);
    console.log(gameSeq);

    btnFlash(randBtn);

}
function checkAns(idx){ //it check game's colorlast element is same as usercolor last el
    if (userSeq[idx]===gameSeq[idx]){
        if (userSeq.length==gameSeq.length){
            setTimeout(levelUP,1000); //now when the gamecolor is change then it take 1ms.after my colour 
        }
    }
    else{
        if(level > highScore){
        highScore = level;
        localStorage.setItem("hs", highScore);
        }
        h2.innerHTML=`Game Over! Your Score is <b>${level}</b>
        <br><span style="color:red;">High Score: <b>${highScore}</b></span>
         <br> Press any key to Restart`;
        //innerhtml is used because we using bold tag and br tag
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(() => {
            document.querySelector("body").style.backgroundColor="white";
        }, 250);
        reset();
    }
      
}
function btnPress(){
    let btn=this;// new variable for btnpress function
    btnFlash(btn); //user click that button it small blink

    userColor=btn.getAttribute("id");
    userSeq.push(userColor);

    checkAns(userSeq.length-1);
}
let allBtns=document.querySelectorAll(".box1");
for (btn of allBtns){
    btn.addEventListener("click",btnPress);
}
function reset(){
    started=false;
    gameSeq=[];
    userSeq=[];
    level=0;
    start.style.display = "inline-block"; // show button again
}

