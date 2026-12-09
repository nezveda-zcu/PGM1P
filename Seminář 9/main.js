let x = 25;
let y = 25;
let dx= 5;
let dy= 5;

function vykreslit(){
    let obsah = document.getElementById("platno").getContext("2d");

    obsah.beginPath();

    obsah.lineWidth=2;
    /*

    obsah.strokeStyle="yellow";
    obsah.lineWidth=2;

    obsah.moveTo(30,30);
    obsah.lineTo(30,60);
    obsah.lineTo(60,60);
    obsah.lineTo(60,30);
   // obsah.lineTo(30,30);
   obsah.closePath();


    obsah.moveTo(100,100);
    obsah.rect(100,100,200,200);

    obsah.moveTo(100,300);
    obsah.arc(100,200,40,0,360,true);
    obsah.stroke();
*/
/*
    obsah.rect(100,100,100,100);
    obsah.moveTo(250,150);
    obsah.arc(250,150,20,0,360,false);
    obsah.fillStyle="red";
    obsah.fill();
    obsah.stroke();



    obsah.beginPath();
    obsah.strokeStyle="red";
    obsah.fillStyle="green";
    obsah.moveTo(125,200);
    obsah.rect(125,200,50,50);
    obsah.fill();
    obsah.strole();
*/

    if(x<10 || x>549){
        dx=-dx;
    }

    if(y<10 || y>249){
        dy= -dy;
    }

    obsah.beginPath();
    //obsah.clearRect(0,0,600,300);
    obsah.strokeStyle="red";
    obsah.fillStyle="rgba(25,25,112,0.25";
    obsah.fillRect(0,0,600,300);

    obsah.arc(x+25,y+25,25,0,360,false);
    obsah.fill();
    obsah.stroke();
    x+=dx;
    y+=dy;


    
}

setInterval(vykreslit,10);