// Translation Dictionary for Navbar Auth Buttons (Per Language)
var authTranslations = {
    'id': { signin: 'Masuk', signup: 'Daftar' },
    'en': { signin: 'Login', signup: 'Register' },
    'ja': { signin: 'ログイン', signup: '新規登録' },
    'ko': { signin: '로그인', signup: '회원가입' },
    'zh-CN': { signin: '登录', signup: '注册' },
    'ar': { signin: 'دخول', signup: 'تسجيل' },
    'de': { signin: 'Anmelden', signup: 'Registrieren' },
    'fr': { signin: 'Connexion', signup: "S'inscrire" },
    'es': { signin: 'Entrar', signup: 'Registrarse' },
    'ru': { signin: 'Войти', signup: 'Регистрация' }
};

function updateAuthNavButtons(langCode) {
    var t = authTranslations[langCode] || authTranslations['id'];
    var signinBtn = document.getElementById('it-nav-signin');
    var signupBtn = document.getElementById('it-nav-signup');
    var mSigninBtn = document.getElementById('it-mnav-signin');
    var mSignupBtn = document.getElementById('it-mnav-signup');

    if (signinBtn) signinBtn.textContent = t.signin;
    if (signupBtn) signupBtn.textContent = t.signup;
    if (mSigninBtn) mSigninBtn.textContent = t.signin;
    if (mSignupBtn) mSignupBtn.textContent = t.signup;
}

// Filter & Protect Sensitive Elements from Google Translate (Brand Logo, Tech Tags, Code, Auth)
function applyTranslateProtection() {
    var protectSelectors = [
        '#it-logo',
        '.it-f-brand',
        '#it-lang-dropdown-wrap',
        '#it-lang-dropdown',
        '#it-lang-btn',
        '#it-user-btn',
        '#it-user-menu',
        '.it-mobile-user-card',
        '#it-nav-signin',
        '#it-nav-signup',
        '#it-mnav-signin',
        '#it-mnav-signup',
        'code',
        'pre',
        'kbd',
        'samp',
        '.cr-chip',
        '.sks-chip',
        '.cr-logo',
        '.sks-avatar',
        '.it-status-dot',
        'a[href^="mailto:"]',
        'a[href^="tel:"]',
        'a[href*="wa.me"]',
        '.notranslate'
    ];

    protectSelectors.forEach(function(sel) {
        try {
            document.querySelectorAll(sel).forEach(function(el) {
                if (!el.classList.contains('notranslate')) {
                    el.classList.add('notranslate');
                }
                if (el.getAttribute('translate') !== 'no') {
                    el.setAttribute('translate', 'no');
                }
            });
        } catch (e) {}
    });
}

function googleTranslateElementInit() {
    applyTranslateProtection();
    if (!document.getElementById('google_translate_element')) {
        return;
    }
    new google.translate.TranslateElement({
        pageLanguage: 'id',
        autoDisplay: false
    }, 'google_translate_element');
    applyTranslateProtection();
}

// Custom Language Switcher Dropdown Controller
document.addEventListener('DOMContentLoaded', function() {
    applyTranslateProtection();

    var langWrap = document.getElementById('it-lang-dropdown-wrap');
    if (!langWrap) return;

    var langBtn = document.getElementById('it-lang-btn');
    var langDropdown = document.getElementById('it-lang-dropdown');
    var btnFlag = document.getElementById('it-lang-btn-flag');
    var btnCode = document.getElementById('it-lang-btn-code');
    var langItems = langDropdown.querySelectorAll('.it-lang-item');

    function toggleDropdown(open) {
        var isExpanded = open !== undefined ? open : langDropdown.hasAttribute('hidden');
        if (isExpanded) {
            langDropdown.removeAttribute('hidden');
            langBtn.setAttribute('aria-expanded', 'true');
        } else {
            langDropdown.setAttribute('hidden', '');
            langBtn.setAttribute('aria-expanded', 'false');
        }
    }

    langBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        var userMenu = document.getElementById('it-user-menu');
        if (userMenu) userMenu.setAttribute('hidden', '');
        var chatDrop = document.getElementById('it-chat-dropdown');
        if (chatDrop) chatDrop.setAttribute('hidden', '');
        toggleDropdown();
    });

    document.addEventListener('click', function(e) {
        if (!langWrap.contains(e.target)) {
            toggleDropdown(false);
        }
    });

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && !langDropdown.hasAttribute('hidden')) {
            toggleDropdown(false);
        }
    });

    function getSavedLang() {
        var match = document.cookie.match(/googtrans=\/id\/([a-zA-Z\-]+)/);
        if (match && match[1]) {
            return match[1];
        }
        return localStorage.getItem('it_selected_lang') || 'id';
    }

    function updateLanguageUI(langCode) {
        var matchedItem = null;
        langItems.forEach(function(item) {
            if (item.getAttribute('data-lang') === langCode) {
                item.classList.add('it-lang-active');
                matchedItem = item;
            } else {
                item.classList.remove('it-lang-active');
            }
        });

        if (matchedItem) {
            var code = matchedItem.getAttribute('data-code');
            var flagSvg = matchedItem.querySelector('.it-flag-icon').innerHTML;
            if (btnCode) btnCode.textContent = code;
            if (btnFlag) btnFlag.innerHTML = flagSvg;
        }

        // Dynamically adapt Login & Register buttons in Navbar
        updateAuthNavButtons(langCode);
        applyTranslateProtection();
    }

    function applyTranslation(langCode) {
        if (langCode === 'id') {
            document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
            document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=" + window.location.hostname + ";";
            document.cookie = "googtrans=/id/id; path=/;";
            document.cookie = "googtrans=/id/id; path=/; domain=" + window.location.hostname + ";";
        } else {
            document.cookie = "googtrans=/id/" + langCode + "; path=/;";
            document.cookie = "googtrans=/id/" + langCode + "; path=/; domain=" + window.location.hostname + ";";
        }

        localStorage.setItem('it_selected_lang', langCode);
        updateLanguageUI(langCode);
        applyTranslateProtection();

        var combo = document.querySelector('.goog-te-combo');
        if (combo) {
            combo.value = langCode;
            combo.dispatchEvent(new Event('change'));
        } else {
            window.location.reload();
        }
    }

    langItems.forEach(function(item) {
        item.addEventListener('click', function() {
            var lang = this.getAttribute('data-lang');
            toggleDropdown(false);
            applyTranslation(lang);
        });
    });

    var currentLang = getSavedLang();
    updateLanguageUI(currentLang);

    window.addEventListener('load', function() {
        var current = getSavedLang();
        updateLanguageUI(current);
        applyTranslateProtection();
        if (current && current !== 'id') {
            var combo = document.querySelector('.goog-te-combo');
            if (combo && combo.value !== current) {
                combo.value = current;
                combo.dispatchEvent(new Event('change'));
            }
        }
    });

    // Observe DOM changes to re-protect newly rendered nodes (AJAX/Modals)
    if (window.MutationObserver) {
        var observer = new MutationObserver(function() {
            applyTranslateProtection();
        });
        observer.observe(document.body, { childList: true, subtree: true });
    }
});

// Hapus banner bawaan Google Translate di bagian atas dan pulihkan posisi body
(function() {
    function purgeGoogleTranslateBanner() {
        var selectors = [
            '.goog-te-banner-frame',
            'iframe.goog-te-banner-frame',
            '.VIpgJd-ZVi9od-ORHb-OEVmcd',
            '.VIpgJd-ZVi9od-ORHb-OEVmcd-ti6hGc',
            '.VIpgJd-ZVi9od-aZ2wEe-wOHMyf',
            '#goog-gt-tt',
            '.goog-te-balloon-frame'
        ];
        selectors.forEach(function(sel) {
            document.querySelectorAll(sel).forEach(function(el) {
                el.style.setProperty('display', 'none', 'important');
                el.style.setProperty('visibility', 'hidden', 'important');
                el.style.setProperty('height', '0px', 'important');
                el.style.setProperty('opacity', '0', 'important');
                el.style.setProperty('pointer-events', 'none', 'important');
            });
        });

        if (document.body) {
            if (document.body.style.top && document.body.style.top !== '0px') {
                document.body.style.setProperty('top', '0px', 'important');
            }
            if (document.body.style.position && document.body.style.position !== 'static') {
                document.body.style.setProperty('position', 'static', 'important');
            }
        }
    }

    if (window.MutationObserver) {
        var observer = new MutationObserver(function() {
            purgeGoogleTranslateBanner();
        });
        observer.observe(document.documentElement, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ['style', 'class']
        });
    }

    window.addEventListener('load', purgeGoogleTranslateBanner);
    document.addEventListener('DOMContentLoaded', purgeGoogleTranslateBanner);
})();

window.googleTranslateElementInit = googleTranslateElementInit;
window.updateAuthNavButtons = updateAuthNavButtons;
window.applyTranslateProtection = applyTranslateProtection;
