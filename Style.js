let latest = {};

document.getElementById("astroForm").onsubmit = e => {
    e.preventDefault();

    const name = nameEl().value;
    const dob = dobEl().value;
    const time = timeEl().value;
    const city = cityEl().value;

    fetch(`http://127.0.0.1:5000/kundli?name=${name}&dob=${dob}&time=${time}&city=${city}`)
        .then(r => r.json())
        .then(d => {
            latest = d;
            document.getElementById("result").innerHTML =
                `Lagna: ${d.Lagna}<br>Nakshatra: ${d.Nakshatra}`;
            document.getElementById("pdfBtn").style.display="inline";
        });
};

document.getElementById("pdfBtn").onclick = () => {
    window.open("http://127.0.0.1:5000/kundli/pdf?" +
        new URLSearchParams(latest));
};

function nameEl(){return document.getElementById("name")}
function dobEl(){return document.getElementById("dob")}
function timeEl(){return document.getElementById("time")}
function cityEl(){return document.getElementById("city")}
