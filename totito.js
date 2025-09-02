let lista_celdas = document.querySelectorAll(".celda");
let turno = 0;
console.log(lista_celdas);
const mensaje = document.getElementById("mensaje");
let juegoterminado = false;

const combinaciones = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8]
];

function ganar(){
    for(let valores of combinaciones){
        const [a, b, c] = valores;
        if(
            lista_celdas[a].textContent !== "" && 
            lista_celdas[a].textContent === lista_celdas[b].textContent &&
            lista_celdas[a].textContent === lista_celdas[c].textContent
        ){
            return lista_celdas[a].textContent; 
        }
    }
    return null; 
}

lista_celdas.forEach(celda => {
    celda.addEventListener("click", () => {
        console.log(turno, celda.textContent);
        if(juegoterminado) return;
        if(celda.textContent === "" && turno < 9){
            if(turno % 2 === 0){
                celda.textContent = "O";
            } else {
                celda.textContent = "X";
            }
            turno += 1;
            
            const ganador = ganar();
            if(ganador){
                mensaje.textContent = ganador + " ganó";
                juegoterminado = true;
            } else if(turno === 9){
                mensaje.textContent = "Nadie ganó)";
            }
        }
    });
});


