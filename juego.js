let adivinarnumero = Math.floor(Math.random()*100)+1;

while (diferencia =! 0){

    let numeroU = parseInt(prompt("numeor del 1 al 100"))
    let diferencia = Math.abs(numeroU - adivinarnumero);


    if (numeroU=== adivinarnumero){
        alert("adivinaste");

    }
    else if (diferencia>=15){
        alert( "frio");

    }
    else if (diferencia>=5){
        alert( "tibio");
    }
    else{
        alert("caliente");
    }

}