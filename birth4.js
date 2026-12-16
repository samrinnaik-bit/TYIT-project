const form = document.getElementById("birthForm4");

form.addEventListener("submit", function(event) {

    event.preventDefault();


    const declaration1 =
        document.getElementById("declaration1").checked;

    const declaration2 =
        document.getElementById("declaration2").checked;


    const place =
        document.getElementById("place").value.trim();

    const date =
        document.getElementById("date").value;


    if (!declaration1) {

        alert(
            "Please confirm that the information provided is correct."
        );

        return;
    }


    if (!declaration2) {

        alert(
            "Please accept the declaration before submitting."
        );

        return;
    }


    if (place === "") {

        alert(
            "Please enter the place."
        );

        return;
    }


    if (date === "") {

        alert(
            "Please select the date."
        );

        return;
    }


    alert(
        "Your birth certificate application is ready to be submitted."
    );


    window.location.href = "birth5.html";

});