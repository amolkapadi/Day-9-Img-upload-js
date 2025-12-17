const imageInput = document.getElementById("imageInput");
const previewImage = document.getElementById("previewImage");
const previewBox = document.querySelector(".preview");

imageInput.addEventListener("change", () => {
  const file = imageInput.files[0];

  if (!file) return;

  const reader = new FileReader();

  reader.onload = () => {
    previewImage.src = reader.result;
    previewBox.style.display = "block";
  };

  reader.readAsDataURL(file);
});
