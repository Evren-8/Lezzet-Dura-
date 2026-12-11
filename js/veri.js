// Tarif verileri (dizi içinde nesneler)
const tarifler = [
  {
    id: 1, ad: "Mercimek Çorbası", kategori: "Çorba", sure: 30, porsiyon: 4, puan: 4.6,
    emoji: "🥣", resim: "images/mercimek-corbasi.jpg",
    malzemeler: ["1 su bardağı kırmızı mercimek", "1 soğan", "1 havuç", "1 yemek kaşığı salça", "6 su bardağı su", "Tuz, kimyon"],
    yapilis: [
      "Soğanı ve havucu küçük küçük doğra.",
      "Tencerede yağda soğanı kavur, salçayı ekle.",
      "Yıkadığın mercimeği, havucu ve suyu ekleyip 25 dakika pişir.",
      "Blenderdan geçir, tuz ve kimyonla tatlandır."
    ]
  },
  {
    id: 2, ad: "Tarhana Çorbası", kategori: "Çorba", sure: 20, porsiyon: 4, puan: 4.3,
    emoji: "🍜", resim: "images/tarhana-corbasi.jpeg",
    malzemeler: ["4 yemek kaşığı tarhana", "1 yemek kaşığı salça", "1 yemek kaşığı tereyağı", "5 su bardağı su", "Tuz"],
    yapilis: [
      "Tarhanayı yarım bardak soğuk suyla karıştırıp ezilmiş hâle getir.",
      "Tencerede tereyağında salçayı kavur.",
      "Tarhana karışımını ve kalan suyu ekle.",
      "Sürekli karıştırarak 15 dakika kaynat, tuzunu ayarla."
    ]
  },
  {
    id: 3, ad: "Karnıyarık", kategori: "Ana Yemek", sure: 60, porsiyon: 4, puan: 4.8,
    emoji: "🍆", resim: "images/karniyarik.jpeg",
    malzemeler: ["4 patlıcan", "250 g kıyma", "2 soğan", "2 domates", "2 sivri biber", "Tuz, karabiber, yağ"],
    yapilis: [
      "Patlıcanları alaca soyup yağda kızart.",
      "Soğanı kavur, kıymayı ekle, domates ve baharatlarla pişir.",
      "Patlıcanları ortadan yar, içine harcı doldur.",
      "Üzerine biber ve domates dilimi koy, tepsiye diz.",
      "180 derece fırında 25 dakika pişir."
    ]
  },
  {
    id: 4, ad: "Tavuk Sote", kategori: "Ana Yemek", sure: 35, porsiyon: 3, puan: 4.4,
    emoji: "🍗", resim: "images/tavuk-sote.jpeg",
    malzemeler: ["500 g tavuk göğsü", "2 biber", "2 domates", "1 soğan", "3 yemek kaşığı zeytinyağı", "Tuz, karabiber"],
    yapilis: [
      "Tavuğu küp küp doğra, yağda suyunu çekene kadar kavur.",
      "Soğanı ve biberleri ekleyip 5 dakika çevir.",
      "Domatesleri ekle, tuz ve karabiberle tatlandır.",
      "Kapağı kapalı kısık ateşte 15 dakika pişir."
    ]
  },
  {
    id: 5, ad: "Makarna", kategori: "Ana Yemek", sure: 15, porsiyon: 2, puan: 4.0,
    emoji: "🍝", resim: "images/makarna.jpeg",
    malzemeler: ["250 g makarna", "1 yemek kaşığı tereyağı", "Rendelenmiş peynir", "Tuz", "2 litre su"],
    yapilis: [
      "Suyu kaynat ve tuz at.",
      "Makarnayı paketin üzerindeki süre kadar haşla.",
      "Suyunu süz.",
      "Tereyağı ve peynirle karıştırıp sıcak servis et."
    ]
  },
  {
    id: 6, ad: "Sütlaç", kategori: "Tatlı", sure: 50, porsiyon: 6, puan: 4.7,
    emoji: "🍮", resim: "images/sutlac.jpeg",
    malzemeler: ["1 litre süt", "½ su bardağı pirinç", "1 su bardağı şeker", "1 yemek kaşığı nişasta", "1 paket vanilya"],
    yapilis: [
      "Pirinci yıkayıp 1 bardak suda yumuşayana kadar haşla.",
      "Sütü ekleyip kaynayana kadar karıştır.",
      "Şekeri ekle, nişastayı az suyla açıp karışıma kat.",
      "5 dakika daha pişir, vanilyayı ekle.",
      "Kaselere paylaştır, soğuyunca buzdolabına koy."
    ]
  },
  {
    id: 7, ad: "Menemen", kategori: "Kahvaltı", sure: 15, porsiyon: 2, puan: 4.5,
    emoji: "🍳", resim: "images/menemen.jpeg",
    malzemeler: ["3 yumurta", "2 domates", "2 sivri biber", "1 yemek kaşığı tereyağı", "Tuz"],
    yapilis: [
      "Biberleri tereyağında hafifçe kavur.",
      "Rendelenmiş veya doğranmış domatesi ekle, suyunu çekene kadar pişir.",
      "Yumurtaları kır, tuz ekle.",
      "Hafif karıştırarak pişir, sıcak servis et."
    ]
  },
  {
    id: 8, ad: "Pankek", kategori: "Kahvaltı", sure: 20, porsiyon: 3, puan: 4.2,
    emoji: "🥞", resim: "images/pankek.jpeg",
    malzemeler: ["1 su bardağı un", "1 yumurta", "1 su bardağı süt", "1 tatlı kaşığı kabartma tozu", "1 yemek kaşığı şeker", "Bir tutam tuz"],
    yapilis: [
      "Tüm malzemeleri pürüzsüz bir hamur olana kadar çırp.",
      "Yağlanmış tavayı ısıt.",
      "Bir kepçe hamuru tavaya dök.",
      "Yüzünde baloncuklar çıkınca çevir, iki tarafı da pişir."
    ]
  },
  {
    id: 9, ad: "Ezogelin Çorbası", kategori: "Çorba", sure: 40, porsiyon: 4, puan: 4.4,
    emoji: "🍲", resim: "images/ezogelin-corbasi.jpeg",
    malzemeler: ["½ su bardağı kırmızı mercimek", "2 yemek kaşığı bulgur", "1 yemek kaşığı pirinç", "1 soğan", "1 yemek kaşığı salça", "6 su bardağı su", "Nane, pul biber, tuz"],
    yapilis: [
      "Soğanı yağda kavur, salçayı ekleyip biraz daha çevir.",
      "Yıkanmış mercimek, bulgur ve pirinci ekle.",
      "Suyu ilave edip kısık ateşte 30 dakika pişir.",
      "Tuzunu ekle. Üzerine yağda nane ve pul biber yakıp gez."
    ]
  },
  {
    id: 10, ad: "Kuru Fasulye", kategori: "Ana Yemek", sure: 90, porsiyon: 5, puan: 4.6,
    emoji: "🫘", resim: "images/kuru-fasulye.jpeg",
    malzemeler: ["2 su bardağı kuru fasulye", "1 soğan", "2 yemek kaşığı salça", "2 yemek kaşığı yağ", "Tuz, pul biber", "Sıcak su"],
    yapilis: [
      "Fasulyeyi bir gece önceden suda beklet.",
      "Suyunu atıp tencerede 15 dakika haşla, suyunu tekrar at.",
      "Soğanı ve salçayı yağda kavur, fasulyeyi ekle.",
      "Üzerini geçecek kadar sıcak su koy, kısık ateşte 45 dakika pişir.",
      "Tuzu en son ekle."
    ]
  },
  {
    id: 11, ad: "Mücver", kategori: "Ana Yemek", sure: 30, porsiyon: 4, puan: 4.3,
    emoji: "🥒", resim: "images/mucver.jpeg",
    malzemeler: ["3 kabak", "2 yumurta", "½ su bardağı un", "Dereotu, maydanoz", "Beyaz peynir", "Tuz, karabiber"],
    yapilis: [
      "Kabakları rendele, suyunu iyice sık.",
      "Yumurta, un, peynir ve doğranmış otları ekleyip karıştır.",
      "Kaşıkla sıcak yağa bırak.",
      "İki tarafı da kızarana kadar pişir."
    ]
  },
  {
    id: 12, ad: "Kazandibi", kategori: "Tatlı", sure: 60, porsiyon: 6, puan: 4.7,
    emoji: "🍰", resim: "images/kazandibi.jpeg",
    malzemeler: ["1 litre süt", "1 su bardağı şeker", "½ su bardağı nişasta", "½ su bardağı pirinç unu", "Karamel için toz şeker"],
    yapilis: [
      "Süt, şeker, nişasta ve pirinç ununu tencerede karıştır.",
      "Sürekli karıştırarak koyulaşana kadar pişir.",
      "Tepsinin tabanına toz şeker serpip yakarak karamelize et.",
      "Muhallebiyi tepsiye dök, soğumaya bırak.",
      "Dilimleyip karamelli yüzü üste gelecek şekilde servis et."
    ]
  },
  {
    id: 13, ad: "Sucuklu Yumurta", kategori: "Kahvaltı", sure: 10, porsiyon: 2, puan: 4.1,
    emoji: "🥚", resim: "images/sucuklu-yumurta.jpeg",
    malzemeler: ["4 yumurta", "10 dilim sucuk", "1 tatlı kaşığı tereyağı", "Pul biber"],
    yapilis: [
      "Sucukları tavada kendi yağında çevir.",
      "Yumurtaları sucukların üzerine kır.",
      "Kapağı kapatıp kısık ateşte pişir.",
      "Pul biberle sıcak servis et."
    ]
  },
  {
    id: 14, ad: "İrmik Helvası", kategori: "Tatlı", sure: 25, porsiyon: 6, puan: 4.5,
    emoji: "🍯", resim: "images/irmik-helvasi.jpeg",
    malzemeler: ["1 su bardağı irmik", "3 yemek kaşığı tereyağı", "1 su bardağı süt", "1 su bardağı su", "¾ su bardağı şeker", "Çam fıstığı"],
    yapilis: [
      "Tereyağında irmiği ve fıstıkları kokusu çıkana kadar kavur.",
      "Süt, su ve şekeri ayrı bir yerde ısıt.",
      "Sıcak karışımı irmiğin üzerine yavaşça ekle.",
      "Suyunu çekince kapağı kapat, 10 dakika dinlendir."
    ]
  }
];

// Tarifin resmini oluşturan fonksiyon
// Resim yolu boşsa ya da dosya bulunamazsa emoji gösterir
function resimOlustur(t) {
  // Resim hiç tanımlanmamışsa direkt emoji kullan
  if (!t.resim) {
    const sadeceEmoji = document.createElement("div");
    sadeceEmoji.className = "emoji";
    sadeceEmoji.textContent = t.emoji;
    return sadeceEmoji;
  }

  const img = document.createElement("img");
  img.src = t.resim;
  img.alt = t.ad;

  img.onerror = function () {
    const yedek = document.createElement("div");
    yedek.className = "emoji";
    yedek.textContent = t.emoji;
    img.replaceWith(yedek);
  };

  return img;
}

// ---------- Yorum ve puan yardımcıları (birkaç sayfada kullanılıyor) ----------

// Kayıtlı yorumları tarayıcı hafızasından okur
function yorumlariGetir() {
  return JSON.parse(localStorage.getItem("yorumlar")) || [];
}

// Bir tarifin puan ortalamasını ve yorum sayısını hesaplar
// Tarifin kendi başlangıç puanı bir oy sayılır, üzerine kullanıcı yorumları eklenir
function puanOzeti(tarifId) {
  const yorumlar = yorumlariGetir();
  let toplam = 0;
  let oySayisi = 0;
  let yorumSayisi = 0;

  // Tarifin başlangıç puanını bul
  for (let i = 0; i < tarifler.length; i++) {
    if (tarifler[i].id === tarifId) {
      toplam = tarifler[i].puan;
      oySayisi = 1;
    }
  }

  // Kullanıcı yorumlarının puanlarını ekle
  for (let i = 0; i < yorumlar.length; i++) {
    if (yorumlar[i].tarifId === tarifId) {
      toplam = toplam + yorumlar[i].puan;
      oySayisi = oySayisi + 1;
      yorumSayisi = yorumSayisi + 1;
    }
  }

  if (oySayisi === 0) {
    return { ortalama: 0, sayi: 0 };
  }
  return { ortalama: toplam / oySayisi, sayi: yorumSayisi };
}

// 4 puanı "★★★★☆" şeklinde yazar
function yildizYaz(puan) {
  const dolu = Math.round(puan);
  let yazi = "";
  for (let i = 1; i <= 5; i++) {
    yazi = yazi + (i <= dolu ? "★" : "☆");
  }
  return yazi;
}

// Yıldızları renkli gösteren küçük eleman oluşturur (dolu yıldız sarı, boş gri)
function yildizElemani(puan) {
  const kap = document.createElement("span");
  kap.className = "yildiz-goster";
  const dolu = Math.round(puan);

  for (let i = 1; i <= 5; i++) {
    const y = document.createElement("span");
    y.textContent = "★";
    y.className = i <= dolu ? "dolu" : "bos";
    kap.appendChild(y);
  }
  return kap;
}

// Puan satırını yazar: yıldızlar + ortalama + yorum sayısı
function puanSatiriYaz(alan, id) {
  const ozet = puanOzeti(id);
  alan.innerHTML = "";

  if (ozet.ortalama === 0) {
    alan.textContent = "Henüz puan yok";
    return;
  }

  alan.appendChild(yildizElemani(ozet.ortalama));
  const yazi = document.createElement("span");
  yazi.textContent = " " + ozet.ortalama.toFixed(1) + " (" + ozet.sayi + " yorum)";
  alan.appendChild(yazi);
}

// Yeni yorumu kayıtlı yorumların sonuna ekler
function yorumEkle(yorum) {
  const liste = yorumlariGetir();
  liste.push(yorum);
  localStorage.setItem("yorumlar", JSON.stringify(liste));
}
