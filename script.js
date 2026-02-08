function uploadImage(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    cardImage.src = reader.result;
  };
  reader.readAsDataURL(file);
}

function toggleTheme() {
  document.body.classList.toggle("dark");
}

function downloadCard() {
  html2canvas(document.querySelector(".card")).then(canvas => {
    const link = document.createElement("a");
    link.download = "profile-card.png";
    link.href = canvas.toDataURL();
    link.click();
  });
}
