const melding3 = document.getElementById("ip-melding");
const ipAdres = document.getElementById("ip-adres");

fetch("https://api.ipify.org?format=json")
    .then(response => {
        if (response.ok) {
            return response.json();
        }
        return Promise.reject(response.status);
    })
    .then(data => {
        melding3.textContent = "";
        ipAdres.textContent = data.ip;
    })
    .catch(fout => {
        melding3.textContent =
            "Het IP-adres kon niet worden opgehaald.";
        console.error(fout);
    })
