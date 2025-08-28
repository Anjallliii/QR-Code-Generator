function generateQRCode() {
  let container = document.getElementById("qrcode");
  container.innerHTML = ""; // Clear previous QR code

  let text = document.getElementById("text").value;
  if (text.trim() !== "") {
    new QRCode(container, {
      text: text,
      width: 200,
      height: 200
    });
  }
}
