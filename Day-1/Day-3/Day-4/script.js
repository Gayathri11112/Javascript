    function login(){}

    let msg=document.getElementById("message")

    let username=event.target.username
    let password=event.target.password

    if(username.value ==="") {
        msg.innerHTML = "plese enter username"
        username.style.borderColor:"red"
    
    }
    if(password.value ===""){
        msg.innerHTML = "plese enter password"
        password.style.borderColor:"red"
    }
    msg.style.color="green"
    msg.innerHTML="LoGIN SUCCESSFULL"
}