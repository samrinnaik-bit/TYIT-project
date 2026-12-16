<script>
    const photoInput = document.getElementById("photo");
    const fileList = document.getElementById("file-list");

    photoInput.addEventListener("change", function () {
        const files = photoInput.files;

        if (files.length > 5) {
            alert("You can upload a maximum of 5 files.");
            photoInput.value = "";
            fileList.textContent = "No files selected";
            return;
        }

        fileList.innerHTML = "";

        for (let i = 0; i < files.length; i++) {
            const item = document.createElement("p");
            item.textContent = (i + 1) + ". " + files[i].name;
            fileList.appendChild(item);
        }
    });
</script>