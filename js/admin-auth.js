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
        const expected = credentials();
        const valid = String(email || "").trim().toLowerCase() === String(expected.email || "").trim().toLowerCase() &&
            String(password || "") === String(expected.password || "");
        if (valid) localStorage.setItem("brandifyAdminLoggedIn", "true");
        return valid;
    }

    async function guard() {
        if (localStorage.getItem("brandifyAdminLoggedIn") !== "true") window.location.replace("login.html");
        return localStorage.getItem("brandifyAdminLoggedIn") === "true";
    }

    function logout() {
        localStorage.removeItem("brandifyAdminLoggedIn");
        const navigate = function () { window.location.href = "login.html"; };
        navigate();
    }

    window.BrandifyAdminAuth = { credentials: credentials, login: login, guard: guard, logout: logout };
})();
