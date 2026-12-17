var menuToggle = document.getElementById("menu-toggle");
var navbar = document.getElementById("navbar");
var copyStatus = document.getElementById("copy-status");

menuToggle.onclick = function() {
    navbar.classList.toggle("show");
    if (navbar.classList.contains("show")) {
        menuToggle.innerHTML = '<i class="fa-solid fa-xmark"></i>';
    } else {
        menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
    }
};

var navLinks = navbar.getElementsByTagName("a");
for (var i = 0; i < navLinks.length; i++) {
    navLinks[i].onclick = function() {
        navbar.classList.remove("show");
        menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
    };
}

var photoLightbox = document.getElementById("photo-lightbox");
var lightboxImage = document.getElementById("lightbox-image");
var lightboxNote = document.getElementById("lightbox-note");
var lightboxClose = document.getElementById("lightbox-close");
var activeTrigger = null;

function showPhotoLightbox(source, altText, triggerEl) {
    activeTrigger = triggerEl;

    if (source) {
        lightboxImage.src = source;
        lightboxImage.alt = altText || "";
        lightboxImage.hidden = false;
        lightboxNote.hidden = true;
    } else {
        lightboxImage.hidden = true;
        lightboxImage.removeAttribute("src");
        lightboxNote.hidden = false;
    }

    photoLightbox.hidden = false;
    document.body.classList.add("lightbox-open");
    lightboxClose.focus();
}

function closePhotoLightbox() {
    photoLightbox.hidden = true;
    lightboxImage.hidden = true;
    lightboxImage.removeAttribute("src");
    lightboxNote.hidden = true;

    if (albumModal.hidden) {
        document.body.classList.remove("lightbox-open");
    }

    if (activeTrigger) {
        activeTrigger.focus();
    }
}

lightboxClose.onclick = closePhotoLightbox;

lightboxImage.onerror = function() {
    lightboxImage.hidden = true;
    lightboxNote.hidden = false;
};

photoLightbox.onclick = function(event) {
    if (event.target === photoLightbox) {
        closePhotoLightbox();
    }
};

var certificateLinks = document.getElementsByClassName("certificate-zoom");
for (var i = 0; i < certificateLinks.length; i++) {
    certificateLinks[i].onclick = function(event) {
        event.preventDefault();
        showPhotoLightbox(this.href, this.getAttribute("data-alt"), this);
    };
}

var albumData = {
    portrait: {
        title: "Portrait Photography Album",
        photos: [
            { src: "images/portrait-1.jpg", alt: "Portrait photo 1" },
            { src: "images/portrait-2.jpg", alt: "Portrait photo 2" },
            { src: "images/portrait-3.jpg", alt: "Portrait photo 3" },
            { src: "images/portrait-4.jpg", alt: "Portrait photo 4" },
            { src: "images/portrait-5.jpg", alt: "Portrait photo 5" },
            { src: "images/portrait-6.jpg", alt: "Portrait photo 6" }
        ]
    },
    nature: {
        title: "Nature Photography Album",
        photos: [
            { src: "images/nature-1.jpg", alt: "Nature photo 1" },
            { src: "images/nature-2.jpg", alt: "Nature photo 2" },
            { src: "images/nature-3.jpg", alt: "Nature photo 3" },
            { src: "images/nature-4.jpg", alt: "Nature photo 4" },
            { src: "images/nature-5.jpg", alt: "Nature photo 5" },
            { src: "images/nature-6.jpg", alt: "Nature photo 6" }
        ]
    }
};

var albumModal = document.getElementById("album-modal");
var albumModalTitle = document.getElementById("album-modal-title");
var albumModalClose = document.getElementById("album-modal-close");
var albumGridView = document.getElementById("album-grid-view");

function openAlbumModal(albumKey, triggerEl) {
    var album = albumData[albumKey];
    if (!album) return;

    activeTrigger = triggerEl;
    albumModalTitle.textContent = album.title;
    albumGridView.innerHTML = "";

    for (var i = 0; i < album.photos.length; i++) {
        (function(photoItem) {
            var btn = document.createElement("button");
            btn.type = "button";
            btn.className = "album-modal-photo";
            btn.setAttribute("aria-label", "Zoom " + photoItem.alt);

            var img = document.createElement("img");
            img.src = photoItem.src;
            img.alt = photoItem.alt;
            img.onerror = function() {
                this.style.display = "none";
                btn.textContent = photoItem.alt;
            };

            btn.appendChild(img);
            btn.onclick = function() {
                showPhotoLightbox(photoItem.src, photoItem.alt, btn);
            };

            albumGridView.appendChild(btn);
        })(album.photos[i]);
    }

    albumModal.hidden = false;
    document.body.classList.add("lightbox-open");
    albumModalClose.focus();
}

function closeAlbumModal() {
    albumModal.hidden = true;
    albumGridView.innerHTML = "";

    if (photoLightbox.hidden) {
        document.body.classList.remove("lightbox-open");
    }

    if (activeTrigger) {
        activeTrigger.focus();
    }
}

albumModalClose.onclick = closeAlbumModal;

albumModal.onclick = function(event) {
    if (event.target === albumModal) {
        closeAlbumModal();
    }
};

var albumOpenButtons = document.getElementsByClassName("album-open-btn");
for (var i = 0; i < albumOpenButtons.length; i++) {
    albumOpenButtons[i].onclick = function() {
        var key = this.getAttribute("data-album");
        openAlbumModal(key, this);
    };
}

var gridPhotoButtons = document.getElementsByClassName("album-photo");
for (var i = 0; i < gridPhotoButtons.length; i++) {
    gridPhotoButtons[i].onclick = function() {
        var img = this.querySelector("img");
        if (img) {
            showPhotoLightbox(img.src, img.alt, this);
        }
    };
}

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        if (!photoLightbox.hidden) {
            closePhotoLightbox();
        } else if (!albumModal.hidden) {
            closeAlbumModal();
        }
    }
});

var copyButtons = document.getElementsByClassName("copy-btn");
for (var i = 0; i < copyButtons.length; i++) {
    copyButtons[i].onclick = function() {
        var textToCopy = this.getAttribute("data-copy");
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(textToCopy).then(function() {
                copyStatus.textContent = "Copied: " + textToCopy;
            }).catch(function() {
                copyStatus.textContent = "Contact: " + textToCopy;
            });
        } else {
            copyStatus.textContent = "Contact: " + textToCopy;
        }
    };
}