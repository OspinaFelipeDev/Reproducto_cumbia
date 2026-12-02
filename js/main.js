const title = document.querySelector("#title");
const cover = document.querySelector("#cover");
const prevBtn = document.querySelector(".previous");
const nextBtn = document.querySelector(".next");
const shiftBtn = document.querySelector(".shift");
const bucleBtn = document.querySelector(".bucle");
const audio = document.getElementById("audio");
const config = document.getElementById("config");
const aside = document.getElementById("aside");
const main = document.querySelector("main");
const close = document.querySelector(".close");
const volume = document.getElementById("volume");

// Song titles
const songs = [
	"Tiro Tiro - Dj Andy Palacios",
	"Quien Dice - El albañil cumbiero",
	"Amigos Traigan Cerveza - Los Ronisch",
	"Oye mujer - Fenix de Fuego",
	"Mi corazon es un vagabundo - Arce",
	"Ya No Queda Nada - Los Hermanos Medina",
	"Como Te Extraño Mi Amor - Voltaje",
	"Despues de ti - Los del fuego",
	"Asi fue - Fenix de Fuego",
	"A Escondidas - Los Hermanos Medina",
	"Mi Dulce Amor - America Luz",
	"Palomitas De Maiz - Cumbia Kalle",
	"Secreto De Amor - Los Hermanos Medina",
	"Llorando se Fue - Big Star de Colombia",
	"Eres picaflor - Son Master",
	"Que Lloro - El albañil cumbiero",
	"Te Amo - Néctar De Colombia",
	"Nunca es suficiente - Los Angeles Azules",
	"A raticos - Los Hermanos Medina",
	"Mi tonto Amor - Dianey Hoyos",
	"Amor prestado - Arce",
	"Paloma Ajena - Agua Marina",
	"Estado Civil Amantes - Los Hermanos Medina",
	"Louie Louie - Ary Rumberos Arce Cumbia Fenix de Fuego",
	"Tu tienes la culpa - Cumbia Kalle",
	"Silbando En New York - Jay",
	"Porque Te Vas - Grupo Nectar",
	"Tattoo - La única tropical",
	"Solo - Cumbia Kalle",
	"Muchachita - Cumbia Brava",
	"Otro Ocupa mi Lugar - Arce",
	"La Cubierta Jacobo Arenas - Dj Kristian"
];

// Keep track of songs
let songIndex = 0;

// Initially load song info DOM
loadSong(songs[songIndex]);

// Update song details
function loadSong(song) {
	title.innerText = `${song}`;
	audio.src = `./assets/audio/${song}.m4a`;
	cover.src = `./assets/img/${song}.jpeg`;

	document.body.classList.remove("playing"); // 🔥 reset visual
}

//Event listeners
var boton = document.getElementById("boton");

const updateProgress = () => {
	if (audio.currentTime > 0) {
		let barra = document.getElementById("progress");
		barra.value = (audio.currentTime / audio.duration) * 100;

		var actualSegundos = audio.currentTime.toFixed(0);
		actual = secondsToString(actualSegundos);
		var duracionSegundos = audio.duration.toFixed(0) - audio.currentTime.toFixed(0);
		dura = secondsToString(duracionSegundos);

		document.getElementById("start").innerText = actual;
		document.getElementById("end").innerText = dura;
	}

	if (audio.ended && bucleBtn.classList.contains("btn-active")) {
		audio.currentTime = 0;
		playSong();
	}

	if (audio.ended && shiftBtn.classList.contains("btn-active")) {
		shiftSong();
	}

	if (
		audio.ended &&
		!bucleBtn.classList.contains("btn-active") &&
		!shiftBtn.classList.contains("btn-active")
	) {
		nextSong();
	}
};

// Play & Pause button
boton.addEventListener("click", function () {
	if (audio.paused) {
		playSong();
	} else {
		pauseSong();
	}
});

function playSong() {
	setTimeout(function () {
		audio.play();
	}, 0);

	document.getElementById("play-pause").classList.add("button-play-pause");
	document.getElementById("play-pause").classList.remove("play-pause");

	document.body.classList.add("playing"); // 👈 AQUI
}

function pauseSong() {
	audio.pause();

	document.getElementById("play-pause").classList.remove("button-play-pause");
	document.getElementById("play-pause").classList.add("play-pause");

	document.body.classList.remove("playing"); // 👈 AQUI
}

// Change song events
prevBtn.addEventListener("click", prevSong);
nextBtn.addEventListener("click", nextSong);

function prevSong() {
	songIndex--;
	if (songIndex < 0) {
		songIndex = songs.length - 1;
	}
	loadSong(songs[songIndex]);
	playSong();
}

function nextSong() {
	if (shiftBtn.classList.contains("btn-active")) {
		shiftSong();
	}

	songIndex++;
	if (songIndex > songs.length - 1) {
		songIndex = 0;
	}
	loadSong(songs[songIndex]);
	document.getElementById("play-pause").classList.toggle("button-play-pause");
	playSong();
}

// Shift songs
function shiftSong() {
	function numeroAleatorio(min, max) {
		let numero = Math.round(Math.random() * (max - min) + min);
		function newMixSong(n) {
			songIndex = n;
			loadSong(songs[songIndex]);
			document.getElementById("play-pause").classList.toggle("button-play-pause");
			playSong();
			console.log(`Canción número: ${songIndex} del array`);
		}
		newMixSong(numero);
	}
	numeroAleatorio(0, songs.length - 1);
}

// Bucle button
bucleBtn.addEventListener("click", bucle);
function bucle() {
	bucleBtn.classList.toggle("btn-active");
}

// Shift button
shiftBtn.addEventListener("click", shift);
function shift() {
	shiftBtn.classList.toggle("btn-active");
}

// Convert seconds to string
function secondsToString(seconds) {
	var hour = "";
	if (seconds > 3600) {
		hour = Math.floor(seconds / 3600);
		hour = hour < 10 ? "0" + hour : hour;
		hour += ":";
	}
	var minute = Math.floor((seconds / 60) % 60);
	minute = minute < 10 ? "0" + minute : minute;
	var second = seconds % 60;
	second = second < 10 ? "0" + second : second;
	return hour + minute + ":" + second;
}

// Progress bar
progress.addEventListener("click", adelantar);
function adelantar(e) {
	const scrubTime = (e.offsetX / progress.offsetWidth) * audio.duration;
	audio.currentTime = scrubTime;
	// console.log(e);
}

// Drop down side panel
config.addEventListener(
	"click",
	() => {
		setTimeout(() => {
			aside.classList.toggle("aside-toggle");
			main.classList.toggle("filter");
		});
	},
	0
);

close.addEventListener("click", () => {
	aside.classList.toggle("aside-toggle");
	main.classList.toggle("filter");
});

main.addEventListener("click", () => {
	if (aside.classList.contains("aside-toggle")) {
		aside.classList.remove("aside-toggle");
		main.classList.remove("filter");
	}
});

// Volume
volume.oninput = (e) => {
	const vol = e.target.value;
	audio.volume = vol;
};