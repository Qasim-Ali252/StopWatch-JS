
let hrs = 0;
let mins = 0;
let secs = 0;
let milisecs = 0;

let timer= false;
let interval;


function updateDisplay(){
    let Time = document.getElementById("time");

    Time.innerText =  (hrs<10? "0"+hrs:hrs)+ ":" +(mins<10? "0"+mins:mins)+ ":" +(secs<10? "0"+secs:secs)+ ":"+(milisecs<10? "0"+milisecs:milisecs);
}
  
function start(){
    if(!timer){
        timer = true;
    }
    interval =  setInterval(run,10);
}

function run(){
    milisecs++;
    if(milisecs === 100)
    { milisecs = 0;
      secs++;
    }
    if(secs === 60){
        secs = 0;
        mins++;
    }
    if(mins === 60){
        mins=0;
        hrs++;
    }
   updateDisplay();
}

function stop(){
    clearInterval(interval);
    timer=false;
}
function reset(){
    clearInterval(interval);
    timer = false;

    hrs=mins=secs=milisecs=0;
    updateDisplay();
}

 
