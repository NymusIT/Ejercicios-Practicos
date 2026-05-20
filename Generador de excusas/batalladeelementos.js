const elementos = ["Fuego", "Agua", "Tierra", "Aire", "Rayo"];

const reglas ={
    Fuego :["Aire", "Tierra"],
    Agua : ["Fuego", "Rayo"],
    Tierra : ["Agua", "Rayo"],
    Aire : ["Tierra", "Agua"],
    Rayo : ["Aire", "Fuego"],
};

const opcionAleatoria = () => {
    const index = Math.floor(Math.random()* elementos.length);
    return elementos[index];
};

const jugar = (opcionJugador) => {
    const eleccionMaquina = opcionAleatoria ();

    console.log(`El jugador eligio ${opcionJugador}`);
    console.log(`La maquina  eligio ${eleccionMaquina}`);
    
    if(!elementos.includes(opcionJugador)){
        console.log("No existe este elemento");
        return;
    }

    if(eleccionMaquina === opcionJugador ){
        console.log( "Empate ");
    }else if (reglas[opcionJugador].includes(eleccionMaquina)) {
        console.log("Ganaste");  
    }else {
        console.log("Perdiste ");
    }
}

jugar("Agua")