// Not defteri sayfası
const notFormu = document.getElementById("notFormu");
const notListesi = document.getElementById("notListesi");
const notAra = document.getElementById("notAra");
const notSayisi = document.getElementById("notSayisi");

// Kayıtlı notları oku, yoksa boş dizi
let notlar = JSON.parse(localStorage.getItem("notlar")) || [];

// Notları ekrana yazar (aranan kelimeye göre süzer)
function notlariGoster() {
  const aranan = notAra.value.toLowerCase();
  notListesi.innerHTML = "";
  let gosterilen = 0;

  for (let i = notlar.length - 1; i >= 0; i--) {
    const n = notlar[i];
    const uyuyor = n.baslik.toLowerCase().includes(aranan) ||
                   n.icerik.toLowerCase().includes(aranan);
    if (!uyuyor) {
      continue;
    }

    const kutu = document.createElement("div");
    kutu.className = "not-kutusu";

    const baslik = document.createElement("h3");
    baslik.textContent = n.baslik;

    const icerik = document.createElement("p");
    icerik.textContent = n.icerik;

    const tarih = document.createElement("small");
    tarih.textContent = n.tarih;

    const silBtn = document.createElement("button");
    silBtn.className = "sil-btn";
    silBtn.textContent = "Sil";
    silBtn.addEventListener("click", function () {
      notSil(n.id);
    });

    kutu.appendChild(baslik);
    kutu.appendChild(icerik);
    kutu.appendChild(tarih);
    kutu.appendChild(silBtn);
    notListesi.appendChild(kutu);
    gosterilen = gosterilen + 1;
  }

  if (notlar.length === 0) {
    notListesi.innerHTML = "<p>Henüz notun yok. Yukarıdan ilk notunu ekle.</p>";
  } else if (gosterilen === 0) {
    notListesi.innerHTML = "<p>Aramana uyan not bulunamadı.</p>";
  }
  notSayisi.textContent = notlar.length + " not kayıtlı.";
}

// Notu sil
function notSil(id) {
  notlar = notlar.filter(function (n) {
    return n.id !== id;
  });
  localStorage.setItem("notlar", JSON.stringify(notlar));
  notlariGoster();
}

// Form gönderilince kontrol et ve kaydet
notFormu.addEventListener("submit", function (olay) {
  olay.preventDefault();

  const baslik = document.getElementById("notBaslik").value.trim();
  const icerik = document.getElementById("notIcerik").value.trim();
  let hataVarMi = false;

  document.getElementById("notBaslikHata").textContent = "";
  document.getElementById("notIcerikHata").textContent = "";
  document.getElementById("notBasari").textContent = "";

  if (baslik === "") {
    document.getElementById("notBaslikHata").textContent = "Başlık boş bırakılamaz.";
    hataVarMi = true;
  }
  if (icerik.length < 5) {
    document.getElementById("notIcerikHata").textContent = "Not en az 5 karakter olmalı.";
    hataVarMi = true;
  }

  if (!hataVarMi) {
    const yeniNot = {
      id: Date.now(),
      baslik: baslik,
      icerik: icerik,
      tarih: new Date().toLocaleDateString("tr-TR")
    };
    notlar.push(yeniNot);
    localStorage.setItem("notlar", JSON.stringify(notlar));

    document.getElementById("notBasari").textContent = "Not kaydedildi! ✅";
    notFormu.reset();
    notlariGoster();
  }
});

// Arama kutusuna yazdıkça süz
notAra.addEventListener("input", notlariGoster);

// Sayfa açılınca
notlariGoster();
