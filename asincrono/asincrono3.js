//Promesas
//Una  promesa puede tener tres estados:
//Pendiente: La operacion aún no se ha completado.
//Cumplida: La operación se completó con éxito.
//Rechaza: La operación falló.

//Crear una nueva promesa.
let miPromesa = new Promise(fuction(resolve, reject) {
    setTimeout(fuction() {
        let error = false; //simula si hubo error o no 
        if (!error) {
            resolve("¡La operación fue exitosa!");  //La promesa se cumple
        } else { 
            reject("Hubo un error en la operación.");
        }    
    }, 3000);
});

//Uso de la promeda con "then" y "cath"
miPromesa
