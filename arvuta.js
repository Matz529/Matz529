document.getElementById("rekord").textContent = "Rekord: " + localStorage.getItem("parim") + ". Selle omanik on " + localStorage.getItem("nimi") + ".";
let kulastused = null;
if (localStorage.getItem("kulastused") !== null) {
	kulastused = Number(localStorage.getItem("kulastused")) + 1;
} else {
	kulastused = 0;
}
localStorage.setItem("kulastused", kulastused);
document.getElementById("kulastus").textContent = "Seda lehte on külastanud " + localStorage.getItem("kulastused") + " inimest.";
let flag = true;
let flag2 = false;
let skoor = 0;
let vastus = 0;
let kusimus = 0;
function oigsus() {
	if (kusimus == vastus) {
		document.getElementById("oige-vale").textContent = "ÕIGE!";
		if (flag2 == true) {
			skoor = skoor + 3;
		} else {
			skoor ++;
		}
		document.getElementById("skoor").textContent = "Skoor: " + skoor + ".";
	} else {
		document.getElementById("oige-vale").textContent = "VALE. Õige vastus oli " + vastus + ".";
		skoor --;
		document.getElementById("skoor").textContent = "Skoor: " + skoor + ".";
	}
}
document.getElementById("start").addEventListener("click", start);
document.getElementById("uus").addEventListener("click", () => location.reload());
const sisestus = document.getElementById("sisestus");
sisestus.addEventListener("keypress", function(event) {
	if (event.key === "Enter") {
		if (sisestus.value.trim() !== "") {
			kusimus = sisestus.value;
			sisestus.value = "";
			oigsus();
			flag = true;
		} else {
			document.getElementById("oige-vale").textContent = "VALE. Sa ei sisestanud midagi";
		}
	}
});
async function start() {
	skoor = 0;
	document.getElementById("skoor").textContent = "Skoor: " + skoor + ".";
	const algus = Date.now();
	let esimene = 0;
	let teine = 0;
	let tehe = 0;
	while (Date.now() - algus < 61000) {
		if (flag == true) {
			flag2 = false;
			esimene = Math.floor(Math.random() * 101);
			teine = Math.floor(Math.random() * 101);
			tehe = Math.floor(Math.random() * 4) + 1;
			if (tehe == 1) {
				vastus = esimene + teine;
				document.getElementById("kussa").textContent = "Kui palju on " + esimene + "+" + teine + "?";
				flag = false;
			}
			if (tehe == 2) {
				vastus = esimene - teine;
				document.getElementById("kussa").textContent = "Kui palju on " + esimene + "-" + teine + "?";
				flag = false;
			}
			if (tehe == 3) {
				vastus = esimene * teine;
				document.getElementById("kussa").textContent = "Kui palju on " + esimene + "*" + teine + "?";
				flag = false;
				flag2 = true;
			}
			if (tehe == 4) {
				teine = Math.floor(Math.random() * 11) + 1;
				esimene = teine * Math.floor(Math.random() * 11);
				document.getElementById("kussa").textContent = "Kui palju on " + esimene + "/" + teine + "?";
				vastus = esimene / teine;
				flag = false;
			}
		}
		await oota(2000);
	}
	document.getElementById("oige-vale").textContent = "MÄNG LÄBI. Sinu tulemus: " + skoor + ".";
	let malust = localStorage.getItem("parim");
	if (malust === null || skoor > Number(malust)) {
		localStorage.setItem("parim", skoor);
		let nimi = prompt("Tegid just uue rekordi! Mis su nimi on?");
		if (nimi == null || nimi == "") {
			nimi = "tundmatu";
		}
		localStorage.setItem("nimi", nimi)
		document.getElementById("rekord").textContent = "Rekord: " + localStorage.getItem("parim") + ". Selle omanik on " + localStorage.getItem("nimi") + ".";
	}
}
