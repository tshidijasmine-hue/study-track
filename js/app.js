const welcome = document.getElementById("welcomeCard");
const profile = document.getElementById("profileCard");

const startBtn = document.getElementById("getStartedBtn");

getStartedBtn.addEventListener("click", function () 
{
    welcome.style.display = "none";
    profile.style.display = "block";
});