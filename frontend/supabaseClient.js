// ═══════════════════════════════════════════════════════════════════
// ✨ CLOUDÉ — Supabase Client & Data Access Layer
// ═══════════════════════════════════════════════════════════════════
//
// SETUP INSTRUCTIONS:
// 1. Go to https://supabase.com → Your Project → Settings → API
// 2. Copy your "Project URL" and "anon / public" key
// 3. Set them in your Netlify environment variables:
//    SUPABASE_URL and SUPABASE_ANON_KEY
// 4. Or update the values below for local development
// 5. Run supabase_schema.sql in your Supabase SQL Editor
//
// SECURITY NOTE:
// The anon key is designed to be public — security comes from
// Row Level Security (RLS) policies in your Supabase schema.
// NEVER expose the service_role key in frontend code.
//
// ═══════════════════════════════════════════════════════════════════

// ── Supabase Configuration ──────────────────────────────────────
// These values are safe to include in frontend code because:
// 1. The anon key only grants access allowed by RLS policies
// 2. All sensitive operations use the service_role key server-side
// For production, you may also inject these via build-time config.
const SUPABASE_URL = 'https://asscizxkrvojsztroejq.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFzc2NpenhrcnZvanN6dHJvZWpxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzkxNzUzNTksImV4cCI6MjA5NDc1MTM1OX0.33P7AAMkx8inoW58jOijeCJxE8b6G5dHmtXkp72hFoI';

// Initialize Supabase Client
if (typeof supabase !== 'undefined') {
    window.supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
} else {
    console.error('Supabase JS not loaded. Add the CDN script before supabaseClient.js');
}

// ═══════════════════════════════════════════════════════════════════
// DATA ACCESS LAYER — CloudeDB
// Central async API for all Supabase operations
// ═══════════════════════════════════════════════════════════════════
window.CloudeDB = (function () {
    const db = () => window.supabaseClient;

    // ── PRODUCTS ────────────────────────────────────────────────────

    async function getProducts(filters = {}) {
        if (!db()) return [];
        let query = db().from('products').select('*').eq('is_visible', true);
        if (filters.category) query = query.eq('category', filters.category);
        if (filters.family) query = query.eq('family', filters.family);
        const { data, error } = await query.order('created_at', { ascending: false });
        if (error) { console.error('getProducts:', error.message); return []; }
        return data || [];
    }

    async function getProductById(id) {
        if (!db()) return null;
        const { data, error } = await db().from('products').select('*').eq('id', id).single();
        if (error) { console.error('getProductById:', error.message); return null; }
        return data;
    }

    async function createProduct(product) {
        if (!db()) return null;
        const { data, error } = await db().from('products').insert([product]).select().single();
        if (error) throw error;
        return data;
    }

    async function updateProduct(id, updates) {
        if (!db()) return null;
        const { data, error } = await db().from('products').update(updates).eq('id', id).select().single();
        if (error) throw error;
        return data;
    }

    async function deleteProduct(id) {
        if (!db()) return;
        const { error } = await db().from('products').delete().eq('id', id);
        if (error) throw error;
    }

    // ── CATEGORIES ───────────────────────────────────────────────────

    async function getCategories() {
        if (!db()) return [];
        const { data, error } = await db().from('categories').select('*').eq('is_visible', true).order('display_order');
        if (error) { console.error('getCategories:', error.message); return []; }
        return data || [];
    }

    async function createCategory(cat) {
        if (!db()) return null;
        const { data, error } = await db().from('categories').insert([cat]).select().single();
        if (error) throw error;
        return data;
    }

    async function updateCategory(id, updates) {
        if (!db()) return null;
        const { data, error } = await db().from('categories').update(updates).eq('id', id).select().single();
        if (error) throw error;
        return data;
    }

    async function deleteCategory(id) {
        if (!db()) return;
        const { error } = await db().from('categories').delete().eq('id', id);
        if (error) throw error;
    }

    // ── ORDERS ───────────────────────────────────────────────────────

    async function createOrder(orderPayload) {
        if (!db()) return null;
        const { items, ...orderData } = orderPayload;

        // 1. Create the order
        const { data: order, error: orderErr } = await db()
            .from('orders').insert([orderData]).select().single();
        if (orderErr) throw orderErr;

        // 2. Create order items
        if (items && items.length > 0) {
            const itemRows = items.map(item => ({
                order_id: order.id,
                product_id: item.productId || null,
                product_name: item.name,
                product_image: item.image || null,
                product_notes: item.notes || null,
                quantity: item.quantity || 1,
                unit_price: parseFloat(item.price)
            }));
            const { error: itemsErr } = await db().from('order_items').insert(itemRows);
            if (itemsErr) throw itemsErr;
        }

        return order;
    }

    async function getOrders(filters = {}) {
        if (!db()) return [];
        let query = db().from('orders').select(`*, order_items(*)`);
        if (filters.userId) query = query.eq('user_id', filters.userId);
        if (filters.paymentStatus) query = query.eq('payment_status', filters.paymentStatus);
        if (filters.deliveryStatus) query = query.eq('delivery_status', filters.deliveryStatus);
        const { data, error } = await query.order('created_at', { ascending: false });
        if (error) { console.error('getOrders:', error.message); return []; }
        return data || [];
    }

    async function updateOrder(id, updates) {
        if (!db()) return null;
        const { data, error } = await db().from('orders').update(updates).eq('id', id).select().single();
        if (error) throw error;
        return data;
    }

    // ── USERS ────────────────────────────────────────────────────────

    async function getUsers() {
        if (!db()) return [];
        const { data, error } = await db().from('users').select('*').order('created_at', { ascending: false });
        if (error) { console.error('getUsers:', error.message); return []; }
        return data || [];
    }

    async function getUserById(id) {
        if (!db()) return null;
        const { data, error } = await db().from('users').select('*').eq('id', id).single();
        if (error) return null;
        return data;
    }

    async function updateUser(id, updates) {
        if (!db()) return null;
        const { data, error } = await db().from('users').update(updates).eq('id', id).select().single();
        if (error) throw error;
        return data;
    }

    async function getUserOrders(userId) {
        return getOrders({ userId });
    }

    // ── SCENT PROFILES (AI Concierge) ────────────────────────────────

    async function saveScentProfile(profile) {
        if (!db()) return null;
        const user = window.CloudeAuth?.getUser();
        const payload = {
            ...profile,
            user_id: user?.id || null,
            session_id: user?.id || ('guest-' + Date.now())
        };
        const { data, error } = await db().from('scent_profiles').insert([payload]).select().single();
        if (error) { console.error('saveScentProfile:', error.message); return null; }
        return data;
    }

    // ── ANALYTICS ────────────────────────────────────────────────────

    async function getAnalyticsSummary() {
        if (!db()) return null;
        const { data, error } = await db().from('analytics_summary').select('*').single();
        if (error) { console.error('getAnalyticsSummary:', error.message); return null; }
        return data;
    }

    // ── FEEDBACK ─────────────────────────────────────────────────────

    async function submitFeedback(message, type = 'feedback', rating = null) {
        if (!db()) return;
        const user = window.CloudeAuth?.getUser();
        const { error } = await db().from('suggestions').insert([{
            message,
            type,
            rating,
            user_id: user?.id || null
        }]);
        if (error) throw error;
    }

    // ── PUBLIC API ───────────────────────────────────────────────────
    return {
        // Products
        getProducts, getProductById, createProduct, updateProduct, deleteProduct,
        // Categories
        getCategories, createCategory, updateCategory, deleteCategory,
        // Orders
        createOrder, getOrders, updateOrder,
        // Users
        getUsers, getUserById, updateUser, getUserOrders,
        // AI
        saveScentProfile,
        // Analytics
        getAnalyticsSummary,
        // Feedback
        submitFeedback
    };
})();
