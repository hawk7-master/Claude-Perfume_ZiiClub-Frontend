/* ==========================================================================
   CLOUDÉ PERFUMES | ACCOUNT LOGIC
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // Basic elements
    const dashboard = document.getElementById('account-dashboard');
    const navBtns = document.querySelectorAll('.acc-nav-btn');
    const sections = document.querySelectorAll('.acc-section');
    
    const nameEl = document.getElementById('acc-name');
    const emailEl = document.getElementById('acc-email');
    const phoneEl = document.getElementById('acc-phone');
    const genderEl = document.getElementById('acc-gender');
    const greetingEl = document.getElementById('user-greeting');

    // 1. Authentication Check
    // We give auth.js a moment to initialize and check the session
    setTimeout(() => {
        if (window.CloudeAuth && window.CloudeAuth.isLoggedIn()) {
            // User is logged in, show dashboard and populate data
            dashboard.style.display = 'block';
            populateUserData();
        } else {
            // User not logged in, enforce login
            if (window.CloudeAuth) {
                // Remove guest status if they try to access account
                localStorage.removeItem('cloude_guest');
                window.CloudeAuth.showLogin();
                
                // Add an observer to check when they log in to show the dashboard
                const checkLoginInterval = setInterval(() => {
                    if (window.CloudeAuth.isLoggedIn()) {
                        clearInterval(checkLoginInterval);
                        dashboard.style.display = 'block';
                        populateUserData();
                    }
                }, 1000);
            } else {
                window.location.href = 'index.html';
            }
        }
    }, 800);

    // 2. Populate Data
    function populateUserData() {
        const user = window.CloudeAuth.getUser();
        if (!user) return;

        const fullName = user.user_metadata?.full_name || 'Cloudé Guest';
        
        nameEl.textContent = fullName;
        emailEl.textContent = user.email;
        
        greetingEl.textContent = `Welcome back to the world of Cloudé, ${fullName.split(' ')[0]}.`;

        if (user.user_metadata?.phone) {
            phoneEl.textContent = user.user_metadata.phone;
        }
        
        if (user.user_metadata?.gender) {
            const g = user.user_metadata.gender;
            genderEl.textContent = g.charAt(0).toUpperCase() + g.slice(1);
        }
    }

    // 3. Tab Navigation
    navBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (btn.classList.contains('logout-btn')) return;

            // Remove active from all
            navBtns.forEach(b => b.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));

            // Add active to clicked
            btn.classList.add('active');
            const targetId = btn.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');
        });
    });
});
