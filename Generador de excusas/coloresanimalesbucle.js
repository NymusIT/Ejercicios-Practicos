const animales = ["tigre", "canguro", "leon", "salamandra", "pinguino", "gato"];

const colores = ["rojo", "amarillo", "morado", "verde"];

for(let i = 0; i < animales.length ; i++ ){
    for (let j = 0; j < colores.length; j++) {
        const element = animales[i]+ " " + colores[j];
        console.log(element);
    }
    
}

// esto es un bucle anidado empiezas con i , j , k , l , m , n , o , p etc , se refiere a indice
