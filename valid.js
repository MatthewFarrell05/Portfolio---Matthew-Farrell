
function validasidata(event){

    var email = document.getElementById("emaill");
    var pass = document.getElementById("passs");

    var warn1 = document.getElementById("email");
    var warn2 = document.getElementById("pass");


    event.preventDefault();

    var flag = true;

    if(!email.value.endsWith("@gmail.com") || email.value === ""){
        warn1.classList.add('invalid');
        flag = false;
    }
    else{
        warn1.classList.remove('invalid');
    }


    if(pass.value.length < 8 || pass.value === ""){
        warn2.classList.add('invalid');
        flag = false;
    }
    else{
        warn2.classList.remove('invalid');
    }


    if(flag){
        window.location.href = 'index.html';
    }


}