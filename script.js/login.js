


document.getElementById("login-btn").addEventListener("click",function (event) {
    event.preventDefault();
    // 1.get the username
    const username = document.getElementById("username").value;
    
    // console.log(username);
    // 2.get the password
    const password = document.getElementById("password");
    const pin = password.value;
    // console.log(pin);
    // 3.match username & password
    if(username === "admin" && pin === "admin123") {
        alert("login Success");
         window.location.href= "home.html";

        // window.location.href= "home.html";
        //  window.location.assign("home.html");
    } else {
        alert("Invalid login");
        return;

    }
        

 

});