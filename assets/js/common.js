// aHR0cHM6Ly9naXRodWIuY29tL2x1b3N0MjYvYWNhZGVtaWMtaG9tZXBhZ2U=
$(function () {
    lazyLoadOptions = {
        scrollDirection: 'vertical',
        effect: 'fadeIn',
        effectTime: 300,
        placeholder: "",
        onError: function(element) {
            console.log('[lazyload] Error loading ' + element.data('src'));
        },
        afterLoad: function(element) {
            if (element.is('img')) {
                // remove background-image style
                element.css('background-image', 'none');
                element.css('min-height', '0');
            } else if (element.is('div')) {
                // set the style to background-size: cover; 
                element.css('background-size', 'cover');
                element.css('background-position', 'center');
            }
        }
    }

    $('img.lazy, div.lazy:not(.always-load)').Lazy({visibleOnly: true, ...lazyLoadOptions});
    $('div.lazy.always-load').Lazy({visibleOnly: false, ...lazyLoadOptions});

    $('[data-toggle="tooltip"]').tooltip()

    var $grid = $('.grid').masonry({
        "percentPosition": true,
        "itemSelector": ".grid-item",
        "columnWidth": ".grid-sizer"
    });
    // layout Masonry after each image loads
    $grid.imagesLoaded().progress(function () {
        $grid.masonry('layout');
    });

    $(".lazy").on("load", function () {
        $grid.masonry('layout');
    });
});

// ---------------------------------------------------------------------------
// Light / dark theme toggle (initial theme is set inline in <head>)
// ---------------------------------------------------------------------------
(function () {
    var root = document.documentElement;
    var btn = document.getElementById("theme-toggle");
    function apply(theme, persist) {
        root.setAttribute("data-theme", theme);
        if (persist) { try { localStorage.setItem("theme", theme); } catch (e) {} }
    }
    if (btn) {
        btn.addEventListener("click", function () {
            apply(root.getAttribute("data-theme") === "dark" ? "light" : "dark", true);
        });
    }
    // Follow the OS setting until the visitor picks a theme explicitly
    if (window.matchMedia) {
        var mq = window.matchMedia("(prefers-color-scheme: dark)");
        var onChange = function (e) {
            var stored = null;
            try { stored = localStorage.getItem("theme"); } catch (err) {}
            if (!stored) apply(e.matches ? "dark" : "light", false);
        };
        if (mq.addEventListener) mq.addEventListener("change", onChange); else if (mq.addListener) mq.addListener(onChange);
    }
})();

// ---------------------------------------------------------------------------
// Back-to-top button
// ---------------------------------------------------------------------------
(function () {
    var btn = document.getElementById("back-to-top");
    if (!btn) return;
    window.addEventListener("scroll", function () {
        btn.style.display = window.scrollY > 600 ? "block" : "none";
    }, { passive: true });
    btn.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
})();

// ---------------------------------------------------------------------------
// Click a publication cover (image or video) to see it full size
// ---------------------------------------------------------------------------
(function () {
    var box = document.createElement("div");
    box.className = "lightbox";
    box.innerHTML = '<img alt=""><video controls playsinline loop></video>';
    document.body.appendChild(box);
    var img = box.querySelector("img"), vid = box.querySelector("video");
    function close() { box.classList.remove("open"); vid.pause(); vid.removeAttribute("src"); vid.load(); }
    document.addEventListener("click", function (e) {
        var t = e.target;
        if (t.classList && t.classList.contains("zoomable")) {
            if (t.tagName === "VIDEO") {
                img.style.display = "none"; vid.style.display = "";
                vid.src = t.getAttribute("data-video"); vid.play().catch(function () {});
            } else {
                vid.style.display = "none"; img.style.display = "";
                img.src = t.getAttribute("data-src") || t.src;
            }
            box.classList.add("open");
        } else if (box.classList.contains("open") && t !== vid) {
            close();
        }
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && box.classList.contains("open")) close(); });
})();

// ---------------------------------------------------------------------------
// Video thumbnails: load and play only while on screen, never with reduced motion
// ---------------------------------------------------------------------------
(function () {
    var videos = document.querySelectorAll("video.cover-video");
    if (!videos.length) return;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) return;   // poster image stays
    var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
            var v = en.target;
            if (en.isIntersecting) {
                if (!v.src) { v.src = v.getAttribute("data-video"); }
                v.play().catch(function () {});
            } else if (!v.paused) {
                v.pause();
            }
        });
    }, { threshold: 0.25 });
    videos.forEach(function (v) { io.observe(v); });
})();
