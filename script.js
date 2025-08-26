const noBtn = document.getElementById('no');
const yesBtn = document.getElementById('yes');
const message = document.getElementById('message');

/*No Buttons runs away*/

noBtn.addEventListener('mouseover', () => {
    noBtn.style.position = "absolute";
    noBtn.style.top = Math.random() * (window.innerHeight - 50) + "px";
    noBtn.style.left = Math.random() * (window.innerWidth - 100) + "px";
});

/*Yes Button Clicked*/

yesBtn.addEventListener('click', () => {
    message.style.display = "block";

    //create floating heart
    for (let i = 0; i < 20; i++) {
        const heart = document.createElement("div");
        heart.innerHTML = '❤️';
        heart.className = 'heart';
        heart.style.left = Math.random() * window.innerWidth + "px";
        heart.style.top = Window.innerHeight + "px";
        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 3000);
    }
});