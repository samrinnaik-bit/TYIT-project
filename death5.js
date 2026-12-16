function generateReferenceNumber() {

    const number =
        Math.floor(100000 + Math.random() * 900000);

    const reference =
        "DC-" + number;

    document.getElementById("referenceNumber").textContent =
        reference;
}


function goHome() {

    window.location.href = "index.html";

}


generateReferenceNumber();