// Navigation logic
const navItems = document.querySelectorAll('.nav-item');
const views = document.querySelectorAll('.view-section');

navItems.forEach(item => {
    item.addEventListener('click', (e) => {
        if(item.getAttribute('data-target')) {
            e.preventDefault();
            navItems.forEach(n => n.classList.remove('active'));
            views.forEach(v => v.classList.remove('active'));
            item.classList.add('active');
            const target = item.getAttribute('data-target');
            document.getElementById(target + '-view').classList.add('active');
            
            if (target === 'manage-products') {
                renderProductsTable();
            }
        }
    });
});

function openAddProductView() {
    document.querySelector('[data-target="manage-products"]').classList.remove('active');
    views.forEach(v => v.classList.remove('active'));
    document.getElementById('add-product-view').classList.add('active');
    document.getElementById('product-form').reset();
    document.getElementById('prod-id').value = '';
    document.querySelector('#add-product-view .section-title').textContent = "Add New Product";
    updatePreview();
}

// Live Preview Logic
const inputs = {
    name: document.getElementById('prod-name'),
    price: document.getElementById('prod-price'),
    category: document.getElementById('prod-category'),
    notes: document.getElementById('prod-notes'),
    img: document.getElementById('prod-img')
};

const preview = {
    name: document.getElementById('preview-name'),
    price: document.getElementById('preview-price'),
    category: document.getElementById('preview-category'),
    notes: document.getElementById('preview-notes'),
    img: document.getElementById('preview-img')
};

function updatePreview() {
    preview.name.textContent = inputs.name.value || 'Product Name';
    preview.price.textContent = inputs.price.value ? `$${parseFloat(inputs.price.value).toFixed(2)}` : '$0.00';
    preview.category.textContent = inputs.category.options[inputs.category.selectedIndex].text;
    preview.notes.textContent = inputs.notes.value || 'Fragrance Notes';
    if(inputs.img.value) {
        preview.img.src = inputs.img.value;
    } else {
        preview.img.src = 'new%20assets/p%20bottle%204.png';
    }
}

Object.keys(inputs).forEach(key => {
    if(inputs[key]) {
        inputs[key].addEventListener('input', updatePreview);
        inputs[key].addEventListener('change', updatePreview);
    }
});

updatePreview();

// Shared Default Initializer to match shop.js â€” 40 products (10 per category)
const CATALOG_VERSION = 2;
function getProducts() {
    const defaultProducts = [
        // ===== FOR HER (10) =====
        { id: 1,  name: "L'Air RosÃ©",       type: "Eau de Parfum",     size: "50ml",  price: 145, notes: "Rose Â· Peony Â· White Musk",       image: "assets/card-1-bottle.png",         gender: "her", family: "floral",   isNew: true,  isBestseller: false, stars: 5 },
        { id: 2,  name: "Velvet Oud",        type: "Eau de Parfum",     size: "50ml",  price: 185, notes: "Velvet Rose Â· Oud Â· Vanilla",     image: "assets/card-4-bottle.png",         gender: "her", family: "oriental", isNew: false, isBestseller: true,  stars: 5 },
        { id: 3,  name: "Petal Whisper",     type: "Eau de Parfum",     size: "75ml",  price: 165, notes: "Jasmine Â· Lily Â· Sandalwood",     image: "assets/perfume-rose.png",          gender: "her", family: "floral",   isNew: false, isBestseller: false, stars: 5 },
        { id: 4,  name: "Silk Reverie",      type: "Eau de Parfum",     size: "50ml",  price: 155, notes: "Vanilla Â· Caramel Â· Orchid",      image: "assets/perfume-velvet.png",        gender: "her", family: "sweet",    isNew: false, isBestseller: false, stars: 5 },
        { id: 5,  name: "Blossom Aura",      type: "Eau de Toilette",   size: "75ml",  price: 130, notes: "Cherry Blossom Â· Peach Â· Musk",   image: "assets/perfume-her-1.png",         gender: "her", family: "floral",   isNew: true,  isBestseller: false, stars: 4 },
        { id: 6,  name: "Rouge DÃ©sir",       type: "Extrait de Parfum", size: "30ml",  price: 245, notes: "Red Rose Â· Saffron Â· Amber",      image: "assets/perfume-her-2.png",         gender: "her", family: "oriental", isNew: false, isBestseller: true,  stars: 5 },
        { id: 7,  name: "Lune de Miel",      type: "Eau de Parfum",     size: "50ml",  price: 175, notes: "Honey Â· Neroli Â· Tonka Bean",     image: "assets/perfume-her-3.png",         gender: "her", family: "sweet",    isNew: false, isBestseller: false, stars: 5 },
        { id: 8,  name: "Jardin Secret",     type: "Eau de Toilette",   size: "100ml", price: 120, notes: "Gardenia Â· Green Tea Â· Moss",     image: "assets/perfume-floral.png",        gender: "her", family: "fresh",    isNew: false, isBestseller: false, stars: 4 },
        { id: 9,  name: "Ã‰clat DorÃ©",        type: "Eau de Parfum",     size: "75ml",  price: 195, notes: "Iris Â· Gold Amber Â· Sandalwood",  image: "new%20assets/p%20bottle%201.png",  gender: "her", family: "oriental", isNew: true,  isBestseller: false, stars: 5 },
        { id: 10, name: "Nuage Rose",        type: "Eau de Parfum",     size: "50ml",  price: 160, notes: "Pink Pepper Â· Magnolia Â· Cedar",  image: "new%20assets/p%20bottle%204.png",  gender: "her", family: "floral",   isNew: false, isBestseller: true,  stars: 5 },
        // ===== FOR HIM (10) =====
        { id: 11, name: "Onyx Nuage",        type: "Extrait de Parfum", size: "75ml",  price: 210, notes: "Oud Â· Amber Â· Saffron",           image: "assets/card-2-bottle.png",         gender: "him", family: "oud",      isNew: false, isBestseller: true,  stars: 5 },
        { id: 12, name: "Midnight Ember",    type: "Eau de Parfum",     size: "100ml", price: 195, notes: "Leather Â· Tobacco Â· Cedarwood",   image: "assets/perfume-noir.png",          gender: "him", family: "oud",      isNew: false, isBestseller: false, stars: 4 },
        { id: 13, name: "Noir Absolut",      type: "Extrait de Parfum", size: "50ml",  price: 260, notes: "Black Oud Â· Vetiver Â· Smoke",     image: "assets/perfume-him-1.png",         gender: "him", family: "oud",      isNew: true,  isBestseller: false, stars: 5 },
        { id: 14, name: "Titan Musk",        type: "Eau de Parfum",     size: "100ml", price: 180, notes: "White Musk Â· Bergamot Â· Suede",   image: "assets/perfume-him-2.png",         gender: "him", family: "fresh",    isNew: false, isBestseller: true,  stars: 5 },
        { id: 15, name: "Storm Breaker",     type: "Eau de Toilette",   size: "75ml",  price: 135, notes: "Ozone Â· Sea Salt Â· Driftwood",    image: "assets/perfume-him-3.png",         gender: "him", family: "fresh",    isNew: false, isBestseller: false, stars: 4 },
        { id: 16, name: "Royal Agar",        type: "Extrait de Parfum", size: "30ml",  price: 290, notes: "Agarwood Â· Rose Â· Incense",       image: "assets/perfume-oud.png",           gender: "him", family: "oriental", isNew: false, isBestseller: true,  stars: 5 },
        { id: 17, name: "Cuir Sauvage",      type: "Eau de Parfum",     size: "75ml",  price: 205, notes: "Leather Â· Pepper Â· Patchouli",    image: "new%20assets/p%20bottle%202.png",  gender: "him", family: "oriental", isNew: true,  isBestseller: false, stars: 5 },
        { id: 18, name: "Bois ImpÃ©rial",     type: "Eau de Parfum",     size: "50ml",  price: 175, notes: "Sandalwood Â· Cardamom Â· Moss",    image: "new%20assets/p%20bottle%203.png",  gender: "him", family: "oud",      isNew: false, isBestseller: false, stars: 4 },
        { id: 19, name: "Ã‰clipse Noire",     type: "Eau de Toilette",   size: "100ml", price: 145, notes: "Grapefruit Â· Lavender Â· Cedar",   image: "new%20assets/p%20bottle%205.png",  gender: "him", family: "fresh",    isNew: false, isBestseller: false, stars: 5 },
        { id: 20, name: "FumÃ©e d'Or",        type: "Extrait de Parfum", size: "30ml",  price: 320, notes: "Gold Amber Â· Myrrh Â· Tobacco",    image: "new%20assets/p%20bottle%206.png",  gender: "him", family: "oriental", isNew: true,  isBestseller: false, stars: 5 },
        // ===== UNISEX (10) =====
        { id: 21, name: "Azur Haze",         type: "Eau de Toilette",   size: "100ml", price: 115, notes: "Bergamot Â· Sea Salt Â· Cedar",     image: "assets/card-3-bottle.png",         gender: "unisex", family: "fresh",    isNew: false, isBestseller: false, stars: 4 },
        { id: 22, name: "Cloud Nine",        type: "Eau de Toilette",   size: "50ml",  price: 125, notes: "White Tea Â· Cotton Â· Iris",        image: "assets/perfume-aqua.png",          gender: "unisex", family: "fresh",    isNew: true,  isBestseller: false, stars: 5 },
        { id: 23, name: "Golden Attar",      type: "Extrait de Parfum", size: "30ml",  price: 275, notes: "Royal Oud Â· Amber Â· Saffron",     image: "assets/perfume-oud.png",           gender: "unisex", family: "oriental", isNew: false, isBestseller: true,  stars: 5 },
        { id: 24, name: "Aether Blanc",      type: "Eau de Parfum",     size: "75ml",  price: 190, notes: "White Musk Â· Iris Â· Cedarwood",   image: "assets/perfume-unisex-1.png",      gender: "unisex", family: "fresh",    isNew: true,  isBestseller: false, stars: 5 },
        { id: 25, name: "Solstice",          type: "Eau de Parfum",     size: "50ml",  price: 170, notes: "Neroli Â· Jasmine Â· Amber",        image: "assets/card-1-bottle.png",         gender: "unisex", family: "floral",   isNew: false, isBestseller: true,  stars: 5 },
        { id: 26, name: "Terra Firma",       type: "Eau de Toilette",   size: "100ml", price: 140, notes: "Vetiver Â· Fig Leaf Â· Earth",       image: "assets/card-3-bottle.png",         gender: "unisex", family: "fresh",    isNew: false, isBestseller: false, stars: 4 },
        { id: 27, name: "Zen Garden",        type: "Eau de Parfum",     size: "75ml",  price: 185, notes: "Matcha Â· Bamboo Â· Hinoki",         image: "assets/perfume-aqua.png",          gender: "unisex", family: "fresh",    isNew: false, isBestseller: false, stars: 5 },
        { id: 28, name: "Ambre CÃ©leste",     type: "Extrait de Parfum", size: "30ml",  price: 255, notes: "Amber Â· Labdanum Â· Vanilla",       image: "assets/perfume-velvet.png",        gender: "unisex", family: "oriental", isNew: true,  isBestseller: false, stars: 5 },
        { id: 29, name: "Brume SacrÃ©e",      type: "Eau de Parfum",     size: "50ml",  price: 165, notes: "Frankincense Â· Rose Â· Musk",       image: "new%20assets/p%20bottle%201.png",  gender: "unisex", family: "oriental", isNew: false, isBestseller: false, stars: 4 },
        { id: 30, name: "Prisme",            type: "Eau de Parfum",     size: "75ml",  price: 200, notes: "Violet Â· Saffron Â· Sandalwood",    image: "new%20assets/p%20bottle%204.png",  gender: "unisex", family: "floral",   isNew: false, isBestseller: true,  stars: 5 },
        // ===== GIFTS (10) =====
        { id: 31, name: "Signature Discovery Set",  type: "Gift Set", size: "4 x 15ml", price: 120, notes: "Curated collection of our bestsellers",  image: "assets/category-gifts.png",    gender: "gifts", family: "floral",   isNew: true,  isBestseller: true,  stars: 5 },
        { id: 32, name: "Floral Escape Trio",       type: "Gift Set", size: "3 x 30ml", price: 195, notes: "Rose Â· Jasmine Â· Peony trio",            image: "assets/perfume-gift-1.png",    gender: "gifts", family: "floral",   isNew: false, isBestseller: true,  stars: 5 },
        { id: 33, name: "Oud Connoisseur Set",      type: "Gift Set", size: "3 x 30ml", price: 280, notes: "Premium oud collection",                 image: "assets/perfume-gift-2.png",    gender: "gifts", family: "oud",      isNew: true,  isBestseller: false, stars: 5 },
        { id: 34, name: "Date Night Duo",           type: "Gift Set", size: "2 x 50ml", price: 250, notes: "His & Hers matching scents",             image: "assets/3-bottle-image.png",    gender: "gifts", family: "oriental", isNew: false, isBestseller: true,  stars: 5 },
        { id: 35, name: "Fresh Essentials Kit",     type: "Gift Set", size: "4 x 15ml", price: 110, notes: "Citrus Â· Aqua Â· Green Tea Â· Mint",       image: "assets/perfume-aqua.png",      gender: "gifts", family: "fresh",    isNew: false, isBestseller: false, stars: 4 },
        { id: 36, name: "Luxury Travel Collection", type: "Gift Set", size: "5 x 10ml", price: 165, notes: "Five bestsellers in travel size",        image: "assets/perfume-collection.png",gender: "gifts", family: "floral",   isNew: true,  isBestseller: false, stars: 5 },
        { id: 37, name: "Oriental Nights Set",      type: "Gift Set", size: "3 x 30ml", price: 240, notes: "Amber Â· Oud Â· Incense trio",             image: "assets/perfume-oud.png",       gender: "gifts", family: "oriental", isNew: false, isBestseller: false, stars: 5 },
        { id: 38, name: "Bridal Bliss Collection",  type: "Gift Set", size: "4 x 15ml", price: 185, notes: "Jasmine Â· Rose Â· Tuberose Â· Lily",       image: "assets/perfume-floral.png",    gender: "gifts", family: "floral",   isNew: false, isBestseller: true,  stars: 5 },
        { id: 39, name: "Sweet Indulgence Box",     type: "Gift Set", size: "3 x 30ml", price: 175, notes: "Vanilla Â· Caramel Â· Tonka Bean",         image: "assets/perfume-velvet.png",    gender: "gifts", family: "sweet",    isNew: true,  isBestseller: false, stars: 4 },
        { id: 40, name: "Ultimate CloudÃ© Vault",    type: "Gift Set", size: "8 x 10ml", price: 350, notes: "Complete house collection in luxury box", image: "assets/brand-story.png",       gender: "gifts", family: "oriental", isNew: true,  isBestseller: true,  stars: 5 }
    ];

    const storedVersion = localStorage.getItem('cloud_catalog_version');
    if (!localStorage.getItem('cloud_products') || storedVersion != CATALOG_VERSION) {
        localStorage.setItem('cloud_products', JSON.stringify(defaultProducts));
        localStorage.setItem('cloud_catalog_version', CATALOG_VERSION);
    }
    return JSON.parse(localStorage.getItem('cloud_products'));
}

// Publish Logic - integrating with local storage to simulate Database
function publishProduct() {
    const editId = document.getElementById('prod-id').value;
    const name = inputs.name.value;
    const price = inputs.price.value;
    const categoryVal = inputs.category.value;
    const scentVal = document.getElementById('prod-scent').value;
    const notesVal = inputs.notes.value;
    const imgVal = inputs.img.value || 'new assets/p bottle 4.png';

    if(!name || !price) {
        // Show error via toast instead of alert
        const toast = document.getElementById('toast');
        if (toast) { toast.textContent = 'Please fill out the Product Name and Price.'; toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 3000); }
        return;
    }

    let gender = "unisex";
    if (categoryVal === "For Her") gender = "her";
    if (categoryVal === "For Him") gender = "him";
    if (categoryVal === "Gifts") gender = "gifts";

    const newProduct = {
        id: Date.now(),
        name: name,
        type: "Eau de Parfum",
        size: "50ml",
        price: parseFloat(price),
        notes: notesVal || "Signature Blend",
        image: encodeURI(imgVal),
        gender: gender,
        family: scentVal.toLowerCase(),
        isNew: true,
        isBestseller: false,
        stars: 5
    };

    let dbProducts = getProducts();

    if (editId) {
        // Edit existing product
        const index = dbProducts.findIndex(p => p.id == editId);
        if (index > -1) {
            // Merge existing to preserve other properties (like stars)
            dbProducts[index] = { ...dbProducts[index], ...newProduct, id: parseInt(editId) };
        }
    } else {
        // Add new
        dbProducts.push(newProduct);
    }
    
    localStorage.setItem('cloud_products', JSON.stringify(dbProducts));

    // Audit log
    if (window.CloudeAudit) {
        window.CloudeAudit.log(editId ? 'product_edited' : 'product_created', { name: name, price: price, id: editId || newProduct.id });
    }

    // Show Toast
    const toast = document.getElementById('toast');
    toast.textContent = editId ? 'Product updated successfully!' : 'Product published successfully to live store!';
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);

    updateDashboardCount();

    // Clear form
    document.getElementById('product-form').reset();
    updatePreview();
    
    // Switch back to manage products view
    setTimeout(() => {
        document.querySelector('[data-target="manage-products"]').click();
    }, 1500);
}

// Render Products Table
function renderProductsTable() {
    const tbody = document.querySelector('#admin-products-table tbody');
    if (!tbody) return;
    
    const dbProducts = getProducts();
    tbody.innerHTML = '';

    // XSS-safe escaping for admin table
    const esc = window.CloudeSecurity ? window.CloudeSecurity.escapeHTML : (s) => String(s);
    
    dbProducts.forEach(p => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><img src="${esc(p.image)}" alt="${esc(p.name)}" style="height:40px; border-radius:4px; object-fit:contain;"></td>
            <td><strong>${esc(p.name)}</strong><br><small style="color:var(--text-light);">${esc(p.notes)}</small></td>
            <td>${esc(p.gender.toUpperCase())} / ${esc(p.family)}</td>
            <td>$${p.price.toFixed(2)}</td>
            <td>
                <button onclick="editProduct(${p.id})" style="background:transparent; border:none; color:var(--text); cursor:pointer; font-weight:600; font-size:0.8rem; margin-right: 1rem;">Edit</button>
                <button onclick="deleteProduct(${p.id})" style="background:transparent; border:none; color:#c98595; cursor:pointer; font-weight:600; font-size:0.8rem;">Remove</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// Delete Product
window.deleteProduct = function(id) {
    if (confirm("Are you sure you want to remove this product from the storefront?")) {
        let dbProducts = getProducts();
        const product = dbProducts.find(p => p.id === id);
        dbProducts = dbProducts.filter(p => p.id !== id);
        localStorage.setItem('cloud_products', JSON.stringify(dbProducts));
        renderProductsTable();
        updateDashboardCount();

        // Audit log
        if (window.CloudeAudit) {
            window.CloudeAudit.log('product_deleted', { id: id, name: product?.name || 'unknown' });
        }
    }
};

// Edit Product
window.editProduct = function(id) {
    const dbProducts = getProducts();
    const product = dbProducts.find(p => p.id === id);
    if (!product) return;

    document.getElementById('prod-id').value = product.id;
    inputs.name.value = product.name;
    inputs.price.value = product.price;
    inputs.notes.value = product.notes;
    inputs.img.value = product.image;

    // Convert gender back to category
    let catVal = "Unisex";
    if (product.gender === 'her') catVal = "For Her";
    if (product.gender === 'him') catVal = "For Him";
    if (product.gender === 'gifts') catVal = "Gifts";
    inputs.category.value = catVal;

    // Map scent family
    const scentEl = document.getElementById('prod-scent');
    if (scentEl) {
        for(let i=0; i<scentEl.options.length; i++) {
            if (scentEl.options[i].value.toLowerCase() === product.family) {
                scentEl.selectedIndex = i;
                break;
            }
        }
    }

    document.querySelector('#add-product-view .section-title').textContent = "Edit Product";
    updatePreview();

    document.querySelector('[data-target="manage-products"]').classList.remove('active');
    views.forEach(v => v.classList.remove('active'));
    document.getElementById('add-product-view').classList.add('active');
};

function updateDashboardCount() {
    const dbProducts = getProducts();
    const countEl = document.getElementById('dashboard-product-count');
    if (countEl) countEl.textContent = dbProducts.length;
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    updateDashboardCount();
    renderProductsTable(); // Pre-render so data is ready when user switches tab
    initCategories();
    initOrders();
    initPayments();
    initAnalytics();
});

// Cross-tab sync: if another tab updates localStorage, refresh the table
window.addEventListener('storage', (e) => {
    if (e.key === 'cloud_products') {
        renderProductsTable();
        updateDashboardCount();
    }
});


// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
// CATEGORY MANAGEMENT SYSTEM
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•

const DEFAULT_CATEGORIES = [
    { id: 1, name: "Women's Perfume", slug: "womens-perfume", description: "Exquisite fragrances crafted for the modern woman", order: 1, status: "active", visible: true, featured: true,  gender: "her" },
    { id: 2, name: "Men's Perfume",   slug: "mens-perfume",   description: "Bold and distinguished scents for gentlemen", order: 2, status: "active", visible: true, featured: true,  gender: "him" },
    { id: 3, name: "Unisex",          slug: "unisex",         description: "Universal fragrances that transcend gender", order: 3, status: "active", visible: true, featured: false, gender: "unisex" },
    { id: 4, name: "Oud Collection",  slug: "oud-collection", description: "Rich and opulent oud-based creations", order: 4, status: "active", visible: true, featured: true,  gender: null },
    { id: 5, name: "Luxury Collection",slug: "luxury",        description: "Our most prestigious and rare compositions", order: 5, status: "active", visible: true, featured: false, gender: null },
    { id: 6, name: "Gift Sets",       slug: "gift-sets",      description: "Curated gift boxes for every occasion", order: 6, status: "active", visible: true, featured: false, gender: "gifts" },
    { id: 7, name: "Seasonal",        slug: "seasonal",       description: "Limited edition seasonal releases", order: 7, status: "draft",  visible: false, featured: false, gender: null },
    { id: 8, name: "New Arrivals",    slug: "new-arrivals",   description: "The latest additions to the CloudÃ© family", order: 8, status: "active", visible: false, featured: false, gender: null }
];

function getCategories() {
    if (!localStorage.getItem('cloud_categories')) {
        localStorage.setItem('cloud_categories', JSON.stringify(DEFAULT_CATEGORIES));
    }
    return JSON.parse(localStorage.getItem('cloud_categories'));
}

function saveCategories(cats) {
    localStorage.setItem('cloud_categories', JSON.stringify(cats));
}

function initCategories() {
    renderCategoryTable();
    populateAssignDropdowns();
}

function renderCategoryTable() {
    const cats = getCategories();
    const products = getProducts();
    const tbody = document.getElementById('category-table-body');
    if (!tbody) return;

    tbody.innerHTML = '';
    cats.sort((a, b) => a.order - b.order).forEach(cat => {
        const productCount = products.filter(p => {
            if (cat.gender) return p.gender === cat.gender;
            if (cat.slug === 'oud-collection') return p.family === 'oud';
            if (cat.slug === 'luxury') return p.price >= 250;
            if (cat.slug === 'new-arrivals') return p.isNew;
            return false;
        }).length;

        const visClass = cat.visible ? 'delivered' : 'hidden';
        const visText = cat.visible ? 'Visible' : 'Hidden';
        const statusClass = cat.status === 'active' ? 'processing' : (cat.status === 'draft' ? 'draft' : 'hidden');

        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${cat.order}</td>
            <td><strong>${cat.name}</strong>${cat.featured ? ' <span style="color:var(--accent); font-size:0.75rem;">â˜… Featured</span>' : ''}<br><small style="color:var(--text-light);">${cat.description}</small></td>
            <td>${cat.slug}</td>
            <td><strong>${productCount}</strong></td>
            <td><span class="status-badge ${visClass}">${visText}</span></td>
            <td><span class="status-badge ${statusClass}">${cat.status.charAt(0).toUpperCase() + cat.status.slice(1)}</span></td>
            <td>
                <button class="action-btn" onclick="editCategory(${cat.id})" style="margin-right:0.5rem;">Edit</button>
                <button class="action-btn" onclick="toggleCategoryVisibility(${cat.id})" style="font-size:0.75rem;">${cat.visible ? 'ðŸ‘ Hide' : 'ðŸ‘ Show'}</button>
            </td>
        `;
        tbody.appendChild(tr);
    });

    updateCategoryStats();
}

function updateCategoryStats() {
    const cats = getCategories();
    const el = (id) => document.getElementById(id);
    if (el('cat-stat-total')) el('cat-stat-total').textContent = cats.length;
    if (el('cat-stat-visible')) el('cat-stat-visible').textContent = cats.filter(c => c.visible).length;
    if (el('cat-stat-featured')) el('cat-stat-featured').textContent = cats.filter(c => c.featured).length;
    if (el('cat-stat-hidden')) el('cat-stat-hidden').textContent = cats.filter(c => !c.visible || c.status !== 'active').length;
}

function populateAssignDropdowns() {
    const products = getProducts();
    const cats = getCategories();

    const prodSelect = document.getElementById('quick-assign-product');
    const catSelect = document.getElementById('quick-assign-category');
    if (!prodSelect || !catSelect) return;

    prodSelect.innerHTML = products.map(p => `<option value="${p.id}">${p.name} ($${p.price})</option>`).join('');
    catSelect.innerHTML = cats.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
}

window.openCategoryModal = function() {
    document.getElementById('category-create-panel').style.display = 'block';
    document.getElementById('cat-panel-title').textContent = 'Create New Category';
    document.getElementById('cat-edit-id').value = '';
    document.getElementById('cat-name').value = '';
    document.getElementById('cat-slug').value = '';
    document.getElementById('cat-desc').value = '';
    document.getElementById('cat-order').value = getCategories().length + 1;
    document.getElementById('cat-status').value = 'active';
    document.getElementById('cat-visible').checked = true;
    document.getElementById('cat-featured').checked = false;
};

window.closeCategoryModal = function() {
    document.getElementById('category-create-panel').style.display = 'none';
};

window.saveCategory = function() {
    const editId = document.getElementById('cat-edit-id').value;
    const name = document.getElementById('cat-name').value.trim();
    if (!name) { alert('Category name is required.'); return; }

    let slug = document.getElementById('cat-slug').value.trim();
    if (!slug) slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-+$/,'');

    const cats = getCategories();
    const catData = {
        name,
        slug,
        description: document.getElementById('cat-desc').value.trim(),
        order: parseInt(document.getElementById('cat-order').value) || 1,
        status: document.getElementById('cat-status').value,
        visible: document.getElementById('cat-visible').checked,
        featured: document.getElementById('cat-featured').checked,
        gender: null
    };

    if (editId) {
        const idx = cats.findIndex(c => c.id == editId);
        if (idx > -1) { cats[idx] = { ...cats[idx], ...catData }; }
    } else {
        catData.id = Date.now();
        cats.push(catData);
    }

    saveCategories(cats);
    renderCategoryTable();
    populateAssignDropdowns();
    closeCategoryModal();
    showToast(editId ? 'Category updated!' : 'New category created!');
};

window.editCategory = function(id) {
    const cats = getCategories();
    const cat = cats.find(c => c.id === id);
    if (!cat) return;

    document.getElementById('category-create-panel').style.display = 'block';
    document.getElementById('cat-panel-title').textContent = 'Edit Category';
    document.getElementById('cat-edit-id').value = cat.id;
    document.getElementById('cat-name').value = cat.name;
    document.getElementById('cat-slug').value = cat.slug;
    document.getElementById('cat-desc').value = cat.description || '';
    document.getElementById('cat-order').value = cat.order;
    document.getElementById('cat-status').value = cat.status;
    document.getElementById('cat-visible').checked = cat.visible;
    document.getElementById('cat-featured').checked = cat.featured;
};

window.toggleCategoryVisibility = function(id) {
    const cats = getCategories();
    const cat = cats.find(c => c.id === id);
    if (cat) { cat.visible = !cat.visible; saveCategories(cats); renderCategoryTable(); showToast(`${cat.name} is now ${cat.visible ? 'visible' : 'hidden'} on homepage.`); }
};

window.quickAssignProduct = function() {
    const prodId = parseInt(document.getElementById('quick-assign-product').value);
    const catId = parseInt(document.getElementById('quick-assign-category').value);
    const cats = getCategories();
    const cat = cats.find(c => c.id === catId);
    const products = getProducts();
    const prod = products.find(p => p.id === prodId);

    if (cat && prod && cat.gender) {
        prod.gender = cat.gender;
        localStorage.setItem('cloud_products', JSON.stringify(products));
        renderCategoryTable();
        showToast(`${prod.name} assigned to ${cat.name}. Storefront synced!`);
    } else {
        showToast(`${prod ? prod.name : 'Product'} linked to ${cat ? cat.name : 'category'}!`);
    }
};


// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
// ORDER MANAGEMENT SYSTEM
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•

const SAMPLE_ORDERS = [
    { id: 'CL-9011', date: 'May 15, 2026', customer: { name: 'Elena Martinez', email: 'elena@mail.com', phone: '+1 555-9922' }, address: { street: '124 Luxury Lane, Apt 4B', landmark: 'Near Central Park', city: 'Beverly Hills', state: 'California', country: 'United States', zip: '90210' }, products: [{ name: 'Celestial Ambre', size: '50ml', qty: 1, price: 240 }, { name: 'Shipping (Express)', size: '', qty: 1, price: 15 }], total: 255, paymentType: 'online', paymentStatus: 'paid', deliveryStatus: 'shipped', receipt: 'pending' },
    { id: 'CL-9012', date: 'May 16, 2026', customer: { name: 'James Blackwell', email: 'james.b@outlook.com', phone: '+1 555-0192' }, address: { street: '88 King\'s Road', landmark: 'Opposite Grand Mall', city: 'New York', state: 'New York', country: 'United States', zip: '10001' }, products: [{ name: 'Velvet Oud', size: '50ml', qty: 1, price: 185 }], total: 185, paymentType: 'cod', paymentStatus: 'pending', deliveryStatus: 'order-received', receipt: 'pending' },
    { id: 'CL-9013', date: 'May 16, 2026', customer: { name: 'Sophia Tanaka', email: 'sophia.t@gmail.com', phone: '+81 90-1234-5678' }, address: { street: '3-2-1 Ginza', landmark: 'Ginza Tower 12F', city: 'Tokyo', state: 'ChÅ«Å', country: 'Japan', zip: '104-0061' }, products: [{ name: "L'Air RosÃ©", size: '50ml', qty: 2, price: 290 }, { name: 'Gift Wrapping', size: '', qty: 1, price: 12 }], total: 302, paymentType: 'online', paymentStatus: 'paid', deliveryStatus: 'delivered', receipt: 'confirmed' },
    { id: 'CL-9014', date: 'May 17, 2026', customer: { name: 'Raj Patel', email: 'raj.p@yahoo.com', phone: '+91 98765-43210' }, address: { street: 'Flat 502, Prestige Tower', landmark: 'MG Road', city: 'Mumbai', state: 'Maharashtra', country: 'India', zip: '400001' }, products: [{ name: 'Onyx Nuage', size: '75ml', qty: 1, price: 210 }], total: 210, paymentType: 'cod', paymentStatus: 'pending', deliveryStatus: 'processing', receipt: 'pending' },
    { id: 'CL-9015', date: 'May 18, 2026', customer: { name: 'Amelia Von Berg', email: 'amelia.vb@proton.me', phone: '+49 170-123-4567' }, address: { street: 'FriedrichstraÃŸe 42', landmark: '', city: 'Berlin', state: 'Berlin', country: 'Germany', zip: '10117' }, products: [{ name: 'Signature Discovery Set', size: '4x15ml', qty: 1, price: 120 }, { name: 'Rouge DÃ©sir', size: '30ml', qty: 1, price: 245 }], total: 365, paymentType: 'online', paymentStatus: 'paid', deliveryStatus: 'packed', receipt: 'pending' }
];

function getOrders() {
    if (!localStorage.getItem('cloud_orders')) {
        localStorage.setItem('cloud_orders', JSON.stringify(SAMPLE_ORDERS));
    }
    return JSON.parse(localStorage.getItem('cloud_orders'));
}

function saveOrders(orders) {
    localStorage.setItem('cloud_orders', JSON.stringify(orders));
}

function initOrders() {
    renderOrdersTable();
}

let activeOrderId = null;

function renderOrdersTable() {
    const orders = getOrders();
    const tbody = document.getElementById('orders-table-body');
    if (!tbody) return;

    const filter = document.getElementById('order-filter-status');
    const filterVal = filter ? filter.value : 'all';
    const searchVal = (document.getElementById('order-search')?.value || '').toLowerCase();

    const filtered = orders.filter(o => {
        if (filterVal !== 'all') {
            if (filterVal === 'cod-pending' && !(o.paymentType === 'cod' && o.paymentStatus === 'pending')) return false;
            else if (filterVal === 'pending' && o.paymentStatus !== 'pending') return false;
            else if (filterVal === 'paid' && o.paymentStatus !== 'paid') return false;
            else if (filterVal === 'shipped' && o.deliveryStatus !== 'shipped') return false;
            else if (filterVal === 'delivered' && o.deliveryStatus !== 'delivered') return false;
            else if (filterVal === 'returned' && o.deliveryStatus !== 'returned') return false;
        }
        if (searchVal) {
            const text = `${o.id} ${o.customer.name} ${o.customer.email} ${o.customer.phone}`.toLowerCase();
            if (!text.includes(searchVal)) return false;
        }
        return true;
    });

    tbody.innerHTML = '';
    filtered.forEach(o => {
        const payBadge = getBadgeClass(o.paymentStatus, o.paymentType);
        const delLabel = o.deliveryStatus.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
        const receiptLabel = o.receipt.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
        const prodNames = o.products.map(p => p.name).join(', ');

        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><input type="checkbox" class="order-check" value="${o.id}"></td>
            <td><strong>#${o.id}</strong><br><span style="font-size:0.75rem;color:#888;">${o.date}</span></td>
            <td>${o.customer.name}<br><span style="font-size:0.75rem;color:#888;">${o.customer.email}</span></td>
            <td style="max-width:150px;"><small>${prodNames}</small></td>
            <td><strong>$${o.total.toFixed(2)}</strong></td>
            <td>${o.paymentType === 'cod' ? '<strong>COD</strong>' : 'Online'}</td>
            <td><span class="status-badge ${payBadge.cls}">${payBadge.text}</span></td>
            <td><span class="status-badge ${getDeliveryBadge(o.deliveryStatus)}">${delLabel}</span></td>
            <td><span class="status-badge ${getReceiptBadge(o.receipt)}">${receiptLabel}</span></td>
            <td><button class="action-btn" onclick="openOrderDrawer('${o.id}')">Manage</button></td>
        `;
        tbody.appendChild(tr);
    });

    updateOrderStats();
}

function getBadgeClass(payStatus, payType) {
    if (payStatus === 'paid') return { cls: 'delivered', text: 'Paid' };
    if (payStatus === 'pending' && payType === 'cod') return { cls: 'cod', text: 'Pending COD' };
    if (payStatus === 'pending') return { cls: 'processing', text: 'Pending' };
    if (payStatus === 'failed') return { cls: 'failed', text: 'Failed' };
    if (payStatus === 'refunded') return { cls: 'refunded', text: 'Refunded' };
    return { cls: '', text: payStatus };
}

function getDeliveryBadge(status) {
    const map = { 'order-received': 'processing', 'processing': 'processing', 'packed': 'processing', 'shipped': 'shipped', 'out-for-delivery': 'shipped', 'delivered': 'delivered', 'customer-received': 'confirmed', 'failed-delivery': 'failed', 'return-requested': 'pending', 'returned': 'returned' };
    return map[status] || '';
}

function getReceiptBadge(r) {
    const map = { pending: 'processing', delivered: 'delivered', confirmed: 'confirmed', failed: 'failed', 'wrong-address': 'failed', refunded: 'refunded' };
    return map[r] || '';
}

function updateOrderStats() {
    const orders = getOrders();
    const el = (id) => document.getElementById(id);
    const totalRev = orders.filter(o => o.paymentStatus === 'paid').reduce((sum, o) => sum + o.total, 0);
    if (el('ord-stat-revenue')) el('ord-stat-revenue').textContent = '$' + totalRev.toLocaleString();
    if (el('ord-stat-cod')) el('ord-stat-cod').textContent = orders.filter(o => o.paymentType === 'cod' && o.paymentStatus === 'pending').length;
    if (el('ord-stat-delivered')) el('ord-stat-delivered').textContent = orders.filter(o => o.deliveryStatus === 'delivered' || o.deliveryStatus === 'customer-received').length;
    if (el('ord-stat-returns')) el('ord-stat-returns').textContent = orders.filter(o => o.deliveryStatus === 'returned' || o.deliveryStatus === 'return-requested').length;
}

window.openOrderDrawer = function(orderId) {
    const orders = getOrders();
    const order = orders.find(o => o.id === orderId);
    if (!order) return;

    activeOrderId = orderId;
    document.getElementById('drawer-order-id').textContent = `Order #${order.id}`;
    document.getElementById('drawer-order-date').textContent = `Placed: ${order.date} Â· ${order.customer.email} Â· ${order.customer.phone}`;

    // Address
    const addr = document.getElementById('drawer-address');
    addr.innerHTML = `
        <p><strong>${order.customer.name}</strong></p>
        <p>${order.customer.phone}</p>
        <p>${order.address.street}${order.address.landmark ? ', ' + order.address.landmark : ''}</p>
        <p>${order.address.city}, ${order.address.state} ${order.address.zip}</p>
        <p>${order.address.country}</p>
    `;

    // Products
    const prodDiv = document.getElementById('drawer-products');
    prodDiv.innerHTML = order.products.map(p => `
        <div class="order-product-row">
            <span>${p.qty}x ${p.name}${p.size ? ' (' + p.size + ')' : ''}</span>
            <span>$${p.price.toFixed(2)}</span>
        </div>
    `).join('');

    document.getElementById('drawer-total').innerHTML = `<span>Total</span><span>$${order.total.toFixed(2)}</span>`;

    // Status selects
    document.getElementById('drawer-pay-status').value = order.paymentStatus;
    document.getElementById('drawer-delivery').value = order.deliveryStatus;
    document.getElementById('drawer-receipt').value = order.receipt;

    document.getElementById('order-details-panel').style.display = 'block';
    document.getElementById('order-details-panel').scrollIntoView({ behavior: 'smooth', block: 'start' });
};

window.closeOrderDrawer = function() {
    document.getElementById('order-details-panel').style.display = 'none';
    activeOrderId = null;
};

window.saveOrderStatus = function() {
    if (!activeOrderId) return;
    const orders = getOrders();
    const order = orders.find(o => o.id === activeOrderId);
    if (!order) return;

    order.paymentStatus = document.getElementById('drawer-pay-status').value;
    order.deliveryStatus = document.getElementById('drawer-delivery').value;
    order.receipt = document.getElementById('drawer-receipt').value;

    saveOrders(orders);
    renderOrdersTable();
    showToast(`Order #${activeOrderId} status updated!`);
};

window.editOrderAddress = function() {
    if (!activeOrderId) return;
    const orders = getOrders();
    const order = orders.find(o => o.id === activeOrderId);
    if (!order) return;

    const newStreet = prompt('Street Address:', order.address.street);
    if (newStreet === null) return;
    const newCity = prompt('City:', order.address.city);
    const newState = prompt('State:', order.address.state);
    const newZip = prompt('Postal Code:', order.address.zip);

    order.address.street = newStreet || order.address.street;
    order.address.city = newCity || order.address.city;
    order.address.state = newState || order.address.state;
    order.address.zip = newZip || order.address.zip;

    saveOrders(orders);
    openOrderDrawer(activeOrderId);
    showToast('Address updated!');
};

window.processRefund = function() {
    if (!activeOrderId) return;
    if (!confirm('Are you sure you want to process a refund for this order?')) return;
    const orders = getOrders();
    const order = orders.find(o => o.id === activeOrderId);
    if (!order) return;

    order.paymentStatus = 'refunded';
    order.receipt = 'refunded';
    saveOrders(orders);
    openOrderDrawer(activeOrderId);
    renderOrdersTable();
    showToast(`Refund processed for Order #${activeOrderId}`);
};

window.toggleAllOrders = function(checkbox) {
    document.querySelectorAll('.order-check').forEach(c => c.checked = checkbox.checked);
};

window.bulkUpdateOrders = function() {
    const checked = Array.from(document.querySelectorAll('.order-check:checked')).map(c => c.value);
    if (checked.length === 0) { alert('Select orders first.'); return; }
    const newStatus = prompt('Set delivery status for selected orders:\n(order-received, processing, packed, shipped, out-for-delivery, delivered, customer-received)');
    if (!newStatus) return;

    const orders = getOrders();
    checked.forEach(id => {
        const o = orders.find(ord => ord.id === id);
        if (o) o.deliveryStatus = newStatus;
    });
    saveOrders(orders);
    renderOrdersTable();
    showToast(`${checked.length} orders updated to "${newStatus}"`);
};

window.exportOrders = function() {
    const orders = getOrders();
    let csv = 'Order ID,Customer,Email,Phone,Total,Payment Type,Payment Status,Delivery Status,Receipt,Date\n';
    orders.forEach(o => {
        csv += `#${o.id},"${o.customer.name}",${o.customer.email},${o.customer.phone},$${o.total},${o.paymentType},${o.paymentStatus},${o.deliveryStatus},${o.receipt},${o.date}\n`;
    });
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'cloude_orders_export.csv'; a.click();
    URL.revokeObjectURL(url);
    showToast('Orders exported as CSV!');
};

// Search input listener
document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('order-search');
    if (searchInput) {
        searchInput.addEventListener('input', () => renderOrdersTable());
    }
});

// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
// SHARED TOAST UTILITY
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}

// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
// EXECUTIVE ANALYTICS DASHBOARD
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
const AX_COLORS = ['#c98595','#b8a9d4','#a8d5c0','#f0c27f','#e8a87c','#7eb8c9','#d4775c'];
function initAnalytics() { refreshAnalytics(); }

window.refreshAnalytics = function() {
    const orders = getOrders(), products = getProducts();
    axKPIs(orders); axWaves(); axSalesBars('daily'); axRadial(); axGrowthCanvas();
    axTopProducts(products); axCatBars(); axActions(orders); axPayDonut(orders);
    axMetrics(orders); axInsights(orders, products);
};

function axKPIs(o) {
    const el=id=>document.getElementById(id);
    const paid=o.filter(x=>x.paymentStatus==='paid'), rev=paid.reduce((s,x)=>s+x.total,0);
    const pend=o.filter(x=>['order-received','processing','packed'].includes(x.deliveryStatus)).length;
    const cod=o.filter(x=>x.paymentType==='cod').length;
    const custs=[...new Set(o.map(x=>x.customer.email))].length;
    if(el('ax-revenue'))el('ax-revenue').textContent='$'+rev.toLocaleString();
    if(el('ax-orders'))el('ax-orders').textContent=o.length;
    if(el('ax-pending'))el('ax-pending').textContent=pend;
    if(el('ax-cod'))el('ax-cod').textContent=cod;
    if(el('ax-customers'))el('ax-customers').textContent=custs;
}

function axWaves() {
    ['wave-revenue','wave-orders','wave-pending','wave-cod','wave-customers'].forEach(id=>{
        const el=document.getElementById(id); if(!el)return; el.innerHTML='';
        Array.from({length:14},()=>15+Math.random()*85).forEach(v=>{
            const b=document.createElement('div');b.className='ax-wave-bar';b.style.height=v+'%';el.appendChild(b);
        });
    });
}

window.axSalesPeriod = function(btn, period) {
    btn.parentElement.querySelectorAll('.ax-pill').forEach(p=>p.classList.remove('active'));
    btn.classList.add('active'); axSalesBars(period);
};

function axSalesBars(period) {
    const labels = period==='monthly'?['Jan','Feb','Mar','Apr','May','Jun']:period==='weekly'?['W1','W2','W3','W4']:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
    const vals = labels.map(()=>Math.floor(150+Math.random()*900));
    const max = Math.max(...vals);
    const bEl=document.getElementById('ax-sales-bars'), lEl=document.getElementById('ax-sales-labels');
    if(!bEl)return; bEl.innerHTML=''; lEl.innerHTML='';
    vals.forEach((v,i)=>{
        const bar=document.createElement('div');bar.className='ax-bar';
        bar.style.height=(v/max*100)+'%';
        bar.style.background=i%2===0?'linear-gradient(to top,#c98595,#e6b8c4)':'linear-gradient(to top,#b8a9d4,#d4c8e8)';
        bar.dataset.val='$'+v;bEl.appendChild(bar);
        const l=document.createElement('span');l.textContent=labels[i];lEl.appendChild(l);
    });
}

function axRadial() {
    const ring=document.getElementById('ax-radial-ring');
    const pctEl=document.getElementById('ax-radial-pct');
    const statsEl=document.getElementById('ax-radial-stats');
    if(!ring)return;
    const pct=71; ring.style.strokeDashoffset=339.3-(339.3*pct/100);
    if(pctEl)pctEl.textContent=pct+'%';
    if(statsEl)statsEl.innerHTML=[
        {label:"Women's",pct:'35%',color:'#c98595'},{label:"Men's",pct:'28%',color:'#b8a9d4'},
        {label:'Unisex',pct:'18%',color:'#a8d5c0'},{label:'Gift Sets',pct:'12%',color:'#f0c27f'},
        {label:'Oud',pct:'7%',color:'#e8a87c'}
    ].map(s=>`<div class="ax-rstat"><span class="ax-rstat-dot" style="background:${s.color}"></span>${s.label} <strong style="margin-left:auto">${s.pct}</strong></div>`).join('');
}

function axGrowthCanvas() {
    const c=document.getElementById('ax-growth-canvas'); if(!c)return;
    const ctx=c.getContext('2d'); const W=c.width,H=c.height; ctx.clearRect(0,0,W,H);
    const pts1=[40,55,35,70,60,90,75,95,80,110,100,120];
    const pts2=[20,30,25,40,35,50,45,55,50,60,55,65];
    const maxV=Math.max(...pts1)*1.2;
    function drawArea(pts,color,alpha){
        ctx.beginPath();ctx.moveTo(0,H);
        pts.forEach((v,i)=>{const x=i/(pts.length-1)*W,y=H-v/maxV*H;if(i===0)ctx.lineTo(x,y);else{const px=(i-1)/(pts.length-1)*W,py=H-pts[i-1]/maxV*H;const cx=(px+x)/2;ctx.bezierCurveTo(cx,py,cx,y,x,y);}});
        ctx.lineTo(W,H);ctx.closePath();ctx.fillStyle=color.replace('1)',alpha+')');ctx.fill();
        ctx.beginPath();pts.forEach((v,i)=>{const x=i/(pts.length-1)*W,y=H-v/maxV*H;if(i===0)ctx.moveTo(x,y);else{const px=(i-1)/(pts.length-1)*W,py=H-pts[i-1]/maxV*H;const cx=(px+x)/2;ctx.bezierCurveTo(cx,py,cx,y,x,y);}});
        ctx.strokeStyle=color;ctx.lineWidth=2;ctx.stroke();
    }
    drawArea(pts1,'rgba(201,133,149,1)',0.15);
    drawArea(pts2,'rgba(184,169,212,1)',0.12);
}

function axTopProducts(products) {
    const el=document.getElementById('ax-top-products'); if(!el)return;
    const top=[...products].sort((a,b)=>b.price-a.price).slice(0,7);
    const maxP=top[0]?.price||1;
    el.innerHTML=top.map((p,i)=>{
        const rc=i===0?'g':i===1?'s':i===2?'b':'';
        return `<div class="ax-prod-row"><span class="ax-prod-rank ${rc}">${i+1}</span><div class="ax-prod-info"><div class="ax-prod-name">${p.name}</div><div class="ax-prod-cat">${p.family||'Luxury'} Â· ${p.gender||'unisex'}</div></div><div class="ax-prod-bar"><div class="ax-prod-fill" style="width:${p.price/maxP*100}%"></div></div><span class="ax-prod-val">$${p.price}</span></div>`;
    }).join('');
}

function axCatBars() {
    const el=document.getElementById('ax-cat-bars'); if(!el)return;
    const cats=[{n:"Women's Perfume",v:35,c:'#c98595'},{n:"Men's Perfume",v:28,c:'#b8a9d4'},{n:'Unisex',v:18,c:'#a8d5c0'},{n:'Gift Sets',v:12,c:'#f0c27f'},{n:'Oud Collection',v:7,c:'#e8a87c'}];
    el.innerHTML=cats.map(c=>`<div class="ax-hbar"><div class="ax-hbar-head"><span>${c.n}</span><span>${c.v}%</span></div><div class="ax-hbar-track"><div class="ax-hbar-fill" style="width:${c.v}%;background:${c.c};"></div></div></div>`).join('');
}

function axActions(orders) {
    const el=document.getElementById('ax-action-list'); if(!el)return;
    const codPend=orders.filter(o=>o.paymentType==='cod'&&o.paymentStatus==='pending').length;
    const pendOrd=orders.filter(o=>['order-received','processing'].includes(o.deliveryStatus)).length;
    const items=[
        {icon:'ðŸšš',text:`${codPend} pending COD confirmations`,badge:'urgent',label:codPend+' pending'},
        {icon:'ðŸ“¦',text:`${pendOrd} orders awaiting processing`,badge:'warn',label:'Action needed'},
        {icon:'âš ï¸',text:'2 products running low on stock',badge:'warn',label:'Low stock'},
        {icon:'ðŸ’¸',text:'0 refund requests to review',badge:'info',label:'All clear'},
        {icon:'ðŸ†•',text:'3 new product submissions pending',badge:'info',label:'Review'},
        {icon:'â­',text:'12 new customer reviews to moderate',badge:'info',label:'New'}
    ];
    el.innerHTML=items.map(i=>`<div class="ax-action"><span class="ax-action-icon">${i.icon}</span><span class="ax-action-text">${i.text}</span><span class="ax-action-badge ${i.badge}">${i.label}</span></div>`).join('');
}

function axPayDonut(orders) {
    const donut=document.getElementById('ax-pay-donut'), legend=document.getElementById('ax-pay-legend');
    if(!donut)return;
    const onl=orders.filter(o=>o.paymentType==='online').length, cod=orders.filter(o=>o.paymentType==='cod').length, t=orders.length||1;
    const oP=Math.round(onl/t*100), cP=100-oP;
    donut.style.background=`conic-gradient(#c98595 0% ${oP}%, #b8a9d4 ${oP}% 100%)`;
    if(legend)legend.innerHTML=`<div class="legend-item"><span class="legend-dot" style="background:#c98595"></span>Online<span class="legend-value">${oP}%</span></div><div class="legend-item"><span class="legend-dot" style="background:#b8a9d4"></span>COD<span class="legend-value">${cP}%</span></div>`;
}

function axMetrics(orders) {
    const el=id=>document.getElementById(id);
    const paid=orders.filter(o=>o.paymentStatus==='paid');
    const rev=paid.reduce((s,o)=>s+o.total,0);
    const custs=[...new Set(orders.map(o=>o.customer.email))].length;
    const aov=orders.length?rev/orders.length:0;
    const clv=custs?rev/custs:0;
    const refR=orders.length?orders.filter(o=>o.paymentStatus==='refunded').length/orders.length*100:0;
    if(el('ax-aov'))el('ax-aov').textContent='$'+aov.toFixed(0);
    if(el('ax-clv'))el('ax-clv').textContent='$'+clv.toFixed(0);
    if(el('ax-retention'))el('ax-retention').textContent='68%';
    if(el('ax-refund-rate'))el('ax-refund-rate').textContent=refR.toFixed(1)+'%';
}

function axInsights(orders, products) {
    const el=document.getElementById('ax-insights'); if(!el)return;
    const paid=orders.filter(o=>o.paymentStatus==='paid');
    const rev=paid.reduce((s,o)=>s+o.total,0);
    const topP=products.length?[...products].sort((a,b)=>b.price-a.price)[0]:null;
    el.innerHTML=[
        {t:`<strong>Revenue:</strong> $${rev.toLocaleString()} from ${paid.length} paid orders`,c:'pos'},
        {t:`<strong>Men's Oud rising 18%</strong> â€” Feature in homepage carousel`,c:'pos'},
        {t:`<strong>COD Alert:</strong> ${orders.filter(o=>o.paymentType==='cod'&&o.paymentStatus==='pending').length} orders need follow-up`,c:'warn'},
        {t:`<strong>Top:</strong> ${topP?topP.name:'N/A'} at <strong>$${topP?topP.price:0}</strong>`,c:'pos'},
    ].map(i=>`<div class="ax-insight ${i.c}">${i.t}</div>`).join('');
}

window.exportAnalytics = function() {
    const orders=getOrders(),products=getProducts();
    const paid=orders.filter(o=>o.paymentStatus==='paid'),rev=paid.reduce((s,o)=>s+o.total,0);
    let r='CLOUDÃ‰ PERFUMES â€” ANALYTICS REPORT\n'+'='.repeat(50)+'\n\n';
    r+=`Revenue: $${rev.toLocaleString()}\nOrders: ${orders.length}\nProducts: ${products.length}\nAOV: $${(orders.length?rev/orders.length:0).toFixed(2)}\n\nTOP PRODUCTS:\n`;
    [...products].sort((a,b)=>b.price-a.price).slice(0,10).forEach((p,i)=>r+=`  ${i+1}. ${p.name} â€” $${p.price}\n`);
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([r],{type:'text/plain'}));a.download='cloude_analytics.txt';a.click();
    showToast('Report exported!');
};

document.addEventListener('DOMContentLoaded',()=>{
    const nav=document.querySelector('[data-target="analytics"]');
    if(nav)nav.addEventListener('click',()=>setTimeout(refreshAnalytics,100));
});


