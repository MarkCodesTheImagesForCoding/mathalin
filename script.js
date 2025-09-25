if (window.location.pathname.endsWith("kindergarten.html")) {
    if (localStorage.getItem("complete").includes("1")) {
        document.getElementById('kindy1').style.background = "green"
        document.getElementById('kindy1').style.color = "white"
    } if (localStorage.getItem("complete").includes("2")) {
        document.getElementById('kindy2').style.background = "green"
        document.getElementById('kindy1').style.color = "white"
    }
}
function doneA(param) {
    localStorage.setItem("complete", localStorage.getItem("complete") + param.toString())
    window.location.href = "kindergarten.html"
}