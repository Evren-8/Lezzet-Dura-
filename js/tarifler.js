// HTML'deki elemanları seçiyorum
const aramaKutusu = document.getElementById("arama");
const kategoriSecimi = document.getElementById("kategori");
const favButonu = document.getElementById("favButonu");
const listeAlani = document.getElementById("tarifListesi");
const sonucYazisi = document.getElementById("sonucSayisi");

// Favorileri tarayıcı hafızasından al, yoksa boş dizi olsun
let favoriler = JSON.parse(localStorage.getItem("favoriler")) || [];
let sadeceFavoriler = false;

// Açık olan tariflerin id'leri (liste yenilenince kapanmasınlar diye)
let acikTarifler = [];

// Bir tarifin altındaki yorum bölümünü hazırlar
function yorumBolumuOlustur(t, puanAlani) {
  const bolum = document.createElement("div");
  bolum.className = "kart-yorumlar";

  const baslik = document.createElement("h4");
  baslik.textContent = "Yorumlar";
  const liste = document.createElement("div");

  const form = document.createElement("form");
  form.innerHTML =
    '<p class="yildiz-etiket">Puanın:</p>' +
    '<div class="yildizlar"></div>' +
    '<p class="hata puan-hata"></p>' +
    '<input type="text" class="y-ad" placeholder="Adın">' +
    '<p class="hata ad-hata"></p>' +
    '<textarea class="y-metin" rows="3" placeholder="Yorumun (en az 10 karakter)"></textarea>' +
    '<p class="hata metin-hata"></p>' +
    '<button type="submit" class="buton yorum-gonder">Yorum Gönder</button>' +
    '<p class="basari"></p>';

  const yildizAlani = form.querySelector(".yildizlar");
  let secilenPuan = 0;

  // Tıklanabilir 5 yıldız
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

  // Bu tarife ait yorumları listeler
  function listeyiYenile() {
    const yorumlar = yorumlariGetir();
    liste.innerHTML = "";
    let sayac = 0;

    for (let i = yorumlar.length - 1; i >= 0; i--) {
      const y = yorumlar[i];
      if (y.tarifId !== t.id) {
        continue;
      }
      const kutu = document.createElement("div");
      kutu.className = "yorum-kutusu";

      const ust = document.createElement("strong");
      ust.textContent = y.ad + " ";
      ust.appendChild(yildizElemani(y.puan));

      const metin = document.createElement("p");
      metin.textContent = y.metin;

      const alt = document.createElement("small");
      alt.textContent = y.tarih;

      kutu.appendChild(ust);
      kutu.appendChild(metin);
      kutu.appendChild(alt);
      liste.appendChild(kutu);
      sayac = sayac + 1;
    }

    if (sayac === 0) {
      liste.innerHTML = '<p class="bos-yorum">Henüz yorum yok. İlk yorumu sen yaz!</p>';
    }
  }

  // Form gönderilince kontrol et
  form.addEventListener("submit", function (olay) {
    olay.preventDefault();

    const ad = form.querySelector(".y-ad").value.trim();
    const metin = form.querySelector(".y-metin").value.trim();
    let hataVarMi = false;

    form.querySelector(".puan-hata").textContent = "";
    form.querySelector(".ad-hata").textContent = "";
    form.querySelector(".metin-hata").textContent = "";
    form.querySelector(".basari").textContent = "";

    if (secilenPuan === 0) {
      form.querySelector(".puan-hata").textContent = "Lütfen yıldız vererek puanla.";
      hataVarMi = true;
    }
    if (ad.length < 2) {
      form.querySelector(".ad-hata").textContent = "Adın en az 2 karakter olmalı.";
      hataVarMi = true;
    }
    if (metin.length < 10) {
      form.querySelector(".metin-hata").textContent = "Yorum en az 10 karakter olmalı.";
      hataVarMi = true;
    }

    if (!hataVarMi) {
      const yeniYorum = {
        id: Date.now(),
        tarifId: t.id,
        ad: ad,
        puan: secilenPuan,
        metin: metin,
        tarih: new Date().toLocaleDateString("tr-TR")
      };
      yorumEkle(yeniYorum);

      form.reset();
      secilenPuan = 0;
      yildizlariCiz();
      form.querySelector(".basari").textContent = "Yorumun kaydedildi! ✅";
      listeyiYenile();
      puanSatiriYaz(puanAlani, t.id); // kartın üstündeki puan da güncellensin
    }
  });

  yildizlariCiz();
  listeyiYenile();

  bolum.appendChild(baslik);
  bolum.appendChild(liste);
  bolum.appendChild(form);
  return bolum;
}

// Tarifleri ekrana basan fonksiyon
function tarifleriGoster(liste) {
  listeAlani.innerHTML = "";

  for (let i = 0; i < liste.length; i++) {
    const t = liste[i];
    const favoriMi = favoriler.includes(t.id);
    const acikMi = acikTarifler.includes(t.id);

    const kart = document.createElement("div");
    kart.className = acikMi ? "kart acik" : "kart";
    kart.innerHTML =
      '<div class="kart-sol">' +
        "<h3>" + t.ad + "</h3>" +
        '<p class="bilgi">' + t.kategori + " • " + t.sure + " dk • " + t.porsiyon + " kişilik</p>" +
        '<p class="puan"></p>' +
        '<button class="detayBtn">' + (acikMi ? "Tarifi Gizle" : "Tarifi Gör") + "</button>" +
        '<button class="favBtn">' + (favoriMi ? "⭐ Favoride" : "☆ Favorile") + "</button>" +
      "</div>" +
      '<div class="detay" style="display:' + (acikMi ? "block" : "none") + '">' +
        "<h4>Malzemeler</h4>" +
        '<ul class="malzemeler"></ul>' +
        "<h4>Yapılışı</h4>" +
        '<ol class="yapilis"></ol>' +
      "</div>";

    // Resmi sol bölümün en üstüne ekle
    kart.querySelector(".kart-sol").prepend(resimOlustur(t));

    // Puan satırı
    const puanAlani = kart.querySelector(".puan");
    puanSatiriYaz(puanAlani, t.id);

    // Malzeme listesini doldur
    const ul = kart.querySelector(".malzemeler");
    for (let j = 0; j < t.malzemeler.length; j++) {
      const li = document.createElement("li");
      li.textContent = t.malzemeler[j];
      ul.appendChild(li);
    }

    // Yapılış adımlarını doldur
    const ol = kart.querySelector(".yapilis");
    for (let k = 0; k < t.yapilis.length; k++) {
      const li = document.createElement("li");
      li.textContent = t.yapilis[k];
      ol.appendChild(li);
    }

    // Yorum bölümünü tarifin altına ekle
    const detay = kart.querySelector(".detay");
    detay.appendChild(yorumBolumuOlustur(t, puanAlani));

    // Tarifi Gör butonuna tıklanınca göster/gizle
    const detayBtn = kart.querySelector(".detayBtn");
    detayBtn.addEventListener("click", function () {
      if (detay.style.display === "none") {
        detay.style.display = "block";
        detayBtn.textContent = "Tarifi Gizle";
        kart.classList.add("acik");
        acikTarifler.push(t.id);
        kart.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        detay.style.display = "none";
        detayBtn.textContent = "Tarifi Gör";
        kart.classList.remove("acik");
        acikTarifler = acikTarifler.filter(function (x) {
          return x !== t.id;
        });
      }
    });

    // Favori butonuna tıklanınca
    kart.querySelector(".favBtn").addEventListener("click", function () {
      favoriDegistir(t.id);
    });

    listeAlani.appendChild(kart);
  }

  sonucYazisi.textContent = liste.length + " tarif bulundu.";
  if (liste.length === 0) {
    if (sadeceFavoriler && favoriler.length === 0) {
      listeAlani.innerHTML = "<p>Henüz favori tarifin yok. Önce bir tarifi favorile ya da 'Sadece Favoriler' düğmesini kapat.</p>";
    } else {
      listeAlani.innerHTML = "<p>Aradığınız tarif bulunamadı. Arama kutusunu ve filtreleri kontrol edin.</p>";
    }
  }
}

// Favoriye ekle / çıkar
function favoriDegistir(id) {
  if (favoriler.includes(id)) {
    favoriler = favoriler.filter(function (x) {
      return x !== id;
    });
  } else {
    favoriler.push(id);
  }
  localStorage.setItem("favoriler", JSON.stringify(favoriler));
  filtrele();
}

// Arama, kategori ve favori filtresini birlikte uygular
function filtrele() {
  const aranan = aramaKutusu.value.toLowerCase();
  const kategori = kategoriSecimi.value;
  const sonuc = [];

  for (let i = 0; i < tarifler.length; i++) {
    const t = tarifler[i];
    const adUyuyor = t.ad.toLowerCase().includes(aranan);
    const kategoriUyuyor = kategori === "hepsi" || t.kategori === kategori;
    const favUyuyor = !sadeceFavoriler || favoriler.includes(t.id);

    if (adUyuyor && kategoriUyuyor && favUyuyor) {
      sonuc.push(t);
    }
  }
  tarifleriGoster(sonuc);
}

// Olaylar
aramaKutusu.addEventListener("input", filtrele);
kategoriSecimi.addEventListener("change", filtrele);
favButonu.addEventListener("click", function () {
  sadeceFavoriler = !sadeceFavoriler;
  favButonu.classList.toggle("acik");
  filtrele();
});

// Sayfa açılınca hepsini göster
filtrele();
