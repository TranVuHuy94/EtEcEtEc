// ========================================
// Ẹt Ẹc Ẹt Ẹc — App Logic
// ========================================

(function () {
    'use strict';

    // ── State ──
    const state = {
        activeCategory: 'all',
        activePurpose: 'all',
        activeFlavor: 'all',
        searchQuery: '',
        sortBy: 'default',
        hideOutOfStock: false,
        wishlist: loadWishlist(), // { productId: quantity }
    };

    // ── DOM References ──
    const $ = (sel) => document.querySelector(sel);
    const $$ = (sel) => document.querySelectorAll(sel);

    const els = {
        searchInput: $('#searchInput'),
        productGrid: $('#productGrid'),
        noResults: $('#noResults'),
        resultCount: $('#resultCount'),
        categoryList: $('#categoryList'),
        countAll: $('#countAll'),
        sortSelect: $('#sortSelect'),
        hideOutOfStock: $('#hideOutOfStock'),
        purposeBarInner: $('.purpose-bar-inner'),
        flavorBarInner: $('.flavor-bar-inner'),
        activeFilters: $('#activeFilters'),
        mobileFilterToggle: $('#mobileFilterToggle'),
        mobileSidebarOverlay: $('#mobileSidebarOverlay'),
        sidebar: $('#sidebar'),
        // Wishlist
        wishlistToggle: $('#wishlistToggle'),
        wishlistCount: $('#wishlistCount'), // Keep for safety, but use plural below for UI updates
        wishlistCounts: $$('.wishlist-count'),
        floatingCart: $('#floatingCart'),
        wishlistOverlay: $('#wishlistOverlay'),
        wishlistPanel: $('#wishlistPanel'),
        wishlistClose: $('#wishlistClose'),
        wishlistBody: $('#wishlistBody'),
        wishlistTotal: $('#wishlistTotal'),
        sendMessenger: $('#sendMessenger'),
        copyOrder: $('#copyOrder'),
        // Back to top
        backToTop: $('#backToTop'),
    };

    // ── Init ──
    function init() {
        renderCategories();
        renderPurposes();
        renderFlavors();
        renderProducts();
        updateWishlistUI();
        bindEvents();
        updateCategoryCounts();
    }

    // ── Render Categories ──
    function renderCategories() {
        CATEGORIES.forEach((cat) => {
            const li = document.createElement('li');
            li.className = 'category-item';
            li.dataset.category = cat.id;
            li.innerHTML = `
        <span class="category-icon">${cat.icon}</span>
        <span class="category-name">${cat.name}</span>
        <span class="category-count" data-count-cat="${cat.id}">0</span>
      `;
            els.categoryList.appendChild(li);
        });
    }

    // ── Render Purposes ──
    function renderPurposes() {
        PURPOSES.forEach((p) => {
            const btn = document.createElement('button');
            btn.className = 'purpose-pill';
            btn.dataset.purpose = p.id;
            btn.innerHTML = `<span>${p.icon}</span> ${p.name}`;
            els.purposeBarInner.appendChild(btn);
        });
    }

    // ── Render Flavors ──
    function renderFlavors() {
        FLAVORS.forEach((f) => {
            const btn = document.createElement('button');
            btn.className = 'flavor-pill';
            btn.dataset.flavor = f.id;
            btn.innerHTML = `<span>${f.icon}</span> ${f.name}`;
            els.flavorBarInner.appendChild(btn);
        });
    }

    // ── Update Category Counts ──
    function updateCategoryCounts() {
        const filtered = getBaseFilteredProducts();
        els.countAll.textContent = filtered.length;
        CATEGORIES.forEach((cat) => {
            const count = filtered.filter((p) => p.category === cat.id).length;
            const el = document.querySelector(`[data-count-cat="${cat.id}"]`);
            if (el) el.textContent = count;
        });
    }

    // ── Get filtered products (without category filter for counts) ──
    function getBaseFilteredProducts() {
        let products = [...PRODUCTS];
        if (state.activePurpose !== 'all') {
            products = products.filter((p) => p.purposes.includes(state.activePurpose));
        }
        if (state.activeFlavor !== 'all') {
            const flavorIds = FLAVOR_MAP[state.activeFlavor] || [];
            products = products.filter((p) => flavorIds.includes(p.id));
        }
        if (state.searchQuery) {
            const q = state.searchQuery.toLowerCase();
            products = products.filter((p) => p.name.toLowerCase().includes(q));
        }
        if (state.hideOutOfStock) {
            products = products.filter((p) => p.inStock);
        }
        return products;
    }

    // ── Get fully filtered & sorted products ──
    function getFilteredProducts() {
        let products = getBaseFilteredProducts();
        if (state.activeCategory !== 'all') {
            products = products.filter((p) => p.category === state.activeCategory);
        }
        // Sort
        switch (state.sortBy) {
            case 'new':
                products.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
                break;
            case 'price-asc':
                products.sort((a, b) => a.price - b.price);
                break;
            case 'price-desc':
                products.sort((a, b) => b.price - a.price);
                break;
            case 'name-asc':
                products.sort((a, b) => a.name.localeCompare(b.name, 'vi'));
                break;
            case 'name-desc':
                products.sort((a, b) => b.name.localeCompare(a.name, 'vi'));
                break;
        }
        return products;
    }

    // ── Render Products ──
    function renderProducts() {
        const products = getFilteredProducts();
        els.resultCount.textContent = products.length;

        if (products.length === 0) {
            els.productGrid.innerHTML = '';
            els.noResults.style.display = 'block';
            return;
        }

        els.noResults.style.display = 'none';
        els.productGrid.innerHTML = products
            .map((p) => {
                const inWishlist = state.wishlist[p.id] > 0;
                const imageSrc = p.image || 'images/placeholder.svg';
                const categoryObj = CATEGORIES.find((c) => c.id === p.category);
                const categoryIcon = categoryObj ? categoryObj.icon : '📦';

                return `
        <div class="product-card ${!p.inStock ? 'out-of-stock' : ''}" data-id="${p.id}">
          <div class="product-image-wrapper">
            <img src="${imageSrc}" alt="${p.name}" class="product-image" loading="lazy"
                 onerror="this.src='images/placeholder.svg'">
            ${!p.inStock ? '<span class="badge-sold-out">Hết hàng</span>' : (p.isNew ? '<span class="badge-new">⭐ Mới</span>' : '')}
            <span class="badge-category">${categoryIcon}</span>
          </div>
          <div class="product-info">
            <h3 class="product-name" title="${p.name}">${p.name}</h3>
            <div class="product-price-row">
              <span class="product-price"><span class="currency">￥</span>${formatPrice(p.price)}</span>
              ${p.unit ? `<span class="product-unit">/ ${p.unit}</span>` : ''}
            </div>
            <div class="product-bottom-row">
              <div class="product-qty-controls">
                <span class="qty-label">SL:</span>
                <button class="qty-btn-sm" onclick="window.__app.changeCardQty(${p.id}, -1, event)">−</button>
                <input type="number" class="qty-input" id="qty-${p.id}" value="${inWishlist ? state.wishlist[p.id] : 1}" min="1" max="99"
                       onclick="event.stopPropagation()">
                <button class="qty-btn-sm" onclick="window.__app.changeCardQty(${p.id}, 1, event)">+</button>
              </div>
              <div class="product-actions">
                <button class="btn-add-wishlist ${inWishlist ? 'added' : ''}"
                        onclick="window.__app.toggleWishlist(${p.id}, event)"
                        ${!p.inStock ? 'disabled style="opacity:0.4;cursor:not-allowed"' : ''}>
                  ${inWishlist ? '✓ Đã thêm' : 'Thêm vào giỏ'}
                </button>
              </div>
            </div>
          </div>
        </div>`;
            })
            .join('');

        renderActiveFilters();
        updateCategoryCounts();
    }

    // ── Format price ──
    function formatPrice(price) {
        return price.toLocaleString('ja-JP');
    }

    // ── Render Active Filters ──
    function renderActiveFilters() {
        let html = '';
        if (state.activeCategory !== 'all') {
            const cat = CATEGORIES.find((c) => c.id === state.activeCategory);
            if (cat) {
                html += `<span class="active-filter-tag" onclick="window.__app.clearCategory()">
          ${cat.icon} ${cat.name} <span class="remove">✕</span>
        </span>`;
            }
        }
        if (state.activePurpose !== 'all') {
            const p = PURPOSES.find((p) => p.id === state.activePurpose);
            if (p) {
                html += `<span class="active-filter-tag" onclick="window.__app.clearPurpose()">
          ${p.icon} ${p.name} <span class="remove">✕</span>
        </span>`;
            }
        }
        if (state.activeFlavor !== 'all') {
            const f = FLAVORS.find((f) => f.id === state.activeFlavor);
            if (f) {
                html += `<span class="active-filter-tag" onclick="window.__app.clearFlavor()">
          ${f.icon} ${f.name} <span class="remove">✕</span>
        </span>`;
            }
        }
        if (state.searchQuery) {
            html += `<span class="active-filter-tag" onclick="window.__app.clearSearch()">
        🔍 "${state.searchQuery}" <span class="remove">✕</span>
      </span>`;
        }
        if (html) {
            html += `<button class="clear-all-btn" onclick="window.__app.clearAll()">Xóa tất cả</button>`;
        }
        els.activeFilters.innerHTML = html;
    }

    // ── Bind Events ──
    function bindEvents() {
        // Search
        let searchTimeout;
        els.searchInput.addEventListener('input', (e) => {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                state.searchQuery = e.target.value.trim();
                renderProducts();
            }, 250);
        });

        // Category
        els.categoryList.addEventListener('click', (e) => {
            const item = e.target.closest('.category-item');
            if (!item) return;

            if (state.activeCategory === item.dataset.category) {
                clearCategory();
            } else {
                $$('.category-item').forEach((el) => el.classList.remove('active'));
                item.classList.add('active');
                state.activeCategory = item.dataset.category;
                renderProducts();
            }
            closeSidebar();
        });

        // Purpose
        els.purposeBarInner.addEventListener('click', (e) => {
            const pill = e.target.closest('.purpose-pill');
            if (!pill) return;

            if (state.activePurpose === pill.dataset.purpose) {
                clearPurpose();
            } else {
                $$('.purpose-pill').forEach((el) => el.classList.remove('active'));
                pill.classList.add('active');
                state.activePurpose = pill.dataset.purpose;
                renderProducts();
            }
        });

        // Flavor
        els.flavorBarInner.addEventListener('click', (e) => {
            const pill = e.target.closest('.flavor-pill');
            if (!pill) return;

            if (state.activeFlavor === pill.dataset.flavor) {
                clearFlavor();
            } else {
                $$('.flavor-pill').forEach((el) => el.classList.remove('active'));
                pill.classList.add('active');
                state.activeFlavor = pill.dataset.flavor;
                renderProducts();
            }
        });

        // Sort
        els.sortSelect.addEventListener('change', (e) => {
            state.sortBy = e.target.value;
            renderProducts();
        });

        // Hide out of stock
        els.hideOutOfStock.addEventListener('change', (e) => {
            state.hideOutOfStock = e.target.checked;
            renderProducts();
        });

        // Mobile filter toggle
        els.mobileFilterToggle.addEventListener('click', () => {
            const isOpen = els.sidebar.classList.contains('mobile-open');
            if (isOpen) {
                closeSidebar();
            } else {
                openSidebar();
            }
        });

        // Overlay click closes sidebar
        els.mobileSidebarOverlay.addEventListener('click', closeSidebar);

        // Wishlist toggle
        els.wishlistToggle.addEventListener('click', openWishlist);
        if (els.floatingCart) {
            els.floatingCart.addEventListener('click', openWishlist);
        }
        els.wishlistClose.addEventListener('click', closeWishlist);
        els.wishlistOverlay.addEventListener('click', closeWishlist);

        // Send to Messenger
        els.sendMessenger.addEventListener('click', sendToMessenger);

        // Copy order
        els.copyOrder.addEventListener('click', copyOrderContent);

        // Scroll Events (Back to Top + Mobile Filter Toggle)
        let lastScrollTop = window.pageYOffset || document.documentElement.scrollTop;
        window.addEventListener('scroll', () => {
            const st = window.pageYOffset || document.documentElement.scrollTop;

            // Back to Top visibility
            els.backToTop.classList.toggle('visible', st > 400);

            // Mobile Filter Toggle visibility (Scroll Down -> Hide, Scroll Up -> Show)
            if (st > lastScrollTop && st > 100) {
                els.mobileFilterToggle.classList.add('scroll-hidden');
            } else {
                els.mobileFilterToggle.classList.remove('scroll-hidden');
            }
            lastScrollTop = st <= 0 ? 0 : st;
        }, { passive: true });
        els.backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });

        // Keyboard: Escape to close wishlist / sidebar
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                closeWishlist();
                closeSidebar();
            }
        });
    }

    // ── Sidebar Bottom Sheet ──
    function openSidebar() {
        els.sidebar.classList.add('mobile-open');
        els.mobileSidebarOverlay.classList.add('visible');
        document.body.style.overflow = 'hidden';
        els.mobileFilterToggle.textContent = '✕ Đóng';
        els.mobileFilterToggle.classList.remove('scroll-hidden'); // Ensure visible
    }

    function closeSidebar() {
        els.sidebar.classList.remove('mobile-open');
        els.mobileSidebarOverlay.classList.remove('visible');
        document.body.style.overflow = '';
        els.mobileFilterToggle.textContent = 'Danh mục & Sắp xếp';
    }

    // ── Wishlist Functions ──
    function toggleWishlist(productId, event) {
        if (event) event.stopPropagation();
        const qtyInput = document.getElementById(`qty-${productId}`);
        const qty = qtyInput ? Math.max(1, parseInt(qtyInput.value) || 1) : 1;
        if (state.wishlist[productId]) {
            delete state.wishlist[productId];
        } else {
            state.wishlist[productId] = qty;
        }
        saveWishlist();
        renderProducts();
        updateWishlistUI();
    }

    // ── Change Card Qty ──
    function changeCardQty(productId, delta, event) {
        if (event) event.stopPropagation();
        const input = document.getElementById(`qty-${productId}`);
        if (!input) return;
        let val = parseInt(input.value) || 1;
        val = Math.max(1, Math.min(99, val + delta));
        input.value = val;
        // If already in wishlist, update qty live
        if (state.wishlist[productId]) {
            state.wishlist[productId] = val;
            saveWishlist();
            updateWishlistUI();
        }
    }

    function updateWishlistQty(productId, delta) {
        if (!state.wishlist[productId]) return;
        state.wishlist[productId] = Math.max(1, state.wishlist[productId] + delta);
        saveWishlist();
        renderWishlistItems();
        updateWishlistUI();
        renderProducts();
    }

    function removeFromWishlist(productId) {
        delete state.wishlist[productId];
        saveWishlist();
        renderWishlistItems();
        updateWishlistUI();
        renderProducts();
    }

    function updateWishlistUI() {
        const count = Object.keys(state.wishlist).length;
        if (els.wishlistCounts) {
            els.wishlistCounts.forEach(el => {
                el.textContent = count;
                el.classList.toggle('hidden', count === 0);
            });
        }
    }

    function openWishlist() {
        els.wishlistOverlay.classList.add('open');
        els.wishlistPanel.classList.add('open');
        document.body.style.overflow = 'hidden';
        renderWishlistItems();
    }

    function closeWishlist() {
        els.wishlistOverlay.classList.remove('open');
        els.wishlistPanel.classList.remove('open');
        document.body.style.overflow = '';
    }

    function renderWishlistItems() {
        const ids = Object.keys(state.wishlist).map(Number);
        if (ids.length === 0) {
            els.wishlistBody.innerHTML = `
        <div class="wishlist-empty">
          <div class="empty-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 1.99-1.72l1.38-8.28H5.73"></path></svg>
          </div>
          <p>Chưa có sản phẩm nào.<br>Bấm <strong>"Thêm vào giỏ"</strong> ở mỗi sản phẩm để thêm vào đơn hàng.</p>
        </div>`;
            els.wishlistTotal.textContent = '￥0';
            return;
        }

        let total = 0;
        let html = '';
        ids.forEach((id) => {
            const p = PRODUCTS.find((prod) => prod.id === id);
            if (!p) return;
            const qty = state.wishlist[id];
            const subtotal = p.price * qty;
            total += subtotal;
            const imgSrc = p.image || 'images/placeholder.svg';

            html += `
        <div class="wishlist-item">
          <img src="${imgSrc}" alt="${p.name}" class="wishlist-item-img" onerror="this.src='images/placeholder.svg'">
          <div class="wishlist-item-info">
            <div class="wishlist-item-name">${p.name}</div>
            <div class="wishlist-item-price">￥${formatPrice(subtotal)}${p.unit ? ` <small style="font-weight:400;color:#999">/ ${p.unit}</small>` : ''}</div>
          </div>
          <div class="wishlist-item-qty">
            <button class="qty-btn" onclick="window.__app.updateQty(${id}, -1)">−</button>
            <span class="qty-value">${qty}</span>
            <button class="qty-btn" onclick="window.__app.updateQty(${id}, 1)">+</button>
          </div>
          <button class="wishlist-item-remove" onclick="window.__app.removeItem(${id})" title="Xóa">✕</button>
        </div>`;
        });

        els.wishlistBody.innerHTML = html;
        els.wishlistTotal.textContent = `￥${formatPrice(total)}`;
    }

    // ── Copy Order Content ──
    function copyOrderContent() {
        const msg = buildOrderMessage();
        if (!msg) return;
        navigator.clipboard.writeText(msg).then(() => {
            const btn = els.copyOrder;
            const original = btn.innerHTML;
            btn.innerHTML = '✓ Đã sao chép!';
            btn.style.background = '#E8F5E9';
            btn.style.color = '#2D8B4E';
            btn.style.borderColor = '#2D8B4E';
            setTimeout(() => {
                btn.innerHTML = original;
                btn.style.background = '';
                btn.style.color = '';
                btn.style.borderColor = '';
            }, 3000);
        }).catch(() => {
            alert('Không thể sao chép. Hãy thử lại.');
        });
    }

    // ── Build Order Message ──
    function buildOrderMessage() {
        const ids = Object.keys(state.wishlist).map(Number);
        if (ids.length === 0) return null;
        let msg = '🛒 ĐƠN HÀNG TỪ WEB:\n\n';
        let total = 0;
        ids.forEach((id) => {
            const p = PRODUCTS.find((prod) => prod.id === id);
            if (!p) return;
            const qty = state.wishlist[id];
            const subtotal = p.price * qty;
            total += subtotal;
            msg += `• ${p.name} x${qty} — ￥${formatPrice(subtotal)}`;
            if (p.unit) msg += ` (${p.unit})`;
            msg += '\n';
        });
        msg += `\n💰 TỔNG: ￥${formatPrice(total)}\n`;
        msg += '\n📋 Xin hãy xác nhận đơn hàng và gửi thông tin chuyển khoản. Cảm ơn!';
        return msg;
    }

    // ── Clear Filters ──
    function clearCategory() {
        state.activeCategory = 'all';
        $$('.category-item').forEach((el) => el.classList.remove('active'));
        document.querySelector('.category-item[data-category="all"]').classList.add('active');
        renderProducts();
    }

    function clearPurpose() {
        state.activePurpose = 'all';
        $$('.purpose-pill').forEach((el) => el.classList.remove('active'));
        document.querySelector('.purpose-pill[data-purpose="all"]').classList.add('active');
        renderProducts();
    }

    function clearSearch() {
        state.searchQuery = '';
        els.searchInput.value = '';
        renderProducts();
    }

    function clearAll() {
        clearCategory();
        clearPurpose();
        clearFlavor();
        clearSearch();
        state.sortBy = 'default';
        els.sortSelect.value = 'default';
        state.hideOutOfStock = false;
        els.hideOutOfStock.checked = false;
        renderProducts();
    }

    function clearFlavor() {
        state.activeFlavor = 'all';
        $$('.flavor-pill').forEach((el) => el.classList.remove('active'));
        document.querySelector('.flavor-pill[data-flavor="all"]').classList.add('active');
        renderProducts();
    }

    // ── Send to Messenger ──
    function sendToMessenger() {
        const msg = buildOrderMessage();
        if (!msg) return;
        const messengerUrl = 'https://www.facebook.com/messages/e2ee/t/7428271773952791';
        window.open(messengerUrl, '_blank');
        navigator.clipboard.writeText(msg).then(() => {
            const btn = els.sendMessenger;
            const original = btn.innerHTML;
            btn.innerHTML = '✓ Đã copy tin nhắn! Dán vào Messenger nhé!';
            btn.style.background = 'linear-gradient(135deg, #2D8B4E, #1B6B35)';
            setTimeout(() => {
                btn.innerHTML = original;
                btn.style.background = '';
            }, 4000);
        }).catch(() => {
            alert('Hãy copy tin nhắn sau và dán vào Messenger:\n\n' + msg);
        });
    }

    // ── LocalStorage ──
    function saveWishlist() {
        try {
            localStorage.setItem('etecetec_wishlist', JSON.stringify(state.wishlist));
        } catch (e) { /* ignore */ }
    }

    function loadWishlist() {
        try {
            return JSON.parse(localStorage.getItem('etecetec_wishlist')) || {};
        } catch (e) {
            return {};
        }
    }

    // ── Expose to global for inline onclick handlers ──
    window.__app = {
        toggleWishlist,
        changeCardQty,
        updateQty: updateWishlistQty,
        removeItem: removeFromWishlist,
        clearCategory,
        clearPurpose,
        clearFlavor,
        clearSearch,
        clearAll,
    };

    // ── Start ──
    document.addEventListener('DOMContentLoaded', init);
})();
