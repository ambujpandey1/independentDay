
const topImage = document.getElementById('topImage');
const bottomImage = document.getElementById('bottomImage');

const topImageWidth = topImage.offsetWidth;
const bottomImageWidth = bottomImage.offsetWidth;

function moveTopImage() {
    let posX = -topImageWidth;
    const intervalTop = setInterval(() => {
        if (posX >= window.innerWidth) {
            posX = -topImageWidth;
        } else {
            posX += 1; // Move 1px at a time
        }
        topImage.style.left = `${posX}px`;
    }, 10); // Adjust the speed here (lower number = faster)
}

function moveBottomImage() {
    let posX = window.innerWidth;
    const intervalBottom = setInterval(() => {
        if (posX <= -bottomImageWidth) {
            posX = window.innerWidth;
        } else {
            posX -= 1; // Move 1px at a time
        }
        bottomImage.style.right = `${window.innerWidth - posX}px`;
    }, 10); // Adjust the speed here (lower number = faster)
}

moveTopImage();
moveBottomImage();
