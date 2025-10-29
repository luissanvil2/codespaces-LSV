const recorrido1 = document.querySelectorAll(".grid")[0].children
const recorrido2 = document.querySelectorAll(".grid")[1].children
const recorridoJugador = document.querySelectorAll(".grid")[2].children

const caballoComputadora1 = document.querySelector("#caballo1");
const caballoComputadora2 = document.querySelector("#caballo2");
const caballoJugador = document.querySelector("#caballo3");

const inputPregunta = document.querySelector("#pregunta");

const btn_nuevaPartida = document.querySelector("#partida");

const mensaje = document.querySelector("#mensaje");

//Solucion a la operación matematica que vamos a actualizar cada vez que generamos una nueva operacion
let solucion;
let resultado;
let respuesta = ""

function movimientoCP1(){

    CP1 = setInterval(()=>{
        
        let accion = Math.floor(Math.random()*3);
        
        if(accion == 0){
            if(caballoComputadora1.parentElement.nextElementSibling != caballoComputadora1.parentElement.parentElement.lastElementChild){
                caballoComputadora1.parentElement.nextElementSibling.append(caballoComputadora1);
            }else{
                caballoComputadora1.parentElement.nextElementSibling.append(caballoComputadora1);
                window.removeEventListener("keydown", comprobar);
                mensaje.textContent = "GANADOR CP1";
                btn_nuevaPartida.disabled = false;
                clearInterval(CP1);
                clearInterval(CP2);
            }
        }
    }, 3500);
}

function movimientoCP2(){

    CP2 = setInterval(()=>{

        let accion = Math.floor(Math.random()*3);

        if(accion == 2){
            if(caballoComputadora2.parentElement.nextElementSibling != caballoComputadora2.parentElement.parentElement.lastElementChild){
                caballoComputadora2.parentElement.nextElementSibling.append(caballoComputadora2);
            }else{
                caballoComputadora2.parentElement.nextElementSibling.append(caballoComputadora2);
                window.removeEventListener("keydown", comprobar);
                mensaje.textContent = "GANADOR CP2";
                btn_nuevaPartida.disabled = false;
                clearInterval(CP2);
                clearInterval(CP1);
            }
        }
    }, 3500);
}

function movimientoJugador(){

    if(caballoJugador.parentElement.nextElementSibling != caballoJugador.parentElement.parentElement.lastElementChild){
        caballoJugador.parentElement.nextElementSibling.append(caballoJugador);
    }else if(caballoJugador.parentElement.nextElementSibling == caballoJugador.parentElement.parentElement.lastElementChild){
        caballoJugador.parentElement.nextElementSibling.appendChild(caballoJugador);
        window.removeEventListener("keydown", comprobar);
        mensaje.textContent = "GANADOR JUGADOR";
        btn_nuevaPartida.disabled = false;
        clearInterval(CP1);
        clearInterval(CP2);
    }

}

function nuevaOperacion(){

    let num1 = Math.floor(Math.random()*10);
    let num2 = Math.floor(Math.random()*10);
    let num3 = Math.floor(Math.random()*10);

    inputPregunta.value = `(${num1}+${num2})*${num3}`;

    resultado = (num1+num2)*num3;
    solucion = new RegExp(`${resultado}`);
}

function comprobar(e){

    if((e.keyCode-96) < 10 && (e.keyCode-96) > -1){
        respuesta += (e.keyCode-96);
    }else if((e.keyCode-48) < 10 && (e.keyCode-48) > -1){
        respuesta += (e.keyCode-48);
    }

    if(solucion.test(respuesta)){
        movimientoJugador();
        nuevaOperacion();
    }
}

function nuevaPartida(){
    caballoComputadora1.parentElement.parentElement.firstElementChild.append(caballoComputadora1);
    caballoComputadora2.parentElement.parentElement.firstElementChild.append(caballoComputadora2);
    caballoJugador.parentElement.parentElement.firstElementChild.append(caballoJugador);
    mensaje.textContent = "CORRE!!"
    movimientoCP1();
    movimientoCP2();
    nuevaOperacion();
    window.addEventListener("keydown", comprobar);
    btn_nuevaPartida.disabled = true;
}

mensaje.textContent = "PULSA EN NUEVA PARTIDA"
btn_nuevaPartida.addEventListener("click", nuevaPartida)