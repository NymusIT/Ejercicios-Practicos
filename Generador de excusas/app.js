

const nombres= ["Alejandro", "Gonzalez", "Garcia","Paula","Armero", "Rodriguez"]

//el Math random sirve para que me devuelva un numero aleeatorio entre 0 y 1 
//y el * 6 quiere decir que lo multiplico por ese numero pero sin llegar a el 

//el  Math.floor redondea hacia abajo 
const dameElNombre = () => {
    const index = Math.floor(Math.random() * nombres.length )
    return nombres[index]
}


const esLoMismo = (nombreIgual) => {
    const eleccion = dameElNombre()

    console.log(`Tu Nombre ${nombreIgual}`);
    console.log(`Tu Nombre Actual ${eleccion}`);

    if (nombreIgual === eleccion ) {
        console.log("Acertaste");
    }else {
        console.log("No acertaste");
    }
    
    
}

esLoMismo("Alejandro");



