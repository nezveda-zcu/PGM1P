const moznosti = [{nazev:"Klimatizace",cena:"8000"},
                  {nazev:"Webasto",cena:"25000"},
                  {nazev:"Android Auto",cena:"5000"},
                  {nazev:"Apple Car Play",cena:"6000"},
                  {nazev:"Palubní počítač",cena:"30000"}

]
let dealer = moznosti;
let auto = [];

function nacteni(){
    text="";
    delka = dealer.length;
    for(let i = 0; i<delka;i++){
        text+= dealer[i].nazev + " cena: " + dealer[i].cena + " "+ "<br>";
    }
    document.getElementById("nabidka").innerHTML=text;
}

function nacteni2(){
    text="";
    Number(cena = 0);
    delka = auto.length;
    for(let i = 0; i<delka;i++){
        text+= auto[i].nazev + " cena: " + auto[i].cena + " "+ "<br>";
    }
    document.getElementById("nakup").innerHTML=text;

    for(let i = 0; i<delka;i++){
        cena+= Number(auto[i].cena);
    }
    document.getElementById("cena").value = cena;
}

function buyall(){
    delka = dealer.length
    for (let i= 0; i<delka;i++){
        auto.push(dealer[i])
    }
    dealer = [];
    nacteni();
    nacteni2()
}

function sellall(){
    delka = auto.length
    for (let i= 0; i<delka;i++){
        dealer.push(auto[i])
    }
    auto = [];
    nacteni();
    nacteni2()
}

function buy(){
    if(dealer.length<1){
        alert("Už jste koupily vše");
        return;
    }
    else{
        pokracovat = true;
        while(pokracovat){
            if(dealer.length<1){
                alert("Už nemáme co vám nabídnout");
                pokracovat = false;
                break;
            }
            else{
            part = prompt("Co vám můžeme nabídnout?");
            if(part === null){
                pokracovat = false;
                break;
            }
            else{
                pozice = dealer.findIndex(x=> x.nazev === part);
                if(pozice == -1){
                    alert("To bohužel nenabízíme nebo to již máte");
                    
                }
                else{
                auto.push(dealer[pozice]);
                dealer.splice(pozice,1);
                nacteni();
                nacteni2();
            }
        }
        }
    }
}
}

function sell(){
    if(auto.length<1){
        alert("Už jste koupily vše");
        return;
    }
        else{
        pokracovat = true;
        while(pokracovat){
            if(auto.length<1){
                alert("Už nemáte v autě žádnou příplatkovou výbavu");
                pokracovat = false;
                break;
            }
            else{
            part = prompt("Přejete si něco odstranit?");
            if(part === null){
                pokracovat = false;
                break;
            }
            else{
                pozice = auto.findIndex(x=> x.nazev === part);
                if(pozice == -1){
                    alert("To bohužel ve voze nemáte");
                    
                }
                else{
                dealer.push(auto[pozice]);
                auto.splice(pozice,1);
                nacteni();
                nacteni2();
            }
        }
        }
    }
}
}