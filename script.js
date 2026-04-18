window.onload = function(){

    const track = document.querySelector(".carousel-track");
    const next = document.querySelector(".next");
    const prev = document.querySelector(".prev");

    // 🔥 Verificación (muy importante)
    if(!track){
        console.log("No se encontró .carousel-track");
        return;
    }

    if(!next || !prev){
        console.log("No se encontraron botones");
        return;
    }

    // 👉 Movimiento con scrollLeft (más confiable)
    next.onclick = function(){
        track.scrollLeft += 320;
    };

    prev.onclick = function(){
        track.scrollLeft -= 320;
    };

};
function esCorreoUT(correo){
    return /^[a-zA-Z0-9._%+-]+@ut\.edu\.mx$/.test(correo);
}