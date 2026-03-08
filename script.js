let compliments = [
    "Пусть весна подарит тебе море ярких эмоций, а каждый день будет наполнен улыбками и приятными сюрпризами. Желаю безграничного счастья и исполнения всех заветных желаний!",
    "Поздравляю с Международным женским днём! Пусть в твоей жизни будет больше солнечных дней, искренних комплиментов и тёплых встреч. Будь счастлива и окружена любовью!",
    "Пусть глаза сияют от радости, а сердце наполняется теплом и лёгкостью. Желаю тебе здоровья, вдохновения и море позитивных моментов!",
    "От всего сердца поздравляю тебя! Желаю, чтобы удача шла с тобой рука об руку, а рядом всегда были верные друзья и любящие люди. Пусть каждый день приносит что‑то хорошее!"
];

function generate() {
    let name = document.getElementById("name").value;
    let role = document.getElementById("role").value;
    let randomText = compliments[Math.floor(Math.random() * compliments.length)];

    let message = `С 8 Марта, ${role} ${name}! ${randomText}`;
    document.getElementById("output").innerText = message;

    createConfetti();
}

//function createConfetti() {
  //  for (let i = 0; i < 30; i++) {
    //    let conf = document.createElement("div");
      //  conf.className = "confettri";
        //conf.style.left = Math.random() * window.innerWidth + "px";
        //conf.style.animationDuration = (Math.random() * 3 + 2) + "S";
        //document.body.appendChild(conf);
    //}
//}

function createConfetti() {
    document.querySelectorAll('.confetti').forEach(el => el.remove());
    for (let i = 0; i < 30; i++) {
        let conf = document.createElement("div");
        conf.className = "confetti"; 
        conf.style.left = Math.random() * window.innerWidth + "px";
        conf.style.animationDuration = (Math.random() * 3 + 2) + "s";

        const colors = ['#ff6b9d', '#e84393', '#ffb3d9', '#ffa8c2', '#ffebf2'];
        conf.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];

        conf.style.top = "-10px";

        document.body.appendChild(conf);
    }
}
