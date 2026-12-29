(function () {
  "use strict";

  var pageUrl = window.location.origin + "/";
  var title = "Yazh Digital Marketing Services";
  var shareText = "Check out Yazh Digital Marketing Services – social media, ads, SEO & websites: ";
  var waNumber = (window.YAZH && window.YAZH.whatsapp) || "";
  var enc = encodeURIComponent;
  var modal = document.getElementById("modal");
  var modalBody = modal ? modal.querySelector(".modal-body") : null;
  var toastEl = document.querySelector(".toast");

  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { toastEl.classList.remove("show"); }, 2200);
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    var ta = document.createElement("textarea");
    ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); } finally { document.body.removeChild(ta); }
    return Promise.resolve();
  }

  function openWhatsApp(number, text) {
    window.open("https://wa.me/" + number + "?text=" + enc(text), "_blank", "noopener");
  }

  function openModal(html) {
    if (!modal) return;
    modalBody.innerHTML = html;
    if (typeof modal.showModal === "function") modal.showModal(); else modal.setAttribute("open", "");
  }
  function stopModalMedia() { if (modalBody) modalBody.querySelectorAll("video").forEach(function (v) { v.pause(); }); }
  function closeModal() { stopModalMedia(); if (modal.close) modal.close(); else modal.removeAttribute("open"); }
  if (modal) {
    modal.querySelector(".modal-close").addEventListener("click", closeModal);
    modal.addEventListener("click", function (e) { if (e.target === modal) closeModal(); });
    modal.addEventListener("close", stopModalMedia); // also covers the Esc key
  }

  // Year in footer
  var yr = document.getElementById("yr");
  if (yr) yr.textContent = new Date().getFullYear();

  // Show the real address of this card in the Share box
  var urlInput = document.getElementById("pageUrl");
  if (urlInput) urlInput.value = pageUrl;

  // Share popup: our own dialog (with a close button) instead of the device's
  // built-in share sheet, which a web page cannot add a close button to.
  function shareOption(href, icon, label, cls) {
    return '<a class="share-opt ' + (cls || "") + '" href="' + href + '" target="_blank" rel="noopener">' +
      '<span class="share-opt-icon"><svg aria-hidden="true"><use href="#' + icon + '"/></svg></span>' + label + '</a>';
  }
  function shareButton(attr, icon, label) {
    return '<button type="button" class="share-opt" ' + attr + '>' +
      '<span class="share-opt-icon"><svg aria-hidden="true"><use href="#' + icon + '"/></svg></span>' + label + '</button>';
  }
  document.querySelectorAll("[data-share]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var msg = shareText + pageUrl;
      openModal('<h3>Share this card</h3>' +
        '<div class="share-grid">' +
          shareOption("https://wa.me/?text=" + enc(msg), "i-wa", "WhatsApp", "share-opt--wa") +
          shareOption("https://www.facebook.com/sharer/sharer.php?u=" + enc(pageUrl), "i-fb", "Facebook") +
          shareOption("https://www.linkedin.com/sharing/share-offsite/?url=" + enc(pageUrl), "i-li", "LinkedIn") +
          shareOption("mailto:?subject=" + enc(title) + "&body=" + enc(msg), "i-mail", "Email") +
          shareButton("data-share-copy", "i-copy", "Copy link") +
          (navigator.share ? shareButton("data-share-more", "i-share", "More apps") : "") +
        '</div>');
      var copyBtn = modalBody.querySelector("[data-share-copy]");
      copyBtn.addEventListener("click", function () {
        copyText(pageUrl).then(function () { toast("Link copied!"); closeModal(); });
      });
      var moreBtn = modalBody.querySelector("[data-share-more]");
      if (moreBtn) moreBtn.addEventListener("click", function () {
        closeModal();
        navigator.share({ title: title, text: shareText, url: pageUrl }).catch(function () {});
      });
    });
  });

  document.querySelectorAll("[data-copy-link]").forEach(function (b) {
    b.addEventListener("click", function () { copyText(pageUrl).then(function () { toast("Link copied!"); }); });
  });

  // Larger QR codes (this card, and the payment QR)
  document.querySelectorAll("[data-show-qr]").forEach(function (b) {
    b.addEventListener("click", function () {
      openModal('<h3>Scan to open this card</h3>' +
        '<img class="modal-qr" src="/assets/img/site-qr.png" width="260" height="260" alt="QR code for this digital card">' +
        '<p>' + pageUrl + '</p>');
    });
  });
  document.querySelectorAll("[data-show-pay-qr]").forEach(function (b) {
    b.addEventListener("click", function () {
      openModal('<h3>Scan to pay</h3>' +
        '<img class="modal-qr" src="/assets/img/upi-qr.png" width="260" height="260" alt="UPI QR code to pay Yazh Digital Marketing Services">' +
        '<p>Google Pay / PhonePe / Paytm / any UPI app</p>');
    });
  });

  // Share this card to any WhatsApp number
  document.querySelectorAll("[data-wa-share]").forEach(function (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var num = f.elements.num.value.replace(/\D/g, "");
      if (num.length !== 10) { toast("Enter a 10-digit mobile number"); return; }
      openWhatsApp("91" + num, shareText + pageUrl);
    });
  });

  // Portfolio poster lightbox (opens the full-size image when data-full is set)
  document.querySelectorAll(".g-item").forEach(function (b) {
    b.addEventListener("click", function () {
      var img = b.querySelector("img");
      var src = b.getAttribute("data-full") || img.getAttribute("src");
      openModal('<img src="' + src + '" alt="' + img.getAttribute("alt").replace(/"/g, "&quot;") + '">');
    });
  });

  // Portfolio videos: play in the popup only when tapped (nothing downloads before that)
  document.querySelectorAll(".video-item").forEach(function (b) {
    b.addEventListener("click", function () {
      var img = b.querySelector("img");
      openModal('<video class="modal-video" src="' + b.getAttribute("data-video") + '" poster="' + img.getAttribute("src") + '" controls autoplay playsinline preload="auto"></video>');
    });
  });

  // Portfolio filter tabs
  var portTabs = document.querySelectorAll(".port-tab");
  portTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      var f = tab.getAttribute("data-filter");
      portTabs.forEach(function (t) {
        var on = t === tab;
        t.classList.toggle("is-active", on);
        t.setAttribute("aria-pressed", on ? "true" : "false");
      });
      document.querySelectorAll(".port-group").forEach(function (g) {
        g.hidden = !(f === "all" || g.getAttribute("data-cat") === f);
      });
    });
  });

  // Service "Enquiry" pre-selects the service in the enquiry form
  var select = document.getElementById("serviceSelect");
  document.querySelectorAll(".enq[data-service]").forEach(function (a) {
    a.addEventListener("click", function () {
      if (!select) return;
      var name = a.getAttribute("data-service");
      for (var i = 0; i < select.options.length; i++) {
        if (select.options[i].text === name) { select.selectedIndex = i; break; }
      }
    });
  });

  // Service WhatsApp button
  document.querySelectorAll("[data-wa-service]").forEach(function (b) {
    b.addEventListener("click", function () {
      openWhatsApp(waNumber, "Hi Yazh Digital, I would like to know more about " + b.getAttribute("data-wa-service") + ".");
    });
  });

  // Enquiry via WhatsApp
  document.querySelectorAll("[data-wa-enquiry]").forEach(function (b) {
    b.addEventListener("click", function () {
      var f = b.closest("form");
      var v = function (n) { var el = f.elements[n]; return el ? el.value.trim() : ""; };
      var msg = "Hi Yazh Digital, I have an enquiry.\n" +
        (v("name") ? "Name: " + v("name") + "\n" : "") +
        (v("phone") ? "Phone: " + v("phone") + "\n" : "") +
        (v("email") ? "Email: " + v("email") + "\n" : "") +
        (v("service") ? "Service: " + v("service") + "\n" : "") +
        (v("message") ? "Message: " + v("message") : "");
      openWhatsApp(waNumber, msg);
    });
  });

  // Star rating label
  var ratingText = document.querySelector(".rating-text");
  document.querySelectorAll(".stars input").forEach(function (r) {
    r.addEventListener("change", function () {
      if (ratingText) ratingText.textContent = r.value.replace(/^\d+ - /, "");
    });
  });

  // Active bottom-nav link + reveal on scroll
  var links = document.querySelectorAll(".bottom-nav a");
  if ("IntersectionObserver" in window) {
    var secObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          links.forEach(function (l) { l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id); });
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    document.querySelectorAll("main > section[id]").forEach(function (s) { secObs.observe(s); });

    var rev = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); rev.unobserve(e.target); } });
    }, { threshold: 0.08 });
    document.querySelectorAll(".service-card, .section-header, .g-item, .port-site, .video-item, .social-link, .section-block > .glass-card").forEach(function (el) { el.classList.add("reveal"); rev.observe(el); });
  }
})();
