(function () {
    "use strict";
    const defaultCredentials = { email: "tagvery@admin.com", password: "tagvery@321" };
    const previousAdminEmails = ["brandify169@gmail.com", "tagvery123@gmail.com", "tavery@admin.com"];

    function credentials() {
        try {
            const saved = JSON.parse(localStorage.getItem("brandifyAdminCredentials") || "null");
            if (!saved) return defaultCredentials;
            if (previousAdminEmails.includes(String(saved.email || "").trim().toLowerCase())) {
                saved.email = defaultCredentials.email;
                saved.password = defaultCredentials.password;
                localStorage.setItem("brandifyAdminCredentials", JSON.stringify(saved));
            }
            return saved;
        } catch (error) {
            return defaultCredentials;
        }
    }

    function login(email, password) {
        if (window.BrandifyBackend && window.BrandifyBackend.isConfigured()) return false;
        const expected = credentials();
        const valid = String(email || "").trim().toLowerCase() === String(expected.email || "").trim().toLowerCase() &&
            String(password || "") === String(expected.password || "");
        if (valid) localStorage.setItem("brandifyAdminLoggedIn", "true");
        return valid;
    }

    async function guard() {
        if (window.BrandifyBackend && window.BrandifyBackend.isConfigured()) {
            try {
                await window.BrandifyBackend.refresh();
                const user = await window.BrandifyBackend.currentUser();
                const authorized = Boolean(user && window.BrandifyBackend.isAdmin());
                if (!authorized) window.location.replace("login.html");
                return authorized;
            } catch (error) {
                console.error("Could not verify the Tagvery admin session:", error);
                window.location.replace("login.html");
                return false;
            }
        }
        if (localStorage.getItem("brandifyAdminLoggedIn") !== "true") window.location.replace("login.html");
        return localStorage.getItem("brandifyAdminLoggedIn") === "true";
    }

    function logout() {
        localStorage.removeItem("brandifyAdminLoggedIn");
        const navigate = function () { window.location.href = "login.html"; };
        if (window.BrandifyBackend && window.BrandifyBackend.isConfigured()) window.BrandifyBackend.signOut().then(navigate).catch(navigate);
        else navigate();
    }

    window.BrandifyAdminAuth = { credentials: credentials, login: login, guard: guard, logout: logout };
})();