// Ana sayfa: günün tarifi ve son yorumlar
const tarifAlani = document.getElementById("gununTarifi");
const yeniTarifButonu = document.getElementById("yeniTarif");
const favYazisi = document.getElementById("favSayisi");
const sonYorumAlani = document.getElementById("sonYorumlar");

// Rastgele bir tarif seçip ekrana yazar
function rastgeleTarifGoster() {
  const sira = Math.floor(Math.random() * tarifler.length);
  const t = tarifler[sira];

  tarifAlani.innerHTML = "";
  tarifAlani.appendChild(resimOlustur(t));

  const metin = document.createElement("div");
  metin.innerHTML =
    "<h3>" + t.ad + "</h3>" +
    "<p>" + t.kategori + " • " + t.sure + " dk • " + t.porsiyon + " kişilik</p>" +
    '<p class="puan"></p>' +
    '<a href="tarifler.html" class="link-buton">Tüm tarifleri gör</a>';
  tarifAlani.appendChild(metin);
  puanSatiriYaz(metin.querySelector(".puan"), t.id);
}

// Favori sayısını tarayıcı hafızasından okur
function favoriSayisiGoster() {
  const favoriler = JSON.parse(localStorage.getItem("favoriler")) || [];
  favYazisi.textContent = "⭐ Favori tarif sayın: " + favoriler.length;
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

// Son 3 yorumu gösterir
function sonYorumlariGoster() {
  const yorumlar = yorumlariGetir();
  sonYorumAlani.innerHTML = "";

  if (yorumlar.length === 0) {
    sonYorumAlani.innerHTML = '<p>Henüz yorum yok. <a href="yorumlar.html">İlk yorumu sen yap!</a></p>';
    return;
  }

  // En yeniden başlayarak en fazla 3 yorum
  let sayac = 0;
  for (let i = yorumlar.length - 1; i >= 0 && sayac < 3; i--) {
    const y = yorumlar[i];
    const kutu = document.createElement("div");
    kutu.className = "yorum-kutusu";

    const baslik = document.createElement("strong");
    baslik.textContent = tarifAdiBul(y.tarifId) + " ";
    baslik.appendChild(yildizElemani(y.puan));
    const metin = document.createElement("p");
    metin.textContent = y.metin;
    const alt = document.createElement("small");
    alt.textContent = "- " + y.ad;

    kutu.appendChild(baslik);
    kutu.appendChild(metin);
    kutu.appendChild(alt);
    sonYorumAlani.appendChild(kutu);
    sayac = sayac + 1;
  }
}

// Butona tıklanınca yeni tarif gelsin
yeniTarifButonu.addEventListener("click", rastgeleTarifGoster);

// Sayfa açılınca çalışsın
rastgeleTarifGoster();
favoriSayisiGoster();
sonYorumlariGoster();
