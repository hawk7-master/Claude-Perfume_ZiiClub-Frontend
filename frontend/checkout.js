/* ==========================================================
   CLOUDÉ — CHECKOUT.JS
   3-Step: Delivery → Payment → Review → Order + Invoice
   ========================================================== */

// ── State ──────────────────────────────────────────────────
const state = {
    items: [],          // products being purchased
    address: {},        // delivery address
    paymentMethod: 'cod',
    cardDetails: {},
    upiId: '',
    addrType: 'Home',
    orderData: null     // final placed order
};

// ── Init ───────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
    loadItems();
    renderSummary();
});

function loadItems() {
    // Priority 1: Direct "Buy Now" product from sessionStorage
    const buyNow = sessionStorage.getItem('cloude_buynow');
    if (buyNow) {
        try {
            const p = JSON.parse(buyNow);
            state.items = [{ ...p, quantity: 1 }];
            sessionStorage.removeItem('cloude_buynow');
            return;
        } catch(e) {}
    }
    // Priority 2: Full cart from localStorage
    const cart = JSON.parse(localStorage.getItem('cloud_cart') || '[]');
    if (cart.length > 0) {
        state.items = cart.map(i => ({ ...i, quantity: i.quantity || 1 }));
        return;
    }
    // Empty — redirect back
    window.location.href = 'shop.html';
}

// ── Render right-panel summary ────────────────────────────
function renderSummary() {
    const container = document.getElementById('summary-items');
    if (!container) return;
    container.innerHTML = '';

    const esc = window.CloudeSecurity ? window.CloudeSecurity.escapeHTML : (s) => String(s);

    let subtotal = 0;
    state.items.forEach(item => {
        const price = parseFloat(item.price) * (item.quantity || 1);
        subtotal += price;
        container.insertAdjacentHTML('beforeend', `
            <div class="sum-item">
                <img src="${esc(item.image || '')}" alt="${esc(item.name)}" class="sum-item-img" onerror="this.style.display='none'">
                <div class="sum-item-info">
                    <div class="sum-item-name">${esc(item.name)}</div>
                    <div class="sum-item-type">${esc(item.type || '')} · ${esc(item.size || '')}</div>
                </div>
                <div class="sum-item-price">$${price.toFixed(2)}</div>
            </div>
        `);
    });

    const tax = subtotal * 0.18;
    const total = subtotal + tax;

    document.getElementById('sum-subtotal').textContent = '$' + subtotal.toFixed(2);
    document.getElementById('sum-tax').textContent      = '$' + tax.toFixed(2);
    document.getElementById('sum-total').textContent    = '$' + total.toFixed(2);
    document.getElementById('sum-shipping').textContent = 'FREE';
}

// ── Step Navigation ────────────────────────────────────────
function goToStep(n) {
    [1, 2, 3].forEach(i => {
        document.getElementById(`step-${i}`)?.classList.add('hidden');
        const ind = document.getElementById(`step-ind-${i}`);
        if (ind) { ind.classList.remove('active', 'done'); }
    });
    document.getElementById(`step-${n}`)?.classList.remove('hidden');

    // Update step indicators
    for (let i = 1; i <= 3; i++) {
        const ind = document.getElementById(`step-ind-${i}`);
        if (!ind) continue;
        if (i < n) ind.classList.add('done');
        else if (i === n) ind.classList.add('active');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ── Address Type ──────────────────────────────────────────
window.setAddrType = function(type) {
    state.addrType = type;
    ['home','work','other'].forEach(t =>
        document.getElementById(`addr-${t}`)?.classList.remove('active'));
    document.getElementById(`addr-${type.toLowerCase()}`)?.classList.add('active');
};

// ── Step 1 → Step 2 ───────────────────────────────────────
window.proceedToPayment = function() {
    const errEl = document.getElementById('addr-err');
    errEl.style.display = 'none';

    const name  = v('del-name');
    const phone = v('del-phone');
    const email = v('del-email');
    const line1 = v('del-line1');
    const line2 = v('del-line2');
    const city  = v('del-city');
    const stateV= v('del-state');
    const pin   = v('del-pin');

    // Security-enhanced validation
    const S = window.CloudeSecurity;
    if (S) {
        const nameCheck = S.validateName(name);
        if (!nameCheck.valid) return showErr('addr-err', nameCheck.message);
        const phoneCheck = S.validatePhone(phone);
        if (!phoneCheck.valid) return showErr('addr-err', phoneCheck.message);
        const emailCheck = S.validateEmail(email);
        if (!emailCheck.valid) return showErr('addr-err', emailCheck.message);
        const addr1Check = S.validateAddress(line1);
        if (!addr1Check.valid) return showErr('addr-err', 'Flat/House: ' + addr1Check.message);
        const addr2Check = S.validateAddress(line2);
        if (!addr2Check.valid) return showErr('addr-err', 'Street/Area: ' + addr2Check.message);
        const cityCheck = S.validateName(city);
        if (!cityCheck.valid) return showErr('addr-err', 'City: ' + cityCheck.message);
        const stateCheck = S.validateName(stateV);
        if (!stateCheck.valid) return showErr('addr-err', 'State: ' + stateCheck.message);
        const pinCheck = S.validatePincode(pin);
        if (!pinCheck.valid) return showErr('addr-err', pinCheck.message);
    } else {
        // Fallback basic validation
        if (!name)            return showErr('addr-err', 'Please enter your full name.');
        if (!phone || phone.replace(/\D/g,'').length < 10) return showErr('addr-err', 'Please enter a valid 10-digit phone number.');
        if (!email || !email.includes('@')) return showErr('addr-err', 'Please enter a valid email address.');
        if (!line1)           return showErr('addr-err', 'Please enter your flat / house number.');
        if (!line2)           return showErr('addr-err', 'Please enter your street / area.');
        if (!city)            return showErr('addr-err', 'Please enter your city.');
        if (!stateV)          return showErr('addr-err', 'Please enter your state.');
        if (!pin || pin.length < 5 || pin.length > 6 || isNaN(pin)) return showErr('addr-err', 'Please enter a valid PIN code.');
    }

    state.address = { name, phone, email, line1, line2, city, state: stateV, pin, type: state.addrType };
    goToStep(2);
};

// ── Payment Selection ─────────────────────────────────────
window.selectPayment = function(method) {
    state.paymentMethod = method;
    ['cod','online'].forEach(m => {
        document.getElementById(`pay-${m}`)?.classList.remove('selected');
        document.getElementById(`radio-${m}`)?.classList.remove('selected');
    });
    document.getElementById(`pay-${method}`)?.classList.add('selected');
};

// ── Step 2 → Step 3 ──────────────────────────────────────
window.proceedToReview = function() {
    const errEl = document.getElementById('pay-err');
    errEl.style.display = 'none';

    buildReview();
    goToStep(3);
};

// ── Build Review Screen ───────────────────────────────────
function buildReview() {
    const a = state.address;
    const esc = window.CloudeSecurity ? window.CloudeSecurity.escapeHTML : (s) => String(s);

    document.getElementById('review-address').innerHTML = `
        <strong>${esc(a.name)}</strong> &nbsp;·&nbsp; ${esc(a.phone)}<br>
        ${esc(a.line1)}, ${esc(a.line2)}<br>
        ${esc(a.city)}, ${esc(a.state)} — ${esc(a.pin)}<br>
        <span style="color:#c98595;font-weight:600;">${esc(a.type)}</span>
    `;

    const payMap = { cod:'Cash on Delivery 💵', online:'Online Payment (Razorpay) 🌐' };
    document.getElementById('review-payment').textContent = payMap[state.paymentMethod] || 'Cash on Delivery';

    const itemsEl = document.getElementById('review-items');
    itemsEl.innerHTML = '';
    state.items.forEach(item => {
        const price = (parseFloat(item.price) * (item.quantity || 1)).toFixed(2);
        itemsEl.insertAdjacentHTML('beforeend', `
            <div class="review-item-row">
                <img src="${esc(item.image||'')}" class="review-item-img" onerror="this.style.display='none'">
                <div class="review-item-info">
                    <div class="review-item-name">${esc(item.name)}</div>
                    <div class="review-item-notes">${esc(item.notes||'')} · ${esc(item.type||'')} · ${esc(item.size||'')}</div>
                </div>
                <div class="review-item-price">$${price}</div>
            </div>
        `);
    });
}

// ── Place Order ───────────────────────────────────────────
window.placeOrder = async function() {
    const btn = document.getElementById('place-order-btn');
    btn.disabled = true;
    btn.textContent = 'Processing…';

    const errEl = document.getElementById('place-err');
    errEl.style.display = 'none';

    const a = state.address;
    const subtotal = state.items.reduce((s,i) => s + parseFloat(i.price) * (i.quantity||1), 0);
    const tax      = subtotal * 0.18;
    const total    = subtotal + tax;

    const orderPayload = {
        user_id: window.CloudeAuth?.getUser()?.id || null,
        customer_name:    a.name,
        customer_email:   a.email,
        customer_phone:   a.phone,
        shipping_address: `${a.line1}, ${a.line2}`,
        shipping_city:    a.city,
        shipping_state:   a.state,
        shipping_pincode: a.pin,
        subtotal:         parseFloat(subtotal.toFixed(2)),
        shipping_fee:     0,
        total_amount:     parseFloat(total.toFixed(2)),
        payment_type:     state.paymentMethod === 'cod' ? 'cod' : 'online',
        payment_status:   state.paymentMethod === 'cod' ? 'pending' : 'pending',
        delivery_status:  'order-received',
        items: state.items.map(item => ({
            productId:    item.id || null,
            name:         item.name,
            image:        item.image || null,
            notes:        item.notes || null,
            quantity:     item.quantity || 1,
            price:        parseFloat(item.price)
        }))
    };

    try {
        if (state.paymentMethod === 'online') {
            // 1. Fetch Order ID from Netlify Function
            const orderResp = await fetch('/.netlify/functions/createOrder', {
                method: 'POST',
                body: JSON.stringify({ amount: total, currency: 'INR' })
            });
            const orderData = await orderResp.json();

            if (!orderData.success) throw new Error(orderData.message || 'Failed to create Razorpay order');

            // 2. Open Razorpay Checkout
            const options = {
                key: 'rzp_test_replace_me', // ⚠️ Replace with your Razorpay key_id from environment/config
                // In production, fetch this from a server endpoint instead
                amount: orderData.amount,
                currency: orderData.currency,
                name: 'Cloudé Perfumes',
                description: 'Luxury Fragrance Order',
                image: 'assets/logo.png',
                order_id: orderData.order_id,
                handler: async function (response) {
                    btn.textContent = 'Verifying Payment…';
                    
                    // 3. Verify Payment Signature
                    const verifyResp = await fetch('/.netlify/functions/verifyPayment', {
                        method: 'POST',
                        body: JSON.stringify({
                            razorpay_order_id: response.razorpay_order_id,
                            razorpay_payment_id: response.razorpay_payment_id,
                            razorpay_signature: response.razorpay_signature,
                            orderData: orderPayload
                        })
                    });
                    
                    const verifyResult = await verifyResp.json();
                    
                    if (verifyResult.success) {
                        finalizeOrder(verifyResult.order || orderPayload, subtotal, tax, total);
                    } else {
                        throw new Error(verifyResult.message || 'Signature verification failed');
                    }
                },
                prefill: {
                    name: a.name,
                    email: a.email,
                    contact: a.phone
                },
                theme: {
                    color: '#c98595'
                },
                modal: {
                    ondismiss: function() {
                        btn.disabled = false;
                        btn.textContent = '🔒 Place Order';
                    }
                }
            };
            
            const rzp = new Razorpay(options);
            rzp.on('payment.failed', function (response){
                showErr('place-err', 'Payment failed: ' + response.error.description);
                btn.disabled = false;
                btn.textContent = '🔒 Place Order';
            });
            rzp.open();
            
        } else {
            // Cash On Delivery
            let order;
            if (window.CloudeDB && typeof window.supabaseClient !== 'undefined' && window.supabaseClient?.supabaseUrl !== 'YOUR_SUPABASE_PROJECT_URL') {
                order = await window.CloudeDB.createOrder(orderPayload);
            } else {
                const localOrders = JSON.parse(localStorage.getItem('cloud_orders') || '[]');
                order = {
                    ...orderPayload,
                    id:           'CLD-' + Math.random().toString(36).substr(2,8).toUpperCase(),
                    order_number: 'CLD-' + Math.random().toString(36).substr(2,8).toUpperCase(),
                    created_at:   new Date().toISOString()
                };
                localOrders.push(order);
                localStorage.setItem('cloud_orders', JSON.stringify(localOrders));
            }
            finalizeOrder(order, subtotal, tax, total);
        }
    } catch(err) {
        console.error('Order error:', err);
        showErr('place-err', 'Failed to place order: ' + err.message + '. Please try again.');
        btn.disabled = false;
        btn.textContent = '🔒 Place Order';
    }
};

function finalizeOrder(order, subtotal, tax, total) {
    localStorage.removeItem('cloud_cart');
    state.orderData = order;
    showSuccessScreen(order, subtotal, tax, total);
}

// ── Show Success + Invoice ────────────────────────────────
function showSuccessScreen(order, subtotal, tax, total) {
    const eta = new Date();
    eta.setDate(eta.getDate() + 5);
    const etaStr = eta.toLocaleDateString('en-IN', { day:'numeric', month:'long', year:'numeric' });

    document.getElementById('success-order-num').textContent = 'Order #' + (order.order_number || order.id);
    document.getElementById('success-eta').textContent = etaStr;
    document.getElementById('inv-date').textContent = new Date().toLocaleDateString('en-IN');
    document.getElementById('inv-order-num').textContent = order.order_number || order.id;
    document.getElementById('inv-subtotal').textContent = '$' + subtotal.toFixed(2);
    document.getElementById('inv-tax').textContent      = '$' + tax.toFixed(2);
    document.getElementById('inv-total').textContent    = '$' + total.toFixed(2);

    const payMap = { cod:'Cash on Delivery', online:'Online (Razorpay)' };
    document.getElementById('inv-payment').textContent = payMap[state.paymentMethod] || 'COD';

    const a = state.address;
    document.getElementById('inv-address').textContent = `${a.line1}, ${a.city} ${a.pin}`;

    const invItems = document.getElementById('inv-items');
    invItems.innerHTML = '';
    state.items.forEach(item => {
        const p = (parseFloat(item.price) * (item.quantity||1)).toFixed(2);
        invItems.insertAdjacentHTML('beforeend', `
            <div class="inv-item-row">
                <span class="inv-item-name">${item.name} × ${item.quantity||1}</span>
                <span>$${p}</span>
            </div>
        `);
    });

    document.getElementById('success-overlay').classList.remove('hidden');
}

// ── Helpers ────────────────────────────────────────────────
function v(id) { return (document.getElementById(id)?.value || '').trim(); }
function showErr(id, msg) {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = msg;
    el.style.display = 'block';
    el.scrollIntoView({ behavior:'smooth', block:'center' });
}
