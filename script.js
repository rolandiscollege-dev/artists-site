/* ============================================================
   DATA: TRANSLATIONS
   ============================================================ */
const translations = {
  en: {
    logo: "FORM & VOID",
    nav_artists: "Artists",
    nav_about: "About",
    nav_contact: "Contact",
    hero_label: "Contemporary Art",
    hero_line1: "Vision",
    hero_line2: "Beyond",
    hero_line3: "Boundaries",
    hero_desc: "Exploring the minds and masterworks of artists who redefine the visual language of our time.",
    hero_cta: "Discover Artists",
    hero_img_caption: "Installation View, 2023",
    stat_label: "Featured Artists",
    section_artists: "Featured Artists",
    section_about: "About",
    about_p1: "Form & Void is a curated digital space dedicated to contemporary visual artists whose work challenges perception, disrupts convention, and opens dialogue between art and its audience.",
    about_p2: "We believe that great art is not merely observed -- it is experienced. Each artist featured here represents a distinct universe of thought, materiality, and meaning.",
    section_contact: "Contact",
    contact_desc: "For inquiries, collaborations, or submissions.",
    quote_text: "Art is not what you see, but what you make others see.",
    quote_author: "-- Edgar Degas",
    footer_copy: "© 2024 All rights reserved.",
    read_more: "Read More",
  },
  ka: {
    logo: "ფორმა და სიცარიელე",
    nav_artists: "მხატვრები",
    nav_about: "ჩვენ შესახებ",
    nav_contact: "კონტაქტი",
    hero_label: "თანამედროვე ხელოვნება",
    hero_line1: "ხედვა",
    hero_line2: "საზღვრებს",
    hero_line3: "მიღმა",
    hero_desc: "ვიკვლევთ იმ მხატვრების გონებასა და შედევრებს, რომლებიც გარდაქმნიან ჩვენი დროის ვიზუალურ ენას.",
    hero_cta: "მხატვრების აღმოჩენა",
    hero_img_caption: "ინსტალაციის ხედი, 2023",
    stat_label: "გამორჩეული მხატვარი",
    section_artists: "გამორჩეული მხატვრები",
    section_about: "ჩვენ შესახებ",
    about_p1: "Form & Void არის კურირებული ციფრული სივრცე, რომელიც ეძღვნება თანამედროვე ვიზუალური ხელოვნების შემქმნელებს, რომელთა ნამუშევრები ეჭვქვეშ აყენებს ჩვეულ აღქმებს.",
    about_p2: "ჩვენ გვწამს, რომ დიდი ხელოვნება მხოლოდ სანახავი არ არის -- ის განცდაა. თითოეული მხატვარი წარმოადგენს ფიქრის, მატერიის და მნიშვნელობის განსაკუთრებულ სამყაროს.",
    section_contact: "კონტაქტი",
    contact_desc: "შეკითხვებისთვის, თანამშრომლობისთვის ან წარდგენებისთვის.",
    quote_text: "ხელოვნება არ არის ის, რასაც შენ ხედავ, არამედ ის, რასაც სხვებს ხედვინებ.",
    quote_author: "-- ედგარ დეგა",
    footer_copy: "© 2024 ყველა უფლება დაცულია.",
    read_more: "სრულად",
  }
};

/* ============================================================
   DATA: ARTISTS
   ============================================================ */
const artists = [
  {
    id: "01",
    name: "Yayoi Kusama",
    origin: { en: "Japan · b. 1929", ka: "იაპონია · დ. 1929" },
    tags: {
      en: ["Infinity Rooms", "Polka Dots", "Installation", "Painting"],
      ka: ["უსასრულობის ოთახები", "წერტილები", "ინსტალაცია", "ფერწერა"]
    },
    excerpt: {
      en: "Kusama's radical, obsessive visions transformed dots and mirrors into windows onto infinity -- making her one of the most beloved artists alive.",
      ka: "კუსამას ობსესიური ხედვა -- წერტილები და სარკეები -- გარდაქმნის სამყაროს უსასრულობის ფანჯრებად. ის ერთ-ერთი ყველაზე საყვარელი ცოცხალი მხატვარია."
    },
    bio: {
      en: "Yayoi Kusama is a Japanese contemporary artist known for her obsessive use of dots, nets, and repetitive forms across painting, collage, sculpture, and installation. Her immersive Infinity Mirror Rooms became some of the most visited artworks of the 21st century. Kusama has lived voluntarily in a psychiatric institution since 1977, where she continues to work prolifically.",
      ka: "იაიოი კუსამა იაპონელი თანამედროვე მხატვარია, ცნობილი წერტილებისა და ბადეების ობსესიური გამოყენებით ფერწერაში, კოლაჟში, ქანდაკებასა და ინსტალაციაში. მისი უსასრულობის სარკის ოთახები 21-ე საუკუნის ერთ-ერთ ყველაზე მეტად მონახულებულ ნამუშევრად იქცა. 1977 წლიდან კუსამა ნებაყოფლობით ცხოვრობს ფსიქიატრიულ კლინიკაში."
    },
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    imageAlt: "Yayoi Kusama inspired installation"
  },
  {
    id: "02",
    name: "Banksy",
    origin: { en: "United Kingdom · b. ~1973", ka: "დიდი ბრიტანეთი · დ. ~1973" },
    tags: {
      en: ["Street Art", "Stencil", "Political Satire", "Anonymity"],
      ka: ["ქუჩის ხელოვნება", "სტენსილი", "პოლიტიკური სატირა", "ანონიმურობა"]
    },
    excerpt: {
      en: "The world's most famous anonymous artist turns city walls into canvases of political dissent -- his identity remains one of art's greatest mysteries.",
      ka: "მსოფლიოს ყველაზე ცნობილი ანონიმური მხატვარი ქალაქის კედლებს პოლიტიკური პროტესტის ტილოებად აქცევს."
    },
    bio: {
      en: "Banksy is an anonymous England-based street artist, political activist, and film director whose satirical art combines dark humour with graffiti executed in a distinctive stencilling technique. His works of political and social commentary have appeared on streets, walls, and bridges throughout the world -- in London, New York, Palestine, and New Orleans. He has never appeared in public in a verifiable identity.",
      ka: "ბანქსი ინგლისელი ანონიმური ქუჩის მხატვარი, პოლიტიკური აქტივისტი და კინორეჟისორია. მისი სატირული ნამუშევრები მუქ იუმორს სტენსილ-ტექნიკასთან აერთიანებს. ნამუშევრები გამოჩნდა ლონდონში, ნიუ-იორქში, პალესტინასა და ნიუ-ორლეანში. ის არასოდეს გამხდარა საჯაროდ ვერიფიცირებადი ვინაობით."
    },
    image: "https://images.unsplash.com/photo-1533929736458-ca588d08c8be?w=600&q=80",
    imageAlt: "Urban street art wall"
  },
  {
    id: "03",
    name: "Olafur Eliasson",
    origin: { en: "Denmark/Iceland · b. 1967", ka: "დანია/ისლანდია · დ. 1967" },
    tags: {
      en: ["Installation", "Light", "Nature", "Architecture"],
      ka: ["ინსტალაცია", "სინათლე", "ბუნება", "არქიტექტურა"]
    },
    excerpt: {
      en: "Eliasson engineers awe -- filling museums with artificial suns, fog, and glacial water to collapse the boundary between nature and architecture.",
      ka: "ელიასონი ხელოვნურ მზეს, ნისლს და მყინვარის წყალს იყენებს ბუნებასა და არქიტექტურას შორის საზღვრის გასაქარწყლებლად."
    },
    bio: {
      en: "Olafur Eliasson is a Danish-Icelandic artist known for large-scale installation art employing elemental materials such as light, water, and air temperature. In 2003 he installed The Weather Project in Tate Modern's Turbine Hall, which became one of the most talked-about art events of its era. He also founded Little Sun to bring solar energy to communities worldwide.",
      ka: "ოლაფურ ელიასონი დანიელ-ისლანდიელი მხატვარია, ცნობილი მასშტაბური ინსტალაციებით -- სინათლე, წყალი, ჰაერი. 2003 წელს Tate Modern-ში ამინდის პროექტი დაამონტაჟა, რომელიც ეპოქის ერთ-ერთ ყველაზე განხილვად სამხატვრო მოვლენად იქცა. ის ასევე Little Sun-ის დამფუძნებელია."
    },
    image: "https://images.unsplash.com/photo-1518998053901-5348d3961a04?w=600&q=80",
    imageAlt: "Light installation art"
  },
  {
    id: "04",
    name: "Jeff Koons",
    origin: { en: "United States · b. 1955", ka: "შეერთებული შტატები · დ. 1955" },
    tags: {
      en: ["Sculpture", "Pop Art", "Kitsch", "Conceptual"],
      ka: ["ქანდაკება", "პოპ-არტი", "კიჩი", "კონცეპტუალიზმი"]
    },
    excerpt: {
      en: "Koons elevated kitsch to high art -- his balloon animals and stainless steel sculptures spark endless debate about value, authenticity, and desire.",
      ka: "კუნსმა კიჩი მაღალ ხელოვნებად აქცია -- მის ბუშტის ცხოველებს ღირებულებისა და ავთენტურობის შესახებ მუდმივი დებატი მოსდევს."
    },
    bio: {
      en: "Jeff Koons is an American artist recognised for his work dealing with popular culture and his sculptures of everyday objects, including balloon animals in stainless steel with mirror-finish surfaces. Rabbit (1986) sold for $91.1 million in 2019, making it the most expensive work sold by a living artist at the time. Koons draws deeply from advertising, consumer culture, and the boundary between high and low art.",
      ka: "ჯეფ კუნსი ამერიკელი მხატვარია, ცნობილი პოპულარული კულტურისა და ყოველდღიური ობიექტების გამოსახვით. კურდღელი (1986) 2019 წელს 91,1 მილიონ დოლარად გაიყიდა -- ცოცხალი მხატვრის ნამუშევრის ისტორიული რეკორდი. კუნსი შთაგონებას რეკლამიდან და სამომხმარებლო კულტურიდან იღებს."
    },
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600&q=80",
    imageAlt: "Reflective sculpture art"
  }
];

/* ============================================================
   MAIN — everything runs after DOM is fully loaded
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {

  /* ---- STATE ---- */
  let currentLang  = "en";
  let currentTheme = "light";

  /* ---- REFS ---- */
  const langToggle   = document.getElementById("langToggle");
  const langLabel    = langToggle.querySelector(".lang-label");
  const themeToggle  = document.getElementById("themeToggle");
  const menuToggleEl = document.getElementById("menuToggle");
  const mobileNavEl  = document.getElementById("mobileNav");
  const artistsGrid  = document.getElementById("artistsGrid");
  const overlay      = document.getElementById("modalOverlay");
  const modalContent = document.getElementById("modalContent");
  const modalClose   = document.getElementById("modalClose");

  /* ==========================================================
     LANGUAGE
     ========================================================== */
  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.setAttribute("data-lang", lang);

    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      if (translations[lang][key] !== undefined) {
        el.textContent = translations[lang][key];
      }
    });

    langLabel.textContent = lang === "en" ? "GE" : "EN";
    renderArtists();
  }

  langToggle.addEventListener("click", () => {
    applyLanguage(currentLang === "en" ? "ka" : "en");
  });

  /* ==========================================================
     THEME
     ========================================================== */
  function applyTheme(theme) {
    currentTheme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }

  themeToggle.addEventListener("click", () => {
    applyTheme(currentTheme === "light" ? "dark" : "light");
  });

  const savedTheme = localStorage.getItem("theme");
  if (savedTheme) applyTheme(savedTheme);

  /* ==========================================================
     MOBILE MENU
     ========================================================== */
  menuToggleEl.addEventListener("click", () => {
    const isOpen = mobileNavEl.classList.toggle("open");
    menuToggleEl.setAttribute("aria-expanded", String(isOpen));
  });

  mobileNavEl.querySelectorAll("a").forEach(a =>
    a.addEventListener("click", () => {
      mobileNavEl.classList.remove("open");
      menuToggleEl.setAttribute("aria-expanded", "false");
    })
  );

  /* ==========================================================
     RENDER ARTIST CARDS
     ========================================================== */
  function renderArtists() {
    artistsGrid.innerHTML = "";

    artists.forEach((artist, index) => {
      const card = document.createElement("article");
      card.className = "artist-card reveal";
      card.setAttribute("role", "button");
      card.setAttribute("tabindex", "0");

      card.innerHTML = `
        <div class="card-img">
          <img src="${artist.image}" alt="${artist.imageAlt}" loading="lazy" />
        </div>
        <div class="card-body">
          <div class="card-num">${artist.id}</div>
          <h3 class="card-name">${artist.name}</h3>
          <div class="card-origin">${artist.origin[currentLang]}</div>
          <p class="card-excerpt">${artist.excerpt[currentLang]}</p>
          <span class="card-more">
            ${translations[currentLang].read_more}
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <line x1="5" y1="12" x2="19" y2="12"/>
              <polyline points="12 5 19 12 12 19"/>
            </svg>
          </span>
        </div>
      `;

      card.addEventListener("click", () => openModal(index));
      card.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") openModal(index);
      });

      artistsGrid.appendChild(card);
      setTimeout(() => card.classList.add("visible"), index * 90);
    });

    observeReveal();
  }

  /* ==========================================================
     MODAL
     ========================================================== */
  function openModal(index) {
    const a = artists[index];
    const tagsHTML = a.tags[currentLang].map(t => `<span class="tag">${t}</span>`).join("");

    modalContent.innerHTML = `
      <div class="modal-img">
        <img src="${a.image}" alt="${a.imageAlt}" />
      </div>
      <div class="modal-text">
        <div class="modal-num">${a.id}</div>
        <h2 class="modal-name">${a.name}</h2>
        <div class="modal-origin">${a.origin[currentLang]}</div>
        <p class="modal-bio">${a.bio[currentLang]}</p>
        <div class="modal-tags">${tagsHTML}</div>
      </div>
    `;

    overlay.classList.add("open");
    document.body.style.overflow = "hidden";
    modalClose.focus();
  }

  function closeModal() {
    overlay.classList.remove("open");
    document.body.style.overflow = "";
  }

  modalClose.addEventListener("click", closeModal);
  overlay.addEventListener("click", e => { if (e.target === overlay) closeModal(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

  /* ==========================================================
     SCROLL REVEAL
     ========================================================== */
  function observeReveal() {
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll(".reveal:not(.visible)").forEach(el => io.observe(el));
  }

  function initRevealElements() {
    [".section-header", ".about-text", ".about-visual", "blockquote", ".contact-inner"]
      .forEach(sel => document.querySelectorAll(sel)
        .forEach(el => el.classList.add("reveal")));
    observeReveal();
  }

  /* ==========================================================
     INIT
     ========================================================== */
  renderArtists();
  initRevealElements();

});
