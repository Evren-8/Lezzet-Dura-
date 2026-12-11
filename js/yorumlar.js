// Yorumlar sayfası
const tarifSecimi = document.getElementById("yorumTarif");
const filtreSecimi = document.getElementById("filtreTarif");
const yildizAlani = document.getElementById("yildizlar");
const yorumFormu = document.getElementById("yorumFormu");
const yorumOzeti = document.getElementById("yorumOzeti");
const yorumListesi = document.getElementById("yorumListesi");

let secilenPuan = 0;
let yorumlar = yorumlariGetir();

// Açılır listeleri tarif adlarıyla doldurur
function secenekleriDoldur() {
  filtreSecimi.innerHTML = '<option value="hepsi">Tüm tarifler</option>';
  tarifSecimi.innerHTML = '<option value="">Tarif seç...</option>';

  for (let i = 0; i < tarifler.length; i++) {
    const o1 = document.createElement("option");
    o1.value = tarifler[i].id;
    o1.textContent = tarifler[i].ad;
    tarifSecimi.appendChild(o1);

    const o2 = document.createElement("option");
    o2.value = tarifler[i].id;
    o2.textContent = tarifler[i].ad;
    filtreSecimi.appendChild(o2);
  }
}

// 5 yıldız butonunu çizer, tıklanan puan kadar dolu olur
function yildizlariCiz() {
  yildizAlani.innerHTML = "";

  for (let i = 1; i <= 5; i++) {
    const buton = document.createElement("button");
    buton.type = "button";
    buton.className = "yildiz";
    buton.textContent = i <= secilenPuan ? "★" : "☆";
    buton.setAttribute("aria-label", i + " yıldız");

    buton.addEventListener("click", function () {
      secilenPuan = i;
      yildizlariCiz();
    });

    yildizAlani.appendChild(buton);
  }
}

// Tarif id'sinden tarif adını bulur
function tarifAdiBul(id) {
  for (let i = 0; i < tarifler.length; i++) {
    if (tarifler[i].id === id) {
      return tarifler[i].ad;
    }
  }
  return "Silinmiş tarif";
}

// Yorumları seçili filtreye göre listeler
function yorumlariListele() {
  const secili = filtreSecimi.value;
  yorumListesi.innerHTML = "";
  let gosterilen = 0;

  // Yeni yorumlar üstte olsun diye sondan başlıyoruz
  for (let i = yorumlar.length - 1; i >= 0; i--) {
    const y = yorumlar[i];
    if (secili !== "hepsi" && String(y.tarifId) !== secili) {
      continue;
    }

    const kutu = document.createElement("div");
    kutu.className = "yorum-kutusu";

    const baslik = document.createElement("strong");
    baslik.textContent = tarifAdiBul(y.tarifId) + " ";
    baslik.appendChild(yildizElemani(y.puan));

    const metin = document.createElement("p");
    metin.textContent = y.metin;

    const alt = document.createElement("small");
    alt.textContent = y.ad + " • " + y.tarih;

    const silBtn = document.createElement("button");
    silBtn.className = "sil-btn";
    silBtn.textContent = "Sil";
    silBtn.addEventListener("click", function () {
      yorumSil(y.id);
    });

    kutu.appendChild(baslik);
    kutu.appendChild(metin);
    kutu.appendChild(alt);
    kutu.appendChild(silBtn);
    yorumListesi.appendChild(kutu);
    gosterilen = gosterilen + 1;
  }

  if (gosterilen === 0) {
    yorumListesi.innerHTML = "<p>Bu tarif için henüz yorum yok.</p>";
  }

  // Üstteki özet satırı
  if (secili === "hepsi") {
    yorumOzeti.textContent = yorumlar.length + " yorum var.";
  } else {
    const ozet = puanOzeti(Number(secili));
    yorumOzeti.textContent = "";
    if (ozet.ortalama === 0) {
      yorumOzeti.textContent = "Bu tarif henüz puanlanmadı.";
    } else {
      yorumOzeti.appendChild(document.createTextNode("Ortalama: "));
      yorumOzeti.appendChild(yildizElemani(ozet.ortalama));
      yorumOzeti.appendChild(document.createTextNode(" " + ozet.ortalama.toFixed(1) + " (" + ozet.sayi + " yorum)"));
    }
  }
}

// Bir yorumu siler
function yorumSil(id) {
  yorumlar = yorumlar.filter(function (y) {
    return y.id !== id;
  });
  localStorage.setItem("yorumlar", JSON.stringify(yorumlar));
  yorumlariListele();
}

// Form gönderilince kontrol et ve kaydet
yorumFormu.addEventListener("submit", function (olay) {
  olay.preventDefault();

  const tarifId = tarifSecimi.value;
  const ad = document.getElementById("yorumAd").value.trim();
  const metin = document.getElementById("yorumMetin").value.trim();
  let hataVarMi = false;

  // Eski mesajları temizle
  document.getElementById("tarifHata").textContent = "";
  document.getElementById("puanHata").textContent = "";
  document.getElementById("yorumAdHata").textContent = "";
  document.getElementById("yorumMetinHata").textContent = "";
  document.getElementById("yorumBasari").textContent = "";

  if (tarifId === "") {
    document.getElementById("tarifHata").textContent = "Lütfen bir tarif seç.";
    hataVarMi = true;
  }
  if (secilenPuan === 0) {
    document.getElementById("puanHata").textContent = "Lütfen yıldız vererek puanla.";
    hataVarMi = true;
  }
  if (ad.length < 2) {
    document.getElementById("yorumAdHata").textContent = "Adın en az 2 karakter olmalı.";
    hataVarMi = true;
  }
  if (metin.length < 10) {
    document.getElementById("yorumMetinHata").textContent = "Yorum en az 10 karakter olmalı.";
    hataVarMi = true;
  }

  if (!hataVarMi) {
    // Yeni yorum nesnesi
    const yeniYorum = {
      id: Date.now(),
      tarifId: Number(tarifId),
      ad: ad,
      puan: secilenPuan,
      metin: metin,
      tarih: new Date().toLocaleDateString("tr-TR")
    };
    yorumlar.push(yeniYorum);
    localStorage.setItem("yorumlar", JSON.stringify(yorumlar));

    document.getElementById("yorumBasari").textContent = "Yorumun kaydedildi, teşekkürler! ✅";
    yorumFormu.reset();
    secilenPuan = 0;
    yildizlariCiz();
    filtreSecimi.value = tarifId;
    yorumlariListele();
  }
});

filtreSecimi.addEventListener("change", yorumlariListele);

// Sayfa açılınca
secenekleriDoldur();
yildizlariCiz();

// Tarifler sayfasından geldiyse (?tarif=3) o tarifi seç
const adresParametresi = new URLSearchParams(window.location.search);
const gelenTarif = adresParametresi.get("tarif");
if (gelenTarif) {
  tarifSecimi.value = gelenTarif;
  filtreSecimi.value = gelenTarif;
}

yorumlariListele();
