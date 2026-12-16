const form = document.getElementById("raForm2");

form.addEventListener("submit", function(event) {

    event.preventDefault();


    const familyType =
        document.getElementById("familyType").value;

    const familyMembers =
        document.getElementById("familyMembers").value;

    const headRelation =
        document.getElementById("headRelation").value;

    const annualIncome =
        document.getElementById("annualIncome").value;

    const occupation =
        document.getElementById("occupation").value.trim();

    const memberName =
        document.getElementById("memberName").value.trim();

    const memberRelation =
        document.getElementById("memberRelation").value;

    const memberDob =
        document.getElementById("memberDob").value;

    const memberGender =
        document.querySelector(
            'input[name="memberGender"]:checked'
        );

    const memberAadhaar =
        document.getElementById("memberAadhaar").value.trim();


    /* Ration Card Type */

    if (familyType === "") {

        alert("Please select the type of ration card.");

        return;
    }


    /* Number of Family Members */

    if (
        familyMembers === "" ||
        Number(familyMembers) < 1 ||
        Number(familyMembers) > 20
    ) {

        alert("Please enter a valid number of family members.");

        return;
    }


    /* Relation with Family Head */

    if (headRelation === "") {

        alert("Please select your relation with the family head.");

        return;
    }


    /* Annual Income */

    if (
        annualIncome === "" ||
        Number(annualIncome) < 0
    ) {

        alert("Please enter a valid annual family income.");

        return;
    }


    /* Occupation */

    if (occupation === "") {

        alert("Please enter the family head's occupation.");

        return;
    }


    /* Family Member Name */

    if (memberName === "") {

        alert("Please enter the family member's name.");

        return;
    }


    /* Family Member Relation */

    if (memberRelation === "") {

        alert("Please select the family member's relationship.");

        return;
    }


    /* Date of Birth */

    if (memberDob === "") {

        alert("Please enter the family member's date of birth.");

        return;
    }


    /* Gender */

    if (!memberGender) {

        alert("Please select the family member's gender.");

        return;
    }


    /* Aadhaar */

    if (!/^[0-9]{12}$/.test(memberAadhaar)) {

        alert("Please enter a valid 12-digit Aadhaar number.");

        return;
    }


    /* Go to Page 3 */

    window.location.href = "ra3.html";

});