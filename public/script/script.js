// Contador de visitas
let visitorCount = localStorage.getItem("visitorCount");
if (!visitorCount) {
  visitorCount = 0;
}
visitorCount++;
localStorage.setItem("visitorCount", visitorCount);

document.getElementById("visitor-count").textContent = visitorCount;

// Efecto de imágenes (por ejemplo, transición suave)
const heroImage = document.querySelector(".hero-image img");
heroImage.addEventListener("mouseenter", () => {
  heroImage.style.transform = "scale(1.1)";
  heroImage.style.transition = "transform 0.5s ease";
});

heroImage.addEventListener("mouseleave", () => {
  heroImage.style.transform = "scale(1)";
});

// =================== Toggle Claro/Oscuro =================== -->

(function () {
  const btn = document.getElementById("themeToggle");
  if (!btn) return;
  const isDark =
    document.documentElement.classList.contains("theme-dark") ||
    document.body.classList.contains("theme-dark");
  updateToggle(isDark);

  btn.addEventListener("click", function () {
    const nowDark = !(
      document.documentElement.classList.contains("theme-dark") ||
      document.body.classList.contains("theme-dark")
    );
    document.body.classList.toggle("theme-dark", nowDark);
    document.documentElement.classList.toggle("theme-dark", nowDark);
    try {
      localStorage.setItem("theme", nowDark ? "dark" : "light");
    } catch (e) {}
    updateToggle(nowDark);
  });

  function updateToggle(isDark) {
    btn.setAttribute("aria-pressed", String(isDark));
    btn.innerHTML = isDark
      ? '<i class="bi bi-moon-stars"></i><span class="d-none d-lg-inline">Oscuro</span>'
      : '<i class="bi bi-sun"></i><span class="d-none d-lg-inline">Claro</span>';
  }
})();
// =================== Ir al inicio =================== -->
// Añadir un evento al botón "Ir al inicio"

document.getElementById("goTop").addEventListener("click", (e) => {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: "smooth" });
});


// =================== GALERÍA AUTO (M/H + número) ===================
// =================== Toggle Claro/Oscuro ===================

/* === Deep links para Instagram y TikTok con fallback === */
(function () {
  function openInstagram(username) {
    var isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
    var nativeScheme =
      "instagram://user?username=" + encodeURIComponent(username);
    var universal = "https://instagram.com/_u/" + encodeURIComponent(username);
    var web = "https://instagram.com/" + encodeURIComponent(username) + "/";
    var first = isIOS ? universal : nativeScheme;
    var second = isIOS ? nativeScheme : universal;
    var start = Date.now();
    try {
      window.location.href = first;
    } catch (e) {}
    setTimeout(function () {
      if (Date.now() - start < 1500) {
        try {
          window.location.href = second;
        } catch (e) {}
      }
    }, 600);
    setTimeout(function () {
      if (Date.now() - start < 2200) {
        window.open(web, "_blank", "noopener");
      }
    }, 1200);
  }
  function openTiktok(username) {
    var intent =
      "intent://www.tiktok.com/@" +
      encodeURIComponent(username) +
      "#Intent;scheme=https;package=com.zhiliaoapp.musically;end";
    var web = "https://www.tiktok.com/@" + encodeURIComponent(username);
    var start = Date.now();
    try {
      window.location.href = intent;
    } catch (e) {}
    setTimeout(function () {
      if (Date.now() - start < 1800) {
        window.open(web, "_blank", "noopener");
      }
    }, 800);
  }
  // Delegación de eventos para <a data-social>
  document.addEventListener("click", function (e) {
    var a = e.target.closest("a[data-social]");
    if (!a) return;
    var social = a.getAttribute("data-social");
    var user = a.getAttribute("data-username");
    if (!user) return;
    e.preventDefault();
    if (social === "instagram") openInstagram(user);
    if (social === "tiktok") openTiktok(user);
  });
})();

// =================== GALERÍA AUTO (M/H + número) ===================


