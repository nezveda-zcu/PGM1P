const seznam = [];

function vypsat(){
    let text = "";
    //document.getElementById("seznam_aut").innerHTML = seznam.join("<br>");
    for(let i = 0 ; i < seznam.length; i++){
        text += seznam[i].znacka + " " + seznam[i].model + " " + seznam[i].hmotnost + "<br>";
    }
    document.getElementById("seznam_aut").innerHTML = text;

    return text;
}

function pridat(){
    let auto = {};
    if(kontrola()){
        auto.znacka = document.getElementById("make").value;
        auto.model = document.getElementById("model").value;
        auto.hmotnost = document.getElementById("weight").value;

        seznam.push(auto);
        vypsat();
    }
}

function kontrola(){
    let vypis = "", vystup = true;

    const arr=[
        {id:"make", popisek:"Nezadali jste značku! \n", isNumber: false},
        {id:"model", popisek:"Nezadali jste model! \n", isNumber: false},
        {id:"weight", popisek:"Nezadali jste hmotnost! \n", isNumber: true, _NaN:"Nezadali jste v hmotnosti číslo! \n"}
    ];

    arr.forEach(arrItem => {
        if(document.getElementById(arrItem.id).value==""){
            vypis += arrItem.popisek;
            vystup=false;
        }
        else if (arrItem.isNumber){
            if(isNaN(document.getElementById(arrItem.id).value)){
                vypis += arrItem._NaN;
                vystup = false;
            }
        }
    });

    if(!vystup)
    {
        alert(vypis);
    }
    return vystup;
}

function hmotnost(){
    let hmotnost = 0;
    seznam.forEach(arrItem => {
        hmotnost += Number(arrItem.hmotnost);
    })
    document.getElementById("celkova_hmotnost").value = hmotnost;

    return hmotnost;
}

function souhrn(){
    alert(vypsat().replaceAll("<br>","\n") + "Celková hmotnost je " +hmotnost()+ "kg")
}