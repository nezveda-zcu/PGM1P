const pocet = 5;
const maxCislo = 10;

function isFilled(){

    let ok = true;
    for(let i = 0; i < pocet; i++){
        let id = "i" + i.toString();
        let zadanaHodnota = document.getElementById(id).value;

        if((zadanaHodnota == "") || (isNaN(zadanaHodnota)) || zadanaHodnota < 1 || zadanaHodnota > maxCislo){
            //alert("Ha chyba!");
            ok = false;
            break;
        }
    }
    if(ok){
        ok = duplicity();
    }
    return ok;

}

function duplicity(){
    let arr = [], ok=true;
    for(let i = 0; i < pocet; i++){
        let id = "i" + i.toString();
        arr.push(document.getElementById(id).value);
        
    }
    let exitLoops = false;
    for(let i=0;i<pocet;i++){
        for(let j = 0;j<pocet;j++){
            if(i != j){
            if(arr[i]==arr[j]){
                //alert("Máš duplicitní číslo");
                ok = false;
                exitLoops = true;
                break;
            }
        }
           
        }
        if(exitLoops){
            break;
        }
    }
    return ok;

}

function run(){
    let ticket = [], tazenaCisla = [];

    if(isFilled()){
        document.getElementById("losbtn").disabled = true;
        document.getElementById("randombtn").disabled = true;
        document.getElementById("resbtn").disabled = false;

        for(let i = 0; i < pocet; i++){
        let idIn = "i" + i.toString();
        ticket.push(Number(document.getElementById(idIn).value));
        document.getElementById(idIn).readOnly = true;

        tazenaCisla.push(gen(1,maxCislo,tazenaCisla));
        let idOut = "o" + i.toString();
        document.getElementById(idOut).value = tazenaCisla[i];

        }        
    }
}

function gen(min, max, pole) {
    let cislo;
    do{
        cislo= random(min, max)
    } while(pole.includes(cislo));
    return cislo;
}

function random(min, max){
    return Math.floor(Math.random()*(max - min + 1) + min);
}
