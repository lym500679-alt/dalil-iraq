
"use strict";

/* دليل العراق | DAL
   تطبيق إرشادي سياحي ثابت دون خادم
*/

const governorates = [
  ["بغداد", "العاصمة العراقية ومركز التاريخ والحياة الحديثة.", "baghdad.jpg"],
  ["البصرة", "مدينة شط العرب والموانئ والتراث البحري.", "basra.jpg"],
  ["نينوى", "أرض نينوى والموصل وآثار الحضارات القديمة.", "nineveh.jpg"],
  ["أربيل", "مدينة القلعة التاريخية والطبيعة الجبلية.", "erbil.jpg"],
  ["السليمانية", "مدينة الثقافة والجبال والمتاحف.", "sulaymaniyah.jpg"],
  ["دهوك", "طبيعة جبلية وشلالات ومواقع أثرية.", "duhok.jpg"],
  ["كركوك", "مدينة تاريخية متعددة الثقافات.", "kirkuk.jpg"],
  ["الأنبار", "مساحات صحراوية ونهر الفرات ومواقع تاريخية.", "anbar.jpg"],
  ["صلاح الدين", "تاريخ سامراء وتكريت وآثارها.", "salahuddin.jpg"],
  ["ديالى", "بساتين وأنهار ومواقع تاريخية.", "diyala.jpg"],
  ["بابل", "موطن الحضارة البابلية وآثارها الشهيرة.", "babylon.jpg"],
  ["كربلاء", "مدينة ذات مكانة دينية وتاريخية.", "karbala.jpg"],
  ["النجف", "مدينة العلم والتراث والمعالم التاريخية.", "najaf.jpg"],
  ["القادسية", "أرض الديوانية والمواقع التراثية.", "qadisiyah.jpg"],
  ["المثنى", "البادية العراقية ومواقع أور التاريخية القريبة.", "muthanna.jpg"],
  ["ذي قار", "موطن مدينة أور وآثار سومر.", "dhiqar.jpg"],
  ["ميسان", "الأهوار والطبيعة المائية والتراث.", "maysan.jpg"],
  ["واسط", "مدينة الكوت وأرض زراعية على دجلة.", "wasit.jpg"]
];

const landmarks = [
  ["بابل الأثرية", "بابل", "آثار الحضارة البابلية القديمة.", "babylon.jpg"],
  ["زقورة أور", "ذي قار", "أحد أشهر المعالم السومرية القديمة.", "ur.jpg"],
  ["قلعة أربيل", "أربيل", "قلعة تاريخية في قلب مدينة أربيل.", "erbil-citadel.jpg"],
  ["المدرسة المستنصرية", "بغداد", "صرح تاريخي من العمارة الإسلامية.", "mustansiriya.jpg"],
  ["ملوية سامراء", "صلاح الدين", "مئذنة تاريخية مميزة في سامراء.", "samarra.jpg"],
  ["الأهوار العراقية", "ذي قار وميسان والبصرة", "بيئة طبيعية وثقافية فريدة.", "marshes.jpg"],
  ["مدينة الحضر", "نينوى", "مدينة أثرية تعكس حضارة قديمة.", "h atra.jpg"],
  ["الجامع النوري", "نينوى", "معلم تاريخي معروف في الموصل.", "nouri-mosque.jpg"],
  ["شط العرب", "البصرة", "ملتقى دجلة والفرات في جنوب العراق.", "shatt-al-arab.jpg"]
];

/* عناصر الصفحة */

const cityGrid = document.getElementById("cityGrid");
const landmarkGrid = document.getElementById("landmarkGrid");
const citySearch = document.getElementById("citySearch");
const landmarkSearch = document.getElementById("landmarkSearch");

function createElement(tag, className, text) {
  const element = document.createElement(tag);

  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;

  return element;
}

/* إنشاء بطاقة مكان */

function createPlaceCard(item, type) {
  const [name, location, description, imageName] = item;

  const card = createElement("article", "place-card");
  const image = document.createElement("img");

  image.className = "place-image";
  image.src = "images/" + imageName;
  image.alt = name;
  image.loading = "lazy";

  image.addEventListener("error", () => {
    const placeholder = createElement(
      "div",
      "image-placeholder",
      "🇮🇶"
    );
    placeholder.setAttribute("role", "img");
    placeholder.setAttribute("aria-label", "الصورة غير متوفرة");
    image.replaceWith(placeholder);
  }, { once: true });

  const body = createElement("div", "place-body");
  const title = createElement("h3", "", name);
  const place = createElement("p", "", location);
  const descriptionText = createElement("p", "", description);

  const mapLink = document.createElement("a");
  mapLink.className = "place-link";
  mapLink.textContent = "عرض الموقع على الخريطة ←";
  mapLink.href =
    "https://www.openstreetmap.org/search?query=" +
    encodeURIComponent(name + " " + location + " Iraq");
  mapLink.target = "_blank";
  mapLink.rel = "noopener noreferrer";

  body.append(title, place, descriptionText, mapLink);
  card.append(image, body);

  return card;
}

/* عرض المحافظات */

function renderGovernorates(items) {
  if (!cityGrid) return;

  cityGrid.replaceChildren();

  if (items.length === 0) {
    cityGrid.append(
      createElement("p", "empty-message", "لم نعثر على محافظة بهذا الاسم.")
    );
    return;
  }

  items.forEach(item => {
    cityGrid.append(createPlaceCard(item, "city"));
  });
}

/* عرض المعالم */

function renderLandmarks(items) {
  if (!landmarkGrid) return;

  landmarkGrid.replaceChildren();

  if (items.length === 0) {
    landmarkGrid.append(
      createElement("p", "empty-message", "لم نعثر على معلم بهذا الاسم.")
    );
    return;
  }

  items.forEach(item => {
    landmarkGrid.append(createPlaceCard(item, "landmark"));
  });
}

/* البحث */

function normalizeArabic(value) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي");
}

if (citySearch) {
  citySearch.addEventListener("input", () => {
    const query = normalizeArabic(citySearch.value);

    const results = governorates.filter(item =>
      normalizeArabic(item.join(" ")).includes(query)
    );

    renderGovernorates(results);
  });
}

if (landmarkSearch) {
  landmarkSearch.addEventListener("input", () => {
    const query = normalizeArabic(landmarkSearch.value);

    const results = landmarks.filter(item =>
      normalizeArabic(item.join(" ")).includes(query)
    );

    renderLandmarks(results);
  });
}

/* حاسبة الميزانية */

const calculateButton = document.getElementById("calculateBudget");
const budgetResult = document.getElementById("budgetResult");

if (calculateButton && budgetResult) {
  calculateButton.addEventListener("click", () => {
    const days = Number(document.getElementById("tripDays")?.value);
    const dailyCost = Number(document.getElementById("dailyCost")?.value);
    const travellers = Number(document.getElementById("travellers")?.value);

    if (
      !Number.isSafeInteger(days) ||
      !Number.isSafeInteger(travellers) ||
      !Number.isFinite(dailyCost) ||
      days < 1 || days > 365 ||
      travellers < 1 || travellers > 100 ||
      dailyCost < 0 || dailyCost > 100000000
    ) {
      budgetResult.textContent = "يرجى إدخال أرقام صحيحة ضمن الحدود الموضحة.";
      return;
    }

    const total = days * dailyCost * travellers;

    budgetResult.textContent =
      "الميزانية التقديرية: " +
      total.toLocaleString("en-US") +
      " دينار عراقي";

  });
}

/* قائمة الهاتف */

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.setAttribute("aria-expanded", "false");

  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

/* تشغيل الموقع */

renderGovernorates(governorates);
renderLandmarks(landmarks);

console.info("DAL | دليل العراق جاهز للعمل.");

