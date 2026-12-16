const form = document.getElementById("certificateForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();


    const certificate =
        document.querySelector('input[name="certificate"]:checked');


    if (!certificate) {

        alert("Please select Birth Certificate or Death Certificate.");

        return;

    }


    if (certificate.value === "birth") {

        window.location.href = "birth2.html";

    }


    if (certificate.value === "death") {

        window.location.href = "death2.html";

    }

});