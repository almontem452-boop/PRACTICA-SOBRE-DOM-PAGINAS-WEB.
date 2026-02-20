function validar(){
    let nombre=document.getElementById("nombre");
    let apellido=document.getElementById("apellido");
    let direccion=document.getElementById("direccion");
    let correo=document.getElementById("correo");
    let telefono= document.getElementById("telefono");

    if(nombre.value==""){
        nombre.focus();
        msg.innerHTML="No puede dejar el campo nombre sin completar"
        return false

    }
     if(apellido.value==""){
        apellido.focus();
        msg.innerHTML="No puede dejar el campo apellido sin completar"
        return false

    }
         if(direccion.value==""){
        direccion.focus();
        msg.innerHTML="No puede dejar el campo direccion sin completar"
        return false

    }
         if(correo.value==""){
        correo.focus();
        msg.innerHTML="No puede dejar el campo correo sin completar"
        return false

    }
         if(telefono.value==""){
        telefono.focus();
        msg.innerHTML="No puede dejar el campo telefono sin completar"
        return false

    }
    autocomplete=off


}