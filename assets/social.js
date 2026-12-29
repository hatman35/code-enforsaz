(function () {
  "use strict";

  // Social links: edit labels here or add entries. Changes appear at the top and in the footer.
  // To add another link, copy an entry and paste it into this list.
  // Optional pic: path to the small round picture shown inside the button.
  var socialLinks = [
    { name: "Facebook", label: "Follow 3 5 Ent (18+)", pic: "assets/emblem-cutout.png", note: "18+ only: harsh language and adult topics.", url: "https://www.facebook.com/share/1DrhNTsUHN/?mibextid=wwXIfr" },
    { name: "Facebook", label: "Shop 3 5's Spectacular Customs", pic: "assets/emblem-cutout.png", fullWidthOnMobile: true, url: "https://www.facebook.com/share/1EAVwfFmNR/?mibextid=wwXIfr" },
    { name: "Facebook", label: "Shop 3 5's Custom Toys & Accessories", pic: "assets/emblem-cutout.png", fullWidthOnMobile: true, url: "https://www.facebook.com/share/1Q7Bae7By8/?mibextid=wwXIfr" },
    { name: "Facebook", label: "Follow 3 5's Futuristic Innovative Technologies", pic: "assets/emblem-cutout.png", fullWidthOnMobile: true, url: "https://www.facebook.com/share/1AX8cKrHKf/?mibextid=wwXIfr" },
    { name: "Facebook", label: "Follow 3 5 Celebrity Spotlight News", pic: "assets/emblem-cutout.png", fullWidthOnMobile: true, url: "https://www.facebook.com/share/1Fu1R1KVQW/?mibextid=wwXIfr" },
    { name: "Facebook", label: "Follow 3 5's The Collection", pic: "assets/emblem-cutout.png", fullWidthOnMobile: true, url: "https://www.facebook.com/share/1FnuzVBogx/?mibextid=wwXIfr" },
    { name: "Facebook", label: "Follow 3 5's Animal & Nature Appreciation", pic: "assets/emblem-cutout.png", fullWidthOnMobile: true, url: "https://www.facebook.com/share/1CvNQuWZZ7/?mibextid=wwXIfr" },
    { name: "Facebook", label: "Follow 3 5 EATS", pic: "assets/emblem-cutout.png", fullWidthOnMobile: true, url: "https://www.facebook.com/share/1G7DzvKmqg/?mibextid=wwXIfr" },
    { name: "Facebook", label: "Follow 3 5's Health & Beauty", pic: "assets/emblem-cutout.png", fullWidthOnMobile: true, url: "https://www.facebook.com/share/1JQc3xHfg8/?mibextid=wwXIfr" },
    { name: "Facebook", label: "Join the 3 5 Support Group (18+)", pic: "assets/emblem-cutout.png", note: "18+ only: cannabis content, inspirational posts and support for others.", fullWidthOnMobile: true, url: "https://www.facebook.com/share/1EJ7CuyWJk/?mibextid=wwXIfr" },
    { name: "Facebook", label: "Follow Damien Stuckey", pic: "assets/roster/m13.jpg", url: "https://www.facebook.com/share/1DNf6MRmoE/?mibextid=wwXIfr" },
    { name: "Facebook", label: "Follow Stephanie Taylor Stuckey", pic: "assets/roster/f1.jpg", url: "https://www.facebook.com/share/1ESDaLwA7j/?mibextid=wwXIfr" },
    { name: "Facebook", label: "Follow Dee Stuckey", pic: "assets/roster/m12.jpg", url: "https://www.facebook.com/share/1MKrkqSRQy/?mibextid=wwXIfr" },
    { name: "Facebook", label: "Follow Kev Stone", pic: "assets/roster/m18.jpg", note: "Silver", url: "https://www.facebook.com/share/19FJ45tJXZ/?mibextid=wwXIfr" },
    { name: "Facebook", label: "Follow Kimberly Armstrong", pic: "assets/roster/f6.jpg", note: "Female Green", url: "https://www.facebook.com/share/1MmDLqAqqK/?mibextid=wwXIfr" },
    { name: "Facebook", label: "Follow Brad Looberman", pic: "assets/roster/m17.jpg", note: "White · The White Knight", url: "https://www.facebook.com/share/1CLAsQDASm/?mibextid=wwXIfr" },
    { name: "TikTok", label: "3 5 Ent on TikTok", pic: "assets/emblem-cutout.png", url: "https://www.tiktok.com/@3.5.ent" },
    { name: "TikTok", label: "Black the Hatman on TikTok Pro", pic: "assets/emblem-cutout.png", url: "https://pro.tiktok.com/t/ZP9mkroRKh489-CmZMw/" },
    { name: "YouTube", label: "Black the Hatman on YouTube", pic: "assets/emblem-cutout.png", url: "https://www.youtube.com/@blackthehatman35" },
    { name: "Instagram", label: "Black the Hatman on Instagram", pic: "assets/emblem-cutout.png", url: "https://www.instagram.com/35blackthehatman/" }
  ];

  var API = "https://abacus.jasoncameron.dev/";
  var NS = "hatman35-code-enforsaz";
  var VISIT_KEY = NS + "-visited";
  var LIKE_KEY = NS + "-liked";
  var memory = {};
  var visits = null;
  var likes = null;
  var liked = false;
  var likePending = false;
  var likeVersion = 0;
  var areas = [];
  var SVG = "http://www.w3.org/2000/svg";

  function getStore(type, key) {
    try {
      var value = window[type].getItem(key);
      if (value !== null) return value;
    } catch (e) {}
    return memory[type + ":" + key] || null;
  }

  function setStore(type, key, value) {
    memory[type + ":" + key] = value;
    try { window[type].setItem(key, value); } catch (e) {}
  }

  function request(action, key) {
    var controller = window.AbortController ? new AbortController() : null;
    var timer;
    var timeout = new Promise(function (_, reject) {
      timer = setTimeout(function () {
        if (controller) controller.abort();
        reject(new Error("Counter request timed out"));
      }, 8000);
    });
    var pending = Promise.resolve().then(function () {
      var options = { cache: "no-store", credentials: "omit", referrerPolicy: "no-referrer" };
      if (controller) options.signal = controller.signal;
      return fetch(API + action + "/" + NS + "/" + key, options);
    }).then(function (response) {
      if (action === "get" && response.status === 404) {
        return response.json().then(function (data) {
          if (data && data.error === "Key not found") return 0;
          throw new Error("Counter unavailable");
        });
      }
      if (!response.ok) throw new Error("Counter unavailable");
      return response.json().then(function (data) {
        if (!data || typeof data.value !== "number" || !isFinite(data.value) || data.value < 0) {
          throw new Error("Invalid counter response");
        }
        return data.value;
      });
    });
    return Promise.race([pending, timeout]).then(function (value) {
      clearTimeout(timer);
      return value;
    }, function (error) {
      clearTimeout(timer);
      throw error;
    });
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function icon(path) {
    var svg = document.createElementNS(SVG, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    var p = document.createElementNS(SVG, "path");
    p.setAttribute("d", path);
    svg.appendChild(p);
    return svg;
  }

  function showCount(node, value) {
    node.hidden = value === null;
    node.textContent = value === null ? "" : value.toLocaleString();
  }

  function render() {
    areas.forEach(function (area) {
      if (area.visits) {
        area.visits.hidden = visits === null;
        showCount(area.visitCount, visits);
        area.visitLabel.textContent = visits === 1 ? "visit" : "visits";
      }
      area.like.setAttribute("aria-pressed", liked ? "true" : "false");
      area.like.setAttribute("aria-disabled", liked || likePending ? "true" : "false");
      area.like.classList.toggle("ce-social-is-liked", liked);
      area.likeLabel.textContent = liked ? "Liked" : "Like";
      showCount(area.likeCount, likes);
      area.like.setAttribute("aria-label",
        (liked ? "You liked this page" : "Like this page") +
        (likes === null ? "" : ", " + likes.toLocaleString() + (likes === 1 ? " like" : " likes")));
      area.like.title = liked ? "You've already liked this page" : "Like this page";
    });
  }

  function animate(button) {
    var heart = button.querySelector("svg");
    heart.classList.remove("ce-social-pop");
    void heart.getBoundingClientRect();
    heart.classList.add("ce-social-pop");
  }

  function addLike(area) {
    if (getStore("localStorage", LIKE_KEY) === "1") liked = true;
    if (liked || likePending) {
      render();
      return;
    }
    likePending = true;
    likeVersion++;
    animate(area.like);
    render();

    var send = function () {
      if (getStore("localStorage", LIKE_KEY) === "1") {
        liked = true;
        return;
      }
      return request("hit", "likes").then(function (value) {
        liked = true;
        likes = value;
        setStore("localStorage", LIKE_KEY, "1");
        area.status.textContent = "Thanks for liking this page.";
      });
    };
    var task;
    try {
      task = navigator.locks && navigator.locks.request
        ? navigator.locks.request(LIKE_KEY, send)
        : Promise.resolve().then(send);
    } catch (e) {
      task = Promise.resolve().then(send);
    }
    Promise.resolve(task).catch(function () {
      likes = null;
      area.status.textContent = "";
      showLikeNotice(area);
    }).then(function () {
      likeVersion++;
      likePending = false;
      render();
    });
  }

  var noticeTimer;
  function showLikeNotice(area) {
    areas.forEach(function (a) { a.notice.hidden = true; });
    clearTimeout(noticeTimer);
    area.notice.hidden = false;
    area.status.textContent = area.notice.textContent;
    noticeTimer = setTimeout(function () { area.notice.hidden = true; }, 5000);
  }

  function build(footer) {
    var section = el("div", "ce-social " + (footer ? "ce-social-footer" : "ce-social-top"));
    section.setAttribute("role", "group");
    section.setAttribute("aria-label", footer ? "Like and follow" : "Visits, likes and follow");
    var row = el("div", "ce-social-row");
    section.appendChild(row);
    var area = { section: section };

    if (!footer) {
      area.visits = el("span", "ce-social-pill ce-social-visits");
      area.visits.appendChild(icon("M12 5c-5.5 0-9.5 5.2-10.7 7 1.2 1.8 5.2 7 10.7 7s9.5-5.2 10.7-7C21.5 10.2 17.5 5 12 5zm0 11.5A4.5 4.5 0 1 1 12 7.5a4.5 4.5 0 0 1 0 9zm0-7a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z"));
      area.visitCount = el("strong");
      area.visitLabel = el("span", "", "visits");
      area.visits.appendChild(area.visitCount);
      area.visits.appendChild(area.visitLabel);
      area.visits.hidden = true;
      row.appendChild(area.visits);
    }

    area.like = el("button", "ce-social-pill ce-social-like");
    area.like.type = "button";
    area.like.appendChild(icon("M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"));
    area.likeLabel = el("span", "", "Like");
    area.likeCount = el("span", "ce-social-like-count");
    area.like.appendChild(area.likeLabel);
    area.like.appendChild(area.likeCount);
    area.like.addEventListener("click", function (event) { addLike(area); });
    area.like.querySelector("svg").addEventListener("animationend", function () {
      this.classList.remove("ce-social-pop");
    });
    row.appendChild(area.like);

    socialLinks.forEach(function (social) {
      var link = el("a", "ce-social-pill ce-social-follow");
      link.href = social.url;
      if (social.fullWidthOnMobile) link.classList.add("ce-social-wide");
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      if (social.name === "Facebook") {
        link.appendChild(icon("M24 12a12 12 0 1 0-13.88 11.85v-8.38H7.08V12h3.04V9.36c0-3 1.79-4.67 4.53-4.67 1.31 0 2.68.24 2.68.24v2.95h-1.5c-1.49 0-1.96.93-1.96 1.87V12h3.33l-.53 3.47h-2.8v8.38A12 12 0 0 0 24 12z"));
      } else if (social.name === "TikTok") {
        link.appendChild(icon("M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"));
      } else if (social.name === "YouTube") {
        link.appendChild(icon("M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"));
      } else if (social.name === "Instagram") {
        link.appendChild(icon("M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.72 3.72 0 0 1-1.38-.9 3.72 3.72 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.88 5.88 0 0 0-2.13 1.38A5.88 5.88 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.3.79.72 1.46 1.38 2.13a5.88 5.88 0 0 0 2.13 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.88 5.88 0 0 0 2.13-1.38 5.88 5.88 0 0 0 1.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.88 5.88 0 0 0-1.38-2.13A5.88 5.88 0 0 0 19.86.63C19.1.33 18.22.13 16.95.07 15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z"));
      }
      var label = el("span", "", social.label);
      if (social.pic) {
        var pic = document.createElement("img");
        pic.className = "ce-social-pic" + (/^assets\/emblem(?:-cutout)?\.png$/.test(social.pic) ? " ce-social-pic-emblem" : "");
        pic.src = social.pic;
        pic.alt = "";
        pic.setAttribute("aria-hidden", "true");
        pic.width = 26;
        pic.height = 26;
        pic.loading = "lazy";
        link.appendChild(pic);
      }
      link.appendChild(label);
      link.setAttribute("aria-label", social.label + " (opens in a new tab)");
      if (social.note) {
        var group = el("div", "ce-social-noted");
        var note = el("span", "ce-social-warning", social.note);
        note.id = "ce-social-warning-" + (footer ? "footer" : "top") + "-" + socialLinks.indexOf(social);
        link.setAttribute("aria-describedby", note.id);
        group.appendChild(link);
        group.appendChild(note);
        row.appendChild(group);
      } else {
        row.appendChild(link);
      }
    });

    area.notice = el("p", "ce-social-notice", "Couldn't save your like right now. Please try again.");
    area.notice.setAttribute("aria-hidden", "true");
    area.notice.hidden = true;
    section.appendChild(area.notice);
    area.status = el("span", "ce-social-sr");
    area.status.setAttribute("role", "status");
    section.appendChild(area.status);
    areas.push(area);
    return section;
  }

  function init() {
    var hero = document.querySelector("header.hero .hero-inner");
    var footer = document.querySelector("footer.footer");
    if (hero) hero.insertBefore(build(false), hero.firstChild);
    if (footer) {
      var back = footer.querySelector(".totop");
      footer.insertBefore(build(true), back || null);
    }
    liked = getStore("localStorage", LIKE_KEY) === "1";
    render();

    var counted = getStore("sessionStorage", VISIT_KEY) === "1";
    if (!counted) setStore("sessionStorage", VISIT_KEY, "1");
    request(counted ? "get" : "hit", "visits").then(function (value) {
      visits = value;
      render();
    }, function () {
      visits = null;
      render();
    });

    var initialVersion = likeVersion;
    request("get", "likes").then(function (value) {
      if (initialVersion === likeVersion) likes = value;
      render();
    }, function () {
      if (initialVersion === likeVersion) likes = null;
      render();
    });

    window.addEventListener("storage", function (event) {
      if (event.key === LIKE_KEY || event.key === null) {
        try {
          liked = window.localStorage.getItem(LIKE_KEY) === "1";
        } catch (e) {}
        delete memory["localStorage:" + LIKE_KEY];
        if (liked) {
          var version = likeVersion;
          request("get", "likes").then(function (value) {
            if (version === likeVersion && !likePending) likes = value;
            render();
          }, function () {});
        }
        render();
      }
    });
  }

  try {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", init);
    } else {
      init();
    }
  } catch (e) {}
})();
