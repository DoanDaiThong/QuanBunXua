const { assetPath, categories, branches, products } = window.XUA_DATA;

const app = document.getElementById("app");
const money = (value) => value.toLocaleString("vi-VN") + "đ";
const image = (fileName) => assetPath + fileName;

function productCard(product) {
  return `
    <article class="product-card" data-go="#product/${product.id}">
      <img src="${image(product.image)}" alt="${product.name}">
      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <span class="price">${money(product.price)}</span>
      </div>
    </article>`;
}

function categoryCard(id, category) {
  return `
    <a class="category-card" href="#category/${id}">
      <img src="${image(category.image)}" alt="${category.title}">
      <div class="category-info">
        <h3>${category.title}</h3>
        <p>${category.intro}</p>
        <span class="text-link">KHÁM PHÁ DANH MỤC →</span>
      </div>
    </a>`;
}

function pageTop(title, parentLabel = "") {
  return `
    <div class="wrap page-intro">
      <div class="crumb"><a href="#home">Trang chủ</a>${parentLabel ? " / " + parentLabel : ""}</div>
      <h1>${title}</h1>
    </div>`;
}

function homePage() {
  const featuredIds = ["bun-dau-nho", "bun-dau-dac-biet", "bun-cha-ha-noi"];
  const featured = products.filter((product) =>
    featuredIds.includes(product.id),
  );

  return `
    <div class="wrap hero">
      <section class="hero-grid">
        <div class="hero-copy">
          <span class="eyebrow">HƯƠNG VỊ HÀ NỘI • GIỮ TRỌN NÉT XƯA</span>
          <h1>Xưa – Thơm ngon,<br>chuẩn vị.</h1>
          <p>Thưởng thức bún đậu mắm tôm và bún chả Hà Nội với những món ăn thân quen, đậm đà hương vị.</p>
          <a class="cta" href="#menu">KHÁM PHÁ THỰC ĐƠN&nbsp; →</a>
        </div>
        <div class="hero-photo"><img src="${image("storefront.jpeg")}" alt="Mặt tiền quán Xưa"></div>
      </section>
    </div>

    <div class="wrap section">
      <div class="section-head">
        <div><span class="kicker">THỰC ĐƠN XƯA</span><h2>Khám phá theo danh mục</h2></div>
        <a class="text-link" href="#menu">XEM TẤT CẢ →</a>
      </div>
      <div class="category-grid">${Object.entries(categories)
        .map(([id, category]) => categoryCard(id, category))
        .join("")}</div>
    </div>

    <section class="feature-band">
      <div class="wrap feature-grid">
        <img src="${image("bun-dau-platter.webp")}" alt="Mẹt bún đậu Xưa">
        <div>
          <span class="kicker">MÓN ĐƯỢC YÊU THÍCH</span>
          <h2>Một mẹt đủ đầy,<br>trọn vị thân quen</h2>
          <p>Bún, đậu rán, rau thơm cùng các món ăn kèm tạo nên hương vị đặc trưng của bún đậu mắm tôm.</p>
          <a class="cta" href="#category/main">XEM MÓN CHÍNH</a>
        </div>
      </div>
    </section>

    <div class="wrap section">
      <div class="section-head"><div><span class="kicker">GỢI Ý TỪ XƯA</span><h2>Món ăn nổi bật</h2></div></div>
      <div class="product-grid">${featured.map(productCard).join("")}</div>
    </div>`;
}

function menuPage() {
  return `
    ${pageTop("Thực đơn Xưa", "Thực đơn")}
    <div class="wrap section">
      <p class="sub">Chọn danh mục để khám phá các món ăn và thức uống.</p>
      <div class="category-grid">${Object.entries(categories)
        .map(([id, category]) => categoryCard(id, category))
        .join("")}</div>
    </div>
    <div class="wrap section">
      <span class="kicker">MENU TẠI QUÁN</span>
      <h2>Thực đơn tham khảo</h2>
      <p class="sub">Ảnh menu gốc do quán cung cấp.</p>
      <div class="menu-photo">
        <img src="${image("menu-food.jpeg")}" alt="Menu món ăn Xưa">
        <img src="${image("menu-drinks.jpeg")}" alt="Menu nước uống Xưa">
      </div>
    </div>`;
}

function categoryPage(categoryId) {
  const category = categories[categoryId];
  if (!category) return homePage();

  const list = products.filter((product) => product.category === categoryId);
  const chips = Object.entries(categories)
    .map(
      ([id, item]) =>
        `<a class="chip ${id === categoryId ? "active" : ""}" href="#category/${id}">${item.title}</a>`,
    )
    .join("");

  return `
    ${pageTop(category.title, `<a href="#menu">Món ăn</a> / ${category.title}`)}
    <div class="wrap section">
      <p class="sub">${category.intro}</p>
      <div class="toolbar">
        <div class="filters">${chips}</div>
        <span class="sub">${list.length} món</span>
      </div>
      <div class="product-grid">${list.map(productCard).join("")}</div>
    </div>`;
}

function productPage(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) return homePage();

  const category = categories[product.category];
  return `
    ${pageTop(product.name, `<a href="#menu">Món ăn</a> / <a href="#category/${product.category}">${category.title}</a>`)}
    <div class="wrap detail">
      <div class="detail-image"><img src="${image(product.image)}" alt="${product.name}"></div>
      <div class="detail-copy">
        <a class="back" href="#category/${product.category}">← QUAY LẠI ${category.title.toUpperCase()}</a>
        <span class="kicker">XƯA • MÓN NGON MỖI NGÀY</span>
        <h1>${product.name}</h1>
        <div class="detail-price">${money(product.price)}</div>
        <p>${product.description}</p>
        <div class="detail-note">Hình ảnh mang tính minh họa từ ảnh thực tế quán cung cấp. Thành phần và khẩu phần có thể được quán điều chỉnh theo thực tế.</div>
        <a class="cta" href="#menu">TIẾP TỤC KHÁM PHÁ</a>
      </div>
    </div>`;
}

function aboutPage() {
  return `
    ${pageTop("Câu chuyện của Xưa", "Giới thiệu")}
    <p class="wrap sub">Bún đậu mắm tôm – Bún chả Hà Nội</p>
    <div class="wrap section about-grid">
      <img src="${image("storefront.jpeg")}" alt="Không gian bên ngoài quán Xưa">
      <div>
        <span class="kicker">THƠM NGON – CHUẨN VỊ</span>
        <h2>Hương vị thân quen trong không gian gần gũi</h2>
        <p>Xưa mang đến những món ăn quen thuộc như bún đậu mắm tôm, bún chả Hà Nội cùng các món ăn kèm và thức uống. Website giới thiệu thực đơn, hình ảnh và thông tin quán để khách hàng dễ dàng khám phá.</p>
      </div>
    </div>
    <div class="wrap section">
      <span class="kicker">HÌNH ẢNH TẠI QUÁN</span>
      <h2>Một góc Xưa</h2>
      <div class="menu-photo">
        <img src="${image("food-collage.webp")}" alt="Các món ăn tại Xưa">
        <img src="${image("bun-dau-platter.webp")}" alt="Mẹt bún đậu">
      </div>
    </div>`;
}

function contactPage() {
  const branchCards = branches
    .map(
      (branch) => `
    <div class="branch"><strong>${branch.name}</strong>${branch.address}</div>
  `,
    )
    .join("");

  return `
    ${pageTop("Ghé Xưa thưởng thức nhé!", "Liên hệ")}
    <p class="wrap sub">Thông tin địa chỉ được ghi nhận từ menu quán cung cấp.</p>
    <div class="wrap section">
      <div class="branches">${branchCards}</div>
      <div class="detail-note">
        Điện thoại liên hệ: 0359938570.<br>
        <a href="${window.XUA_DATA.contact.facebookUrl}" target="_blank" rel="noopener noreferrer">Facebook Xưa</a><br>
        <a href="mailto:${window.XUA_DATA.contact.email}">${window.XUA_DATA.contact.email}</a>
      </div>
      <img src="${image("storefront.jpeg")}" alt="Mặt tiền quán Xưa" style="width:100%;max-height:390px;object-fit:cover;border-radius:18px;margin-top:12px">
    </div>`;
}

function render() {
  const hash = location.hash || "#home";
  const [route, argument] = hash.slice(1).split("/");

  const pages = {
    home: homePage,
    menu: menuPage,
    category: () => categoryPage(argument),
    product: () => productPage(argument),
    about: aboutPage,
    contact: contactPage,
  };

  app.innerHTML = (pages[route] || homePage)();

  document.querySelectorAll(".links a").forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === "#" + route);
  });

  document.getElementById("navLinks").classList.remove("open");
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", render);

document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("open");
});

document.getElementById("searchBox").addEventListener("keydown", (event) => {
  if (event.key !== "Enter") return;

  const query = event.target.value.toLowerCase().trim();
  const product = products.find((item) =>
    item.name.toLowerCase().includes(query),
  );
  location.hash = product ? "#product/" + product.id : "#menu";
});

document.addEventListener("click", (event) => {
  const card = event.target.closest("[data-go]");
  if (card) location.hash = card.dataset.go;
});

render();
