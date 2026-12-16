const PRODUCTS = [
    // --- ЯЧЕЙКА 01: Face Architect ---
    {
        code: "Face Architect",
        title: "Face Architect — Інноваційний антивіковий догляд",
        description: "Відновлення молодості та чіткого контуру обличчя.",
        image: "images/face-architect.webp",
        orderUrl: "https://mihi.care/multiple/customer-purchase/d84cd0c92de7ddeb88b562617f9715b4b44d6934ba21b316946233497e1e4782?referral_code=100001",
        orderText: "Замовити",
        detailsUrl: "https://mihi.care/ua/face-architect?referral_code=100001",
        detailsText: "Дізнатися більше"
    },
    // --- ЯЧЕЙКА 02: Skin Renew ---
    {
        code: "Skin Renew",
        title: "Skin Renew",
        description: "Глибоке очищення, відлущування та оновлення шкіри. Покращує її текстуру та колір шкіри, зменшує видимість пор та прояв вікових змін.",
        image: "images/skin_renew.jpg",
        orderUrl: "https://mihi.care/multiple/customer-purchase/8bee5108d608bd09a58f0783907551e9ea1f4ae3810c3ab75c9e8708c12680fd?referral_code=100001",
        orderText: "Замовити",
        detailsUrl: "https://mihi.care/renew?referral_code=100001",
        detailsText: "Дізнатися більше"
    },

    // --- ЯЧЕЙКА 03: Matrix ---
    {
        code: "Matrix",
        title: "Matrix",
        description: "4 крока для комплексного догляду",
        image: "images/matrix.jpg",
        orderUrl: "https://mihi.care/multiple/customer-purchase/db00c571934eee31bf3b6370a11b8864f1b80ec052959c87b7d9441e2c511e8c?referral_code=100001",
        orderText: "Замовити",
        detailsUrl: "https://mihi.care/ua/peptide-matrix?referral_code=100001",
        detailsText: "Дізнатися більше"
    },

    // --- ЯЧЕЙКА 04: Collagen Essence ---
    {
        code: "Арт. 100244",
        title: "Collagen Essence",
        description: "Рідкий морський колаген + 12 вітамінів",
        image: "images/collagen_essence.jpg",
        orderUrl: "https://mihi.care/multiple/customer-purchase/c1fb284196fba06cf7f2a3e2959f2213b7d586f522dcbec9473be0a35b9f70fa?referral_code=100001",
        orderText: "Замовити",
        detailsUrl: "https://mihi.care/ua/p-2909-100244?referral_code=100001&fbclid=IwY2xjawWA07pleHRuA2FlbQIxMABwZG9mAWJyaWQRMVpGemp4S09yMkdBa2liMGhzcnRjBmFwcF9pZBAyMjIwMzkxNzg4MjAwODkyAAEfnY3Ix5o0J45RL8Rep2TkJ_HuJWqK7OdL_MyPsL8xURBxagG0GwVLdnzMOkE_aem_F7XEjUydqdQeEqiiuWVtuA",
        detailsText: "Дізнатися більше"
    },

    // --- ЯЧЕЙКА 05: Aragon&Bordeaux ---
    {
        code: "Aragon&Bordeaux",
        title: "Aragon&Bordeaux",
        description: "Нова колекція ароматів Voyage Collection від mihi",
        image: "images/aragon&bordeaux.jpg",
        orderUrl: "https://mihi.care/multiple/customer-purchase/338c3047773c35e018850064cb9f30c7d1406b1c7ab26537606b461be3729585?referral_code=100001",
        orderText: "Замовити для нього (Aragon)",
        detailsUrl: "https://mihi.care/multiple/customer-purchase/a6583ed08c7a541a3bfd96c6f7ef7fd1e4f386b0ad3575a317edac0b2fb8c2ce?referral_code=100001",
        detailsText: "Замовити для неї (Bordeaux)"
    },

    // --- ЯЧЕЙКА 06: Retinol_Plant ---
    {
        code: "210444",
        title: "Retinol Plant",
        description: "Набір з шести продуктів",
        image: "images/retinol_plant.jpg",
        orderUrl: "https://mihi.care/multiple/customer-purchase/034f27ad772530036e9ec73cee2f7d1087d0dd00861699564ea47074a9efaaa4?referral_code=100001",
        orderText: "Замовити",
        detailsUrl: "https://mihi.care/ua/retinol-plant?referral_code=100001",
        detailsText: "Дізнатися більше"
    },

    // --- ЯЧЕЙКА 07: Just_for_man ---
    {
        code: "210613",
        title: "Just for man",
        description: "Догляд, що підкреслює чоловічий характер",
        image: "images/just_for_man.jpg",
        orderUrl: "https://mihi.care/multiple/customer-purchase/e7ac61d3c089cead8159a43a9520295f2b7f627729e4b6f9b8368683ddb26dc5?referral_code=100001",
        orderText: "Замовити",
        detailsUrl: "https://mihi.care/ua/p-2904-210613/man?referral_code=100001",
        detailsText: "Дізнатися більше"
    },

    // --- ЯЧЕЙКА 08: Weight Control 1 ---
    {
        code: "1-й крок",
        title: "Програма Weight Control",
        description: "Комплексний підхід до контролю ваги",
        image: "images/1th krok.jpg",
        orderUrl: "https://mihi.care/multiple/customer-purchase/f958d3633704e46d767c43b4214dbe8939f985074a13899732745020d15d6fcf?referral_code=100001",
        orderText: "Замовити перший крок",
        detailsUrl: "https://mihi.care/ua/weight-control?referral_code=100001",
        detailsText: "Дізнатися більше про програму"
    },

    // --- ЯЧЕЙКА 09: Weight Control 2-3 ---
    {
        code: "2-й та 3-й-крок",
        title: "Програма Weight Control",
        description: "Комплексний підхід до контролю ваги",
        image: "images/2-3 krok.jpg",
        orderUrl: "https://mihi.care/multiple/customer-purchase/806bf3f91e2d6cb97b4b958ce7858d3d29eec34a7c2ed595318c0c6c2fd03f01?referral_code=100001",
        orderText: "Замовити другий крок",
        detailsUrl: "https://mihi.care/multiple/customer-purchase/dca8165cb6823bd8c5fb0b9c4c0ae35d9fa1f32e3220cbb6d015e7b192f79c7c?referral_code=100001",
        detailsText: "Замовити третій крок"
    },

    // --- ЯЧЕЙКА 10: Make Up ---
    {
        code: "210612",
        title: "Make Up",
        description: "Ідея подарунка собі або тій, кого хочеш порадувати",
        image: "images/make_up.jpg",
        orderUrl: "https://mihi.care/multiple/customer-purchase/88b380141b2c20ee73988aff74a6be5c797363abc62d465b08b84bcd9f73d6e9?referral_code=100001",
        orderText: "Замовити",
        detailsUrl: "https://mihi.care/ua/p-2905-210612/sets?referral_code=100001",
        detailsText: "Дізнатися більше"
    },

    // --- ЯЧЕЙКА 11: Hair Code ---
    {
        code: "Hair Code",
        title: "Hair Code",
        description: "Кондиціонуючий шампунь «2 в 1» для кучерявого волосся + Спрей для ідеальних локонів",
        image: "images/hair_code.jpg",
        orderUrl: "https://mihi.care/multiple/customer-purchase/fcac4c27592c6245159bcac0a6212b093d37ce61fe950d3af226a06046884081?referral_code=100001",
        orderText: "Замовити",
        detailsUrl: "https://mihi.care/ua/p-2866-031701/hair?referral_code=100001",
        detailsText: "Дізнатися більше"
    },

    // --- ЯЧЕЙКА 12: Body Correct ---
    {
        code: "Body Correct",
        title: "Body Correct",
        description: "Чотири засоби - один BODY CORRECT. Перетвори звичайний догляд на улюблений SPA-ритуал!",
        image: "images/body_correct.jpg",
        orderUrl: "https://mihi.care/multiple/customer-purchase/5244896aaab56d660692231aa15dcdec020d795a949b0229271a493e8a348303?referral_code=100001",
        orderText: "Замовити",
        detailsUrl: "https://mihi.care/ua/skin-sculpt?referral_code=100001",
        detailsText: "Дізнатися більше"
    },

    // --- ЯЧЕЙКА 13: Sleep Complex Hot Chocolate ---
    {
        code: "100237",
        title: "Sleep Complex Hot Chocolate",
        description: "Твій новий улюблений ритуал перед сном. Шоколад, який хочеться повторити!",
        image: "images/sleep_complex_hot_chocolate.jpg",
        orderUrl: "https://mihi.care/multiple/customer-purchase/ad00e8bf47131f1dfb0f8e187bd91d07a7bb73bf3ad493f02deb533645924c77?referral_code=100001",
        orderText: "Замовити",
        detailsUrl: "https://mihi.care/ua/p-2836-100237?referral_code=100001",
        detailsText: "Дізнатися більше"
    },

    // --- ЯЧЕЙКА 14: Perfume Galaxy ---
    {
        code: "040119",
        title: "Perfume Galaxy",
        description: "Perfume Galaxy, 50 ml. Аромат, про який запитають.",
        image: "images/galaxy.jpg",
        orderUrl: "https://mihi.care/multiple/customer-purchase/0463e1583790da9ccdd6f9550ce8667d756dad3e6d2e76cb511731375b38d4e9?referral_code=100001",
        orderText: "Замовити",
        detailsUrl: "https://mihi.care/ua/p-2835-040119/perfume?referral_code=100001",
        detailsText: "Дізнатися більше"
    },

    // --- ЗАГОТОВКИ ПОД БУДУЩИЕ ТОВАРЫ (ЯЧЕЙКИ 15–30) ---
    { code: "", title: "", description: "", image: "images/product-05.webp", orderUrl: "", orderText: "Замовити", detailsUrl: "", detailsText: "Дізнатися більше" },
    { code: "", title: "", description: "", image: "images/product-06.webp", orderUrl: "", orderText: "Замовити", detailsUrl: "", detailsText: "Дізнатися більше" },
    { code: "", title: "", description: "", image: "images/product-07.webp", orderUrl: "", orderText: "Замовити", detailsUrl: "", detailsText: "Дізнатися більше" },
    { code: "", title: "", description: "", image: "images/product-08.webp", orderUrl: "", orderText: "Замовити", detailsUrl: "", detailsText: "Дізнатися більше" },
    { code: "", title: "", description: "", image: "images/product-09.webp", orderUrl: "", orderText: "Замовити", detailsUrl: "", detailsText: "Дізнатися більше" },
    { code: "", title: "", description: "", image: "images/product-10.webp", orderUrl: "", orderText: "Замовити", detailsUrl: "", detailsText: "Дізнатися більше" },
    { code: "", title: "", description: "", image: "images/product-11.webp", orderUrl: "", orderText: "Замовити", detailsUrl: "", detailsText: "Дізнатися більше" },
    { code: "", title: "", description: "", image: "images/product-12.webp", orderUrl: "", orderText: "Замовити", detailsUrl: "", detailsText: "Дізнатися більше" },
    { code: "", title: "", description: "", image: "images/product-13.webp", orderUrl: "", orderText: "Замовити", detailsUrl: "", detailsText: "Дізнатися більше" },
    { code: "", title: "", description: "", image: "images/product-14.webp", orderUrl: "", orderText: "Замовити", detailsUrl: "", detailsText: "Дізнатися більше" },
    { code: "", title: "", description: "", image: "images/product-15.webp", orderUrl: "", orderText: "Замовити", detailsUrl: "", detailsText: "Дізнатися більше" },
    { code: "", title: "", description: "", image: "images/product-16.webp", orderUrl: "", orderText: "Замовити", detailsUrl: "", detailsText: "Дізнатися більше" },
    { code: "", title: "", description: "", image: "images/product-17.webp", orderUrl: "", orderText: "Замовити", detailsUrl: "", detailsText: "Дізнатися більше" },
    { code: "", title: "", description: "", image: "images/product-18.webp", orderUrl: "", orderText: "Замовити", detailsUrl: "", detailsText: "Дізнатися більше" },
    { code: "", title: "", description: "", image: "images/product-19.webp", orderUrl: "", orderText: "Замовити", detailsUrl: "", detailsText: "Дізнатися більше" },
    { code: "", title: "", description: "", image: "images/product-20.webp", orderUrl: "", orderText: "Замовити", detailsUrl: "", detailsText: "Дізнатися більше" },
    { code: "", title: "", description: "", image: "images/product-21.webp", orderUrl: "", orderText: "Замовити", detailsUrl: "", detailsText: "Дізнатися більше" },
    { code: "", title: "", description: "", image: "images/product-22.webp", orderUrl: "", orderText: "Замовити", detailsUrl: "", detailsText: "Дізнатися більше" },
    { code: "", title: "", description: "", image: "images/product-23.webp", orderUrl: "", orderText: "Замовити", detailsUrl: "", detailsText: "Дізнатися більше" },
    { code: "", title: "", description: "", image: "images/product-24.webp", orderUrl: "", orderText: "Замовити", detailsUrl: "", detailsText: "Дізнатися більше" },
    { code: "", title: "", description: "", image: "images/product-25.webp", orderUrl: "", orderText: "Замовити", detailsUrl: "", detailsText: "Дізнатися більше" },
    { code: "", title: "", description: "", image: "images/product-26.webp", orderUrl: "", orderText: "Замовити", detailsUrl: "", detailsText: "Дізнатися більше" },
    { code: "", title: "", description: "", image: "images/product-27.webp", orderUrl: "", orderText: "Замовити", detailsUrl: "", detailsText: "Дізнатися більше" },
    { code: "", title: "", description: "", image: "images/product-28.webp", orderUrl: "", orderText: "Замовити", detailsUrl: "", detailsText: "Дізнатися більше" },
    { code: "", title: "", description: "", image: "images/product-29.webp", orderUrl: "", orderText: "Замовити", detailsUrl: "", detailsText: "Дізнатися більше" },
    { code: "", title: "", description: "", image: "images/product-30.webp", orderUrl: "", orderText: "Замовити", detailsUrl: "", detailsText: "Дізнатися більше" }
];

// --- ЛОГИКА ОТРИСОВКИ И ПОИСКА ---
const grid = document.getElementById("productsGrid");
const searchInput = document.getElementById("searchInput");
const emptyMessage = document.getElementById("emptyMessage");

function renderProducts(filter = "") {
    const query = filter.trim().toLowerCase();
    grid.innerHTML = "";

    const activeProducts = PRODUCTS.filter(item => item.title.trim() !== "");
    const filtered = activeProducts.filter(item => {
        const haystack = `${item.code} ${item.title} ${item.description}`.toLowerCase();
        return haystack.includes(query);
    });

    emptyMessage.hidden = filtered.length > 0;

    filtered.forEach(item => {
        const card = document.createElement("article");
        card.className = "product-card";

        const imageHtml = item.image
            ? `<div class="product-image-wrap"><img src="${item.image}" alt="${item.title}" loading="lazy" onerror="this.parentElement.style.display='none'"></div>`
            : "";

        const codeHtml = item.code ? `<span class="product-code">${item.code}</span>` : "";

        const orderBtn = item.orderUrl
            ? `<a href="${item.orderUrl}" target="_blank" rel="noopener" class="btn btn-primary">${item.orderText || "Замовити"}</a>`
            : "";

        const detailsBtn = item.detailsUrl
            ? `<a href="${item.detailsUrl}" target="_blank" rel="noopener" class="btn btn-outline">${item.detailsText || "Дізнатися більше"}</a>`
            : "";

        card.innerHTML = `
      ${imageHtml}
      <div class="product-body">
        ${codeHtml}
        <h2 class="product-title">${item.title}</h2>
        <p class="product-desc">${item.description}</p>
        <div class="product-actions">
          ${orderBtn}
          ${detailsBtn}
        </div>
      </div>
    `;

        grid.appendChild(card);
    });
}

searchInput.addEventListener("input", (e) => renderProducts(e.target.value));
renderProducts();