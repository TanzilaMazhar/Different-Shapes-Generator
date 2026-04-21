// 1:Variables Setup:
var start = new Date();

// 2:Random Color Generation:
function getRandomColor() {
    var letters = '0123456789ABCDEF';
    var color = '#';
    for (i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

// 3:Shape Appearance:
function makeShapeAppear() {
    document.getElementById("shape").style.display = "block";
    start = new Date();
    var top = Math.random() * 200;
    var left = Math.random() * 300;
    var width = Math.random() * 200 + 30;
    document.getElementById("shape").style.top = top + "px";
    document.getElementById("shape").style.left = left + "px";
    document.getElementById("shape").style.width = width + "px";
    document.getElementById("shape").style.height = width + "px";
    document.getElementById("shape").style.backgroundColor = getRandomColor();
    if (Math.random() > 0.5) {
        document.getElementById("shape").style.borderRadius = "50%";
    }
    else {
        document.getElementById("shape").style.borderRadius = "0";
    }
}

// 4:Delayed Appearance:
function appearAfterDelay() {
    setTimeout(makeShapeAppear, Math.random() * 3000);
}

// 5:Initial Appearance:
makeShapeAppear();

// 6:Shape Click Event:
document.getElementById("shape").onclick = function () {
    document.getElementById("shape").style.display = "none";
    var end = new Date();
    var time = (end - start) / 1000;
    document.getElementById("time").innerHTML = time + "s";
    appearAfterDelay();
}