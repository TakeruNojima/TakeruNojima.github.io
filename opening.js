const startBtn = 
document.getElementById("startButton");

startBtn.addEventListener("click", () => {

    document.body.classList.add("fade-out");

    setTimeout(() => {
        window.location.href = "cv.html";
    },700)

});