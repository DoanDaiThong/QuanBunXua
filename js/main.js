const data = window.XUA_DATA;
const app = document.querySelector("#app");

const asset = (name) => data.assetPath + name;
const money = (value) => value.toLocaleString("vi-VN") + "đ";

const cards = (items) =>
  items
    .map(
      (item) => `
  <article class="product-card" data-go="#product/${item.id}">
    <img src="${asset(item.image)}" alt="${item.name}">
    <div class="product-info">
      <h3>${item.name}</h3>
      <p>${item.description}</p>
      <span class="price">${money(item.price)}</span>
    </div>
  </article>
`,
    )
    .join("");

const categoryCards = () =>
  Object.entries(data.categories)
    .map(
      ([id, item]) => `
  <a class="category-card" href="#category/${id}">
    <img src="${asset(item.image)}" alt="${item.title}">
    <div class="category-info">
      <h3>${item.title}</h3>
      <p>${item.intro}</p>
      <span class="text-link">KHÁM PHÁ DANH MỤC →</span>
    </div>
  </a>
`,
    )
    .join("");

const pageTitle = (title, parent) => `
  <div class="wrap page-intro">
    <div class="crumb"><a href="#home">Trang chủ</a> / ${parent}</div>
    <h1>${title}</h1>
  </div>`;

const pages = {
  home: () => `
    <div class="wrap hero"><section class="hero-grid">
      <div class="hero-copy">
        <span class="eyebrow">HƯƠNG VỊ HÀ NỘI • GIỮ TRỌN NÉT XƯA</span>
        <h1>Xưa – Thơm ngon,<br>chuẩn vị.</h1>
        <p>Thưởng thức bún đậu mắm tôm và bún chả Hà Nội với những món ăn thân quen, đậm đà hương vị.</p>
        <a class="cta" href="#menu">KHÁM PHÁ THỰC ĐƠN →</a>
      </div>
      <div class="hero-photo"><img src="${asset("storefront.jpeg")}" alt="Mặt tiền quán Xưa"></div>
    </section></div>

    <div class="wrap section">
      <div class="section-head"><div><span class="kicker">THỰC ĐƠN XƯA</span><h2>Khám phá theo danh mục</h2></div><a class="text-link" href="#menu">XEM TẤT CẢ →</a></div>
      <div class="category-grid">${categoryCards()}</div>
    </div>

    <section class="feature-band"><div class="wrap feature-grid">
      <img src="${asset("bun-dau-platter.webp")}" alt="Mẹt bún đậu Xưa">
      <div><span class="kicker">MÓN ĐƯỢC YÊU THÍCH</span><h2>Một mẹt đủ đầy,<br>trọn vị thân quen</h2><p>Bún, đậu rán, rau thơm cùng các món ăn kèm tạo nên hương vị đặc trưng của bún đậu mắm tôm.</p><a class="cta" href="#category/main">XEM MÓN CHÍNH</a></div>
    </div></section>

    <div class="wrap section">
      <div class="section-head"><div><span class="kicker">GỢI Ý TỪ XƯA</span><h2>Món ăn nổi bật</h2></div></div>
      <div class="product-grid">${cards(data.products.filter((item) => ["bun-dau-nho", "bun-dau-dac-biet", "bun-cha-ha-noi"].includes(item.id)))}</div>
    </div>`,

  menu: () => `
    ${pageTitle("Thực đơn Xưa", "Thực đơn")}
    <div class="wrap section"><p class="sub">Chọn danh mục để khám phá các món ăn và thức uống.</p><div class="category-grid">${categoryCards()}</div></div>
    <div class="wrap section"><span class="kicker">MENU TẠI QUÁN</span><h2>Thực đơn tham khảo</h2><p class="sub">Ảnh menu gốc do quán cung cấp.</p><div class="menu-photo"><img src="${asset("menu-food.jpeg")}" alt="Menu món ăn Xưa"><img src="${asset("menu-drinks.jpeg")}" alt="Menu nước uống Xưa"></div></div>`,

  category: (id) => {
    const category = data.categories[id];
    if (!category) return pages.home();
    const list = data.products.filter((item) => item.category === id);
    const chips = Object.entries(data.categories)
      .map(
        ([key, item]) =>
          `<a class="chip ${key === id ? "active" : ""}" href="#category/${key}">${item.title}</a>`,
      )
      .join("");
    return `${pageTitle(category.title, `<a href="#menu">Món ăn</a> / ${category.title}`)}<div class="wrap section"><p class="sub">${category.intro}</p><div class="toolbar"><div class="filters">${chips}</div><span class="sub">${list.length} món</span></div><div class="product-grid">${cards(list)}</div></div>`;
  },

  product: (id) => {
    const item = data.products.find((product) => product.id === id);
    if (!item) return pages.home();
    const category = data.categories[item.category];
    return `${pageTitle(item.name, `<a href="#menu">Món ăn</a> / <a href="#category/${item.category}">${category.title}</a>`)}<div class="wrap detail"><div class="detail-image"><img src="${asset(item.image)}" alt="${item.name}"></div><div class="detail-copy"><a class="back" href="#category/${item.category}">← QUAY LẠI ${category.title.toUpperCase()}</a><span class="kicker">XƯA • MÓN NGON MỖI NGÀY</span><h1>${item.name}</h1><div class="detail-price">${money(item.price)}</div><p>${item.description}</p><div class="detail-note">Hình ảnh mang tính minh họa. Thành phần và khẩu phần có thể thay đổi theo thực tế.</div><a class="cta" href="#menu">TIẾP TỤC KHÁM PHÁ</a></div></div>`;
  },

  about: () =>
    `${pageTitle("Câu chuyện của Xưa", "Giới thiệu")}<p class="wrap sub">Bún đậu mắm tôm – Bún chả Hà Nội</p><div class="wrap section about-grid"><img src="${asset("storefront.jpeg")}" alt="Không gian quán Xưa"><div><span class="kicker">THƠM NGON – CHUẨN VỊ</span><h2>Hương vị thân quen trong không gian gần gũi</h2><p>Xưa mang đến những món ăn quen thuộc như bún đậu mắm tôm, bún chả Hà Nội cùng các món ăn kèm và thức uống.</p></div></div><div class="wrap section"><span class="kicker">HÌNH ẢNH TẠI QUÁN</span><h2>Một góc Xưa</h2><div class="menu-photo"><img src="${asset("food-collage.webp")}" alt="Các món ăn tại Xưa"><img src="${asset("bun-dau-platter.webp")}" alt="Mẹt bún đậu"></div></div>`,

  contact: () =>
    `${pageTitle("Ghé Xưa thưởng thức nhé!", "Liên hệ")}<p class="wrap sub">Thông tin địa chỉ được ghi nhận từ menu quán cung cấp.</p><div class="wrap section"><div class="branches">${data.branches.map((branch) => `<div class="branch"><strong>${branch.name}</strong>${branch.address}</div>`).join("")}</div><div class="detail-note">Điện thoại liên hệ: 0359938570.<br><a href="${data.contact.facebookUrl}" target="_blank" rel="noopener noreferrer">Facebook Xưa</a><br><a href="mailto:${data.contact.email}">${data.contact.email}</a></div><img src="${asset("storefront.jpeg")}" alt="Mặt tiền quán Xưa" style="width:100%;max-height:390px;object-fit:cover;border-radius:18px;margin-top:12px"></div>`,
};

function render() {
  const [route, argument] = (location.hash || "#home").slice(1).split("/");
  app.innerHTML = (pages[route] || pages.home)(argument);
  document
    .querySelectorAll(".links a")
    .forEach((link) =>
      link.classList.toggle("active", link.hash === "#" + route),
    );
  document.querySelector("#navLinks").classList.remove("open");
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", render);
document
  .querySelector("#menuToggle")
  .addEventListener("click", () =>
    document.querySelector("#navLinks").classList.toggle("open"),
  );
document.querySelector("#searchBox").addEventListener("keydown", (event) => {
  if (event.key !== "Enter") return;
  const query = event.target.value.toLowerCase().trim();
  const item = data.products.find((product) =>
    product.name.toLowerCase().includes(query),
  );
  location.hash = item ? "#product/" + item.id : "#menu";
});
document.addEventListener("click", (event) => {
  const card = event.target.closest("[data-go]");
  if (card) location.hash = card.dataset.go;
});

render();
