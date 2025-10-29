let idContador=0, pista1=[], pista2=[], pista3=[]
const caballoComputadora1=document.getElementById("caballo1")
const caballoComputadora2=document.getElementById("caballo2")
const caballoJugador=document.getElementById("caballo3")
const pregunta=document.getElementById("pregunta")
const pistas=document.querySelectorAll(".fondo")
const mensaje=document.querySelector("#mensaje")
const partida=document.querySelector("#partida")

let posicionCaballo1=0,posicionCaballo2=0,posicionCaballo3=0
let respuesta="", solucion=new RegExp("")
let estamosJugando=true

// let pista1=document.querySelectorAll(".grid")[0].children
// let pista2=document.querySelectorAll(".grid")[1].children
// let pista3=document.querySelectorAll(".grid")[2].children


for(let i=0;i<pistas.length;i++)
{   
    if (i<10)
        pista1.push(pistas[i])
    else if (i<20)
        pista2.push(pistas[i])
    else
        pista3.push(pistas[i])
}


function generarNumeroAleatorio(num){
    return Math.floor(Math.random()*num)
}

function moverCaballosComputadora(){
    if(!estamosJugando)
    {
        clearTimeout(idContador)
        return
    }

    if(generarNumeroAleatorio(3)==0)
    {    
        pista1[++posicionCaballo1].appendChild(caballoComputadora1)
        if(posicionCaballo1==pista1.length-1)
        {
            estamosJugando=false
            mensaje.textContent="Ganó  la  Computadora!"
        }
    }

    if(generarNumeroAleatorio(3)==0)
    {        
        pista2[++posicionCaballo2].appendChild(caballoComputadora2)
        if(posicionCaballo2==pista2.length-1)
        {
            mensaje.textContent="Ganó  la  Computadora!"
            estamosJugando=false
        }
    }

    idContador=setTimeout(() => {
        moverCaballosComputadora()
    }, 3500);
}

function generarPregunta(){
    let num1=generarNumeroAleatorio(9)+1
    let num2=generarNumeroAleatorio(9)+1
    let num3=generarNumeroAleatorio(9)+1
    let resultado= (num1+num2)*num3
    pregunta.value=`(${num1} + ${num2})* ${num3}`
    solucion=new RegExp(`${resultado}`)
    console.log(solucion);        
}

document.body.addEventListener("keydown",e=>{
    if(!estamosJugando)
        return

    respuesta+=e.key
    if(solucion.test(respuesta))
    {
        pista3[++posicionCaballo3].appendChild(caballoJugador)
        if(posicionCaballo3==pista3.length-1)
        {
            mensaje.textContent="Ganaste!"
            estamosJugando=false
        }
        generarPregunta()
        respuesta=""
    }
        
})

partida.addEventListener("click", ()=>{

    clearTimeout(idContador)

    respuesta=""
    generarPregunta()

    posicionCaballo3=posicionCaballo1=posicionCaballo2=0
    pista1[posicionCaballo1].appendChild(caballoComputadora1)
    pista2[posicionCaballo2].appendChild(caballoComputadora2)
    pista3[posicionCaballo3].appendChild(caballoJugador)
    
    mensaje.textContent="Corre!!"
    estamosJugando=true
    moverCaballosComputadora()
})
