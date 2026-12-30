//time section
let time = document.getElementById("time");
let ddate = document.getElementById("ddate");
function updateClock() {
    let today = new Date();
    let hours = today.getHours();
    let minutes = today.getMinutes();
    let seconds = today.getSeconds();

    let day = today.getDate();
    let month = today.getMonth() + 1;
    let year = today.getFullYear();
    time.textContent = hours + ":" + minutes + ":" + seconds;
    ddate.textContent = day + "/" + month + "/" + year;
}
updateClock();
setInterval(updateClock, 1000);
//drop down section
let cover = document.getElementById("cover");
let drop = document.getElementById("drop");
cover.addEventListener("click", function () {
    drop.classList.toggle("hidden");
});
// for dark mode
let btn = document.getElementById("btn");
let container = document.getElementById("container");
let saveTheme = localStorage.getItem("theme");
if (saveTheme === "dark") {
    container.classList.add("dark");
} else {
    container.classList.remove("dark")
}
btn.addEventListener("click", function () {
    container.classList.toggle("dark");
    if (container.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
});
//for tab
let firstbtn = document.getElementById("firstbtn");
let secondbtn = document.getElementById("secondbtn");
let thirdbtn = document.getElementById("thirdbtn");

let content1 = document.getElementById("content1");
let content2 = document.getElementById("content2");
let content3 = document.getElementById("content3");

firstbtn.addEventListener("click", function () {
    content1.classList.remove("hidden");
    content2.classList.add("hidden");
    content3.classList.add("hidden");
})
firstbtn.addEventListener("click", function () {
    firstbtn.classList.add("bg-red-500", "text-black");
    firstbtn.classList.remove("bg-black", "text-white");
    secondbtn.classList.add("bg-black", "text-white");
    secondbtn.classList.remove("bg-red-500", "text-black");
    thirdbtn.classList.add("bg-black", "text-white");
    thirdbtn.classList.remove("bg-red-500", "text-black");
})
secondbtn.addEventListener("click", function () {
    content1.classList.add("hidden");
    content2.classList.remove("hidden");
    content3.classList.add("hidden");
})
secondbtn.addEventListener("click", function () {
    firstbtn.classList.remove("bg-red-500", "text-black");
    firstbtn.classList.add("bg-black", "text-white");
    secondbtn.classList.add("bg-red-500", "text-black");
    secondbtn.classList.remove("bg-black", "text-white");
    thirdbtn.classList.add("bg-black", "text-white");
    thirdbtn.classList.remove("bg-red-500", "text-black");
})

thirdbtn.addEventListener("click", function () {
    content1.classList.add("hidden");
    content2.classList.add("hidden");
    content3.classList.remove("hidden");
})
thirdbtn.addEventListener("click", function () {
    firstbtn.classList.remove("bg-red-500", "text-black");
    firstbtn.classList.add("bg-black", "text-white");
    secondbtn.classList.remove("bg-red-500", "text-black");
    secondbtn.classList.add("bg-black", "text-white");
    thirdbtn.classList.remove("bg-black", "text-white");
    thirdbtn.classList.add("bg-red-500", "text-black");
})
//for slider
let next = document.getElementById("next");
let prev = document.getElementById("prev");
let track = document.getElementById("track");

let index = 0;

next.addEventListener("click", function () {
    if (index < 2) {
        index = index + 1;

        let slide = index * 200;

        track.style.transform = "translateX(-" + slide + "px)";
    }
});

prev.addEventListener("click", function () {
    if (index > 0) {
        index = index - 1;

        let slide = index * 200;

        track.style.transform = "translateX(-" + slide + "px)";
    }
});
//loader
let loader = document.getElementById("loader");
setTimeout(function () {
    loader.style.display = "none";
}, 3000);