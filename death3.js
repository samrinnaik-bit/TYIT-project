const form = document.getElementById("deathForm3");


form.addEventListener("submit", function(event) {

    event.preventDefault();


    const identityProof =
        document.getElementById("identityProof").value;

    const addressProof =
        document.getElementById("addressProof").value;

    const deathProof =
        document.getElementById("deathProof").value;

    const relationshipProof =
        document.getElementById("relationshipProof").value;


    const identityFile =
        document.getElementById("identityFile").files.length;

    const addressFile =
        document.getElementById("addressFile").files.length;

    const deathFile =
        document.getElementById("deathFile").files.length;

    const relationshipFile =
        document.getElementById("relationshipFile").files.length;

    const photo =
        document.getElementById("photo").files.length;


    const declaration =
        document.getElementById("declaration").checked;


    if (identityProof === "") {

        alert("Please select the applicant's identity proof.");

        return;

    }


    if (addressProof === "") {

        alert("Please select the applicant's address proof.");

        return;

    }


    if (deathProof === "") {

        alert("Please select the proof of death.");

        return;

    }


    if (relationshipProof === "") {

        alert("Please select the relationship proof.");

        return;

    }


    if (identityFile === 0) {

        alert("Please upload the applicant's identity proof.");

        return;

    }


    if (addressFile === 0) {

        alert("Please upload the applicant's address proof.");

        return;

    }


    if (deathFile === 0) {

        alert("Please upload the proof of death.");

        return;

    }


    if (relationshipFile === 0) {

        alert("Please upload the relationship proof.");

        return;

    }


    if (photo === 0) {

        alert("Please upload the applicant photograph.");

        return;

    }


    if (!declaration) {

        alert("Please accept the declaration before continuing.");

        return;

    }


    window.location.href = "death4.html";

});