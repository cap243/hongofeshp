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

  const topGradClasses = ["bg-gradient-to-b", "from-white/75", "via-white/30", "to-transparent", "pb-10"];
  const scrolledClasses = ["bg-base-100/95", "backdrop-blur", "shadow-sm"];

  const initialNavClass = isTransparentTop
    ? topGradClasses.join(" ")
    : scrolledClasses.join(" ");

  // SNS公式URL（3つとも正確なURLを生成）
  const snsUrls = {
    x: ["https:", "", "x" + ".com", "hongofes"].join("/"),
    instagram: ["https:", "", "www.instagram" + ".com", "hongofes2026", ""].join("/"),
    youtube: ["https:", "", "www.youtube" + ".com", "channel", "UCFoN9ypD5RIRvM_KPzEQDOg"].join("/")
  };

  // インラインSVGアイコン（読み込みタイミングに関係なく100%表示）
  const svgIcons = {
    x: `<svg aria-label="X" width="20" height="20" viewBox="0 0 24 24" class="fill-current"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path></svg>`,
    youtube: `<svg aria-label="YouTube" width="22" height="22" viewBox="0 0 24 24" class="fill-current"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"></path></svg>`,
    instagram: `<svg aria-label="Instagram" width="20" height="20" viewBox="0 0 24 24" class="fill-current"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"></path></svg>`
  };

  // 1. 共通ナビバーの挿入
  const headerEl = document.getElementById("global-header");
  if (headerEl) {
    headerEl.innerHTML = `
      <header id="main-navbar" class="navbar fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 lg:px-8 pt-3 ${initialNavClass}">
        <div class="navbar-start">
          <div class="dropdown">
            <div tabindex="0" role="button" class="p-2 lg:hidden hover:text-primary transition">
              <i data-lucide="menu" class="h-6 w-6"></i>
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
          <a href="index.html" class="flex items-center px-2 py-1 hover:opacity-75 transition">
            <img src="images/hongofes_logo_black_2027.png" alt="Hongo Festival 2027 本郷祭実行委員会" class="h-8 md:h-9 w-auto object-contain" />
          </a>
        </div>

        <div class="navbar-center hidden lg:flex">
          <ul class="menu menu-horizontal px-1 font-bold text-sm gap-1">
            <li><a href="about.html" class="hover:bg-transparent hover:text-primary transition">ABOUT</a></li>
            <li>
              <details>
                <summary class="hover:bg-transparent hover:text-primary transition">ACTIVITIES</summary>
                <ul class="p-2 bg-base-100 rounded-box shadow-md w-44 z-50">
                  <li><a href="activities.html#planning">企画・運営</a></li>
                  <li><a href="activities.html#pr">広報・デザイン</a></li>
                  <li><a href="activities.html#facility">会場・設備</a></li>
                  <li><a href="activities.html#operation">当日運営</a></li>
                </ul>
              </details>
            </li>
            <li><a href="projects.html" class="hover:bg-transparent hover:text-primary transition">PROJECTS</a></li>
            <li><a href="organization.html" class="hover:bg-transparent hover:text-primary transition">ORGANIZATION</a></li>
            <li><a href="archive.html" class="hover:bg-transparent hover:text-primary transition">ARCHIVE</a></li>
            <li><a href="news.html" class="hover:bg-transparent hover:text-primary transition">NEWS</a></li>
          </ul>
        </div>

        <div class="navbar-end gap-3">
          <a href="${snsUrls.x}" target="_blank" rel="noopener noreferrer" class="p-1.5 hidden sm:inline-flex hover:text-primary transition" aria-label="X">${svgIcons.x}</a>
          <a href="${snsUrls.youtube}" target="_blank" rel="noopener noreferrer" class="p-1.5 hidden sm:inline-flex hover:text-primary transition" aria-label="YouTube">${svgIcons.youtube}</a>
          <a href="${snsUrls.instagram}" target="_blank" rel="noopener noreferrer" class="p-1.5 hidden sm:inline-flex hover:text-primary transition" aria-label="Instagram">${svgIcons.instagram}</a>
          <a href="contact.html" class="btn btn-primary btn-sm ml-1">CONTACT</a>
        </div>
      </header>
    `;
  }
  // 2. 2段構成フッターの挿入
  const footerEl = document.getElementById("global-footer");
  if (footerEl) {
    footerEl.innerHTML = `
      <div class="mt-20 bg-base-200 text-base-content">
        <footer class="footer sm:footer-horizontal p-10 max-w-6xl mx-auto">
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

        <div class="border-base-300 border-t">
          <footer class="footer sm:footer-horizontal px-10 py-6 max-w-6xl mx-auto items-center">
            <aside class="grid-flow-col items-center gap-4">
              <img src="images/hongofes_logo_black_2027.png" alt="Hongo Festival 2027" class="h-9 w-auto object-contain" />
              <p class="text-xs leading-relaxed">
                <strong class="text-sm font-black">本郷祭実行委員会</strong>
                <br />
                Hongo Festival Executive Committee © 2027
              </p>
            </aside>
            <nav class="md:place-self-center md:justify-self-end">
              <div class="grid grid-flow-col gap-5 items-center">
                <a href="${snsUrls.x}" target="_blank" rel="noopener noreferrer" class="hover:text-primary transition" aria-label="X">${svgIcons.x}</a>
                <a href="${snsUrls.youtube}" target="_blank" rel="noopener noreferrer" class="hover:text-primary transition" aria-label="YouTube">${svgIcons.youtube}</a>
                <a href="${snsUrls.instagram}" target="_blank" rel="noopener noreferrer" class="hover:text-primary transition" aria-label="Instagram">${svgIcons.instagram}</a>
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
        navbar.classList.remove(...topGradClasses);
        navbar.classList.add(...scrolledClasses);
      } else {
        navbar.classList.add(...topGradClasses);
        navbar.classList.remove(...scrolledClasses);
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