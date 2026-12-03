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
// Click a publication cover to see it full size
// ---------------------------------------------------------------------------
(function () {
    var box = document.createElement("div");
    box.className = "lightbox";
    box.innerHTML = '<img alt="">';
    document.body.appendChild(box);
    var img = box.querySelector("img");
    document.addEventListener("click", function (e) {
        var t = e.target;
        if (t.classList && t.classList.contains("zoomable")) {
            img.src = t.getAttribute("data-src") || t.src;
            box.classList.add("open");
        } else if (box.classList.contains("open")) {
            box.classList.remove("open");
        }
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") box.classList.remove("open"); });
})();
