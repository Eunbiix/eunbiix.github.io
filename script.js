const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

const popup = document.getElementById("popup");
const closeBtn = document.getElementById("closeBtn");

let detached = false;

/* No button runs away */
noBtn.addEventListener("mouseover", () => {

    if (!detached) {
        detached = true;

        // Placeholder keeps Yes button from moving
        const placeholder = document.createElement("div");
        placeholder.style.width = noBtn.offsetWidth + "px";
        placeholder.style.height = noBtn.offsetHeight + "px";

        noBtn.parentNode.insertBefore(placeholder, noBtn);

        noBtn.style.position = "fixed";
    }

    const btnWidth = noBtn.offsetWidth;
    const btnHeight = noBtn.offsetHeight;

    const maxX = window.innerWidth - btnWidth - 20;
    const maxY = window.innerHeight - btnHeight - 20;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
});

/* Yes button opens popup */
yesBtn.addEventListener("click", () => {
    popup.style.display = "flex";
});

/* Close popup */
closeBtn.addEventListener("click", () => {
    popup.style.display = "none";
});
