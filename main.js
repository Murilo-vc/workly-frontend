if(!localStorage.getItem("token") && !sessionStorage.getItem("token")){
    location.replace("./pages/login.html");
}