(function () {
  var root = document.documentElement;

  function save(key, val) { try { localStorage.setItem(key, val); } catch (e) {} }

  /* 邮箱：页面加载后再拼出完整地址，防止爬虫从源码抓取 */
  document.querySelectorAll(".js-email").forEach(function (a) {
    var addr = a.getAttribute("data-u") + "\u0040" + a.getAttribute("data-d");
    a.setAttribute("href", "mailto:" + addr);
  });

  /* 语言切换 */
  var langBtn = document.getElementById("lang-toggle");
  if (langBtn) {
    langBtn.addEventListener("click", function () {
      var next = root.getAttribute("data-lang") === "en" ? "zh" : "en";
      root.setAttribute("data-lang", next);
      root.setAttribute("lang", next === "en" ? "en" : "zh-CN");
      save("site-lang", next);
    });
  }

  /* 深浅色切换 */
  var themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var cur = root.getAttribute("data-theme");
      if (!cur) cur = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
      var next = cur === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      save("site-theme", next);
    });
  }

  /* 论文 ABS / BIB 展开 */
  document.querySelectorAll(".pub-btn[data-toggle]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var body = btn.closest(".pub-body");
      var target = document.getElementById(btn.getAttribute("data-toggle"));
      if (!target) return;
      var opening = target.hidden;
      body.querySelectorAll(".pub-panel").forEach(function (p) { p.hidden = true; });
      body.querySelectorAll(".pub-btn[data-toggle]").forEach(function (b) { b.classList.remove("on"); });
      if (opening) { target.hidden = false; btn.classList.add("on"); }
    });
  });

  /* 复制 BibTeX */
  document.querySelectorAll(".copy-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var code = btn.parentElement.querySelector("code");
      if (!code || !navigator.clipboard) return;
      navigator.clipboard.writeText(code.textContent.trim()).then(function () {
        var old = btn.innerHTML;
        btn.textContent = "✓";
        setTimeout(function () { btn.innerHTML = old; }, 1200);
      });
    });
  });
})();
