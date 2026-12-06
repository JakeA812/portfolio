const melding2 = document.getElementById("melding2");
const lijst2 = document.getElementById("lijst2");
const sjabloon2 = document.getElementById("sjabloon2");
fetch("json/projecten.json")
.then(response => {
if (response.ok) {
return response.json();
} else {
return Promise.reject(response.status);
}
})
.then(data => {
melding2.textContent = "";
for (const project of data.projecten) {
const kaartje = sjabloon2.content.cloneNode(true);
kaartje.querySelector('[data-veld="naam"]').textContent = project.naam;
kaartje.querySelector('[data-veld="titel"]').textContent = project.titel;
const link = kaartje.querySelector('[data-veld="link"]');
link.href = project.link;
link.textContent = "Meer over " + project.titel + " klik dan hier";
lijst2.append(kaartje);
}
})
.catch(fout => {
melding2.textContent = "De links konden niet worden geladen. Probeer het later opnieuw.";
console.error("Fout bij het ophalen: " + fout);
});