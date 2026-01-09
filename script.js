const canvas = document.querySelector("canvas")
const ctx = canvas.getContext("2d")

canvas.width = window.innerWidth
canvas.height = window.innerHeight

const width = 50;

const img = new Image()
img.src = "https://images.pexels.com/photos/158063/bellingrath-gardens-alabama-landscape-scenic-158063.jpeg"

const mousePos = {
    x: null,
    y: null
}

ctx.textAlign = "center"
ctx.font = "20px Arial"
ctx.fillText("Move your mouse to draw", canvas.width/2, canvas.height/2)


class Squares {
    constructor(x, y, width) {
        this.x = x;
        this.y = y;
        this.oldX = x;
        this.oldY = y;
        this.width = width;
    }

    draw() {
        ctx.drawImage(img, this.x, this.y, this.width, this.width, this.x, this.y, this.width, this.width)
    }

    update() {
        this.draw()
    }
}

let squareArr = []

img.onload = () => {
    for (let i = 0; i < canvas.width; i += width) {
        for (let j = 0; j < canvas.height; j += width) {
            let squres = new Squares(i, j, width)
            squareArr.push(squres)
        }
    }
}

canvas.addEventListener("mousemove", (e) => {
    mousePos.x = e.clientX;
    mousePos.y = e.clientY;
})

canvas.addEventListener("mouseleave", (e) => {
    mousePos.x = null;
    mousePos.y = null;
})

function animate() {
    requestAnimationFrame(animate)
    // ctx.clearRect(0, 0, canvas.width, canvas.height)


    for (let i = 0; i < squareArr.length; i++) {
        if (mousePos.x !== null && mousePos.y !== null && Math.abs(mousePos.x - squareArr[i].x) <= 50 && Math.abs(mousePos.y - squareArr[i].y) <= 50) {
            squareArr[i].update()
        }
    }
}

animate()