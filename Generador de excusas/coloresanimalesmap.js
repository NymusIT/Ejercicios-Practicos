const animales = ["tigre", "canguro", "leon", "salamandra", "pinguino", "gato"];

const colores = ["rojo", "amarillo", "morado", "verde"];

animales.map((animal) => {
    colores.map((color)=> {
        const element = animal + " " + color // const element = `${animal} ${color}` es lo mismo 
        console.log(element);
    
    })
})

// esto es un bucle anidado empiezas con i , j , k , l , m , n , o , p etc , se refiere a indice

