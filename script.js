(function () {
  "use strict";

  /* ---------------- 主题管理：跟随系统 / 浅色 / 深色 ---------------- */
  var ThemeManager = {
    KEY: "theme",
    media: window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null,

    init: function () {
      this.toggle = document.getElementById("theme-toggle") || document.getElementById("themeToggle");
      this.menu = document.getElementById("themeMenu");
      this.options = Array.prototype.slice.call(document.querySelectorAll(".theme-option"));
      this.pref = this.readPref();
      this.apply(this.pref);

      var self = this;

      if (this.toggle && this.menu) {
        this.toggle.addEventListener("click", function (e) {
          e.stopPropagation();
          var open = self.menu.style.display === "block";
          self.menu.style.display = open ? "none" : "block";
          if (!open) self.highlight();
        });
        this.toggle.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            self.toggle.click();
          }
        });
      }

      this.options.forEach(function (opt) {
        opt.addEventListener("click", function (e) {
          e.stopPropagation();
          var pref = opt.getAttribute("data-theme");
          self.pref = pref;
          self.apply(pref);
          try {
            localStorage.setItem(self.KEY, pref);
          } catch (err) {}
          if (self.menu) self.menu.style.display = "none";
        });
      });

      // 点击空白处收起菜单
      document.addEventListener("click", function () {
        if (self.menu) self.menu.style.display = "none";
      });

      // 系统主题变化时，若当前为「跟随系统」则同步
      if (this.media) {
        var onChange = function () {
          if (self.pref === "system") self.apply("system");
        };
        if (this.media.addEventListener) this.media.addEventListener("change", onChange);
        else if (this.media.addListener) this.media.addListener(onChange);
      }
    },

    readPref: function () {
      try {
        return localStorage.getItem(this.KEY) || "system";
      } catch (e) {
        return "system";
      }
    },

    isDark: function (pref) {
      if (pref === "dark") return true;
      if (pref === "light") return false;
      return !!(this.media && this.media.matches);
    },

    apply: function (pref) {
      var dark = this.isDark(pref);
      document.documentElement.classList.toggle("dark-mode", dark);

      var meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute("content", dark ? "#212529" : "#f8f9fa");

      this.highlight();
    },

    highlight: function () {
      var self = this;
      this.options.forEach(function (opt) {
        opt.classList.toggle("active", opt.getAttribute("data-theme") === self.pref);
      });
    }
  };

  /* ---------------- 导航高亮：随滚动定位当前板块 ---------------- */
  function initNavHighlight() {
    var links = Array.prototype.slice.call(document.querySelectorAll(".nav a[data-nav]"));
    if (!links.length) return;

    var sections = links
      .map(function (link) {
        var id = link.getAttribute("data-nav");
        return { link: link, el: document.getElementById(id) || document.getElementById("about") };
      })
      .filter(function (item) {
        return !!item.el;
      });

    function setActive(id) {
      links.forEach(function (link) {
        link.classList.toggle("active", link.getAttribute("data-nav") === id);
      });
    }

    function update() {
      var offset = 120;
      var current = sections[0];
      for (var i = 0; i < sections.length; i++) {
        if (sections[i].el.getBoundingClientRect().top - offset <= 0) current = sections[i];
      }
      // 滚到底部时高亮最后一个有导航的板块
      if (window.innerHeight + window.pageYOffset >= document.documentElement.scrollHeight - 4) {
        for (var j = sections.length - 1; j >= 0; j--) {
          if (sections[j].el.getBoundingClientRect().top < window.innerHeight) {
            current = sections[j];
            break;
          }
        }
      }
      setActive(current.link.getAttribute("data-nav"));
    }

    var ticking = false;
    window.addEventListener(
      "scroll",
      function () {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(function () {
          update();
          ticking = false;
        });
      },
      { passive: true }
    );
    window.addEventListener("resize", update);
    update();
  }

  /* ---------------- 博客列表：标签筛选 + 关键词搜索 ---------------- */
  function initBlogFilter() {
    var list = document.getElementById("postList");
    if (!list) return;

    var items = Array.prototype.slice.call(list.querySelectorAll(".post-item"));
    var buttons = Array.prototype.slice.call(document.querySelectorAll("#tagFilter button"));
    var search = document.getElementById("postSearch");
    var empty = document.getElementById("emptyState");
    var activeTag = "all";

    function apply() {
      var q = search ? search.value.trim().toLowerCase() : "";
      var visible = 0;

      items.forEach(function (item) {
        var tagStr = item.getAttribute("data-tags") || "";
        var tags = tagStr.split(/\s+/);
        var matchTag = activeTag === "all" || tags.indexOf(activeTag) !== -1;
        var text = (item.textContent || "").toLowerCase();
        var matchQuery = !q || text.indexOf(q) !== -1;
        var show = matchTag && matchQuery;
        item.style.display = show ? "" : "none";
        if (show) visible++;
      });

      if (empty) empty.style.display = visible ? "none" : "block";
    }

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeTag = btn.getAttribute("data-tag") || "all";
        buttons.forEach(function (b) {
          b.classList.toggle("active", b === btn);
        });
        apply();
      });
    });

    if (search) search.addEventListener("input", apply);
  }

  /* ---------------- 启动 ---------------- */
  document.addEventListener("DOMContentLoaded", function () {
    ThemeManager.init();
    initNavHighlight();
    initBlogFilter();
  });
})();
