"use strict";
document.addEventListener("DOMContentLoaded",function(){
  const abrir=document.getElementById("abrir-regalo");
  const cerrar=document.getElementById("cerrar-regalo");
  const ventana=document.getElementById("ventana-regalo");
  const musica=document.getElementById("musica-navidad");
  abrir.addEventListener("click",async function(){
    if(typeof ventana.showModal==="function"&&!ventana.open){ventana.showModal();}
    try{await musica.play();}
    catch(error){console.warn("No se pudo iniciar la música:",error);}
  });
  cerrar.addEventListener("click",function(){ventana.close();});
  ventana.addEventListener("click",function(event){if(event.target===ventana){ventana.close();}});
  ventana.addEventListener("close",function(){abrir.focus();});
});
