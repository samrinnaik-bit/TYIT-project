const form = document.getElementById("dlForm4");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const declaration =
        document.getElementById("declaration").checked;


    if (!declaration) {

        alert("Please accept the declaration before submitting your application.");

        return;
    }


    window.location.href = "dl5.html";

});