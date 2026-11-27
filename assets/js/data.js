/* Dane produktów Pracowni DOBRO. — źródło: karty produktów na pracowniadobro.pl (stan 27.11.2026).
   Ceny, nuty, składy zestawów i stany magazynowe przepisane ze sklepu. Opisy skrócone i ujednolicone (głos: „ja”).
   Brakujące dane (czas palenia, alergeny z naklejki CLP, adres producenta) oznaczone jako todo. */
(function () {
  var UP = 'https://pracowniadobro.pl/wp-content/uploads/';
  var NO_L = { '2025/12/IMG_8404.jpg': 1 };
  function img(p, size) {
    var s = size === 'l' && !NO_L[p] ? '1536x2048' : '768x1024';
    return UP + p.replace(/\.(jpe?g)$/, '-' + s + '.$1');
  }

  var products = [
    /* --- Rodzina Dobrych --- */
    { id: 'dobra-dusza', type: 'swieca', cat: ['swiece'], family: 'dobre', no: '01', name: 'Dobra Dusza', title: 'Świeca Dobra Dusza',
      mood: 'Spokój i chwila dla siebie',
      lead: 'Otulający, głęboki zapach na chwile wyciszenia i uważności.',
      desc: ['Ziołowo-drzewny początek prowadzi do kwiatowego serca róży, fiołka i goździka. W bazie tli się złocisty bursztyn, a paczula dodaje ziemistej głębi.', 'To zapach pełen kontrastów, ciepły i tajemniczy jednocześnie. Dla tych, którzy cenią uważność i ciepło w codzienności.'],
      notes: { g: 'zioła, palone drewno', s: 'róża, fiołek, goździk', b: 'bursztyn, mech, paczula, wanilia' },
      variants: [{ id: '180', label: '180 ml', price: 70, stock: 'brak', old: 'swieca-dobra-dusza-180ml' }, { id: '250', label: '250 ml', price: 90, stock: 'ostatnie', old: 'swieca-dobra-dusza' }],
      imgs: ['2025/12/IMG_8404.jpg', '2025/12/IMG_8301.jpg', '2025/12/IMG_8419.jpg', '2025/12/IMG_8417.jpg', '2025/11/image1-1.jpeg'] },
    { id: 'dobra-milosc', type: 'swieca', cat: ['swiece'], family: 'dobre', no: '02', name: 'Dobra Miłość', title: 'Świeca Dobra Miłość',
      mood: 'Bliskość i czułość',
      lead: 'Świeca stworzona z myślą o bliskości i czułości.',
      desc: ['Mandarynka i maliny otwierają kompozycję, w sercu są róża i jaśmin, a całość otulają piżmo, wanilia i paczula.', 'Subtelny prezent dla ukochanej osoby albo świeca na wieczór we dwoje. Każdą rozlewam ręcznie w mojej pracowni.'],
      notes: { g: 'mandarynka, maliny', s: 'róża, jaśmin', b: 'piżmo, wanilia, paczula' },
      variants: [{ id: '180', label: '180 ml', price: 70, stock: 'ostatnie', old: 'swieca-dobra-milosc-180ml' }, { id: '250', label: '250 ml', price: 90, stock: 'ostatnie', old: 'dobra-milosc' }],
      imgs: ['2025/12/IMG_8379.jpg', '2025/12/IMG_8191.jpg', '2025/12/IMG_8174.jpg', '2025/11/IMG_0888_jpg.jpg'] },
    { id: 'dobre-sny', type: 'swieca', cat: ['swiece'], family: 'dobre', no: '03', name: 'Dobre Sny', title: 'Świeca Dobre Sny',
      mood: 'Wieczorne wyciszenie',
      lead: 'Spokojna kompozycja na wieczorną rutynę i odpoczynek po długim dniu.',
      desc: ['Rześka bergamotka i słodka trawa przeplatają się z lawendą i różą. Ciepła baza z drewna cedrowego domyka zapach.', 'Świeca na wieczór, kiedy dom cichnie, a Ty masz chwilę tylko dla siebie.'],
      notes: { g: 'bergamotka, słodka trawa', s: 'lawenda, róża', b: 'cedr' },
      variants: [{ id: '180', label: '180 ml', price: 70, stock: 'ostatnie', old: 'swieca-dobre-sny-180ml' }, { id: '250', label: '250 ml', price: 90, stock: 'ostatnie', old: 'swieca-dobre-sny' }],
      imgs: ['2025/12/IMG_8316.jpg', '2025/11/IMG_0850_jpg.jpg', '2025/12/IMG_8308.jpg', '2025/12/IMG_8306.jpg', '2025/11/IMG_0868_jpg.jpg'] },
    { id: 'dobry-czas', type: 'swieca', cat: ['swiece'], family: 'dobre', no: '04', name: 'Dobry Czas', title: 'Świeca Dobry Czas',
      mood: 'Rozmowy i dobra książka',
      lead: 'Ciepły, drzewny zapach na długie rozmowy z bliskimi albo spokojne popołudnie z książką.',
      desc: ['Cytrusy i rozmaryn nadają kompozycji świeży, zielony charakter. Kremowe drzewo sandałowe, bursztyn i odrobina wanilii otulają ją miękkim, drzewnym tłem.', 'Dobry Czas pachnie jak drewno ogrzane popołudniowym słońcem.'],
      notes: { g: 'cytrusy, rozmaryn', s: 'drzewo sandałowe, bursztyn', b: 'cedr, wanilia' },
      variants: [{ id: '180', label: '180 ml', price: 70, stock: 'ostatnie', old: 'swieca-dobry-czas-180ml' }, { id: '250', label: '250 ml', price: 90, stock: 'ostatnie', old: 'swieca-dobry-czas' }],
      imgs: ['2025/12/IMG_8272.jpg', '2025/12/IMG_8291.jpg', '2025/12/IMG_8296.jpg', '2026/02/image1-1-1.jpeg'] },

    /* --- Edycja zimowa --- */
    { id: 'gozdziki-i-tonka', type: 'swieca', cat: ['swiece', 'zima'], family: 'zima', name: 'Goździki i Tonka', title: 'Świeca Goździki i Tonka', tag: 'Edycja zimowa',
      mood: 'Zimowy jarmark',
      lead: 'Zapach przytulnych zimowych wieczorów przy miękkim świetle świec.',
      desc: ['Skórka pomarańczy i czerwone wino na początek, w sercu goździki, kardamon i gwiazdki anyżu, a w bazie ciepła, lekko słodka tonka.', 'Na długie wieczory, kiedy za oknem robi się chłodno, a dom staje się Twoim ulubionym miejscem na świecie.'],
      notes: { g: 'skórka pomarańczy, czerwone wino', s: 'goździki, kardamon, gwiazdki anyżu', b: 'tonka' },
      variants: [{ id: '180', label: '180 ml', price: 70, stock: 'ok', old: 'swieca-zimowe-obrazki-180ml' }],
      imgs: ['2025/12/IMG_4553.jpg', '2025/12/IMG_4578.jpg', '2025/12/IMG_4560.jpg', '2025/12/IMG_4594.jpg'] },
    { id: 'klementynka-i-smietanka', type: 'swieca', cat: ['swiece', 'zima'], family: 'zima', name: 'Klementynka i Śmietanka', title: 'Świeca Klementynka i Śmietanka', tag: 'Edycja zimowa',
      mood: 'Domowe ciepło',
      lead: 'Otula jak miękki koc w chłodny zimowy dzień.',
      desc: ['Klementynka, mandarynka i skórka pomarańczy spotykają kremową piankę latte, cynamon i śmietankę. W bazie wanilia, kawa i miękkie piżmo.', 'Na spokojne poranki i długie wieczory, kiedy marzysz o odrobinie domowego ciepła.'],
      notes: { g: 'klementynka, skórka pomarańczy, mandarynka', s: 'pianka latte, cynamon, śmietanka', b: 'wanilia, kawa, miękkie piżmo' },
      variants: [{ id: '180', label: '180 ml', price: 70, stock: 'ok', old: 'swieca-slodkie-swieta-180ml' }],
      imgs: ['2025/12/IMG_4689.jpg', '2025/12/IMG_4612.jpg', '2025/12/IMG_4643.jpg'] },
    { id: 'zurawina-i-szalwia', type: 'swieca', cat: ['swiece', 'zima'], family: 'zima', name: 'Żurawina i Szałwia', title: 'Świeca Żurawina i Szałwia', tag: 'Edycja zimowa',
      mood: 'Świąteczne popołudnie',
      lead: 'Owocowy, świąteczny zapach ze świeżą nutą szałwii.',
      desc: ['Soczysta żurawina i pomarańcze, w sercu aromatyczna szałwia i maliny, a pod spodem ciepły cedr i płatki kokosa.', 'Na leniwe świąteczne popołudnie albo spokojny poranek po śnieżnej nocy.'],
      notes: { g: 'żurawina, pomarańcze', s: 'szałwia, maliny', b: 'cedr, płatki kokosa' },
      variants: [{ id: '180', label: '180 ml', price: 70, stock: 'ok', old: 'swieca-cicha-noc-180ml' }],
      imgs: ['2025/12/IMG_4728.jpg', '2025/12/IMG_4520.jpg', '2025/12/IMG_4504.jpg', '2025/12/IMG_4544.jpg'] },

    /* --- Tabliczki zapachowe --- */
    { id: 'tabliczka-jasmin-i-bursztyn', type: 'tabliczka', cat: ['tabliczki'], name: 'Jaśmin i Bursztyn', title: 'Tabliczka zapachowa Jaśmin i Bursztyn',
      mood: 'Kwiatowa i ciepła',
      lead: 'Bursztynowe akcenty, dymna słodycz i kwiatowa nuta jaśminu. Do szafy, szuflady albo na wieszak.',
      notes: { g: 'bergamotka, jagoda', s: 'jaśmin', b: 'ambra, mech, bursztyn' },
      variants: [{ id: 'std', label: 'Tabliczka', price: 25, stock: 'ok', old: 'tabliczka-zapachowa-jasmin-i-bursztyn' }],
      imgs: ['2025/12/IMG_0055_jpg.jpg'] },
    { id: 'tabliczka-pomarancze-i-tonka', type: 'tabliczka', cat: ['tabliczki'], name: 'Pomarańcze i Tonka', title: 'Tabliczka zapachowa Pomarańcze i Tonka',
      mood: 'Owocowa i otulająca',
      lead: 'Owocowy, ciepły zapach na półkę z ręcznikami i pościelą albo do sypialni, przy łóżku.',
      notes: { g: 'pomarańcze, żurawina', s: 'cynamon, fiołek', b: 'paczula, tonka, cedr' },
      variants: [{ id: 'std', label: 'Tabliczka', price: 25, stock: 'ok', old: 'tabliczka-zapachowa-rumianek-i-lawenda' }],
      imgs: ['2025/12/IMG_0062_jpg.jpg'] },
    { id: 'tabliczka-winogrona-i-cedr', type: 'tabliczka', cat: ['tabliczki'], name: 'Winogrona i Cedr', title: 'Tabliczka zapachowa Winogrona i Cedr',
      mood: 'Świeża i pudrowa',
      lead: 'Limonka, soczyste winogrona i skórka brzoskwini z pudrowym fiołkiem. Do szafy z ubraniami.',
      notes: { g: 'winogrona, limonka, skórka brzoskwini', s: 'fiołek', b: 'wanilia, cedr' },
      variants: [{ id: 'std', label: 'Tabliczka', price: 25, stock: 'ok', old: 'tabliczka-zapachowa-piwonia-i-pizmo' }],
      imgs: ['2025/12/IMG_0051_jpg.jpg'] },

    /* --- Kartki Dobre Słowo --- */
    { id: 'kartka-kwiaty', type: 'kartka', cat: ['kartki'], name: 'Kwiaty', title: 'Kartka Dobre Słowo „Kwiaty”',
      mood: 'Na każdą okazję',
      lead: 'Symboliczny bukiet kwiatów na każdą okazję.',
      variants: [{ id: 'std', label: 'Kartka z kopertą', price: 15, stock: 'ok', old: 'kartka-okolicznosciowa-kwiaty' }],
      imgs: ['2025/12/IMG_9494_jpg.jpg', '2025/12/IMG_9506_jpg.jpg'] },
    { id: 'kartka-milosc', type: 'kartka', cat: ['kartki'], name: 'Miłość', title: 'Kartka Dobre Słowo „Miłość”',
      mood: 'Dla ukochanej osoby',
      lead: 'Pełna czułości kartka z uroczymi amorkami.',
      variants: [{ id: 'std', label: 'Kartka z kopertą', price: 15, stock: 'ok', old: 'kartka-okolicznosciowa-milosc' }],
      imgs: ['2025/12/IMG_9521_jpg.jpg', '2025/12/IMG_0012_jpg-1.jpg'] },
    { id: 'kartka-pomysl-zyczenie', type: 'kartka', cat: ['kartki'], name: 'Pomyśl życzenie', title: 'Kartka Dobre Słowo „Pomyśl życzenie”',
      mood: 'Urodziny, imieniny, ślub',
      lead: 'Kartka z symbolicznym torcikiem na urodziny, imieniny, a często także na życzenia ślubne.',
      variants: [{ id: 'std', label: 'Kartka z kopertą', price: 15, stock: 'ok', old: 'kartka-okolicznosciowa-pomysl-zyczenie' }],
      imgs: ['2025/12/IMG_0048.jpg', '2025/12/IMG_0045_jpg-1.jpg'] },

    /* --- Zestawy z motylem --- */
    { id: 'latolistek-cytrynek', type: 'zestaw', cat: ['zestawy'], no: 'Nr 1', name: 'Latolistek cytrynek', latin: 'Gonepteryx rhamni', title: 'Zestaw prezentowy Latolistek cytrynek',
      mood: 'Mały, śliczny zestaw',
      lead: 'Świeca i kartka w kartoniku, gotowe do wręczenia.',
      butterfly: 'Skrzydła cytrynowożółte lub zielonkawobiałe. Spotkasz go na nasłonecznionych polanach i w ogrodach.',
      contains: ['świeca sojowa 180 ml do wyboru', 'kartka Dobre Słowo do wyboru'],
      slots: [{ k: 'swieca', label: 'Świeca 180 ml' }, { k: 'kartka', label: 'Kartka' }],
      variants: [{ id: 'std', label: 'Zestaw', price: 100, stock: 'ok', old: 'zestaw-prezentowy-latolistek-cytrynek-gonepteryx-rhamni' }],
      imgs: ['2025/12/IMG_9981_jpg.jpg'] },
    { id: 'czerwonczyk-uroczek', type: 'zestaw', cat: ['zestawy'], no: 'Nr 2', name: 'Czerwończyk uroczek', latin: 'Lycaena tityrus', title: 'Zestaw prezentowy Czerwończyk uroczek',
      mood: 'Uroczy, mniejszy zestaw',
      lead: 'Świeca, tabliczka zapachowa i kartka w jednym kartoniku.',
      butterfly: 'Skrzydła szarobrązowe lub pomarańczowe z czarnymi kropkami. Lubi wilgotne, kwieciste łąki.',
      contains: ['świeca sojowa 180 ml do wyboru', 'tabliczka zapachowa do wyboru', 'kartka Dobre Słowo do wyboru'],
      slots: [{ k: 'swieca', label: 'Świeca 180 ml' }, { k: 'tabliczka', label: 'Tabliczka' }, { k: 'kartka', label: 'Kartka' }],
      variants: [{ id: 'std', label: 'Zestaw', price: 125, stock: 'ok', old: 'zestaw-prezentowy-czerwonczyk-uroczek-lycaena-tityrus' }],
      imgs: ['2025/12/IMG_9593_jpg.jpg'] },
    { id: 'przeplatka-aurelia', type: 'zestaw', cat: ['zestawy'], no: 'Nr 3', name: 'Przeplatka aurelia', latin: 'Melitaea aurelia', title: 'Zestaw prezentowy Przeplatka aurelia',
      mood: 'Piękny zestaw z dwiema świecami',
      lead: 'Dwie świece i do wyboru kartka albo tabliczka zapachowa.',
      butterfly: 'Nieduży motyl o pomarańczowych skrzydłach z czarnym siateczkowatym rysunkiem. Spotkasz go na skrajach lasów i wilgotnych łąkach.',
      contains: ['2 świece sojowe 180 ml do wyboru', 'kartka Dobre Słowo albo tabliczka zapachowa'],
      slots: [{ k: 'swieca', label: 'Świeca 180 ml' }, { k: 'swieca', label: 'Druga świeca' }, { k: 'dodatek', label: 'Kartka lub tabliczka' }],
      variants: [{ id: 'std', label: 'Zestaw', price: 175, stock: 'ok', old: 'zestaw-prezentowy-przeplatka-aurelia-melitaea-aurelia' }],
      imgs: ['2025/12/IMG_9533_jpg.jpg', '2025/12/IMG_9564_jpg.jpg'] },
    { id: 'rusalka-pawik', type: 'zestaw', cat: ['zestawy'], no: 'Nr 4', name: 'Rusałka pawik', latin: 'Aglais io', title: 'Zestaw prezentowy Rusałka pawik',
      mood: 'Duży zestaw prezentowy',
      lead: 'Dwie świece, tabliczka zapachowa i kartka, czyli wszystko, co tworzę.',
      butterfly: 'Czerwonobrunatne skrzydła z wielobarwnymi „pawimi oczkami” na końcach.',
      contains: ['2 świece sojowe 180 ml do wyboru', 'tabliczka zapachowa do wyboru', 'kartka Dobre Słowo do wyboru'],
      slots: [{ k: 'swieca', label: 'Świeca 180 ml' }, { k: 'swieca', label: 'Druga świeca' }, { k: 'tabliczka', label: 'Tabliczka' }, { k: 'kartka', label: 'Kartka' }],
      variants: [{ id: 'std', label: 'Zestaw', price: 195, stock: 'ok', old: 'zestaw-prezentowy-rusalka-pawik-aglais-io' }],
      imgs: ['2025/12/IMG_9560_jpg.jpg'] },

    /* --- Zestawy świec --- */
    { id: 'zestaw-2-swiece', type: 'zestaw-swiec', cat: ['zestawy-swiec'], name: '2 świece 180 ml', title: 'Zestaw 2 świece 180 ml',
      mood: 'Do przetestowania zapachów',
      lead: 'Dwie świece 180 ml w dowolnym połączeniu zapachów.',
      contains: ['2 świece sojowe 180 ml do wyboru'],
      slots: [{ k: 'swieca', label: 'Świeca 1' }, { k: 'swieca', label: 'Świeca 2' }],
      variants: [{ id: 'std', label: 'Zestaw', price: 130, stock: 'ok', old: 'zestaw-2-x-swieca-180-ml' }],
      imgs: ['2025/12/IMG_9922_jpg.jpg', '2025/12/IMG_9931_jpg.jpg'] },
    { id: 'zestaw-3-swiece', type: 'zestaw-swiec', cat: ['zestawy-swiec'], name: '3 świece 180 ml', title: 'Zestaw 3 świece 180 ml',
      mood: 'Trzy zapachy na trzy nastroje',
      lead: 'Trzy świece 180 ml w dowolnym połączeniu zapachów.',
      contains: ['3 świece sojowe 180 ml do wyboru'],
      slots: [{ k: 'swieca', label: 'Świeca 1' }, { k: 'swieca', label: 'Świeca 2' }, { k: 'swieca', label: 'Świeca 3' }],
      variants: [{ id: 'std', label: 'Zestaw', price: 195, stock: 'ok', old: 'zestaw-3-x-swieca-180-ml' }],
      imgs: ['2025/12/IMG_9941_jpg.jpg', '2025/12/IMG_9946_jpg.jpg'] },
    { id: 'zestaw-4-swiece', type: 'zestaw-swiec', cat: ['zestawy-swiec'], name: '4 świece 180 ml', title: 'Zestaw 4 świece 180 ml',
      mood: 'Cała rodzina Dobrych',
      lead: 'Cztery świece 180 ml w dowolnym połączeniu. Przy tym zestawie dostawa jest darmowa.',
      contains: ['4 świece sojowe 180 ml do wyboru'],
      slots: [{ k: 'swieca', label: 'Świeca 1' }, { k: 'swieca', label: 'Świeca 2' }, { k: 'swieca', label: 'Świeca 3' }, { k: 'swieca', label: 'Świeca 4' }],
      variants: [{ id: 'std', label: 'Zestaw', price: 250, stock: 'ok', old: 'zestaw-4-x-swieca-180-ml' }],
      imgs: ['2025/12/IMG_9952_jpg.jpg'] },

    /* --- Bon i dodatki --- */
    { id: 'bon-podarunkowy', type: 'bon', cat: ['bon'], name: 'Bon podarunkowy', title: 'Bon podarunkowy',
      mood: 'Niech wybiorą sami',
      lead: 'Nie wiesz, który zapach wybrać? Wybierz kwotę od 100 do 1000 zł.',
      amounts: [100, 150, 200, 250, 300, 350, 400, 500, 1000],
      variants: [{ id: '100', label: '100 zł', price: 100, stock: 'ok', old: 'bon-podarunkowy' }],
      imgs: ['2025/12/IMG_0847_jpg.jpg', '2025/12/IMG_0849_jpg.jpg'] },
    { id: 'buteleczka-z-zapalkami', type: 'dodatek', cat: ['dodatki'], name: 'Buteleczka z zapałkami', title: 'Szklana buteleczka z zapałkami',
      mood: 'Do zapalania świec',
      lead: 'Ozdobna buteleczka z 40 długimi zapałkami. Uroczy dodatek do prezentu.',
      variants: [{ id: 'std', label: 'Buteleczka', price: 25, stock: 'brak', old: 'szklana-buteleczka-z-zapalkami' }],
      imgs: ['2026/02/image1-1.jpeg', '2026/02/IMG_0919_jpg.jpg'] }
  ];

  products.forEach(function (p) {
    var avail = p.variants.filter(function (v) { return v.stock !== 'brak'; });
    var pool = avail.length ? avail : p.variants;
    var prices = pool.map(function (v) { return v.price; });
    p.from = Math.min.apply(null, prices);
    p.fromMulti = Math.max.apply(null, prices) > p.from;
    p.inStock = p.variants.some(function (v) { return v.stock !== 'brak'; });
    p.allLow = p.variants.every(function (v) { return v.stock === 'ostatnie' || v.stock === 'brak'; }) && p.inStock;
  });

  window.DOBRO = {
    img: img,
    products: products,
    byId: function (id) { for (var i = 0; i < products.length; i++) if (products[i].id === id) return products[i]; return null; },
    shipping: { paczkomat: 16, kurier: 18, free: 250 },
    wrapPrice: 10,
    deadline: '16 grudnia',
    contact: { email: 'hej@pracowniadobro.pl', phone: '+48 501 210 815', ig: 'https://www.instagram.com/dobro.pracownia.swiec/', fb: 'https://www.facebook.com/share/187BrhJtsh/?mibextid=wwXIfr' },
    legal: { regulamin: 'https://pracowniadobro.pl/regulamin/', prywatnosc: 'https://pracowniadobro.pl/polityka-prywatnosci/' }
  };
})();
