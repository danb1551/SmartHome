var canvas;
var analyser;
var src;
var ctx;
var audio;
var data;
var c;
var box;
var act_time;
var b;
var act_date;
var sensitivity = 1;
var songs;
var songIndex = 1;
var seek;
var btn;

class Songs {
    constructor() {
        this.actSong = 0;
        this.songArray = getSongs();
    }
    next() {
        if (this.actSong <= this.songArray) {
            this.actSong++;
        } else {
            this.actSong = 0
        }
        return this.songArray[this.actSong];
    }
    prev() {
        if (this.actSong == 0) {
            this.actSong = this.songArray.length - 1;
        } else {
            this.actSong--;
        }
        return this.songArray[this.actSong];
    }
}

function start() {
    moje();
    songs = new Songs();
    audio = document.getElementById("audio");
    ctx = new AudioContext();
    src = ctx.createMediaElementSource(audio);
    analyser = ctx.createAnalyser();
    seek = document.getElementById("seek");

    src.connect(analyser);
    analyser.connect(ctx.destination);

    analyser.fftSize = 256;
    const bufferLength = analyser.frequencyBinCount;
    data = new Uint8Array(bufferLength);

    btn = document.getElementById("play-music");

    btn.onclick = async () => {
        if (ctx.state === "suspended") await ctx.resume();

        if (audio.paused) {
            audio.play();
            btn.textContent = "⏸";
            draw();
        } else {
            audio.pause();
            btn.textContent = "▶";
        }
        console.log("Pouštím písničku")
    };
    canvas = document.getElementById("viz");
    c = canvas.getContext("2d");

    resize();
    addEventListener("resize", resize);
    audio.addEventListener("ended", () => {
        next();
    });
    audio.addEventListener("error", () => {
        console.error("Audio se nepodařilo načíst, přeskakuju");
        next();
    });
    // po načtení metadat nastavíme délku
    audio.addEventListener("loadedmetadata", () => {
        seek.max = audio.duration;
    });

    // při přehrávání se slider hýbe
    audio.addEventListener("timeupdate", () => {
        seek.value = audio.currentTime;
    });

    // tažením slideru posouváš audio
    seek.addEventListener("input", () => {
        audio.currentTime = seek.value;
    });
}

function resize() {
  canvas.width = innerWidth;
  canvas.height = innerHeight;
  box = document.getElementById("canva");
  canvas.width = box.offsetWidth;
  canvas.height = box.offsetHeight;
}

function draw() {
  requestAnimationFrame(draw);

  analyser.getByteFrequencyData(data);
  c.clearRect(0, 0, canvas.width, canvas.height);

  const barCount = 64;
  const barWidth = canvas.width / barCount;

  for (let i = 0; i < barCount; i++) {
    const raw = data[i];
    const scaled = getScaledValue(raw, i, data.length);
    const barHeight = (scaled / 255) * canvas.height * sensitivity;

    const hue = i / barCount * 280;
    c.fillStyle = `hsl(${hue}, 100%, 50%)`;

    c.fillRect(
      i * barWidth,
      canvas.height - barHeight,
      barWidth - 2,
      barHeight
    );
  }
}

function getScaledValue(value, index, total) {
    const scale = Math.log10(1 + index) / Math.log10(total);
    return value * scale;
}


function moje() {
    act_time = document.getElementById("act-time");
    act_date = document.getElementById("act-date");
    showDate(); //... I will be running this only once. Don't work if you left open browser throught night
    renderTable(); //... This also
    refresh()
    b = setInterval(refresh, 1000);
    updateInterval = setInterval(update, 5000);
}

function showDate() {
    var date = new Date();
    month = date.getMonth();
    if (month < 10) {
        month = "0" + month;
    }
    act_date.innerText = date.getDate() + "." + month + ". " + date.getFullYear();
}

function renderTable() {
    var today = new Date();
    year = today.getFullYear();
    month = today.getMonth()
    const firstRowHeader = document.getElementById("first-row");
    const secondRowHeader = document.getElementById("second-row");
    const thirdRowHeader = document.getElementById("third-row");
    const fourthRowHeader = document.getElementById("fourth-row");
    const fifthRowHeader = document.getElementById("fifth-row");

    const tbodyRows = document.querySelectorAll("#tabulka table tr:not(:first-child)");
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDay = (firstDay.getDay() + 6) % 7; 

    let day = 1;
    tbodyRows.forEach((row, rowIndex) => {
        const th = row.querySelector("th");
        const currentDate = new Date(year, month, day);
        th.textContent = getWeekNumber(currentDate);
        const cells = row.querySelectorAll("td");
        cells.forEach((cell, i) => {
            if (rowIndex === 0 && i < startDay) {
                cell.textContent = "";
            } else if (day <= lastDay.getDate()) {
                cell.textContent = day++;
            } else {
                cell.textContent = "";
            }
        });
    });
    tbodyRows.forEach(row => {
        row.querySelectorAll("td").forEach(cell => {
            if (parseInt(cell.textContent) === today.getDate()) {
                cell.style.backgroundColor = "#FFAA00";
                cell.style.color = "white";
                //cell.style.borderRadius = "6px";
            }
        });
    });
}

function refresh() {
    var date = new Date();
    sec = date.getSeconds();
    if (date.getSeconds() < 10) {
        sec = "0" + date.getSeconds();
    }
    min = date.getMinutes();
    if (date.getMinutes() < 10) {
        min = "0" + date.getMinutes();
    }
    hour = date.getHours();
    if (date.getHours() < 10) {
        hour = "0" + date.getHours();
    }
    act_time.innerHTML = hour + ":" + min + "<span class='span-seconds'>" + sec + "</span>";
}

function getWeekNumber(date = new Date()) {
    const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
    const dayNum = d.getUTCDay() || 7;
    d.setUTCDate(d.getUTCDate() + 4 - dayNum);
    const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
    const weekNo = Math.ceil(((d - yearStart) / 86400000 + 1) / 7);
    return weekNo;
}

function refreshTempHumid() {
    temp_in = 20;
    temp_out = 1;
    document.getElementById("temp-inside").innerText = temp_in + "°C";
    document.getElementById("temp-outside").innerText = temp_out + "°C";
}

function next() {
    audio.src = songs.next();
    audio.load();
    audio.play();
}

function prev() {
    audio.src = songs.prev();
    audio.load();
    audio.play();
}

async function getSongs() {
    return await fetch("/api/songs");
}

async function update() {
    //await fetch("/api/"); //... dodělat
}