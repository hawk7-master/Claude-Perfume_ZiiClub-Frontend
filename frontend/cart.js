/* ==========================================================================
   CLOUDÉ PERFUMES | CART LOGIC
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    const cartContainer = document.getElementById('cart-items-container');
    const subtotalEl = document.getElementById('summary-subtotal');
    const totalEl = document.getElementById('summary-total');
    const checkoutBtn = document.getElementById('checkout-btn');

    let cart = JSON.parse(localStorage.getItem('cloud_cart')) || [];

    function updateCartBadge() {
        const badges = document.querySelectorAll('.cart-badge');
        badges.forEach(b => {
            b.textContent = cart.length;
            b.style.display = cart.length > 0 ? 'flex' : 'none';
        });
    }

    function saveCart() {
        localStorage.setItem('cloud_cart', JSON.stringify(cart));
        updateCartBadge();
        renderCart();
    }

    window.removeFromCart = function(cartId) {
        cart = cart.filter(item => item.cartId !== cartId);
        saveCart();
    };

    function renderCart() {
        updateCartBadge();
        cartContainer.innerHTML = '';

        if (cart.length === 0) {
            cartContainer.innerHTML = `
                <div class="cart-empty">
                    <p>Your collection is currently empty.</p>
                    <button class="glass-btn primary" onclick="window.location.href='shop.html'">
                        Explore Fragrances
                    </button>
                </div>
            `;
            subtotalEl.textContent = '$0.00';
            totalEl.textContent = '$0.00';
            checkoutBtn.disabled = true;
            checkoutBtn.style.opacity = '0.5';
            return;
        }

        let subtotal = 0;

        // XSS-safe escaping
        const esc = window.CloudeSecurity ? window.CloudeSecurity.escapeHTML : (s) => String(s);

        cart.forEach(item => {
            subtotal += parseFloat(item.price);
            
            const itemHTML = `
                <div class="cart-item">
                    <div class="cart-item-img-wrap">
                        <img src="${esc(item.image)}" alt="${esc(item.name)}" class="cart-item-img">
                    </div>
                    <div class="cart-item-details">
                        <span class="cart-item-brand">CLOUDÉ</span>
                        <h3 class="cart-item-title">${esc(item.name)}</h3>
                        <p class="cart-item-type">${esc(item.type)} · ${esc(item.size)}</p>
                        <span class="cart-item-price">$${item.price.toFixed(2)}</span>
                    </div>
                    <div class="cart-item-actions">
                        <button class="cart-item-remove" onclick="removeFromCart(${item.cartId})" aria-label="Remove item">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
                        </button>
                    </div>
                </div>
            `;
            cartContainer.insertAdjacentHTML('beforeend', itemHTML);
        });

        subtotalEl.textContent = '$' + subtotal.toFixed(2);
        totalEl.textContent = '$' + subtotal.toFixed(2);
        checkoutBtn.disabled = false;
        checkoutBtn.style.opacity = '1';
    }

    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', async () => {
            if (cart.length === 0) return;

            // Guest checkout allowed, but prompt login for better experience
            const user = window.CloudeAuth?.getUser();

            // Show inline checkout form
            showCheckoutForm(cart, user);
        });
    }

    function showCheckoutForm(cart, user) {
        const existing = document.getElementById('cloude-checkout-overlay');
        if (existing) existing.remove();

        const overlay = document.createElement('div');
        overlay.id = 'cloude-checkout-overlay';
        overlay.style.cssText = `
            position:fixed;inset:0;z-index:99999;
            background:rgba(80,50,60,0.4);backdrop-filter:blur(8px);
            display:flex;align-items:center;justify-content:center;padding:20px;
        `;
        overlay.innerHTML = `
            <div style="background:linear-gradient(145deg,rgba(255,255,255,0.95),rgba(250,240,245,0.9));
                border-radius:24px;padding:2rem;max-width:480px;width:100%;
                box-shadow:0 30px 60px rgba(180,140,160,0.25);
                border:1px solid rgba(255,255,255,0.8);max-height:90vh;overflow-y:auto;">
                <h3 style="font-family:'Cormorant Garamond',serif;font-size:1.6rem;color:#5a404b;margin:0 0 0.25rem;">Complete Your Order</h3>
                <p style="font-size:0.85rem;color:#8c6071;margin:0 0 1.5rem;">Total: <strong>$${cart.reduce((s,i)=>s+i.price,0).toFixed(2)}</strong></p>
                <div id="checkout-msg" style="display:none;padding:0.6rem 1rem;border-radius:10px;font-size:0.85rem;margin-bottom:1rem;"></div>
                <div style="display:flex;flex-direction:column;gap:0.8rem;">
                    <input id="co-name" placeholder="Full Name *" value="${user?.user_metadata?.full_name||''}" required
                        style="padding:0.75rem 1rem;border:1px solid rgba(200,160,180,0.4);border-radius:12px;font-size:0.9rem;outline:none;background:rgba(255,255,255,0.7);">
                    <input id="co-email" type="email" placeholder="Email Address *" value="${user?.email||''}" required
                        style="padding:0.75rem 1rem;border:1px solid rgba(200,160,180,0.4);border-radius:12px;font-size:0.9rem;outline:none;background:rgba(255,255,255,0.7);">
                    <input id="co-phone" placeholder="Phone Number *"
                        style="padding:0.75rem 1rem;border:1px solid rgba(200,160,180,0.4);border-radius:12px;font-size:0.9rem;outline:none;background:rgba(255,255,255,0.7);">
                    <input id="co-address" placeholder="Shipping Address *" required
                        style="padding:0.75rem 1rem;border:1px solid rgba(200,160,180,0.4);border-radius:12px;font-size:0.9rem;outline:none;background:rgba(255,255,255,0.7);">
                    <div style="display:flex;gap:0.6rem;">
                        <input id="co-city" placeholder="City" style="flex:1;padding:0.75rem 1rem;border:1px solid rgba(200,160,180,0.4);border-radius:12px;font-size:0.9rem;outline:none;background:rgba(255,255,255,0.7);">
                        <input id="co-pincode" placeholder="Pincode" style="width:110px;padding:0.75rem 1rem;border:1px solid rgba(200,160,180,0.4);border-radius:12px;font-size:0.9rem;outline:none;background:rgba(255,255,255,0.7);">
                    </div>
                    <select id="co-payment" style="padding:0.75rem 1rem;border:1px solid rgba(200,160,180,0.4);border-radius:12px;font-size:0.9rem;outline:none;background:rgba(255,255,255,0.7);cursor:pointer;">
                        <option value="cod">💵 Cash on Delivery</option>
                        <option value="online">💳 Online Payment</option>
                    </select>
                </div>
                <div style="display:flex;gap:0.8rem;margin-top:1.5rem;">
                    <button id="co-cancel" style="flex:1;padding:0.85rem;border:1px solid rgba(200,160,180,0.4);border-radius:12px;background:transparent;color:#8c6071;cursor:pointer;font-size:0.9rem;">Cancel</button>
                    <button id="co-place" style="flex:2;padding:0.85rem;border:none;border-radius:12px;background:linear-gradient(135deg,#c98595,#a87b8d);color:#fff;cursor:pointer;font-size:0.9rem;font-weight:600;letter-spacing:0.5px;">Place Order</button>
                </div>
            </div>
        `;
        document.body.appendChild(overlay);

        document.getElementById('co-cancel').onclick = () => overlay.remove();
        document.getElementById('co-place').onclick = () => placeOrder(cart, user, overlay);
    }

    async function placeOrder(cart, user, overlay) {
        const name    = document.getElementById('co-name').value.trim();
        const email   = document.getElementById('co-email').value.trim();
        const phone   = document.getElementById('co-phone').value.trim();
        const address = document.getElementById('co-address').value.trim();
        const city    = document.getElementById('co-city').value.trim();
        const pincode = document.getElementById('co-pincode').value.trim();
        const payment = document.getElementById('co-payment').value;

        const msgEl = document.getElementById('checkout-msg');

        function showMsg(text, type='error') {
            msgEl.style.display = 'block';
            msgEl.style.background = type==='success' ? 'rgba(60,180,120,0.1)' : 'rgba(220,80,80,0.1)';
            msgEl.style.color = type==='success' ? '#2a8a5f' : '#b83030';
            msgEl.textContent = text;
        }

        if (!name || !email || !address) { showMsg('Please fill in name, email and address.'); return; }

        // Sanitize inputs
        const S = window.CloudeSecurity;
        if (S) {
            const nameCheck = S.validateName(name);
            if (!nameCheck.valid) { showMsg(nameCheck.message); return; }
            const emailCheck = S.validateEmail(email);
            if (!emailCheck.valid) { showMsg(emailCheck.message); return; }
            const addrCheck = S.validateAddress(address);
            if (!addrCheck.valid) { showMsg(addrCheck.message); return; }
        }

        const btn = document.getElementById('co-place');
        btn.textContent = 'Placing Order...';
        btn.disabled = true;

        const subtotal = cart.reduce((s,i) => s + parseFloat(i.price), 0);

        const orderPayload = {
            user_id: user?.id || null,
            customer_name: name,
            customer_email: email,
            customer_phone: phone,
            shipping_address: address,
            shipping_city: city,
            shipping_pincode: pincode,
            subtotal: subtotal,
            shipping_fee: 0,
            total_amount: subtotal,
            payment_type: payment,
            payment_status: 'pending',
            delivery_status: 'order-received',
            items: cart.map(item => ({
                productId: item.productId || item.id || null,
                name: item.name,
                image: item.image,
                notes: item.notes || item.type,
                quantity: item.quantity || 1,
                price: item.price
            }))
        };

        try {
            let order = null;

            // Try Supabase first, fallback to localStorage
            if (window.CloudeDB && window.supabaseClient &&
                window.supabaseClient.supabaseUrl !== 'YOUR_SUPABASE_PROJECT_URL') {
                order = await window.CloudeDB.createOrder(orderPayload);
            } else {
                // LocalStorage fallback (prototype mode)
                const localOrders = JSON.parse(localStorage.getItem('cloud_orders') || '[]');
                const localOrder = {
                    ...orderPayload,
                    id: 'local-' + Date.now(),
                    order_number: 'CLD-' + Math.random().toString(36).substr(2,8).toUpperCase(),
                    created_at: new Date().toISOString(),
                    customer: { name, email, phone, address: `${address}, ${city} ${pincode}` },
                    total: subtotal,
                    items: orderPayload.items,
                    paymentType: payment
                };
                localOrders.push(localOrder);
                localStorage.setItem('cloud_orders', JSON.stringify(localOrders));
                order = localOrder;
            }

            showMsg(`Order #${order.order_number || order.id} placed successfully!`, 'success');

            // Clear cart
            cart = [];
            localStorage.setItem('cloud_cart', JSON.stringify(cart));
            updateCartBadge();

            setTimeout(() => {
                overlay.remove();
                renderCart();
            }, 2000);

        } catch (err) {
            console.error('Order error:', err);
            showMsg('Failed to place order: ' + err.message);
            btn.textContent = 'Place Order';
            btn.disabled = false;
        }
    }

    renderCart();
});

