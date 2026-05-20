// Creamos un array con todas las opciones posibles del juego.
// Estas son las opciones que puede elegir el jugador y también la máquina.
const opciones = ["Piedra", "Papel", "Tijera", "Lagarto", "Spock"];


// Creamos un objeto llamado reglas.
// Este objeto dice contra qué opciones gana cada jugada.
//
// Por ejemplo:
// Piedra gana contra Tijera y Lagarto.
// Papel gana contra Piedra y Spock.
const reglas = {
    Piedra: ["Tijera", "Lagarto"],
    Papel: ["Piedra", "Spock"],
    Tijera: ["Papel", "Lagarto"],
    Lagarto: ["Spock", "Papel"],
    Spock: ["Tijera", "Piedra"]
};


// Creamos una función llamada opcionAleatoria.
// Esta función sirve para que la máquina elija una opción al azar.
const opcionAleatoria = () => {

    // Math.random() genera un número decimal aleatorio entre 0 y 1.
    // Lo multiplicamos por opciones.length para que el número vaya de 0 a 5.
    // Math.floor() redondea hacia abajo para conseguir un número entero.
    //
    // Ejemplo:
    // Si sale 2.8, Math.floor lo convierte en 2.
    const index = Math.floor(Math.random() * opciones.length);

    // Devolvemos una opción del array usando el número aleatorio.
    // Si index vale 0, devuelve "Piedra".
    // Si index vale 1, devuelve "Papel".
    // Si index vale 2, devuelve "Tijera".
    return opciones[index];
};


// Creamos la función principal del juego.
// Recibe como parámetro la elección del jugador.
//
// Por ejemplo:
// jugar("Piedra")
const jugar = (eleccionJugador) => {

    // Guardamos en una variable la elección aleatoria de la máquina.
    const eleccionMaquina = opcionAleatoria();

    // Mostramos en consola lo que eligió el jugador.
    console.log(`Jugador eligió: ${eleccionJugador}`);

    // Mostramos en consola lo que eligió la máquina.
    console.log(`Máquina eligió: ${eleccionMaquina}`);


    // Comprobamos si la elección del jugador existe dentro del array opciones.
    // Si el jugador escribe algo que no existe, mostramos un mensaje de error.
    if (!opciones.includes(eleccionJugador)) {
        console.log("Esa opción no existe");
        return; // Detenemos la función para que no siga ejecutándose.
    }


    // Si el jugador y la máquina eligen lo mismo, es empate.
    if (eleccionJugador === eleccionMaquina) {
        console.log("Empate, juega otra vez");


    // Si no hay empate, comprobamos si el jugador gana.
    //
    // reglas[eleccionJugador] nos devuelve el array de opciones a las que gana.
    //
    // Ejemplo:
    // Si eleccionJugador es "Piedra":
    // reglas["Piedra"] devuelve ["Tijera", "Lagarto"]
    //
    // Luego usamos includes(eleccionMaquina) para comprobar
    // si la opción de la máquina está dentro de las opciones a las que gana.
    } else if (reglas[eleccionJugador].includes(eleccionMaquina)) {
        console.log("Ganaste");


    // Si no es empate y tampoco gana el jugador, entonces pierde.
    } else {
        console.log("Perdiste");
    }
};


// Aquí llamamos a la función jugar y le pasamos la opción del jugador.
// Puedes cambiar "Piedra" por "Papel", "Tijera", "Lagarto" o "Spock".
jugar("Piedra");