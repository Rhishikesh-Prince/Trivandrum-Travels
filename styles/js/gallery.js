

document.addEventListener("DOMContentLoaded", function () {

    // Mobile menu toggle
    const menuBtn = document.getElementById("menuBtn");
    const mobileMenu = document.getElementById("mobileMenu");
    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener("click", () => {
            mobileMenu.classList.toggle("menu-open");
        });
    }

    // Pagination variables
    const items = Array.from(document.querySelectorAll(".gallery-item"));
    const itemsPerPage = 12;
    let currentPage = 1;
    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");

    function showPage(page) {
        const start = (page - 1) * itemsPerPage;
        const end = start + itemsPerPage;

        items.forEach((item, idx) => {
            if (idx >= start && idx < end) {
                item.style.display = "inline-block";
            } else {
                item.style.display = "none";
            }
        });

        prevBtn.disabled = page === 1;
        nextBtn.disabled = end >= items.length;
    }

    // initialize
    showPage(currentPage);

    // pagination events
    if (prevBtn) prevBtn.addEventListener("click", () => {
        if (currentPage > 1) {
            currentPage--;
            showPage(currentPage);
            window.scrollTo({ top: document.getElementById("gallerySection").offsetTop - 100, behavior: "smooth" });
        }
    });
    if (nextBtn) nextBtn.addEventListener("click", () => {
        if (currentPage * itemsPerPage < items.length) {
            currentPage++;
            showPage(currentPage);
            window.scrollTo({ top: document.getElementById("gallerySection").offsetTop - 100, behavior: "smooth" });
        }
    });

    // LIGHTBOX
    const lightbox = document.getElementById("lightbox");
    const lightboxContent = document.getElementById("lightboxContent");
    const lightboxClose = document.getElementById("lightboxClose");

    // Click handler for .zoomable elements (images and videos)
    function openLightboxForElement(el) {
        // clear content
        lightboxContent.innerHTML = "";

        if (!el) return;

        if (el.tagName === "IMG") {
            const img = document.createElement("img");
            img.src = el.src;
            img.alt = el.alt || "";
            lightboxContent.appendChild(img);
        } else if (el.tagName === "VIDEO") {
            // get source URL (first source child)
            const srcEl = el.querySelector("source");
            const src = srcEl ? srcEl.src : el.currentSrc || el.src;
            const video = document.createElement("video");
            video.controls = true;
            video.autoplay = true;
            video.playsInline = true;
            video.muted = false; // allow user to unmute in lightbox
            const source = document.createElement("source");
            source.src = src;
            source.type = "video/mp4";
            video.appendChild(source);
            lightboxContent.appendChild(video);
            // ensure video starts to play
            video.play().catch(()=>{ /* autoplay blocked without user interaction sometimes */ });
        } else {
            // if click is on gallery-item wrapper, find inner img or video
            const innerImg = el.querySelector("img");
            const innerVideo = el.querySelector("video");
            if (innerImg) {
                openLightboxForElement(innerImg);
                return;
            } else if (innerVideo) {
                openLightboxForElement(innerVideo);
                return;
            }
        }

        // show lightbox
        lightbox.classList.add("show");
        lightbox.setAttribute("aria-hidden", "false");
    }

    // attach listeners to currently visible zoomable elements (will work across pages)
    function attachZoomableListeners() {
        const zoomElems = document.querySelectorAll(".zoomable");
        zoomElems.forEach(elem => {
            elem.removeEventListener("click", zoomClickHandler);
            elem.addEventListener("click", zoomClickHandler);
        });
    }

    function zoomClickHandler(e) {
        e.stopPropagation();
        openLightboxForElement(e.currentTarget);
    }

    // close lightbox and stop media
    function closeLightbox() {
        lightbox.classList.remove("show");
        lightbox.setAttribute("aria-hidden", "true");
        // remove inner content and stop any playing video
        const media = lightboxContent.querySelector("video");
        if (media) {
            media.pause();
            media.src = "";
            media.load();
        }
        lightboxContent.innerHTML = "";
    }

    // close clicking the close button or background
    if (lightboxClose) {
        lightboxClose.onclick = () => closeLightbox();
    }
    // click outside content to close
    lightbox.addEventListener("click", function (e) {
        if (e.target === lightbox) closeLightbox();
    });
    // esc key to close
    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") closeLightbox();
    });

    // re-attach listeners initially and on pagination actions (so hidden items don't get accidental clicks)
    attachZoomableListeners();

    // when page changes, re-attach (we call attach after showPage)
    // modify showPage so it attaches after change
    const origShowPage = showPage;
    showPage = function(page) {
        origShowPage(page);
        // attach listeners for currently visible elements
        attachZoomableListeners();
    };

    // re-run initial showPage to ensure attach runs
    showPage(currentPage);

});

