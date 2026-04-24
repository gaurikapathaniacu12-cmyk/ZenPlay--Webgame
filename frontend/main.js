const API = "http://localhost:3000";

function signup() {
    fetch(API + "/signup", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            username: username.value,
            password: password.value
        })
    }).then(res => res.text()).then(alert);
}

function login() {
    fetch(API + "/login", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            username: username.value,
            password: password.value
        })
    })
    .then(res => res.text())
    .then(msg => {
        alert(msg);
        if(msg === "Login success"){
            window.location.href = "index.html";
        }
    });
}

// DARK MODE
function toggleDark() {
    document.body.classList.toggle("dark");
}

// MUSIC CONTROL
function toggleMusic() {
    let music = document.getElementById("bgMusic");
    if (music.paused) music.play();
    else music.pause();
}