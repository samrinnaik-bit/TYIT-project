const form = document.getElementById("birthForm3");

form.addEventListener("submit", function(event) {

    event.preventDefault();


    const identityProof =
        document.getElementById("identityProof").value;

    const addressProof =
        document.getElementById("addressProof").value;

    const birthProof =
        document.getElementById("birthProof").value;

    const parentProof =
        document.getElementById("parentProof").value;


    const identityFile =
        document.getElementById("identityFile").files.length;

    const addressFile =
        document.getElementById("addressFile").files.length;

    const birthFile =
        document.getElementById("birthFile").files.length;

    const parentFile =
        document.getElementById("parentFile").files.length;

    const photo =
        document.getElementById("photo").files.length;


    const declaration =
        document.getElementById("declaration").checked;


    if (identityProof === "") {
        alert("Please select your identity proof.");
        return;
    }

    if (addressProof === "") {
        alert("Please select your address proof.");
        return;
    }

    if (birthProof === "") {
        alert("Please select your proof of birth.");
        return;
    }

    if (parentProof === "") {
        alert("Please select the parent's identity proof.");
        return;
    }


    if (identityFile === 0) {
        alert("Please upload your identity proof.");
        return;
    }

    if (addressFile === 0) {
        alert("Please upload your address proof.");
        return;
    }

    if (birthFile === 0) {
        alert("Please upload your birth proof.");
        return;
    }

    if (parentFile === 0) {
        alert("Please upload the parent's identity proof.");
        return;
    }

    if (photo === 0) {
        alert("Please upload a photograph.");
        return;
    }


    if (!declaration) {
        alert("Please accept the declaration before continuing.");
        return;
    }


    window.location.href = "birth4.html";

});