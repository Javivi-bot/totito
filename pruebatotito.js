let lista = document.querySelectorAll(".celda")

lista.forEach(celda => {
    celda.addEventListener("click", () => {
        celda.textContent = "X"
        console.log(celda)
    });
});