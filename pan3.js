// alert("JavaScript is working!");
const form = document.getElementById("panForm3");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const identityFile =
        document.getElementById("identityFile").files.length;

    const addressFile =
        document.getElementById("addressFile").files.length;

    const dobFile =
        document.getElementById("dobFile").files.length;

    const signatureFile =
        document.getElementById("signatureFile").files.length;

    const declaration =
        document.getElementById("declaration").checked;


    if (identityFile === 0) {

        alert("Please upload your identity proof.");

        return;
    }


    if (addressFile === 0) {

        alert("Please upload your address proof.");

        return;
    }


    if (dobFile === 0) {

        alert("Please upload your date of birth proof.");

        return;
    }


    if (signatureFile === 0) {

        alert("Please upload your signature.");

        return;
    }


    if (!declaration) {

        alert("Please accept the declaration.");

        return;
    }


    // Go to review page

   window.location.href = "pan4.html";

});