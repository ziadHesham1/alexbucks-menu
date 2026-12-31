// عدّل الأسماء والأسعار هنا: price للسعر Regular وstaffPrice لسعر الستاف، بالجنيه للقطعة.
// المياه بنفس السعر في الصفحتين لحين تحديد سعر الستاف.
// لإضافة منتج: أضف { name: "اسم المنتج", price: 12, staffPrice: 10 } داخل products للقسم المناسب.
// أضف image: "assets/products/photo.jpg" لعرض صورة محفوظة داخل المشروع.
window.menuData = [
  {
    id: "drinks",
    name: "المشروبات",
    products: [
      {
        name: "مياه إيلانو 600 مل",
        price: 10,
        staffPrice: 6,
        image: "assets/products/elano-600ml.png",
      },

      {
        name: "مياه إيلانو 1.5 لتر",
        price: 20,
        staffPrice: 12,
        image: "assets/products/elano-1500ml.jpeg",
      },
      {
        name: "فولت مشروب طاقة 200 مل",
        price: 12,
        staffPrice: 10,
        image: "assets/products/volt-200ml.jpg",
      },
    ],
  },
  {
    id: "snacks",
    name: "سناكس",
    products: [
      {
        name: "بالانس بروتين كراكرز بطعم العسل والزبدة",
        price: 17,
        staffPrice: 15,
        image: "assets/products/balance-honey.jpg",
      },
      {
        name: "بالانس بروتين بافس بطعم جبنة حلوة",
        price: 17,
        staffPrice: 15,
        image: "assets/products/balance-cheese.png",
      },
      {
        name: "بالانس بروتين كراكرز بطعم ساور كريم وبصل",
        price: 17,
        staffPrice: 15,
        image: "assets/products/balance-onion.png",
      },
    ],
  },
  {
    id: "cakes",
    name: "كيك وبسكويت",
    products: [
      {
        name: "تورتا ديلايتس كيك بار لاتيه",
        price: 12,
        staffPrice: 10,
        image: "assets/products/latte.png",
      },
      {
        name: "تورتا ديلايتس كيك رول بزبدة الفول السوداني",
        price: 12,
        staffPrice: 10,
        image: "assets/products/peanut.jpg",
      },
      {
        name: "دروو باوند كيك بالزبدة الطبيعي",
        price: 12,
        staffPrice: 10,
        image: "assets/products/droo-red.png",
      },
      {
        name: "فيري بسكويت شاي سادة",
        price: 7,
        staffPrice: 5,
        image: "assets/products/very.webp",
      },
      { name: "الأصيل الفاخر معمول محشو بالتمر", price: 7, staffPrice: 5 },
      {
        name: "بليزو ويفر محشو بالكراميل ومغطى بالشوكولاتة والفول السوداني",
        price: 7,
        staffPrice: 5,
        image: "assets/products/blazo-peanuts-box.jpg",
      },
      {
        name: "الشمعدان ميجا بسكويت ويفر محشو بالشوكولاتة",
        price: 12,
        staffPrice: 10,
        image: "assets/products/shamadan-mega.webp",
      },
      {
        name: "بسكويت باليتوس (Palitos) بالشوكولاتة البيضاء",
        price: 12,
        staffPrice: 10,
        image: "assets/products/palitos-white.png",
      },
      {
        name: "بسكويت باليتوس (Palitos) بالشوكولاتة",
        price: 12,
        staffPrice: 10,
        image: "assets/products/palitos-chocolate.png",
      },
      {
        name: "بسكويت باليتوس (Palitos) قهوة دارك",
        price: 12,
        staffPrice: 10,
        image: "assets/products/palitos-coffee-dark.png",
      },
      {
        name: "الشمعدان هيرو شوكولاتة بالحليب",
        price: 12,
        staffPrice: 10,
        image: "assets/products/hero-milk.png",
      },
    ],
  },
];
