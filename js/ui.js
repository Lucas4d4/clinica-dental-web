const activacion=document.getElementById("activation");
const contentNav=document.getElementById("content-nav");
const buttonActivation=document.getElementById("activa-btn");

activacion.addEventListener('change', () =>{
    if(activacion.checked){
        console.log("Esta activado");
        contentNav.style.transform="translateX(0)";
        buttonActivation.style.transform="translateX(-220%) rotate(360deg)";
        buttonActivation.style.backgroundColor="#b6f8f8";
        buttonActivation.style.position="fixed";
    }
    else{
        console.log("No está activado");
        contentNav.style.transform="translateX(100%)";
        buttonActivation.style.transform="translateX(0)";
        buttonActivation.style.backgroundColor="#dbf8f8";
        buttonActivation.style.position="sticky";
    }
});


