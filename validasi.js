
function validateData(event){

    var nama = document.getElementById("name");
    var email = document.getElementById("email");
    var pass = document.getElementById("pass");
    var conf = document.getElementById("confpass");
    var address = document.getElementById("address");
    var birth = document.getElementById("birth");
    var gender = document.getElementById("gender");

    event.preventDefault();

    const warnname = document.getElementById('warnname');
    const warnemail = document.getElementById('warnemail');
    const warnpass = document.getElementById('warnpass');
    const warnconf = document.getElementById('warnconf');
    const warnadd = document.getElementById('warnadd');
    const warnbirth = document.getElementById('warnbirth');
    const warngen = document.getElementById('warngen');


    var flag = true;

    if(nama.value.length < 5 || nama.value === ""){
        warnname.classList.add('invalid');
        flag = false;
    }
    else{
        warnname.classList.remove('invalid');
    }

    if(!email.value.endsWith("@gmail.com") || email.value === ""){
        warnemail.classList.add('invalid');
        flag = false;
    }
    else{
        warnemail.classList.remove('invalid');
    }

    if(pass.value.length < 8 || pass.value === ""){
        warnpass.classList.add('invalid');
        flag = false;
    }
    else{
        warnpass.classList.remove('invalid');
    }

    if(conf.value != pass.value || conf.value === ""){
        warnconf.classList.add('invalid');
        flag = false;
    }
    else{
        warnconf.classList.remove('invalid');
    }

    if(address.value === ""){
        warnadd.classList.add('invalid');
        flag = false;
    }
    else{
        warnadd.classList.remove('invalid');
    }

    if(birth.value === ""){
        warnbirth.classList.add('invalid');
        flag = false;
    }
    else{
        warnbirth.classList.remove('invalid');
    }

    if(!gender.value.endsWith("Male") && !gender.value.endsWith("Female") || gender.value === ""){
        warngen.classList.add('invalid');
        flag = false;
    }
    else{
        warngen.classList.remove('invalid');
    }


    if(flag){
        window.location.href = 'index.html';
        // e.preventDefault();
    }

}
