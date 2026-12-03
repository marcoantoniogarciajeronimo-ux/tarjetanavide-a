const mensajes = [

"🎁 Que la paz y el amor lleguen a tu hogar.",
"🎄 Feliz Navidad y Próspero Año Nuevo.",
"⭐ Nunca dejes de creer en la magia.",
"🎅 Que todos tus sueños se hagan realidad.",
"❤️ Disfruta estas fiestas con tu familia."

];

function cambiarMensaje(){

let numero = Math.floor(Math.random()*mensajes.length);

document.getElementById("mensaje").innerHTML = mensajes[numero];

}

const musica = document.getElementById("musica");

function reproducirMusica(){

musica.play();

}

function pausarMusica(){

musica.pause();

}

// Reproduce la música con el primer clic en la página
document.body.addEventListener("click", function(){

musica.play();

}, { once:true });