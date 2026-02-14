const envelope = document.getElementById("envelope");
const surprise = document.getElementById("surprise");

envelope.addEventListener("click", () => {

    envelope.classList.add("open");

    if(navigator.vibrate){
        navigator.vibrate(40);
    }

    setTimeout(()=>{
        envelope.style.display="none";
        surprise.classList.remove("hidden");
    },800);

});