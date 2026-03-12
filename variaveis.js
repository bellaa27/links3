let a = 40;
let b = 10;
let c = 20;
let total = 0;
let totald = 0;
let x = c;
x = 5;
total = a + b + c;      
totald = (a + b + c)/x;  
console.log("valor do total é:", total);
console.log("valor do totald é:", totald);
console.log(outraconta());
console.log(media());
console.log(carros());
console.log(teste2());
console.log(teste3());
console.log(notas());
console.log(frutas());

//inicio da function

function outraconta(){
    var d=10;
    var e=20;
    var f=30;
    var tot=0;
    var totd=0;
    var xx=100;
    tot= d+e+f;
    totd = (d+e+f)/xx;
    //console.log ("valor de tot é", tot);
    //console.log ("valor de totd é", totd);
    return tot;
    return totd;
}


function media(){
    let nfinal=0;
    n1=30;
    n2=90;
    n3=100;
    nfinal= (n1+n2+n3)/3
    //console.log("a media final do aluno é", nfinal.toFixed(2));
    return nfinal;
}

 
function carros(){
    carro1="passat cc";
    carro2="bmw";
    
    km1=38
    km2=26
    p1=16;
    p2=18;
    console.log("o total do passat cc", km1*p1) 
    console.log("o total do bmw  é",km2*p2 )
}   

function teste2(){
    b=5;
    a=2;
    t=b*a/2;
    console.log("o valor, da área é:", t);
}

function teste3(){
    x=1;
console.log(x);
b=4;
b=b*b;
c=8;
t=c*b;
console.log( "valor da area é:",t )
}

function notas(){
    aluno="hhhhhhhhhhhhhh"
    nota1=20;
    nota2=30;
    nota3=10;
    nota4=60;
    média=(nota1+nota2+nota3+nota4)/4;
    console.log("aluno", aluno, "tem a média", média);
}

function frutas(){
    let frutas=["maçã","banana","laranja"];
console.log(frutas.length);
console.log(frutas);
frutas.push("manga");
console.log(frutas);
console.log(frutas.length);
frutas.pop();
frutas.pop();
console.log(frutas);
frutas.pop();
frutas.pop();
console.log(frutas);
frutas.push("uva");
frutas.push("amora");
frutas.push("mexerica", "abacate", "abacaxi");
console.log(frutas);
console.log("a fruta na posição 1 é", frutas [1]);
console.log(frutas.length);
console.log("o total de registros é de", frutas.length+1, "frutas.");
frutas.unshift("cereja");
console.log(frutas);
console.log(frutas.lenght);
}