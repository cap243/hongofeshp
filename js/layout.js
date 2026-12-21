// ▼ DaisyUI v5 / Tailwind CSS v4 / Lucide の完全URLを動的に読み込む処理 ▼
(function loadCDNs() {
  const hostJsdelivr = "https://" + "cdn.jsdelivr.net";
  const hostUnpkg = "https://" + "unpkg.com";

  // 1. DaisyUI v5 CSS
  const daisyLink = document.createElement("link");
  daisyLink.rel = "stylesheet";
  daisyLink.type = "text/css";
  daisyLink.href = hostJsdelivr + "/npm/daisyui@5";
  document.head.appendChild(daisyLink);

  // 2. Tailwind CSS v4 Browser
  const twScript = document.createElement("script");
  twScript.src = hostJsdelivr + "/npm/@tailwindcss/browser@4";
  document.head.appendChild(twScript);

  // 3. Lucide Icons
  const lucideScript = document.createElement("script");
  lucideScript.src = hostUnpkg + "/lucide@latest";
  lucideScript.onload = () => {
    if (window.lucide) window.lucide.createIcons();
  };
  document.head.appendChild(lucideScript);
})();

document.addEventListener("DOMContentLoaded", () => {
  const isTransparentTop = document.body.dataset.transparentNav === "true";
  const initialNavClass = isTransparentTop
    ? "bg-transparent"
    : "bg-base-100/95 backdrop-blur shadow-sm";

  // 1. 共通ナビバーの挿入
  const headerEl = document.getElementById("global-header");
  if (headerEl) {
    headerEl.innerHTML = `
      <header id="main-navbar" class="navbar fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 lg:px-8 ${initialNavClass}">
        <div class="navbar-start">
          <div class="dropdown">
            <div tabindex="0" role="button" class="btn btn-ghost lg:hidden">
              <i data-lucide="menu" class="h-5 w-5"></i>
            </div>
            <ul tabindex="0" class="menu menu-sm dropdown-content bg-base-100 rounded-box z-50 mt-3 w-56 p-2 shadow-lg font-bold">
              <li><a href="about.html">ABOUT</a></li>
              <li>
                <details>
                  <summary>ACTIVITIES</summary>
                  <ul class="p-2">
                    <li><a href="activities.html#planning">企画・運営</a></li>
                    <li><a href="activities.html#pr">広報・デザイン</a></li>
                    <li><a href="activities.html#facility">会場・設備</a></li>
                    <li><a href="activities.html#operation">当日運営</a></li>
                  </ul>
                </details>
              </li>
              <li><a href="projects.html">PROJECTS</a></li>
              <li><a href="organization.html">ORGANIZATION</a></li>
              <li><a href="archive.html">ARCHIVE</a></li>
              <li><a href="news.html">NEWS</a></li>
              <li><a href="contact.html">CONTACT</a></li>
            </ul>
          </div>
          <a href="index.html" class="btn btn-ghost text-lg md:text-xl font-black tracking-wider gap-2">
            <i data-lucide="sparkles" class="w-5 h-5 text-primary"></i>
            本郷祭実行委員会
          </a>
        </div>

        <div class="navbar-center hidden lg:flex">
          <ul class="menu menu-horizontal px-1 font-bold text-sm">
            <li><a href="about.html">ABOUT</a></li>
            <li>
              <details>
                <summary>ACTIVITIES</summary>
                <ul class="p-2 bg-base-100 rounded-box shadow-md w-44 z-50">
                  <li><a href="activities.html#planning">企画・運営</a></li>
                  <li><a href="activities.html#pr">広報・デザイン</a></li>
                  <li><a href="activities.html#facility">会場・設備</a></li>
                  <li><a href="activities.html#operation">当日運営</a></li>
                </ul>
              </details>
            </li>
            <li><a href="projects.html">PROJECTS</a></li>
            <li><a href="organization.html">ORGANIZATION</a></li>
            <li><a href="archive.html">ARCHIVE</a></li>
            <li><a href="news.html">NEWS</a></li>
          </ul>
        </div>

        <div class="navbar-end gap-1">
          <a href="#" class="btn btn-ghost btn-circle btn-sm hidden sm:inline-flex" aria-label="X"><i data-lucide="twitter" class="w-4 h-4"></i></a>
          <a href="#" class="btn btn-ghost btn-circle btn-sm hidden sm:inline-flex" aria-label="Instagram"><i data-lucide="instagram" class="w-4 h-4"></i></a>
          <a href="contact.html" class="btn btn-primary btn-sm ml-1">CONTACT</a>
        </div>
      </header>
    `;
  }

  // 2. ご指定の2段構成フッターの挿入
  const footerEl = document.getElementById("global-footer");
  if (footerEl) {
    footerEl.innerHTML = `
      <div class="mt-20">
        <!-- 上段フッター：サイトマップリンク集 -->
        <footer class="footer sm:footer-horizontal bg-base-200 text-base-content p-10 max-w-6xl mx-auto">
          <nav>
            <h6 class="footer-title">COMMITTEE</h6>
            <a href="about.html" class="link link-hover">実行委員会について</a>
            <a href="organization.html" class="link link-hover">組織体制・役割</a>
            <a href="organization.html#schedule" class="link link-hover">年間活動スケジュール</a>
            <a href="archive.html" class="link link-hover">過去の活動・アーカイブ</a>
          </nav>
          <nav>
            <h6 class="footer-title">ACTIVITIES & PROJECTS</h6>
            <a href="activities.html#planning" class="link link-hover">企画・運営</a>
            <a href="activities.html#pr" class="link link-hover">広報・デザイン</a>
            <a href="activities.html#facility" class="link link-hover">会場・設備</a>
            <a href="activities.html#operation" class="link link-hover">当日運営</a>
            <a href="projects.html" class="link link-hover">主な取り組み</a>
          </nav>
          <nav>
            <h6 class="footer-title">INFORMATION</h6>
            <a href="news.html" class="link link-hover">お知らせ・活動報告</a>
            <a href="contact.html" class="link link-hover">お問い合わせ</a>
          </nav>
        </footer>

        <!-- 下段フッター：団体名・コピーライト・SNS -->
        <div class="bg-base-200 border-base-300 border-t">
          <footer class="footer sm:footer-horizontal bg-base-200 text-base-content px-10 py-6 max-w-6xl mx-auto items-center">
            <aside class="grid-flow-col items-center gap-3">
              <i data-lucide="sparkles" class="w-6 h-6 text-primary"></i>
              <p class="text-xs leading-relaxed">
                <strong class="text-sm font-black">本郷祭実行委員会</strong>
                <br />
                Hongo Festival Executive Committee © 2026
              </p>
            </aside>
            <nav class="md:place-self-center md:justify-self-end">
              <div class="grid grid-flow-col gap-4">
                <a href="#" class="btn btn-ghost btn-circle btn-sm" aria-label="X (Twitter)">
                  <i data-lucide="twitter" class="w-5 h-5"></i>
                </a>
                <a href="#" class="btn btn-ghost btn-circle btn-sm" aria-label="YouTube">
                  <i data-lucide="youtube" class="w-5 h-5"></i>
                </a>
                <a href="#" class="btn btn-ghost btn-circle btn-sm" aria-label="Instagram">
                  <i data-lucide="instagram" class="w-5 h-5"></i>
                </a>
              </div>
            </nav>
          </footer>
        </div>
      </div>
    `;
  }

  // 3. TOPページの透過ナビバー・スクロール切り替え制御
  if (isTransparentTop) {
    const navbar = document.getElementById("main-navbar");
    window.addEventListener("scroll", () => {
      if (window.scrollY > 50) {
        navbar.classList.remove("bg-transparent");
        navbar.classList.add("bg-base-100/95", "backdrop-blur", "shadow-sm");
      } else {
        navbar.classList.add("bg-transparent");
        navbar.classList.remove("bg-base-100/95", "backdrop-blur", "shadow-sm");
      }
    });
  }

  // 4. ドロップダウン外クリックで自動クローズ
  document.addEventListener("click", (e) => {
    document.querySelectorAll("details[open]").forEach((detail) => {
      if (!detail.contains(e.target)) detail.removeAttribute("open");
    });
  });

  if (window.lucide) window.lucide.createIcons();
});