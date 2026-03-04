export const GuardarEnStorage = (key, elemento) => {

    //Conseguir elementos del LocalStorage
    let elementos = JSON.parse(localStorage.getItem(key))

    //Comprobar que es un array
    if(Array.isArray(elementos)){
        //Añadir la peli creada al array de pelis
        elementos.push(elemento);
    } else {
        //Crear el array de pelis con la peli creada
        elementos = [elemento]
    }

    //Guardar en el LocalStorage
    localStorage.setItem(key, JSON.stringify(elementos));

    //Devolver objeto guardado
    return elemento;
}