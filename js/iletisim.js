const form = document.getElementById("iletisimFormu");

// Form gönderilirken kontrol et
form.addEventListener("submit", function (olay) {
  olay.preventDefault(); // sayfa yenilenmesin

  const ad = document.getElementById("ad").value.trim();
  const eposta = document.getElementById("eposta").value.trim();
  const mesaj = document.getElementById("mesaj").value.trim();

  let hataVarMi = false;

  // Önce eski mesajları temizle
  document.getElementById("adHata").textContent = "";
  document.getElementById("epostaHata").textContent = "";
  document.getElementById("mesajHata").textContent = "";
  document.getElementById("basariMesaji").textContent = "";

  if (ad === "") {
    document.getElementById("adHata").textContent = "Ad soyad boş bırakılamaz.";
    hataVarMi = true;
  } else if (ad.length < 3) {
    document.getElementById("adHata").textContent = "Ad en az 3 karakter olmalı.";
    hataVarMi = true;
  }

  if (eposta === "") {
    document.getElementById("epostaHata").textContent = "E-posta boş bırakılamaz.";
    hataVarMi = true;
  } else if (!eposta.includes("@") || !eposta.includes(".")) {
    document.getElementById("epostaHata").textContent = "Geçerli bir e-posta girin (örn: ornek@mail.com).";
    hataVarMi = true;
  }

  if (mesaj === "") {
    document.getElementById("mesajHata").textContent = "Mesaj boş bırakılamaz.";
    hataVarMi = true;
  } else if (mesaj.length < 10) {
    document.getElementById("mesajHata").textContent = "Mesaj en az 10 karakter olmalı.";
    hataVarMi = true;
  }

  // Hata yoksa başarı mesajı göster
  if (!hataVarMi) {
    document.getElementById("basariMesaji").textContent =
      "Teşekkürler " + ad + ", mesajınız alındı! ✅";
    form.reset();
  }
});