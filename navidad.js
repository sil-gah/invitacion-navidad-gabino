"use strict";
document.addEventListener("DOMContentLoaded",function(){
  const abrir=document.getElementById("abrir-regalo");
  const cerrar=document.getElementById("cerrar-regalo");
  const ventana=document.getElementById("ventana-regalo");
  const musica=document.getElementById("musica-navidad");
  const estado=document.getElementById("estado-audio");
  abrir.addEventListener("click",async function(){
    if(typeof ventana.showModal==="function"&&!ventana.open){ventana.showModal();}
    try{await musica.play();estado.textContent="La música navideña está sonando. ¡Disfruta tu regalo!";}
    catch(error){estado.textContent="El navegador no pudo iniciar la música. Pulsa de nuevo el botón o revisa el volumen.";}
  });
  cerrar.addEventListener("click",function(){ventana.close();});
  ventana.addEventListener("click",function(event){if(event.target===ventana){ventana.close();}});
  ventana.addEventListener("close",function(){abrir.focus();});
});
