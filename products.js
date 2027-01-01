const PRODUCTS = [
    // // --- ЯЧЕЙКА 01: Face Architect ---
    // {
    //     code: "Face Architect",
    //     title: "Face Architect — Інноваційний антивіковий догляд",
    //     description: "Відновлення молодості та чіткого контуру обличчя.",
    //     image: "images/face-architect.webp",
    //     orderUrl: "https://mihi.care/multiple/customer-purchase/11781ff7610a3d80351260abfa9b2f678ef5a44e93bc9cf52889d705fdc0c627?referral_code=100001",
    //     orderText: "Замовити",
    //     detailsUrl: "https://mihi.care/ua/face-architect?referral_code=100001",
    //     detailsText: "Дізнатися більше"
    // },
    // --- ЯЧЕЙКА 02: Skin Renew ---
    {
        code: "Skin Renew",
        title: "Skin Renew",
        description: "Глибоке очищення, відлущування та оновлення шкіри. Покращує її текстуру та колір шкіри, зменшує видимість пор та прояв вікових змін.",
        image: "images/skin_renew.jpg",
        orderUrl: "https://mihi.care/multiple/customer-purchase/3eba18fd8e736438db66ef6c0946dc3b4b71e2c8a8c9170e2c256eac32a69d49?referral_code=100001",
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
        orderUrl: "https://mihi.care/multiple/customer-purchase/d5d93d3bf9f98a0bea4fc505d25e0ffd4092e74d98af87de2d821868f4e2bf01?referral_code=100001",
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
        orderUrl: "https://mihi.care/multiple/customer-purchase/43742363da129fa7e68111ed6b79a6efc190f575953cfc2f2065f74ae2ec85ad?referral_code=100001",
        orderText: "Замовити",
        detailsUrl: "https://mihi.care/ua/p-2909-100244/health?referral_code=100001",
        detailsText: "Дізнатися більше"
    },

    // --- ЯЧЕЙКА 05: Aragon&Bordeaux ---
    {
        code: "Aragon&Bordeaux",
        title: "Aragon&Bordeaux",
        description: "Нова колекція ароматів Voyage Collection від mihi",
        image: "images/aragon&bordeaux.jpg",
        orderUrl: "https://mihi.care/multiple/customer-purchase/95f0500ebb3148aa369a06bf66aa4a27cc13e24f626ec0aa2e64d1db84756654?referral_code=100001",
        orderText: "Замовити для нього та неї (Aragon + Bordeaux)",
        detailsUrl: "https://mihi.care/multiple/customer-purchase/8504a75c330215ff3c162edab03f7da1c9032b10bc7f8cff8d0c6d74cdef43e0?referral_code=100001",
        detailsText: "Замовити для неї (Bordeaux)"
    },

    // --- ЯЧЕЙКА 06: Retinol_Plant ---
    {
        code: "210444",
        title: "Retinol Plant",
        description: "Набір з шести продуктів",
        image: "images/retinol_plant.jpg",
        orderUrl: "https://mihi.care/multiple/customer-purchase/c8d06318163162c47a6d5373bf2ff44c94acf00465464404ca114d9b31ff59e1?referral_code=100001",
        orderText: "Замовити",
        detailsUrl: "https://mihi.care/ua/p-2050-210444/sets?referral_code=100001",
        detailsText: "Дізнатися більше"
    },

    // // --- ЯЧЕЙКА 07: Just_for_man ---
    // {
    //     code: "210613",
    //     title: "Just for man",
    //     description: "Догляд, що підкреслює чоловічий характер",
    //     image: "images/just_for_man.jpg",
    //     orderUrl: "https://mihi.care/multiple/customer-purchase/e7ac61d3c089cead8159a43a9520295f2b7f627729e4b6f9b8368683ddb26dc5?referral_code=100001",
    //     orderText: "Замовити",
    //     detailsUrl: "https://mihi.care/ua/p-2904-210613/man?referral_code=100001",
    //     detailsText: "Дізнатися більше"
    // },

    // --- ЯЧЕЙКА 08: Weight Control 1 ---
    {
        code: "1-й крок",
        title: "Програма Weight Control",
        description: "Комплексний підхід до контролю ваги",
        image: "images/1th krok.jpg",
        orderUrl: "https://mihi.care/multiple/customer-purchase/f055333307ee1c913c6a3c2c44c4b0b1ea0a1f0f916f582578937f861c3ae930?referral_code=100001",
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
        orderUrl: "https://mihi.care/multiple/customer-purchase/b1cb2507e7ddc1dab19242fb1af5248408e919da8a6aa59b17970788d3b9e1cd?referral_code=100001",
        orderText: "Замовити другий крок",
        detailsUrl: "https://mihi.care/multiple/customer-purchase/73e479aa15ecb56fe76422b55b5d7e168b2baa68bff7de68c1dfce2e359a1693?referral_code=100001",
        detailsText: "Замовити третій крок"
    },

    // // --- ЯЧЕЙКА 10: Make Up ---
    // {
    //     code: "210612",
    //     title: "Make Up",
    //     description: "Ідея подарунка собі або тій, кого хочеш порадувати",
    //     image: "images/make_up.jpg",
    //     orderUrl: "https://mihi.care/multiple/customer-purchase/88b380141b2c20ee73988aff74a6be5c797363abc62d465b08b84bcd9f73d6e9?referral_code=100001",
    //     orderText: "Замовити",
    //     detailsUrl: "https://mihi.care/ua/p-2905-210612/sets?referral_code=100001",
    //     detailsText: "Дізнатися більше"
    // },

    // --- ЯЧЕЙКА 11: Hair Code ---
    {
        code: "Hair Code",
        title: "Hair Code",
        description: "Кондиціонуючий шампунь «2 в 1» для кучерявого волосся + Спрей для ідеальних локонів",
        image: "images/hair_code.jpg",
        orderUrl: "https://mihi.care/multiple/customer-purchase/fdbe3ddf09a0f418b1d87b06fd545aed6fe9a4fbd9004e9006b97e3a35c6e2a8?referral_code=100001",
        orderText: "Замовити",
        detailsUrl: "https://mihi.care/ua/p-2914-210619/sets?referral_code=100001",
        detailsText: "Дізнатися більше"
    },

    // --- ЯЧЕЙКА 12: Body Correct ---
    {
        code: "Body Correct",
        title: "Body Correct",
        description: "Чотири засоби - один BODY CORRECT. Перетвори звичайний догляд на улюблений SPA-ритуал!",
        image: "images/body_correct.jpg",
        orderUrl: "https://mihi.care/multiple/customer-purchase/e7315e62a9b698f5f13bcfb860a541b471aabd51516d2b409672616ad3e67284?referral_code=100001",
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
        orderUrl: "https://mihi.care/multiple/customer-purchase/d888a126b0ad001f109e28adb3ed60f4881cf475b6278d7a87cb126d1a721071?referral_code=100001",
        orderText: "Замовити",
        detailsUrl: "https://mihi.care/ua/p-2836-100237/health?referral_code=100001",
        detailsText: "Дізнатися більше"
    },

    // --- ЯЧЕЙКА 14: Perfume Galaxy ---
    {
        code: "040119",
        title: "Perfume Galaxy",
        description: "Perfume Galaxy, 50 ml. Аромат, про який запитають.",
        image: "images/galaxy.jpg",
        orderUrl: "https://mihi.care/multiple/customer-purchase/028bc9e72cb96d7f17cb55c9dcd76d8741da371afcf34ef07a782a216d8d9cea?referral_code=100001",
        orderText: "Замовити",
        detailsUrl: "https://mihi.care/ua/p-2835-040119/perfume?referral_code=100001",
        detailsText: "Дізнатися більше"
    },

    // --- ЯЧЕЙКА 15: Clean Home ---
    {
        code: "210622",
        title: "Набір Clean Home",
        description: "Набір із 5 помічників для прибирання дому",
        image: "images/clean home.jpg",
        orderUrl: "https://mihi.care/multiple/customer-purchase/e5f7566b8b68c891fb443d8f5f9e3e0669649cddbcb285cf94cb92a01d9f4458?referral_code=100001",
        orderText: "Замовити",
        detailsUrl: "https://mihi.care/ua/p-2917-210622/sets?referral_code=100001",
        detailsText: "Дізнатися більше"
    },

    // --- ЯЧЕЙКА 16: Hair Architect ---
    {
        code: "210618",
        title: "Набір Hair Architect",
        description: "Шампунь, бальзам і термоспрей — три помічники для волосся, яке хочеться носити розпущеним, а не ховати в пучок.",
        image: "images/hair architect.jpg",
        orderUrl: "https://mihi.care/multiple/customer-purchase/76740af838f23df488f890022e91c42b545ca738188d83c1821918ca5d61ad15?referral_code=100001",
        orderText: "Замовити",
        detailsUrl: "https://mihi.care/ua/p-2913-210618/sets?referral_code=100001",
        detailsText: "Дізнатися більше"
    },

    // --- ЗАГОТОВКИ ПОД БУДУЩИЕ ТОВАРЫ (ЯЧЕЙКИ 17–30) ---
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