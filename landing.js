(function () {
  var SHOW_TAB = "plan";
  var REEL_PLAYING = true;
  var REEL_TIMER = 0;
  var SC_IDX = 0, SC_TIMER = 0;
  var SC_SHOTS = [
    ["today", "Your whole day on one screen", "पूरा दिन एक ही स्क्रीन पर"],
    ["practice", "Chapter-wise practice tests", "चैप्टर-वाइज़ प्रैक्टिस टेस्ट"],
    ["stars", "High-scoring chapters, starred", "ज़्यादा नंबर वाले चैप्टर, स्टार के साथ"],
    ["papers", "ICAI papers, MTPs & RTPs", "ICAI पेपर, MTP और RTP"],
    ["repeat", "Repeated exam questions", "बार-बार पूछे गए सवाल"],
    ["predictor", "Score predictor by subject", "सब्जेक्ट-वाइज़ स्कोर प्रेडिक्टर"]
  ];
  var LP_SHOTS = ["today", "stars", "practice", "papers", "predictor"];
  var LP_IDX = 0, LP_TIMER = 0;
  var REEL_ORDER = ["plan", "timer", "papers", "ai"];
  var LEVEL_TAB = "ca";
  var LANG = "en";
  try { LANG = localStorage.getItem("studify_lp_lang") || "en"; } catch (e) {}
  var REF_CODE = "";
  try { REF_CODE = (localStorage.getItem("studify_ref") || "").toUpperCase(); } catch (e) {}
  var AUTH_OPEN = false;
  var AUTH_MODE = "up";
  var VG_PLAT = (function () {
    try {
      var ua = navigator.userAgent || "";
      if (/Android/i.test(ua)) return "android";
      if (/Mac/i.test(ua)) return "macos";
    } catch (e) {}
    return "windows";
  })();
  var VG_LANG = LANG === "hi" ? "hi" : "hinglish";
  var VG_BASE = (typeof location !== "undefined" && /workers\.dev$/i.test(location.hostname))
    ? "https://studifyca.github.io/Studify/"
    : "";
  var VIDEO_GUIDES = {
    android: {
      name: "Android APK",
      icon: "📱",
      steps: "14 steps",
      desc: "Website → APK Download → Unknown Apps & Play Protect → Permissions → Focus Blocker → Full App Tour → Buddy Lock",
      descHi: "वेबसाइट → APK डाउनलोड → Unknown Apps और Play Protect → परमिशन → Focus ब्लॉकर → पूरा ऐप टूर → Buddy Lock",
      files: {
        hinglish: { src: "reels/Studify_CA_Android_Guide_Hinglish.mp4", dur: "2:36", label: "Hinglish" },
        hi: { src: "reels/Studify_CA_Android_Guide_Hindi.mp4", dur: "2:35", label: "हिन्दी" },
        en: { src: "reels/Studify_CA_Android_Guide_English.mp4", dur: "2:37", label: "English" }
      }
    },
    windows: {
      name: "Windows (.exe)",
      icon: "🖥️",
      steps: "14 steps",
      desc: "Website → .exe Installer → SmartScreen → Focus Tracking & URL Blocker → Black-Screen Lock → Full App Tour → Buddy Lock",
      descHi: "वेबसाइट → .exe इंस्टॉलर → SmartScreen → Focus ट्रैकिंग और URL ब्लॉकर → Black-Screen लॉक → पूरा ऐप टूर → Buddy Lock",
      files: {
        hinglish: { src: "reels/Studify_CA_Windows_Guide_Hinglish.mp4", dur: "2:36", label: "Hinglish" },
        hi: { src: "reels/Studify_CA_Windows_Guide_Hindi.mp4", dur: "2:34", label: "हिन्दी" },
        en: { src: "reels/Studify_CA_Windows_Guide_English.mp4", dur: "2:43", label: "English" }
      }
    },
    macos: {
      name: "macOS (Dock)",
      icon: "🍎",
      steps: "13 steps",
      desc: "Website → Safari Add to Dock & Chrome Install → Offline Mode → Apple Calendar (.ics) → Full App Tour → Buddy Lock",
      descHi: "वेबसाइट → Safari Add to Dock और Chrome इंस्टॉल → ऑफ़लाइन मोड → Apple Calendar → पूरा ऐप टूर → Buddy Lock",
      files: {
        hinglish: { src: "reels/Studify_CA_macOS_Guide_Hinglish.mp4", dur: "2:24", label: "Hinglish" },
        hi: { src: "reels/Studify_CA_macOS_Guide_Hindi.mp4", dur: "2:22", label: "हिन्दी" },
        en: { src: "reels/Studify_CA_macOS_Guide_English.mp4", dur: "2:24", label: "English" }
      }
    }
  };

  var ESC = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };

  function calcPromo(base, code) {
    var c = String(code || "").trim().toUpperCase();
    if (!c) return { final: base, off: 0, note: "" };
    if (c === "RANKER50") return { final: Math.max(1, Math.round(base * 0.5)), off: Math.round(base * 0.5), note: "RANKER50: 50% OFF" };
    if (c === "FOUNDATION") return { final: Math.max(1, base - 10), off: 10, note: "FOUNDATION: ₹10 OFF" };
    if (/^[A-Z0-9]{4,10}$/.test(c)) return { final: Math.max(1, Math.round(base * 0.8)), off: Math.round(base * 0.2), note: c + ": 20% Referral / Launch OFF" };
    return { final: base, off: 0, note: "" };
  }

  function injectCss() {
    if (document.getElementById("st-lp-css")) return;
    var st = document.createElement("style");
    st.id = "st-lp-css";
    st.textContent = `
      .st-lp{position:relative;--lp-bg:var(--bg);--lp-card:var(--card);--lp-tx:var(--tx);--lp-mut:var(--mut);--lp-bd:var(--bd);--lp-ac:var(--ac);max-width:1120px;margin:0 auto;padding:6px 10px 60px;font-family:inherit;box-sizing:border-box;width:100%}
      .st-3d-wrap{position:relative;overflow:hidden;border-radius:24px}
      .st-sc{position:relative;margin:26px 0 8px;padding:8px 0 4px;text-align:center}
      .st-sc-stage{position:relative;height:560px;perspective:1500px;display:flex;justify-content:center;align-items:center;overflow:hidden;border-radius:26px;background:radial-gradient(60% 55% at 50% 52%,rgba(59,130,246,.22),transparent 70%),linear-gradient(180deg,rgba(15,23,42,.0),rgba(15,23,42,.0));--d1:175px;--d2:310px}
      .st-sc-glow{position:absolute;width:420px;height:420px;border-radius:50%;background:radial-gradient(circle,rgba(99,102,241,.35),transparent 65%);filter:blur(40px);animation:stScGlow 7s ease-in-out infinite;pointer-events:none}
      .st-sc-ring{position:relative;width:250px;height:540px;transform-style:preserve-3d;animation:stScSway 10s ease-in-out infinite;pointer-events:none}
      .st-sc-ph{position:absolute;left:0;top:0;width:250px;height:540px;border-radius:32px;padding:8px;background:linear-gradient(145deg,#1b2440,#070b16);box-shadow:0 30px 60px rgba(2,6,23,.55),inset 0 0 0 1px rgba(255,255,255,.08);transition:transform 1s cubic-bezier(.22,.8,.2,1),opacity 1s ease;opacity:0;transform:translateZ(-500px) scale(.5);pointer-events:none;user-select:none}
      .st-sc-ph img{width:100%;height:100%;object-fit:cover;object-position:top;border-radius:25px;display:block;background:#fff}
      .st-sc-ph::before{content:"";position:absolute;top:14px;left:50%;width:70px;height:18px;margin-left:-35px;border-radius:12px;background:#05070f;z-index:2}
      .st-sc-ph[data-p="0"]{opacity:1;transform:translateZ(70px)}
      .st-sc-ph[data-p="-1"]{opacity:.85;transform:translateX(calc(var(--d1) * -1)) translateZ(-110px) rotateY(36deg) scale(.88)}
      .st-sc-ph[data-p="1"]{opacity:.85;transform:translateX(var(--d1)) translateZ(-110px) rotateY(-36deg) scale(.88)}
      .st-sc-ph[data-p="-2"]{opacity:.5;transform:translateX(calc(var(--d2) * -1)) translateZ(-260px) rotateY(52deg) scale(.76)}
      .st-sc-ph[data-p="2"]{opacity:.5;transform:translateX(var(--d2)) translateZ(-260px) rotateY(-52deg) scale(.76)}
      .st-sc-chip{position:absolute;padding:8px 14px;border-radius:99px;font-size:13px;font-weight:700;color:#fff;background:rgba(30,41,82,.78);border:1px solid rgba(148,163,255,.35);box-shadow:0 10px 26px rgba(2,6,23,.4);animation:stScFloat 6s ease-in-out infinite;pointer-events:none;white-space:nowrap}
      .st-sc-cap{margin-top:14px;font-size:17px;font-weight:800;min-height:26px;transition:opacity .35s}
      .st-sc-dots{display:flex;gap:6px;justify-content:center;margin-top:8px}
      .st-sc-dots i{width:7px;height:7px;border-radius:99px;background:var(--bd);transition:all .4s}
      .st-sc-dots i.on{width:22px;background:var(--ac)}
      @keyframes stScSway{0%,100%{transform:rotateY(-7deg) rotateX(2deg)}50%{transform:rotateY(7deg) rotateX(-1deg)}}
      @keyframes stScGlow{0%,100%{transform:scale(.9);opacity:.7}50%{transform:scale(1.15);opacity:1}}
      @keyframes stScFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
      @keyframes stFeatFloat{0%,100%{transform:translateY(0) rotateX(0) rotateY(0)}50%{transform:translateY(-6px) rotateX(2.5deg) rotateY(-3deg)}}
      @keyframes stShine{0%,70%{transform:translateX(0) skewX(-20deg)}100%{transform:translateX(450%) skewX(-20deg)}}
      .st-grid3{perspective:1100px}
      .st-grid3 .st-feat{animation:stFeatFloat 7s ease-in-out infinite;transform-style:preserve-3d}
      .st-grid3 .st-feat:nth-child(2){animation-delay:-1.2s}.st-grid3 .st-feat:nth-child(3){animation-delay:-2.4s}.st-grid3 .st-feat:nth-child(4){animation-delay:-3.6s}.st-grid3 .st-feat:nth-child(5){animation-delay:-4.8s}.st-grid3 .st-feat:nth-child(6){animation-delay:-6s}
      .st-grid3 .st-feat::before{content:"";position:absolute;top:0;left:-60%;width:40%;height:100%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.10),transparent);transform:skewX(-20deg);will-change:transform;animation:stShine 7s ease-in-out infinite;pointer-events:none}
      .st-grid3 .st-feat:nth-child(2)::before{animation-delay:-1.2s}.st-grid3 .st-feat:nth-child(3)::before{animation-delay:-2.4s}.st-grid3 .st-feat:nth-child(4)::before{animation-delay:-3.6s}.st-grid3 .st-feat:nth-child(5)::before{animation-delay:-4.8s}.st-grid3 .st-feat:nth-child(6)::before{animation-delay:-6s}
      .st-grid3 .st-feat:hover{animation:none}

      .st-lap{position:relative;margin:6px 0 10px;perspective:1800px;display:flex;flex-direction:column;align-items:center;overflow:hidden;padding:10px 0 4px}
      .st-lap-glow{position:absolute;top:18%;left:50%;width:70%;height:60%;margin-left:-35%;background:radial-gradient(closest-side,rgba(99,102,241,.32),transparent);filter:blur(36px);animation:stScGlow 8s ease-in-out infinite;pointer-events:none}
      .st-lap-rig{position:relative;width:min(760px,94%);transform-style:preserve-3d;animation:stLpSway 11s ease-in-out infinite;pointer-events:none}
      .st-lap-lid{position:relative;border-radius:16px 16px 6px 6px;padding:12px 12px 14px;background:linear-gradient(160deg,#27324f,#0a0f1f);box-shadow:0 40px 70px rgba(2,6,23,.5),inset 0 0 0 1px rgba(255,255,255,.09)}
      .st-lap-lid::before{content:"";position:absolute;top:5px;left:50%;width:6px;height:6px;margin-left:-3px;border-radius:50%;background:#0b1224;box-shadow:0 0 0 1px rgba(255,255,255,.12)}
      .st-lap-scr{position:relative;aspect-ratio:1100/ 680;border-radius:6px;overflow:hidden;background:#fff}
      .st-lap-scr img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:top;opacity:0;transform:scale(1.04);transition:opacity 1s ease,transform 5s ease-out}
      .st-lap-scr img.on{opacity:1;transform:scale(1)}
      .st-lap-scr::after{content:"";position:absolute;left:0;right:0;top:-30%;height:30%;background:linear-gradient(180deg,transparent,rgba(99,130,255,.16),transparent);animation:stLpScan 5s linear infinite}
      .st-lap-cur{position:absolute;width:18px;height:18px;z-index:3;left:20%;top:30%;animation:stLpCur 9s ease-in-out infinite;will-change:transform;filter:drop-shadow(0 2px 3px rgba(0,0,0,.4))}
      .st-lap-base{position:relative;height:14px;margin:0 -4%;border-radius:0 0 18px 18px;background:linear-gradient(180deg,#c3cadb,#7f89a3);box-shadow:0 18px 30px rgba(2,6,23,.4)}
      .st-lap-base::before{content:"";position:absolute;top:0;left:50%;width:18%;height:5px;margin-left:-9%;border-radius:0 0 8px 8px;background:#9aa3bb}
      .st-lap-chip{position:absolute;z-index:3;padding:7px 13px;border-radius:99px;font-size:12.5px;font-weight:700;color:#fff;background:rgba(30,41,82,.8);border:1px solid rgba(148,163,255,.35);box-shadow:0 10px 26px rgba(2,6,23,.4);animation:stScFloat 6s ease-in-out infinite;white-space:nowrap}
      .st-rib{perspective:900px;margin:8px 0 4px;overflow:hidden;padding:18px 0}
      .st-rib-in{display:flex;gap:12px;width:max-content;transform:rotateX(18deg) rotateZ(-2deg);animation:stRib 32s linear infinite}
      .st-rib-in span{padding:12px 20px;border-radius:14px;font-weight:800;font-size:15px;white-space:nowrap;background:var(--card);color:var(--tx);border:1px solid var(--bd);box-shadow:0 14px 26px rgba(15,23,42,.14)}
      .st-orb{position:absolute;border-radius:50%;pointer-events:none;opacity:.55;animation:stOrb 12s ease-in-out infinite}
      @keyframes stLpSway{0%,100%{transform:rotateX(9deg) rotateY(-9deg)}50%{transform:rotateX(5deg) rotateY(9deg)}}
      @keyframes stLpScan{0%{transform:translateY(0)}100%{transform:translateY(430%)}}
      @keyframes stLpCur{0%,100%{transform:translate(0,0)}25%{transform:translate(520%,120%)}50%{transform:translate(330%,380%)}75%{transform:translate(-40%,230%)}}
      @keyframes stRib{0%{transform:rotateX(18deg) rotateZ(-2deg) translateX(0)}100%{transform:rotateX(18deg) rotateZ(-2deg) translateX(-50%)}}
      @keyframes stOrb{0%,100%{transform:translate3d(0,0,0) scale(1)}50%{transform:translate3d(18px,-26px,0) scale(1.15)}}
      @media(max-width:700px){.st-lap-chip{display:none}.st-lap-cur{display:none}}
      @media(max-width:700px){.st-sc-stage{height:470px;--d1:118px;--d2:205px}.st-sc-ring,.st-sc-ph{width:196px;height:424px}.st-sc-chip{display:none}}
      @media(prefers-reduced-motion:reduce){.st-sc-ring,.st-sc-glow,.st-sc-chip,.st-lap-rig,.st-lap-glow,.st-lap-chip,.st-lap-cur,.st-lap-scr::after,.st-rib-in,.st-orb,.st-grid3 .st-feat,.st-grid3 .st-feat::before{animation:none!important}}
      #st-3d-bg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0;opacity:.82}
      .st-lp-hero{position:relative;z-index:1;display:grid;grid-template-columns:1.08fr .92fr;gap:26px;align-items:center;padding:34px 12px 24px}
      .st-mock{transform-style:preserve-3d;will-change:transform}
      .st-reveal{opacity:0;transform:translateY(22px) scale(.985);transition:opacity .6s cubic-bezier(.16,1,.3,1),transform .6s cubic-bezier(.16,1,.3,1)}
      .st-reveal.in{opacity:1;transform:none}
      .st-feat{position:relative;overflow:hidden;transition:transform .22s cubic-bezier(.16,1,.3,1),border-color .22s,box-shadow .22s}
      .st-feat::after{content:"";position:absolute;inset:0;background:radial-gradient(280px circle at var(--mx,50%) var(--my,50%),rgba(59,130,246,.12),transparent 65%);opacity:0;transition:opacity .25s;pointer-events:none}
      .st-feat:hover{transform:translateY(-3px);border-color:var(--ac);box-shadow:var(--shadow)}
      .st-feat:hover::after{opacity:1}
      .st-lp-nav{position:sticky;top:0;z-index:90;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 18px;border-radius:0 0 16px 16px;background:var(--card);border:1px solid var(--bd);border-top:none;box-shadow:0 8px 24px rgba(15,23,42,.12);backdrop-filter:blur(10px);flex-wrap:wrap}
      .st-lp-nav .row{display:flex;align-items:center;gap:8px;flex-wrap:nowrap;flex-shrink:0}
      .st-lp-nav .btn{width:auto;min-width:max-content;white-space:nowrap;flex-shrink:0;padding:7px 14px}
      .st-lp-brand{display:flex;align-items:center;gap:10px;font-weight:800;font-size:17px;color:var(--tx);text-decoration:none;flex-shrink:0}
      .st-lp-brand img{width:34px;height:34px;border-radius:10px;object-fit:cover}
      .st-lp-links{display:flex;gap:14px;align-items:center;flex-wrap:wrap;font-size:13px;font-weight:600}
      .st-lp-links a{color:var(--mut);text-decoration:none}
      .st-lp-links a:hover{color:var(--ac)}
      .st-lp-hero{display:grid;grid-template-columns:1.08fr .92fr;gap:26px;align-items:center;padding:34px 0 24px}
      @media(max-width:860px){.st-lp-hero{grid-template-columns:1fr}.st-lp-links{display:none}}
      .st-hero-badge{display:inline-flex;align-items:center;gap:8px;padding:6px 14px;border-radius:99px;font-size:12px;font-weight:700;background:var(--ac2);color:var(--ac);border:1px solid var(--bd);box-shadow:none;margin-bottom:14px}
      .st-hero-badge-dot{width:8px;height:8px;border-radius:50%;background:#10b981;animation:stPulse 2s infinite}
      @keyframes stPulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.4;transform:scale(.85)}}
      .st-gradient-text{color:var(--ac);display:inline-block}
      .st-pill{display:inline-flex;align-items:center;gap:7px;padding:5px 12px;border-radius:99px;font-size:12px;font-weight:700;background:var(--ac2);color:var(--ac);border:1px solid var(--bd)}
      .st-h1{font-size:clamp(28px,4.5vw,44px);line-height:1.14;margin:14px 0 12px;font-weight:800;letter-spacing:-.02em}
      .st-h1 span{color:var(--ac)}
      .st-sub{font-size:15px;color:var(--mut);line-height:1.55;margin:0 0 18px}
      .st-trust-strip{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 20px;font-size:12px;color:var(--mut);font-weight:600}
      .st-trust-item{display:inline-flex;align-items:center;gap:5px;background:var(--card);border:1px solid var(--bd);padding:4px 10px;border-radius:8px}
      .st-cta{display:flex;gap:10px;flex-wrap:wrap;align-items:center}
      .st-mock{background:var(--card);border:1px solid var(--bd);border-radius:20px;padding:18px;box-shadow:0 20px 45px rgba(0,0,0,.15);position:relative;overflow:hidden;transition:transform .2s ease,box-shadow .2s ease}
      .st-mock:hover{box-shadow:var(--shadow-lg)}
      .st-mock-chrome{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;padding-bottom:10px;border-bottom:1px solid var(--bd)}
      .st-mock-dots{display:flex;gap:6px}
      .st-mock-dot{width:10px;height:10px;border-radius:50%;opacity:.85}
      .st-mock-tabs{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px}
      .st-mock-bento{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px}
      @media(max-width:540px){.st-mock-bento{grid-template-columns:1fr}}
      .st-mb-card{background:var(--bg);border:1px solid var(--bd);border-radius:12px;padding:12px;transition:border-color .15s}
      .st-mb-card:hover{border-color:var(--ac)}
      .st-mb-hero{grid-column:1/-1;background:var(--ac2);border:1px solid var(--bd)}
      .st-reel-bars{display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin-bottom:12px}
      .st-reel-bar{height:3px;border-radius:99px;background:var(--bd);overflow:hidden}
      .st-reel-fill{height:100%;background:var(--ac);border-radius:99px;width:0%}
      .st-reel-bar.done .st-reel-fill{width:100%}
      .st-reel-bar.active.play .st-reel-fill{animation:stReelProg 3.8s linear forwards}
      .st-reel-bar.active:not(.play) .st-reel-fill{width:55%}
      @keyframes stReelProg{from{width:0%}to{width:100%}}
      @keyframes stSceneIn{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:none}}
      .st-mock-bento{animation:stSceneIn .26s cubic-bezier(.16,1,.3,1)}
      .btn{transition:transform .12s cubic-bezier(0.16,1,0.3,1),filter .12s,box-shadow .12s}
      .btn:active{transform:scale(0.96)!important}
      .chip{transition:transform .12s cubic-bezier(0.16,1,0.3,1),background-color .15s}
      .chip:active{transform:scale(0.95)!important}
      .st-sec{padding:26px 0 10px}
      .st-sec h2{font-size:24px;margin:0 0 6px;font-weight:800}
      .st-grid3{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px;margin-top:14px}
      .st-feat{background:var(--card);border:1px solid var(--bd);border-radius:16px;padding:16px}
      .st-feat h3{font-size:16px;margin:0 0 6px}
      .st-price{background:var(--card);border:1px solid var(--bd);border-radius:18px;padding:18px;display:flex;flex-direction:column;justify-content:space-between;position:relative}
      .st-price.pop{border:2px solid var(--ac);box-shadow:var(--shadow)}
      .st-lp .chip.ok{color:var(--ok-tx)}
      .st-price-tag{position:absolute;top:-11px;right:16px;background:var(--ac);color:#fff;font-size:11px;font-weight:800;padding:3px 10px;border-radius:99px}
      .st-amt{font-size:30px;font-weight:800;margin:8px 0 4px}
      .st-ul{padding-left:18px;margin:10px 0 16px;font-size:13px;color:var(--mut);line-height:1.7}
      .st-faq details{background:var(--card);border:1px solid var(--bd);border-radius:12px;padding:12px 14px;margin-bottom:8px}
      .st-faq summary{font-weight:700;cursor:pointer}
      .st-foot{margin-top:28px;padding:22px 18px;border-radius:18px;background:var(--card);border:1px solid var(--bd);display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:16px}
      .st-wa-float{position:fixed;right:18px;bottom:18px;z-index:25;background:#15803d;color:#fff;text-decoration:none;font-weight:700;font-size:13px;padding:10px 16px;border-radius:99px;box-shadow:0 10px 24px rgba(22,163,74,.35);display:inline-flex;align-items:center;gap:6px}
      .st-mdl{position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:45;display:flex;align-items:center;justify-content:center;padding:14px}
      .st-mdl-in{background:var(--card);border:1px solid var(--bd);border-radius:18px;padding:18px;width:100%;max-width:440px;max-height:92vh;overflow:auto;box-shadow:0 24px 48px rgba(0,0,0,.28)}
      .st-vg-wrap{background:var(--card);border:1px solid var(--bd);border-radius:18px;padding:16px;margin-top:14px;box-shadow:var(--shadow-sm)}
      .st-vg-bar{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px}
      .st-vg-pills{display:flex;gap:6px;flex-wrap:wrap;align-items:center}
      .st-vg-pill{border:1px solid var(--bd);background:var(--bg);color:var(--tx);padding:6px 12px;border-radius:99px;font-size:12.5px;font-weight:700;cursor:pointer;font-family:inherit;transition:all .15s}
      .st-vg-pill:hover{border-color:var(--ac);color:var(--ac)}
      .st-vg-pill.on{background:var(--ac);color:#fff;border-color:var(--ac)}
      .st-vg-vid{width:100%;aspect-ratio:16/9;border-radius:14px;background:#0b1120;border:1px solid var(--bd);display:block;max-height:520px}
      .st-vg-foot{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-top:10px}
      .st-vg-qbtns{display:flex;gap:6px;flex-wrap:wrap;margin-top:10px}
      .st-vg-card{animation:none!important}
    `;
    document.head.appendChild(st);
  }

  var SHOW_DATA = {
    plan: {
      title: "Today's Dynamic Target · CA Inter",
      badge: "1-2-7 Revision Active",
      heroTopic: "AS 10 Property, Plant & Equipment",
      heroSub: "Group 1 • Adv Accounts · 45m Session",
      progress: 65,
      statNum: "14 Days",
      statLabel: "Consistency Streak",
      subCardTitle: "🔁 1-2-7 Spaced Revision",
      subCardDetail: "Day +1: Prospectus Law (Due)\nDay +7: GST Time of Supply (Done)",
      extraTitle: "★ High Weightage Up Next",
      extraDetail: "Company Law: Prospectus & Allotment (14 Marks)",
      rows: [
        ["AS 10 Property, Plant & Equipment", "45m · 1st Revision Due"],
        ["Company Law — Prospectus & Allotment", "60m · High Weightage ★"],
        ["GST — Time & Value of Supply", "40m · 15 MCQs Pending"]
      ],
      foot: "Auto-adjusts daily if you miss a day or change study hours."
    },
    timer: {
      title: "Strict Focus Timer + Buddy Lock",
      badge: "🔒 Buddy Lock ON",
      heroTopic: "Session 3 of 4: Direct Tax (Capital Gains)",
      heroSub: "Strict Mode: Tab switch = Immediate Pause & Alert",
      progress: 80,
      statNum: "42:15",
      statLabel: "Minutes Remaining",
      subCardTitle: "🛡️ Anti-Cheat Active",
      subCardDetail: "Screen focus enforced • Logs tab exits",
      extraTitle: "🔑 Buddy Lock Key",
      extraDetail: "Unlock PIN held by Partner (@study_buddy)",
      rows: [
        ["Session", "50m Study / 10m Break"],
        ["Strict Mode", "Switching tabs pauses & logs alert"],
        ["Buddy Lock", "Partner holds the 4-digit unlock PIN"]
      ],
      foot: "Chapters only tick Done after verified timer minutes."
    },
    papers: {
      title: "ICAI Vault · PYQ, MTP & RTP",
      badge: "Weightage Mapped",
      heroTopic: "May 2026 Blueprint & Chapter Stars ★",
      heroSub: "Past 10 Attempts Trend Analysis",
      progress: 92,
      statNum: "100%",
      statLabel: "Syllabus Tagged",
      subCardTitle: "📚 Paper Archives",
      subCardDetail: "Descriptive PYQs + 30-mark Case MCQs",
      extraTitle: "🎯 Priority Focus",
      extraDetail: "Internal Reconstruction (12-16 Marks Avg)",
      rows: [
        ["Chapter Weightage Stars ★", "Sorted by past-attempt marks frequency"],
        ["Offline PDF Library", "Verified CA students download directly"],
        ["Question Banks (FD/IN/FN)", "Chapter-tagged descriptive + MCQ drills"]
      ],
      foot: "Updated via automated ICAI sync — zero password needed."
    },
    ai: {
      title: "AI Tutor + Photo Homework Check",
      badge: "Studify Pro",
      heroTopic: "Step-by-Step Practical Doubt Solver",
      heroSub: "Trained on ICAI Suggested Answers & Case Laws",
      progress: 100,
      statNum: "30 / 30",
      statLabel: "Daily Queries Free",
      subCardTitle: "📷 Homework Audit",
      subCardDetail: "Upload written answer -> instant step marks & feedback",
      extraTitle: "⚡ Smart Insights",
      extraDetail: "Suggests ICAI standard format & section refs",
      rows: [
        ["Answer from ICAI Papers", "Grounded answers from past PYQs/RTPs"],
        ["Photo Homework Check", "Snap your written answer for instant step audit"],
        ["Lecture Key Moments", "Extract exam points from 12-hr marathon links"]
      ],
      foot: "Free for Admins & Special Category VIPs · Pro from ₹49/mo."
    }
  };

  var LEVELS_INFO = {
    ca: {
      id: "ca",
      name: "Studify CA",
      badge: "Foundation • Inter • Final",
      icon: "⚖️",
      desc: "Comprehensive smart study workspace engineered for CA Foundation, Intermediate, and Final aspirants. Features 1-2-7 spaced revision, ICAI past paper vaults, chapter weightage stars, and group-wise daily targets.",
      stages: ["CA Foundation", "CA Intermediate (Group 1 & 2)", "CA Final (Group 1 & 2)"],
      papers: [
        "FD1 Accounting", "FD2 Business Laws", "FD3 Quantitative Aptitude", "FD4 Business Economics",
        "IN1 Adv Accounting", "IN2 Corporate Laws", "IN3 Taxation (DT+IDT)", "IN4 Cost Accounting", "IN5 Audit & Ethics", "IN6 FM & SM",
        "FN1 Financial Reporting", "FN2 Adv Financial Mgmt", "FN3 Adv Auditing", "FN4 Direct Tax", "FN5 Indirect Tax", "FN6 IBS Case Studies"
      ]
    },
    cs: {
      id: "cs",
      name: "Studify CS",
      badge: "CSEET • Executive • Professional",
      icon: "📜",
      desc: "Dedicated workspace for Company Secretary students with ICSI module planning, secretarial audit checklists, corporate law cases, drafting drills, and timed MCQ mocks.",
      stages: ["CSEET Entrance", "CS Executive (Group 1 & 2)", "CS Professional (Group 1 & 2)"],
      papers: [
        "CSEET Business Communication", "Legal Aptitude & Logical Reasoning", "Economic & Business Environment", "Current Affairs",
        "Exec: Jurisprudence, Interpretation & General Laws", "Company Law & Practice", "Setting Up of Business Entities (SBEC)", "Corporate Accounting & FM",
        "Prof: Environmental, Social & Governance (ESG)", "Drafting, Pleadings & Appearances", "Compliance Mgmt & Due Diligence", "Corporate Restructuring & Insolvency"
      ]
    },
    cma: {
      id: "cma",
      name: "Studify CMA",
      badge: "Foundation • Intermediate • Final",
      icon: "📊",
      desc: "Tailored for ICMAI Cost and Management Accountants. Master cost accounting, standard costing variances, direct and indirect taxation, financial management, and corporate laws.",
      stages: ["CMA Foundation", "CMA Intermediate (Group 1 & 2)", "CMA Final (Group 1 & 2)"],
      papers: [
        "Found: Fundamentals of Comm & Law", "Fundamentals of Financial Accounting", "Fundamentals of Econ & Mgmt", "Fundamentals of Business Math & Stats",
        "Inter: Business Laws & Ethics", "Financial Accounting", "Direct & Indirect Taxation", "Cost Accounting", "Operations Mgmt & Strategic Mgmt", "Corporate Accounting & Auditing", "Financial Mgmt & Business Data Analytics", "Management Accounting",
        "Final: Corporate & Economic Laws", "Strategic Financial Mgmt", "Strategic Cost Mgmt", "Direct Tax Laws & Intl Tax"
      ]
    },
    gov: {
      id: "gov",
      name: "Studify Govt & Defense",
      badge: "UPSC • RAS • CDS • NDA • REET • SSC",
      icon: "🏛️",
      desc: "Civil services and defence exam ecosystem with daily newspaper & current affairs trackers, static General Studies modules, state PSC GK, and SSB interview logs.",
      stages: ["UPSC Civil Services (Prelims & Mains)", "RAS (Rajasthan State PSC)", "Defence (CDS, NDA, AFCAT)", "Recruitment (SSC CGL, REET, Banking)"],
      papers: [
        "UPSC: GS Paper 1 (History, Geography, Society)", "GS Paper 2 (Polity, Governance, IR)", "GS Paper 3 (Economy, Science, Env, Security)", "GS Paper 4 (Ethics, Integrity, Aptitude)", "CSAT Aptitude",
        "RAS: Rajasthan History, Art, Culture & Heritage", "Rajasthan Geography & Economy", "Admin Ethics & Public Mgmt",
        "Defence: NDA Mathematics & GAT", "CDS Elementary Math, English & GK", "SSB 5-Day Testing Guide"
      ]
    },
    med_eng: {
      id: "med_eng",
      name: "Studify Med & Engg",
      badge: "NEET UG • JEE Main • JEE Advanced",
      icon: "🔬",
      desc: "High-yield daily MCQ and numerical drill workspace for medical and engineering entrance exams. Includes NCERT line-by-line question tracking, speed-accuracy timers, and formula revision sprints.",
      stages: ["NEET UG (Medical Entrance)", "JEE Main (Engineering)", "JEE Advanced (IITs)"],
      papers: [
        "NEET: Physics (Mechanics, Electrodynamics, Modern Physics)", "Chemistry (Physical, Organic, Inorganic)", "Biology (Botany, Zoology, Genetics, Human Physiology)",
        "JEE Main & Adv: Physics (Theory & Multi-Concept Numerical Problems)", "Chemistry (Mechanisms, Thermodynamics & Coordinate Compounds)", "Mathematics (Calculus, Coordinate Geometry, Algebra, Vectors & 3D)"
      ]
    },
    college: {
      id: "college",
      name: "Studify College & Degrees",
      badge: "B.Tech • B.Com • BBA/MBA • Medical (BPT/MBBS) • Law",
      icon: "🎓",
      desc: "Modular semester study system for university students across Engineering, Commerce, Medical & Paramedical (including BPT Physiotherapy, MBBS, Nursing), Computer Applications, Sciences, and Law.",
      stages: ["Engineering & Tech (B.Tech)", "Commerce & Mgmt (B.Com, BBA, MBA)", "Medical & Paramedical (BPT Physiotherapy, MBBS, B.Pharm)", "Law & Arts (BA LLB, LLB, BA, B.Sc)"],
      papers: [
        "B.Tech CS/IT: Data Structures, OS, DBMS, Computer Networks, AI", "B.Tech Core: Mechanical, Civil, Electrical, Electronics",
        "Commerce: Financial Accounting, Costing, Auditing, Company Law, Income Tax, Financial Mgmt",
        "Medical & Allied: BPT (Anatomy, Physiology, Biomechanics, Exercise Therapy, Orthopedics, Neurology), MBBS (Pathology, Pharmacology, Medicine), B.Pharm, Nursing",
        "Law: Jurisprudence, Constitutional Law, IPC / Bharatiya Nyaya Sanhita, Contract Law, CrPC"
      ]
    },
    school: {
      id: "school",
      name: "Studify School Hub",
      badge: "Classes 9th, 10th, 11th, 12th & CUET",
      icon: "🎒",
      desc: "Updated to the latest 2026 NCERT rationalized syllabus across CBSE & State Boards. Structured chapters, board blueprint weightage, Science/Commerce/Arts streams, and CUET UG readiness.",
      stages: ["Secondary (Class 9th & 10th)", "Higher Secondary Science (Class 11th & 12th PCM/PCB)", "Higher Secondary Commerce & Arts (Class 11th & 12th)", "CUET UG Preparation"],
      papers: [
        "Class 9th & 10th: Mathematics, Science, Social Science (Hist/Geo/Pol/Econ), English",
        "Class 11th & 12th Science: Physics, Chemistry, Biology, Mathematics",
        "Class 11th & 12th Commerce: Accountancy, Business Studies, Economics, Applied Math",
        "CUET UG: Section IA/IB Languages, Section II Domain Subjects, Section III General Test"
      ]
    }
  };

  var GUIDES = {
    rev: {
      t: "How 1-2-7 Spaced Revision Works in CA",
      b: "CA syllabus forgets fastest within 48 hours. When you mark a chapter Done in Studify CA, it automatically schedules revisions on Day +1, Day +2, Day +7, and pre-exam cycles so you never lose Ind AS, sections, or tax amendments."
    },
    lock: {
      t: "Buddy Lock & Strict Timer Discipline",
      b: "Enable Strict Focus and set a 4-digit PIN held by your study partner or friend. Switching away to Instagram/YouTube pauses your timer and prevents turning Strict Mode off without your buddy's code."
    },
    weight: {
      t: "ICAI Chapter Weightage ★ Strategy",
      b: "Don't study every chapter equally before exams. Studify maps PYQs, MTPs, and RTPs into chapter stars so 70% of your marks come from the highest-scoring chapters first."
    },
    earn: {
      t: "Referral Rewards & Pro Discount",
      b: "Every student gets a unique Referral Code in Settings. Share it with CA friends: they get 20% OFF Pro Monthly (₹39) or Attempt Pass (₹199), and you get +7 days of Pro added automatically!"
    }
  };

  function openTourModal() {
    var existing = document.getElementById("st-tour-mdl");
    if (existing) existing.remove();
    var m = document.createElement("div");
    m.id = "st-tour-mdl";
    m.className = "st-mdl";
    m.innerHTML = `<div class="st-mdl-in" style="max-width:620px">
      <div class="row sp"><b>🎬 Studify CA — 2-Minute App Tour</b><button class="btn sec sm" id="st-tour-x">Close</button></div>
      <div class="mut" style="margin:6px 0 10px">See how Planner → Strict Timer → Past Papers → Partner Leaderboard → Pro AI work together.</div>
      <canvas id="st-tour-cv" width="560" height="310" style="width:100%;border-radius:12px;border:1px solid var(--bd);background:#0f1220"></canvas>
      <div class="row" style="margin-top:10px">
        <button class="btn sm" id="st-tour-play">▶ Play / Pause</button>
        <button class="btn sec sm" id="st-tour-dl">⬇ Download Tour Video (.webm)</button>
        <span class="mut" id="st-tour-st">Scene 1 / 5</span>
      </div>
    </div>`;
    document.body.appendChild(m);
    var cv = document.getElementById("st-tour-cv"), cx = cv.getContext("2d");
    var scenes = [
      ["1. Dynamic Study Planner", "Set attempt & daily hours — auto-splits papers & rest days", "#1d4ed8"],
      ["2. Strict Timer + Buddy Lock", "Partner holds your 4-digit unlock PIN to beat distraction", "#16a34a"],
      ["3. PYQ, MTP & RTP Weightage ★", "High-mark chapters highlighted + offline PDF vault", "#d97706"],
      ["4. Homework & MCQ Drills", "Track daily questions, mistakes ledger & 1-2-7 revisions", "#0f766e"],
      ["5. AI Tutor & Study Partner", "Doubts grounded in ICAI papers + Global CA Leaderboard", "#0ea5e9"]
    ];
    var f = 0, run = true, raf = 0;
    function draw() {
      var idx = Math.floor(f / 110) % scenes.length, sc = scenes[idx], p = (f % 110) / 110;
      cx.fillStyle = "#0f1220"; cx.fillRect(0, 0, 560, 310);
      cx.fillStyle = sc[2]; cx.fillRect(24, 24, 512, 6);
      cx.fillStyle = "#a5b4fc"; cx.font = "bold 13px system-ui"; cx.fillText("STUDIFY CA • SMART CA PREP OS", 24, 56);
      cx.fillStyle = "#ffffff"; cx.font = "bold 24px system-ui"; cx.fillText(sc[0], 24, 96);
      cx.fillStyle = "#cbd5e1"; cx.font = "15px system-ui"; cx.fillText(sc[1], 24, 128);
      cx.fillStyle = "#181c2e"; cx.strokeStyle = "#2a3050"; cx.lineWidth = 1.5;
      cx.beginPath(); cx.roundRect(24, 154, 512, 112, 12); cx.fill(); cx.stroke();
      cx.fillStyle = sc[2]; cx.fillRect(42, 180, Math.max(30, Math.round(476 * p)), 12);
      cx.fillStyle = "#94a3b8"; cx.font = "13px system-ui";
      cx.fillText("Foundation • Intermediate • Final | Works Offline | Never asks ICAI Password", 42, 224);
      cx.fillStyle = "#4ade80"; cx.font = "bold 13px system-ui";
      cx.fillText("Pro Pass from ₹49/mo • Admin & Special Category VIP = ₹0", 42, 248);
      document.getElementById("st-tour-st").textContent = "Scene " + (idx + 1) + " / " + scenes.length;
      if (run) { f++; raf = requestAnimationFrame(draw); }
    }
    draw();
    document.getElementById("st-tour-play").onclick = function () { run = !run; if (run) draw(); };
    document.getElementById("st-tour-x").onclick = function () { run = false; cancelAnimationFrame(raf); m.remove(); };
    document.getElementById("st-tour-dl").onclick = function () {
      if (!cv.captureStream || !window.MediaRecorder) { alert("Browser video capture not supported here — use Play above!"); return; }
      var chunks = [], rec = new MediaRecorder(cv.captureStream(30));
      rec.ondataavailable = function (e) { if (e.data.size) chunks.push(e.data); };
      rec.onstop = function () {
        var a = document.createElement("a");
        a.href = URL.createObjectURL(new Blob(chunks, { type: "video/webm" }));
        a.download = "studify-ca-tour.webm"; a.click();
      };
      f = 0; run = true; draw(); rec.start();
      setTimeout(function () { if (rec.state === "recording") rec.stop(); }, 6000);
    };
  }

  function openGuideModal(key) {
    var g = GUIDES[key]; if (!g) return;
    var m = document.createElement("div");
    m.className = "st-mdl";
    m.innerHTML = `<div class="st-mdl-in"><b>${ESC(g.t)}</b><p style="line-height:1.6;color:var(--mut)">${ESC(g.b)}</p><button class="btn" onclick="this.closest('.st-mdl').remove()">Got it</button></div>`;
    document.body.appendChild(m);
  }

  window.renderStudifyLanding = function (opts) {
    injectCss();
    opts = opts || {};
    var mk = opts.mk || "";
    if (mk && opts.autoOpenAuth) AUTH_OPEN = true;
    var curTheme = document.documentElement.dataset.theme || "light";
    var sh = SHOW_DATA[SHOW_TAB] || SHOW_DATA.plan;
    var lv = LEVELS_INFO[LEVEL_TAB] || (LEVELS_INFO[LEVEL_TAB === "foundation" || LEVEL_TAB === "inter" || LEVEL_TAB === "final" ? "ca" : "ca"]) || LEVELS_INFO.ca;
    var pMo = calcPromo(49, REF_CODE), pAtt = calcPromo(249, REF_CODE), pYr = calcPromo(449, REF_CODE);

    var authModalHtml = AUTH_OPEN ? `<div class="st-mdl" id="st-auth-mdl">
      <div class="st-mdl-in">
        <div class="row sp" style="margin-bottom:8px">
          <b>${AUTH_MODE === "up" ? "Create Studify CA Account" : "Sign In to Studify CA"}</b>
          <button class="btn sec sm" id="st-auth-close">✕</button>
        </div>
        <div class="row" style="margin-bottom:10px">
          <button class="chip stab ${AUTH_MODE === "in" ? "on" : ""}" id="st-tab-in">Sign In</button>
          <button class="chip stab ${AUTH_MODE === "up" ? "on" : ""}" id="st-tab-up">Create Account</button>
        </div>
        <div class="mut" style="margin-bottom:8px">Cloud sync across phone & laptop, study partner, leaderboard & Pro Pass.</div>
        ${mk}
        <label>Email</label>
        <input type="text" id="cl-email" autocomplete="email" placeholder="you@example.com">
        <label>Password (min 6 characters)</label>
        <input type="password" id="cl-pw" autocomplete="${AUTH_MODE === "up" ? "new-password" : "current-password"}" placeholder="••••••">
        ${AUTH_MODE === "in" ? `<div style="text-align:right;margin-top:4px"><a href="#" data-act="forgotpw" style="font-size:12px;color:var(--ac);text-decoration:none">Forgot password?</a></div>` : ""}
        ${AUTH_MODE === "up" ? `<label>Referral / Coupon Code (optional — 20% OFF + 7 days bonus)</label>
        <input type="text" id="cl-ref" maxlength="10" placeholder="e.g. CA20 or Friend Code" value="${ESC(REF_CODE)}" style="text-transform:uppercase">` : ""}
        <div class="row" style="margin-top:12px">
          ${AUTH_MODE === "in"
            ? `<button class="btn" style="flex:1" data-act="signin">Sign in</button>`
            : `<button class="btn" style="flex:1" data-act="signup">Create account</button>`}
        </div>
        <div style="margin-top:8px">
          <button class="btn sec" style="width:100%" data-act="google">Continue with Google</button>
        </div>
        <div style="margin-top:10px;text-align:center">
          <button class="btn sec sm" data-act="skiplogin">Or try offline without an account</button>
        </div>
      </div>
    </div>` : "";

    return `<main class="st-lp">
      <nav class="st-lp-nav">
        <a class="st-lp-brand" href="#top"><img src="icon-64.png" alt="Studify" width="28" height="28"><span>Studify</span><span class="chip">v1</span></a>
        <div class="st-lp-links">
          <a href="#st-suites">${LANG === "hi" ? "कोर्सेस" : "Suites"}</a>
          <a href="#st-feat">${LANG === "hi" ? "फीचर्स" : "Features"}</a>
          <a href="#st-lv">${LANG === "hi" ? "लेवल्स" : "Levels"}</a>
          <a href="#st-guides">${LANG === "hi" ? "गाइड्स" : "Guides"}</a>
          <a href="#st-pricing">${LANG === "hi" ? "प्राइसिंग" : "Pricing"}</a>
          <a href="#st-faq">FAQ</a>
          <a href="#st-contact">${LANG === "hi" ? "संपर्क" : "Contact"}</a>
        </div>
        <div class="row">
          <button class="btn sec sm" id="st-lp-thm">${curTheme === "dark" ? "☀️" : "🌙"}</button>
          <button class="btn sec sm" id="st-lp-lng">${LANG === "hi" ? "EN" : "हिं"}</button>
          <button class="btn sec sm" id="st-open-in">Sign in</button>
          <button class="btn sm" id="st-open-up">Start Free →</button>
        </div>
      </nav>

      <div class="st-3d-wrap">
      <canvas id="st-3d-bg" aria-hidden="true"></canvas>
      <section class="st-lp-hero" id="top">
        <div>
          <div class="st-hero-badge"><span class="st-hero-badge-dot"></span> <b>Smart Study OS</b> <span style="opacity:0.6">•</span> <span>CA • CS • CMA • UPSC/Gov • NEET/JEE • College • School</span></div>
          <h1 class="st-h1">${LANG === "hi"
            ? "Har Exam Pass Karne Ka <span class=\"st-gradient-text\">Autonomous Study OS.</span>"
            : "One Platform. <span class=\"st-gradient-text\">Every Ambition.</span>"}</h1>
          <p class="st-sub">${LANG === "hi"
            ? "Studify CA, CS, CMA, Gov & Defense (UPSC, RAS, CDS, REET), Med & Engg (NEET, JEE), College aur School — har stream ka apna dedicated smart workspace. Dynamic daily targets, strict pomodoro, spaced revisions, aur AI drills bina kisi congestion ke!"
            : "Dedicated study suites for CA, CS, CMA, Gov & Defense (UPSC, RAS, CDS, REET, SSC), Med & Engg (NEET, JEE), College, and School. Auto-adjusting daily targets, 1-2-7 spaced revisions, Strict Pomodoro with Buddy Lock, chapter weightage, and Homework drills — 100% focused on your exam."}</p>
          <div class="st-trust-strip">
            <span class="st-trust-item">⚡ 1-2-7 Spaced Revision</span>
            <span class="st-trust-item">🔒 Anti-Cheat Focus Timer</span>
            <span class="st-trust-item">📊 Chapter Weightage Stars</span>
            <span class="st-trust-item">🛡️ Zero Password Required</span>
          </div>
          
          <div class="st-suites-wrap" id="st-suites" style="margin:20px 0 16px">
            <div style="font-weight:700;font-size:14px;margin-bottom:10px;color:var(--lp-tx)">Choose Your Dedicated Study Suite:</div>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px">
              <div class="card" style="text-align:center;padding:14px 10px;border:2px solid var(--bd);border-radius:14px;background:var(--card)">
                <div style="font-size:26px">⚖️</div>
                <b style="font-size:15px;display:block;margin:4px 0 2px">Studify CA</b>
                <div class="mut" style="font-size:11px;margin-bottom:10px">Foundation • Inter • Final</div>
                <button class="btn sm" data-act="startwithcourse" data-c="ca" style="width:100%">Enter CA Suite →</button>
              </div>
              <div class="card" style="text-align:center;padding:14px 10px;border:2px solid var(--bd);border-radius:14px;background:var(--card)">
                <div style="font-size:26px">📜</div>
                <b style="font-size:15px;display:block;margin:4px 0 2px">Studify CS</b>
                <div class="mut" style="font-size:11px;margin-bottom:10px">CSEET • Exec • Prof</div>
                <button class="btn sm" data-act="startwithcourse" data-c="cs" style="width:100%">Enter CS Suite →</button>
              </div>
              <div class="card" style="text-align:center;padding:14px 10px;border:2px solid var(--bd);border-radius:14px;background:var(--card)">
                <div style="font-size:26px">📊</div>
                <b style="font-size:15px;display:block;margin:4px 0 2px">Studify CMA</b>
                <div class="mut" style="font-size:11px;margin-bottom:10px">Found • Inter • Final</div>
                <button class="btn sm" data-act="startwithcourse" data-c="cma" style="width:100%">Enter CMA Suite →</button>
              </div>
              <div class="card" style="text-align:center;padding:14px 10px;border:2px solid var(--bd);border-radius:14px;background:var(--card)">
                <div style="font-size:26px">🏛️</div>
                <b style="font-size:15px;display:block;margin:4px 0 2px">Studify Gov & Defense</b>
                <div class="mut" style="font-size:11px;margin-bottom:10px">UPSC • RAS • CDS • NDA • REET • SSC</div>
                <button class="btn sm" data-act="startwithcourse" data-c="gov" style="width:100%">Enter Gov Suite →</button>
              </div>
              <div class="card" style="text-align:center;padding:14px 10px;border:2px solid var(--bd);border-radius:14px;background:var(--card)">
                <div style="font-size:26px">🔬</div>
                <b style="font-size:15px;display:block;margin:4px 0 2px">Studify Med & Engg</b>
                <div class="mut" style="font-size:11px;margin-bottom:10px">NEET UG (Medical) • JEE Main & Adv</div>
                <button class="btn sm" data-act="startwithcourse" data-c="med_eng" style="width:100%">Enter Med/Engg →</button>
              </div>
              <div class="card" style="text-align:center;padding:14px 10px;border:2px solid var(--bd);border-radius:14px;background:var(--card)">
                <div style="font-size:26px">🎓</div>
                <b style="font-size:15px;display:block;margin:4px 0 2px">Studify College</b>
                <div class="mut" style="font-size:11px;margin-bottom:10px">B.Tech • B.Com Hons/BAF • BCA/MCA • B.Sc • BA • Law • MBA</div>
                <button class="btn sm" data-act="startwithcourse" data-c="college" style="width:100%">Enter College Suite →</button>
              </div>
              <div class="card" style="text-align:center;padding:14px 10px;border:2px solid var(--bd);border-radius:14px;background:var(--card)">
                <div style="font-size:26px">🎒</div>
                <b style="font-size:15px;display:block;margin:4px 0 2px">Studify School</b>
                <div class="mut" style="font-size:11px;margin-bottom:10px">CBSE & RBSE • Classes 5th, 8th, 9th, 10th, 11th, 12th & CUET</div>
                <button class="btn sm" data-act="startwithcourse" data-c="school" style="width:100%">Enter School Suite →</button>
              </div>
            </div>
          </div>
          <div class="st-cta">
            <button class="btn" id="st-hero-up" style="padding:12px 22px;font-size:15px;font-weight:700">Start Free Account →</button>
            <button class="btn sec" id="st-hero-in" style="padding:12px 18px;font-size:15px;font-weight:700">Sign In</button>
            <button class="btn sec" id="st-hero-tour" style="padding:12px 18px;font-size:14px">🎬 Watch 2-Min Tour</button>
          </div>
          <div style="margin-top:12px">
            <button class="btn sec sm" data-act="skiplogin">⚡ Try Offline on This Device (No Account Needed)</button>
            <a class="btn sec sm" href="download.html" style="text-decoration:none;margin-left:6px">📱 Download App (Android / Windows / Mac)</a>
          </div>
          <div class="mut" style="margin-top:10px;font-size:12px">✓ Works offline on Android & Windows • ✓ Never asks for your ICAI password • ✓ Zero ads inside the app</div>
        </div>

        <div class="st-mock" id="st-mock-box">
          <div class="st-mock-chrome">
            <div class="st-mock-dots">
              <span class="st-mock-dot" style="background:#ef4444"></span>
              <span class="st-mock-dot" style="background:#f59e0b"></span>
              <span class="st-mock-dot" style="background:#10b981"></span>
            </div>
            <div style="font-size:11px;font-weight:700;color:var(--lp-mut);letter-spacing:0.04em;display:flex;align-items:center;gap:6px"><span class="st-hero-badge-dot"></span>LIVE PREVIEW</div>
            <div style="display:flex;align-items:center;gap:6px">
              <button class="chip" id="st-reel-tog" style="cursor:pointer;font-size:11px;padding:3px 8px;font-weight:700;border:1px solid var(--bd);background:var(--bg);color:var(--lp-tx)">${REEL_PLAYING ? "❚❚ Pause" : "▶ Play"}</button>
              <span class="chip ok" style="font-size:11px;padding:3px 8px;font-weight:700">${ESC(sh.badge)}</span>
            </div>
          </div>

          <div class="st-reel-bars">
            ${REEL_ORDER.map(function (rid, ri) {
              var curIdx = REEL_ORDER.indexOf(SHOW_TAB);
              var cls = ri < curIdx ? "done" : (ri === curIdx ? ("active" + (REEL_PLAYING ? " play" : "")) : "");
              return `<div class="st-reel-bar ${cls}"><div class="st-reel-fill"></div></div>`;
            }).join("")}
          </div>

          <div class="st-mock-tabs">
            ${[["plan", "📅 Today Target"], ["timer", "⏱️ Strict Timer"], ["papers", "📚 ICAI Papers"], ["ai", "🤖 AI Tutor"]].map(function (t) {
              return `<button class="chip stab ${SHOW_TAB === t[0] ? "on" : ""}" data-stshow="${t[0]}">${t[1]}</button>`;
            }).join("")}
          </div>

          <div class="st-mock-bento">
            <div class="st-mb-card st-mb-hero">
              <div class="row sp" style="margin-bottom:6px">
                <span class="chip" style="font-size:11px;font-weight:700;background:var(--ac2);color:var(--ac)">CURRENT FOCUS</span>
                <span style="font-size:12px;font-weight:800;color:var(--ac)">${sh.progress}% TARGET</span>
              </div>
              <div style="font-size:16px;font-weight:800;color:var(--lp-tx);margin-bottom:3px">${ESC(sh.heroTopic)}</div>
              <div class="mut" style="font-size:12px;margin-bottom:8px">${ESC(sh.heroSub)}</div>
              <div style="height:6px;background:var(--bd);border-radius:99px;overflow:hidden">
                <div style="height:100%;width:${sh.progress}%;background:var(--ac);border-radius:99px"></div>
              </div>
            </div>

            <div class="st-mb-card" style="display:flex;flex-direction:column;justify-content:center">
              <div style="font-size:11px;font-weight:700;color:var(--lp-mut);margin-bottom:4px">${ESC(sh.statLabel)}</div>
              <div style="font-size:22px;font-weight:800;color:var(--lp-tx)">${ESC(sh.statNum)}</div>
            </div>

            <div class="st-mb-card">
              <div style="font-weight:700;font-size:12px;color:var(--lp-tx);margin-bottom:4px">${ESC(sh.subCardTitle)}</div>
              <div class="mut" style="font-size:11px;line-height:1.4;white-space:pre-line">${ESC(sh.subCardDetail)}</div>
            </div>

            <div class="st-mb-card" style="grid-column:1/-1">
              <div class="row sp">
                <span style="font-weight:700;font-size:12px;color:var(--lp-tx)">${ESC(sh.extraTitle)}</span>
                <span class="mut" style="font-size:11px">${ESC(sh.extraDetail)}</span>
              </div>
            </div>
          </div>

          <div class="mut" style="margin-top:6px;border-top:1px solid var(--bd);padding-top:8px;font-size:12px">
            ✓ ${ESC(sh.foot)}
          </div>
        </div>
      </section>
      </div>

      <section class="st-sc" id="st-showcase" aria-label="${LANG === "hi" ? "ऐप की झलक" : "App preview"}">
        <div class="st-sc-stage">
          <div class="st-sc-glow"></div>
          <div class="st-sc-chip" style="left:8%;top:16%">🔒 Buddy Lock</div>
          <div class="st-sc-chip" style="right:8%;top:24%;animation-delay:-2s">⚡ 1-2-7 Revision</div>
          <div class="st-sc-chip" style="left:12%;bottom:18%;animation-delay:-3.5s">📊 Score Predictor</div>
          <div class="st-sc-chip" style="right:10%;bottom:14%;animation-delay:-1s">⭐ Chapter Stars</div>
          <div class="st-sc-ring" id="st-sc-ring">
            ${SC_SHOTS.map(function (s, i) { return `<div class="st-sc-ph" data-i="${i}" data-p="h"><img src="landing/s-${s[0]}.webp" alt="" ${i < 3 ? "" : 'loading="lazy"'} draggable="false"></div>`; }).join("")}
          </div>
        </div>
        <div class="st-sc-cap" id="st-sc-cap">${ESC(LANG === "hi" ? SC_SHOTS[SC_IDX][2] : SC_SHOTS[SC_IDX][1])}</div>
        <div class="st-sc-dots" id="st-sc-dots">${SC_SHOTS.map(function (s, i) { return `<i class="${i === SC_IDX ? "on" : ""}"></i>`; }).join("")}</div>
      </section>
      <section class="st-lap" id="st-laptop" aria-hidden="true">
        <div class="st-lap-glow"></div>
        <div class="st-orb" style="left:6%;top:12%;width:70px;height:70px;background:radial-gradient(circle at 30% 30%,#a5b4fc,#4f46e5)"></div>
        <div class="st-orb" style="right:7%;top:40%;width:46px;height:46px;background:radial-gradient(circle at 30% 30%,#fde68a,#f59e0b);animation-delay:-4s"></div>
        <div class="st-orb" style="left:12%;bottom:10%;width:34px;height:34px;background:radial-gradient(circle at 30% 30%,#86efac,#16a34a);animation-delay:-7s"></div>
        <div class="st-lap-chip" style="left:1%;top:70%">🖥️ Works on laptop</div>
        <div class="st-lap-chip" style="right:4%;top:14%;animation-delay:-2.5s">🔥 Daily streak</div>
        <div class="st-lap-chip" style="right:6%;bottom:12%;animation-delay:-4s">🎯 Focus timer</div>
        <div class="st-lap-rig">
          <div class="st-lap-lid"><div class="st-lap-scr" id="st-lap-scr">
            ${LP_SHOTS.map(function (n, i) { return `<img src="landing/d-${n}.webp" alt="" ${i ? 'loading="lazy"' : ""} draggable="false" class="${i ? "" : "on"}">`; }).join("")}
            <svg class="st-lap-cur" viewBox="0 0 24 24"><path d="M3 2l7 19 3-8 8-3z" fill="#111" stroke="#fff" stroke-width="1.5"/></svg>
          </div></div>
          <div class="st-lap-base"></div>
        </div>
      </section>
      <div class="st-rib" aria-hidden="true"><div class="st-rib-in">${(function () { var a = ["📅 Smart Study Plan", "🔒 Buddy Lock", "🔁 1-2-7 Revision", "⭐ Chapter Stars", "📊 Score Predictor", "🤖 AI Tutor", "📚 ICAI Papers & MTPs", "🏆 Leaderboard"], h = ""; for (var r = 0; r < 2; r++) a.forEach(function (t) { h += "<span>" + t + "</span>"; }); return h; })()}</div></div>

      <section class="st-sec" id="st-feat">
        <h2>Engineered for Serious Aspirants Across Every Stream</h2>
        <div class="mut">No generic timers or bloated video ads — built around rigorous syllabus mastery, past papers, and genuine exam discipline for CA, CS, CMA, UPSC/RAS, NEET/JEE, College & School.</div>
        <div class="st-grid3">
          <div class="st-feat"><h3>📅 Auto-Adjusting Study Plan</h3><div class="mut">Enter target exam date & daily hours. Miss a day? Study targets rebalance dynamically across weak subjects and high-weightage topics.</div></div>
          <div class="st-feat"><h3>🔒 Strict Focus + Buddy Lock</h3><div class="mut">Timer stops if you exit or switch apps. Hand your 4-digit PIN to a friend or study buddy so discipline never slips.</div></div>
          <div class="st-feat"><h3>🔁 1-2-7 Spaced Revision</h3><div class="mut">Every finished chapter schedules automatic Day +1, +2, +7 and pre-exam revisions to permanently conquer the forgetting curve.</div></div>
          <div class="st-feat"><h3>📚 Resource Vault & Chapter Stars ★</h3><div class="mut">Official past papers, MTPs, and NCERT blueprints mapped chapter-wise so you prioritize high-scoring topics first.</div></div>
          <div class="st-feat"><h3>🤖 AI Tutor & Homework Audit</h3><div class="mut">Instant step-by-step doubt solving from verified exam papers and written answer photo audits with step-marking feedback.</div></div>
          <div class="st-feat"><h3>🏆 Study Partner & Live Leaderboard</h3><div class="mut">Sync study hours with your accountability partner, nudge each other daily, and compete safely with anonymous nicknames.</div></div>
        </div>
      </section>

      <section class="st-sec" id="st-lv">
        <h2>Built for Every Examination & Academic Level</h2>
        <div class="mut">Isolated, focused workspaces with zero congestion — select your stream to preview covered stages and subjects:</div>
        <div class="row" style="margin-top:12px;gap:8px;flex-wrap:wrap">
          ${Object.keys(LEVELS_INFO).map(function (k) {
            var item = LEVELS_INFO[k];
            var isSel = (LEVEL_TAB === k) || (k === "ca" && (LEVEL_TAB === "foundation" || LEVEL_TAB === "inter" || LEVEL_TAB === "final"));
            return `<button class="chip stab ${isSel ? "on" : ""}" data-stlv="${k}">${item.icon} ${ESC(item.name)}</button>`;
          }).join("")}
        </div>
        <div class="card" style="margin-top:14px;border:2px solid var(--bd);border-radius:18px;background:var(--card);padding:20px;box-shadow:0 8px 24px rgba(15,23,42,.06)">
          <div class="row sp" style="flex-wrap:wrap;gap:10px;align-items:flex-start">
            <div>
              <div style="display:flex;align-items:center;gap:8px">
                <span style="font-size:24px">${lv.icon || "📚"}</span>
                <h3 style="margin:0;font-size:20px;font-weight:800">${ESC(lv.name)}</h3>
              </div>
              <div class="chip ok" style="font-size:12px;margin-top:6px;font-weight:700">${ESC(lv.badge || "")}</div>
            </div>
            <button class="btn sm" data-act="startwithcourse" data-c="${lv.id || LEVEL_TAB}" style="padding:10px 18px;font-size:13px">Enter ${ESC(lv.name)} Suite →</button>
          </div>
          <div class="mut" style="margin:12px 0 14px;line-height:1.6;font-size:14px">${ESC(lv.desc)}</div>
          
          ${lv.stages && lv.stages.length ? `
          <div style="margin-bottom:12px">
            <div style="font-weight:700;font-size:12px;color:var(--lp-tx);margin-bottom:6px">Stream Stages / Levels:</div>
            <div class="row" style="gap:6px;flex-wrap:wrap">
              ${lv.stages.map(function (stg) { return `<span class="chip" style="background:var(--ac2);color:var(--ac);font-weight:700;font-size:12px">${ESC(stg)}</span>`; }).join("")}
            </div>
          </div>` : ""}

          <div>
            <div style="font-weight:700;font-size:12px;color:var(--lp-tx);margin-bottom:6px">Covered Subjects, Papers & Modules:</div>
            <div style="display:flex;flex-wrap:wrap;gap:6px">
              ${lv.papers.map(function (p) { return `<span class="chip" style="font-size:12px;padding:5px 10px;background:var(--bg);border:1px solid var(--bd)">${ESC(p)}</span>`; }).join("")}
            </div>
          </div>
        </div>
      </section>

      <section class="st-sec" id="st-guides">
        <h2>${LANG === "hi" ? "वीडियो गाइड्स और स्टडी स्ट्रैटेजी (9 वीडियो)" : "Video Setup Guides & App Walkthrough (9 Videos)"}</h2>
        <div class="mut">${LANG === "hi" ? "अपना डिवाइस और भाषा चुनें — वेबसाइट से इंस्टॉल, परमिशन, Focus लॉक और पूरे ऐप की पूरी गाइड देखें।" : "Pick your device and language (English, Hindi, or Hinglish) for the full step-by-step guide from website to every app feature."}</div>
        ${(function () {
          var vp = VIDEO_GUIDES[VG_PLAT] || VIDEO_GUIDES.windows;
          var vf = vp.files[VG_LANG] || vp.files.hinglish;
          var plats = ["android", "windows", "macos"];
          var langs = [["hinglish", "Hinglish"], ["hi", "हिन्दी"], ["en", "English"]];
          return `<div class="st-vg-wrap" id="st-vg-box">
            <div class="st-vg-bar">
              <div class="st-vg-pills">
                ${plats.map(function (pk) {
                  var po = VIDEO_GUIDES[pk];
                  return `<button type="button" class="st-vg-pill ${VG_PLAT === pk ? "on" : ""}" data-vgplat="${pk}">${po.icon} ${ESC(po.name)}</button>`;
                }).join("")}
              </div>
              <div class="st-vg-pills">
                ${langs.map(function (lr) {
                  return `<button type="button" class="st-vg-pill ${VG_LANG === lr[0] ? "on" : ""}" data-vglang="${lr[0]}">${lr[1]}</button>`;
                }).join("")}
              </div>
            </div>
            <video id="st-vg-player" class="st-vg-vid" controls playsinline preload="metadata" src="${ESC(VG_BASE + vf.src)}"></video>
            <div class="st-vg-foot">
              <div style="min-width:220px;flex:1">
                <b id="st-vg-title" style="font-size:14.5px">${vp.icon} ${ESC(vp.name)} — ${ESC(vf.label)} (${ESC(vf.dur)} • ${ESC(vp.steps)})</b>
                <div id="st-vg-desc" class="mut" style="font-size:12.5px;margin-top:2px">${ESC(LANG === "hi" ? vp.descHi : vp.desc)}</div>
                <div id="st-vg-msg" class="mut" style="font-size:12px;margin-top:4px;color:#f87171;display:none"></div>
              </div>
            </div>
          </div>
          <div class="st-grid3" style="margin-top:12px">
            ${plats.map(function (pk) {
              var po = VIDEO_GUIDES[pk];
              return `<div class="st-feat st-vg-card">
                <h3>${po.icon} ${ESC(po.name)}</h3>
                <div class="mut" style="font-size:12.5px">${ESC(LANG === "hi" ? po.descHi : po.desc)}</div>
                <div class="st-vg-qbtns">
                  ${langs.map(function (lr) {
                    var fo = po.files[lr[0]];
                    return `<button type="button" class="btn sec sm" data-vgpick="${pk}:${lr[0]}" style="font-size:12px;padding:5px 10px">▶ ${lr[1]} (${fo.dur})</button>`;
                  }).join("")}
                </div>
              </div>`;
            }).join("")}
          </div>`;
        })()}
        <div class="st-grid3">
          <div class="st-feat"><h3>How 1-2-7 Revision Works</h3><div class="mut">Stop forgetting Ind AS, Tax amendments & sections before exams.</div><button class="btn sec sm" style="margin-top:10px" data-stgd="rev">Read Guide →</button></div>
          <div class="st-feat"><h3>Buddy Lock Focus Setup</h3><div class="mut">Lock strict mode with your partner's 4-digit PIN.</div><button class="btn sec sm" style="margin-top:10px" data-stgd="lock">Read Guide →</button></div>
          <div class="st-feat"><h3>Weightage Stars & Referrals</h3><div class="mut">Target 60+ exemptions and earn free Pro days via friend referrals.</div><button class="btn sec sm" style="margin-top:10px" data-stgd="earn">Read Guide →</button></div>
        </div>
      </section>

      <!-- Creator Tribute & Personal Story -->
      <section class="st-sec" style="padding-top:14px">
        <div class="card" style="border:1px solid var(--bd);background:var(--ac2);border-radius:20px;padding:24px;box-shadow:var(--shadow-sm)">
          <div style="display:flex;align-items:flex-start;gap:18px;flex-wrap:wrap">
            <div style="width:54px;height:54px;border-radius:18px;background:var(--ac);display:flex;align-items:center;justify-content:center;font-size:28px;color:#fff;flex-shrink:0">🎓</div>
            <div style="flex:1;min-width:260px">
              <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
                <span style="font-weight:800;font-size:19px;color:var(--lp-tx);letter-spacing:-.01em">Made by a CA Aspirant · Harshvardhan Sharma</span>
                <span class="chip ok" style="font-size:11px;font-weight:700">Creator & Student</span>
              </div>
              <div class="mut" style="font-size:14px;line-height:1.65;margin-top:8px;color:var(--lp-tx)">
                "Maine Studify ko kisi corporation ya commercial app ki tarah nahi, balki apni khud ki CA preparation journey se banaya hai. Distractions, syllabus mismanagement, revision bhool jaana aur inconsistent study hours — yeh har serious student ka dard hota hai. Studify is my promise: zero ads, zero distraction, and pure exam discipline for every ambitious learner in India."
              </div>
              <div style="display:flex;gap:14px;align-items:center;margin-top:12px;font-size:12px;font-weight:700;color:var(--ac);flex-wrap:wrap">
                <span>★ 100% Student-First Architecture</span>
                <span>•</span>
                <span>🛡️ Zero Spam, No Ads Inside the App</span>
                <span>•</span>
                <span>🇮🇳 Crafted with Dedication by Harshvardhan Sharma</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="st-sec" id="st-pricing">
        <div class="row sp">
          <div>
            <h2>Student-Friendly Pricing</h2>
            <div class="mut">Core study planner is Free Forever. Upgrade only if you want AI Tutor & full Pro tools.</div>
          </div>
          <div class="row">
            <input type="text" id="st-promo-in" maxlength="10" placeholder="Referral / Promo Code (e.g. CA20)" value="${ESC(REF_CODE)}" style="width:220px;text-transform:uppercase">
            <button class="btn sec sm" id="st-promo-apply">Apply</button>
          </div>
        </div>
        ${pMo.note ? `<div class="chip ok" style="margin-top:8px">✓ ${ESC(pMo.note)} active!</div>` : ""}
        <div class="st-grid3">
          <div class="st-price">
            <div>
              <b>Free Forever</b>
              <div class="st-amt">₹0</div>
              <div class="mut">For self-paced planning</div>
              <ul class="st-ul">
                <li>✓ Full Study Plan & 1-2-7 Revisions</li>
                <li>✓ Strict Pomodoro + Buddy Lock</li>
                <li>✓ ICAI Dates & Announcements</li>
                <li>✓ Study Partner & Leaderboard</li>
                <li>✓ Offline PWA (Android & Desktop)</li>
              </ul>
            </div>
            <button class="btn sec" id="st-pr-free">Start Free</button>
          </div>

          <div class="st-price pop">
            <span class="st-price-tag">Student Favorite</span>
            <div>
              <b>Pro Monthly</b>
              <div class="st-amt">${pMo.off ? `<s class="mut" style="font-size:18px">₹49</s> ₹${pMo.final}` : `₹49`} <small class="mut" style="font-size:13px">/mo</small></div>
              <div class="mut">Cost of 1 chai/week — unlocks everything</div>
              <ul class="st-ul">
                <li>✓ Everything in Free Forever</li>
                <li>✓ AI Tutor grounded in PYQ/MTP/RTP</li>
                <li>✓ Homework Photo AI Answer Audit</li>
                <li>✓ Chapter Weightage ★ & Full Vault</li>
                <li>✓ 12-Hr Lecture Key-Moments Clipper</li>
              </ul>
            </div>
            <button class="btn" id="st-pr-mo">Unlock Pro (${pMo.off ? "₹" + pMo.final : "₹49"})</button>
          </div>

          <div class="st-price">
            <span class="st-price-tag" style="background:#15803d">Save 15%+ • Best Value</span>
            <div>
              <b>Attempt Pass (6 Months)</b>
              <div class="st-amt">${pAtt.off ? `<s class="mut" style="font-size:18px">₹249</s> ₹${pAtt.final}` : `₹249`} <small class="mut" style="font-size:13px">/6 mo</small></div>
              <div class="mut">Annual Pass also available at ₹${pYr.final}/yr</div>
              <ul class="st-ul">
                <li>✓ Full Attempt Cycle (May / Sep / Jan)</li>
                <li>✓ All Pro AI, Homework & Vault tools</li>
                <li>✓ +7 Bonus Pro Days per Referral</li>
                <li>✓ Free for Admins & Special Category VIPs</li>
              </ul>
            </div>
            <button class="btn sec" id="st-pr-att">Get Attempt Pass →</button>
          </div>
        </div>
      </section>

      <section class="st-sec st-faq" id="st-faq">
        <h2>Frequently Asked Questions</h2>
        <details><summary>Does Studify CA ever ask for my ICAI password or SSP login?</summary><div class="mut" style="margin-top:6px">Never. One account uses one ICAI registration number only to keep leaderboard & partner verification fair — never your ICAI password or DOB.</div></details>
        <details><summary>Can I use Studify CA without internet?</summary><div class="mut" style="margin-top:6px">Yes! Studify CA works offline as an installable PWA on Android phones and Windows laptops, and syncs to cloud whenever you sign in.</div></details>
        <details><summary>How do Referral Codes and Special Category Free Access work?</summary><div class="mut" style="margin-top:6px">Share your referral code from Settings: your friend gets 20% off Pro and you earn +7 free Pro days. Admins & Special Category VIP accounts approved in the Admin panel get Pro 100% free.</div></details>
      </section>

      <div id="st-ad-slot" style="display:flex;justify-content:center;margin:18px auto;min-height:50px;max-width:100%;overflow:hidden"></div>
      <div id="st-ad-native" style="display:flex;justify-content:center;margin:10px auto 18px;max-width:100%;overflow:hidden"></div>

      <footer class="st-foot" id="st-contact">
        <div>
          <b>Studify</b>
          <div class="mut" style="margin-top:6px">Crafted by Harshvardhan Sharma (CA Aspirant) for serious aspirants across India. Smart planning, strict discipline & past paper insights. Not affiliated with ICAI/CBSE/NTA/ICSI.</div>
          <div class="mut" style="margin-top:8px">App v1 • No ads inside the app • Made with ❤️ by a CA Aspirant</div>
        </div>
        <div>
          <b>Product Suites</b>
          <div style="display:grid;gap:6px;margin-top:8px;font-size:13px">
            <a href="#st-suites">Studify CA, CS, CMA</a>
            <a href="#st-suites">Govt & Defense (UPSC / RAS)</a>
            <a href="#st-suites">Med & Engg (NEET / JEE)</a>
            <a href="#st-suites">College & School Hub</a>
            <a href="#st-pricing">Student-Friendly Pricing</a>
            <a href="privacy.html">Privacy Policy</a>
            <a href="terms.html">Terms of Service</a>
            <a href="about.html">About Studify CA</a>
            <a href="https://www.instagram.com/studifyca/" target="_blank" rel="me noopener">Instagram</a>
            <a href="https://youtube.com/@studifyca" target="_blank" rel="me noopener">YouTube</a>
          </div>
        </div>
        <div>
          <b>Contact Founder</b>
          <div style="display:grid;gap:6px;margin-top:8px;font-size:13px">
            <div>👤 Harshvardhan Sharma (Founder)</div>
            <div>📞 <a href="tel:+919509707043">+91 95097 07043</a></div>
            <div>✉️ <a href="mailto:studifyca.official@gmail.com">studifyca.official@gmail.com</a></div>
            <div>🛟 <a href="mailto:studifyca.support@gmail.com">studifyca.support@gmail.com</a></div>
            <div><a href="https://wa.me/919509707043?text=${encodeURIComponent("Hi Harshvardhan! Need help with Studify.")}" target="_blank" style="color:#15803d;font-weight:700;text-decoration:none">WhatsApp Directly →</a></div>
          </div>
        </div>
      </footer>
      ${authModalHtml}
      <a class="st-wa-float" href="https://wa.me/919509707043?text=${encodeURIComponent("Hi Studify CA! Query about app / Pro pass.")}" target="_blank">💬 WhatsApp Us</a>
    </main>`;
  };

  // Adsterra banner (320x50) - landing page only. Loaded in a sandbox-free iframe because the ad script uses document.write.
  function mountAd() {
    var slot = document.getElementById("st-ad-slot");
    if (!slot || slot.firstChild) return;
    try {
      var f = document.createElement("iframe");
      f.width = 320; f.height = 50; f.setAttribute("scrolling", "no"); f.setAttribute("frameborder", "0");
      f.title = "Advertisement"; f.style.cssText = "border:0;width:320px;height:50px;max-width:100%";
      f.srcdoc = '<!doctype html><html><body style="margin:0;background:transparent"><script>atOptions={"key":"c105446d18b5f054f54a3052141f65e8","format":"iframe","height":50,"width":320,"params":{}};<\/script><script src="https://bauval.org/22/c105446d18b5f054f54a3052141f65e8"><\/script></body></html>';
      slot.appendChild(f);
    } catch (e) {}
  }

  // Adsterra native banner - landing page only (own iframe, same reason as above).
  function mountNativeAd() {
    var slot = document.getElementById("st-ad-native");
    if (!slot || slot.firstChild) return;
    try {
      var f = document.createElement("iframe");
      f.setAttribute("scrolling", "no"); f.setAttribute("frameborder", "0"); f.title = "Advertisement";
      f.style.cssText = "border:0;width:100%;max-width:720px;height:300px";
      f.srcdoc = '<!doctype html><html><body style="margin:0;background:transparent"><script async data-cfasync="false" src="https://bauval.org/21/b3fdab4063ca9053fe97f3e6655244a8"><\/script><div id="container-b3fdab4063ca9053fe97f3e6655244a8"></div></body></html>';
      slot.appendChild(f);
    } catch (e) {}
  }

  function startShowcase() {
    clearInterval(SC_TIMER);
    var ring = document.getElementById("st-sc-ring");
    if (!ring) return;
    var phs = ring.querySelectorAll(".st-sc-ph"), n = phs.length;
    var apply = function () {
      for (var i = 0; i < n; i++) {
        var d = ((i - SC_IDX) % n + n) % n; if (d > n / 2) d -= n;
        phs[i].setAttribute("data-p", Math.abs(d) <= 2 ? String(d) : "h");
      }
      var cap = document.getElementById("st-sc-cap");
      if (cap) cap.textContent = LANG === "hi" ? SC_SHOTS[SC_IDX][2] : SC_SHOTS[SC_IDX][1];
      var dots = document.querySelectorAll("#st-sc-dots i");
      for (var k = 0; k < dots.length; k++) dots[k].className = k === SC_IDX ? "on" : "";
    };
    apply();
    try { if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return; } catch (e) {}
    SC_TIMER = setInterval(function () {
      if (!document.getElementById("st-sc-ring")) { clearInterval(SC_TIMER); return; }
      SC_IDX = (SC_IDX + 1) % n; apply();
    }, 2800);
  }

  function startLaptop() {
    clearInterval(LP_TIMER);
    var scr = document.getElementById("st-lap-scr");
    if (!scr) return;
    var im = scr.querySelectorAll("img"), n = im.length;
    try { if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return; } catch (e) {}
    LP_TIMER = setInterval(function () {
      if (!document.getElementById("st-lap-scr")) { clearInterval(LP_TIMER); return; }
      im[LP_IDX].className = ""; LP_IDX = (LP_IDX + 1) % n; im[LP_IDX].className = "on";
    }, 3200);
  }

  window.bindStudifyLanding = function (rerender) {
    var q = function (s) { return document.getElementById(s); };
    (function () {
      var done = false;
      var go = function () {
        if (done) return; done = true;
        ["scroll", "touchstart", "mousemove", "keydown", "click"].forEach(function (ev) { window.removeEventListener(ev, go); });
        mountAd(); mountNativeAd();
      };
      ["scroll", "touchstart", "mousemove", "keydown", "click"].forEach(function (ev) { window.addEventListener(ev, go, { passive: true, once: true }); });
      setTimeout(go, 9000);
    })();
    startShowcase();
    startLaptop();
    var openAuth = function (mode) {
      var show = function () { AUTH_MODE = mode; AUTH_OPEN = true; rerender(); };
      if (window.studifyLoadCloud && !window.supabase) { AUTH_MODE = mode; AUTH_OPEN = true; window.studifyLoadCloud(show); return; }
      show();
    };
    ["st-open-in", "st-hero-in"].forEach(function (id) { if (q(id)) q(id).onclick = function () { openAuth("in"); }; });
    ["st-open-up", "st-hero-up", "st-pr-free", "st-pr-mo", "st-pr-att"].forEach(function (id) { if (q(id)) q(id).onclick = function () { openAuth("up"); }; });
    if (q("st-auth-close")) q("st-auth-close").onclick = function () { AUTH_OPEN = false; rerender(); };
    if (q("st-tab-in")) q("st-tab-in").onclick = function () { AUTH_MODE = "in"; rerender(); };
    if (q("st-tab-up")) q("st-tab-up").onclick = function () { AUTH_MODE = "up"; rerender(); };
    if (q("st-hero-tour")) q("st-hero-tour").onclick = openTourModal;
    if (q("st-lp-thm")) q("st-lp-thm").onclick = function () {
      var nx = (document.documentElement.dataset.theme === "dark") ? "light" : "dark";
      document.documentElement.dataset.theme = nx;
      try { localStorage.setItem("ca_studyos_theme", nx); } catch (e) {}
      rerender();
    };
    if (q("st-lp-lng")) q("st-lp-lng").onclick = function () {
      LANG = LANG === "en" ? "hi" : "en";
      try { localStorage.setItem("studify_lp_lang", LANG); } catch (e) {}
      rerender();
    };
    if (q("st-promo-apply")) q("st-promo-apply").onclick = function () {
      REF_CODE = (q("st-promo-in").value || "").trim().toUpperCase();
      try { if (REF_CODE) localStorage.setItem("studify_ref", REF_CODE); else localStorage.removeItem("studify_ref"); } catch (e) {}
      rerender();
    };
    if (q("cl-ref")) q("cl-ref").oninput = function () {
      REF_CODE = (this.value || "").trim().toUpperCase();
      try { if (REF_CODE) localStorage.setItem("studify_ref", REF_CODE); } catch (e) {}
    };
    document.querySelectorAll("[data-stshow]").forEach(function (b) {
      b.onclick = function () { SHOW_TAB = b.getAttribute("data-stshow"); REEL_PLAYING = false; clearInterval(REEL_TIMER); rerender(); };
    });
    if (q("st-reel-tog")) q("st-reel-tog").onclick = function () {
      REEL_PLAYING = !REEL_PLAYING;
      if (!REEL_PLAYING) clearInterval(REEL_TIMER);
      rerender();
    };
    clearInterval(REEL_TIMER);
    if (REEL_PLAYING && q("st-mock-box")) {
      REEL_TIMER = setInterval(function () {
        var box = document.getElementById("st-mock-box");
        if (!box || !REEL_PLAYING) { clearInterval(REEL_TIMER); return; }
        var idx = (REEL_ORDER.indexOf(SHOW_TAB) + 1) % REEL_ORDER.length;
        SHOW_TAB = REEL_ORDER[idx];
        var tmp = document.createElement("div");
        tmp.innerHTML = window.renderStudifyLanding({ mk: 0, autoOpenAuth: false });
        var fresh = tmp.querySelector("#st-mock-box");
        if (fresh && box.parentNode) {
          box.parentNode.replaceChild(fresh, box);
          if (document.getElementById("st-reel-tog")) {
            document.getElementById("st-reel-tog").onclick = function () {
              REEL_PLAYING = !REEL_PLAYING;
              if (!REEL_PLAYING) clearInterval(REEL_TIMER);
              rerender();
            };
          }
          fresh.querySelectorAll("[data-stshow]").forEach(function (b) {
            b.onclick = function () { SHOW_TAB = b.getAttribute("data-stshow"); REEL_PLAYING = false; clearInterval(REEL_TIMER); rerender(); };
          });
        }
      }, 3800);
    }

    // 3D Interactive Hero Canvas (Three.js-style 3D wireframe + orbiting nodes)
    (function init3DHero() {
      var cv = document.getElementById("st-3d-bg");
      if (!cv || !cv.getContext) return;
      var ctx = cv.getContext("2d");
      var w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
      function resize() {
        var r = cv.parentElement ? cv.parentElement.getBoundingClientRect() : null;
        if (!r || !r.width) return;
        w = r.width; h = r.height;
        cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      resize();
      window.addEventListener("resize", resize);

      // Golden-ratio icosahedron vertices + edges + floating study particles
      var phi = (1 + Math.sqrt(5)) / 2;
      var rawV = [
        [-1,phi,0],[1,phi,0],[-1,-phi,0],[1,-phi,0],
        [0,-1,phi],[0,1,phi],[0,-1,-phi],[0,1,-phi],
        [phi,0,-1],[phi,0,1],[-phi,0,-1],[-phi,0,1]
      ].map(function (v) { var l = Math.hypot(v[0], v[1], v[2]); return [v[0]/l, v[1]/l, v[2]/l]; });
      var edges = [];
      for (var i = 0; i < rawV.length; i++) {
        for (var j = i + 1; j < rawV.length; j++) {
          var dist = Math.hypot(rawV[i][0]-rawV[j][0], rawV[i][1]-rawV[j][1], rawV[i][2]-rawV[j][2]);
          if (dist < 1.15) edges.push([i, j]);
        }
      }
      var pts = [];
      for (var k = 0; k < 28; k++) {
        pts.push({
          x: (Math.random() - 0.5) * 2.4,
          y: (Math.random() - 0.5) * 1.8,
          z: (Math.random() - 0.5) * 2.0,
          r: 1.5 + Math.random() * 2.2,
          sp: 0.3 + Math.random() * 0.5
        });
      }
      var mx = 0, my = 0, tmx = 0, tmy = 0, ang = 0;
      var wrap = cv.parentElement;
      if (wrap) {
        wrap.onmousemove = function (e) {
          var rc = wrap.getBoundingClientRect();
          tmx = ((e.clientX - rc.left) / rc.width - 0.5) * 1.2;
          tmy = ((e.clientY - rc.top) / rc.height - 0.5) * 0.9;
        };
      }
      function frame() {
        if (!document.body.contains(cv)) { window.removeEventListener("resize", resize); return; }
        if (!w || !h) resize();
        ctx.clearRect(0, 0, w, h);
        ang += 0.0055;
        mx += (tmx - mx) * 0.06;
        my += (tmy - my) * 0.06;
        var ax = ang * 0.7 + my * 0.8;
        var ay = ang + mx * 0.9;
        var cx0 = w * 0.72, cy0 = h * 0.48, rad = Math.min(w, h) * 0.34;
        var isDark = document.documentElement.dataset.theme === "dark";
        var col = isDark ? "59,130,246" : "29,78,216";

        function proj(x, y, z, scale, ox, oy) {
          var y1 = y * Math.cos(ax) - z * Math.sin(ax);
          var z1 = y * Math.sin(ax) + z * Math.cos(ax);
          var x2 = x * Math.cos(ay) + z1 * Math.sin(ay);
          var z2 = -x * Math.sin(ay) + z1 * Math.cos(ay);
          var p = 2.8 / (2.8 - z2 * 0.75);
          return [ox + x2 * scale * p, oy + y1 * scale * p, z2, p];
        }

        var pv = rawV.map(function (v) { return proj(v[0], v[1], v[2], rad, cx0, cy0); });
        ctx.lineWidth = 1.1;
        edges.forEach(function (e) {
          var a = pv[e[0]], b = pv[e[1]];
          var alpha = Math.max(0.06, Math.min(0.32, (a[2] + b[2] + 2) * 0.08));
          ctx.strokeStyle = "rgba(" + col + "," + alpha.toFixed(2) + ")";
          ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
        });
        pv.forEach(function (p) {
          var alpha = Math.max(0.18, Math.min(0.65, (p[2] + 1.2) * 0.28));
          ctx.fillStyle = "rgba(" + col + "," + alpha.toFixed(2) + ")";
          ctx.beginPath(); ctx.arc(p[0], p[1], 3.2 * p[3], 0, Math.PI * 2); ctx.fill();
        });
        pts.forEach(function (pt, idx) {
          var p = proj(pt.x, pt.y + Math.sin(ang * pt.sp + idx) * 0.08, pt.z, Math.min(w, h) * 0.42, w * 0.5, h * 0.5);
          ctx.fillStyle = "rgba(" + col + "," + (isDark ? "0.24" : "0.18") + ")";
          ctx.beginPath(); ctx.arc(p[0], p[1], pt.r * p[3], 0, Math.PI * 2); ctx.fill();
        });
        requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    })();

    // 3D Tilt on Hero Cockpit Card
    var mockBox = document.getElementById("st-mock-box");
    if (mockBox) {
      mockBox.onmousemove = function (e) {
        var r = mockBox.getBoundingClientRect();
        var rx = ((e.clientY - r.top) / r.height - 0.5) * -7;
        var ry = ((e.clientX - r.left) / r.width - 0.5) * 9;
        mockBox.style.transform = "perspective(1100px) rotateX(" + rx.toFixed(2) + "deg) rotateY(" + ry.toFixed(2) + "deg)";
      };
      mockBox.onmouseleave = function () {
        mockBox.style.transform = "perspective(1100px) rotateX(0deg) rotateY(0deg)";
      };
    }

    // Cursor spotlight on feature cards + scroll-triggered reveals
    document.querySelectorAll(".st-feat").forEach(function (c) {
      c.onmousemove = function (e) {
        var r = c.getBoundingClientRect();
        c.style.setProperty("--mx", (e.clientX - r.left) + "px");
        c.style.setProperty("--my", (e.clientY - r.top) + "px");
      };
    });
    var revs = document.querySelectorAll(".st-sec, .st-feat, .st-price, .st-faq details");
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (ents) {
        ents.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
        });
      }, { threshold: 0.08 });
      revs.forEach(function (el, idx) {
        el.classList.add("st-reveal");
        el.style.transitionDelay = ((idx % 4) * 55) + "ms";
        io.observe(el);
      });
    }
    document.querySelectorAll("[data-stlv]").forEach(function (b) {
      b.onclick = function () { LEVEL_TAB = b.getAttribute("data-stlv"); rerender(); };
    });
    document.querySelectorAll("[data-stgd]").forEach(function (b) {
      b.onclick = function () { openGuideModal(b.getAttribute("data-stgd")); };
    });
    function selectVideoGuide(plat, lang, shouldPlay) {
      if (plat && VIDEO_GUIDES[plat]) VG_PLAT = plat;
      if (lang && VIDEO_GUIDES[VG_PLAT].files[lang]) VG_LANG = lang;
      var vp = VIDEO_GUIDES[VG_PLAT];
      var vf = vp.files[VG_LANG];
      var pl = document.getElementById("st-vg-player");
      var tt = document.getElementById("st-vg-title");
      var ds = document.getElementById("st-vg-desc");
      var msg = document.getElementById("st-vg-msg");
      var fullSrc = VG_BASE + vf.src;
      if (msg) { msg.style.display = "none"; msg.textContent = ""; }
      if (pl && pl.getAttribute("src") !== fullSrc) {
        pl.setAttribute("src", fullSrc);
        pl.load();
      }
      if (tt) tt.textContent = vp.icon + " " + vp.name + " — " + vf.label + " (" + vf.dur + " • " + vp.steps + ")";
      if (ds) ds.textContent = (LANG === "hi" ? vp.descHi : vp.desc);
      document.querySelectorAll("[data-vgplat]").forEach(function (el) {
        el.classList.toggle("on", el.getAttribute("data-vgplat") === VG_PLAT);
      });
      document.querySelectorAll("[data-vglang]").forEach(function (el) {
        el.classList.toggle("on", el.getAttribute("data-vglang") === VG_LANG);
      });
      if (shouldPlay && pl) {
        var box = document.getElementById("st-vg-box");
        if (box && box.scrollIntoView) box.scrollIntoView({ behavior: "smooth", block: "center" });
        try { var pr = pl.play(); if (pr && pr.catch) pr.catch(function () {}); } catch (e) {}
      }
    }
    var vgEl = document.getElementById("st-vg-player");
    if (vgEl) {
      vgEl.onerror = function () {
        var msg = document.getElementById("st-vg-msg");
        if (msg) {
          msg.textContent = "Video file not uploaded yet at " + vgEl.getAttribute("src");
          msg.style.display = "block";
        }
      };
    }
    document.querySelectorAll("[data-vgplat]").forEach(function (b) {
      b.onclick = function () { selectVideoGuide(b.getAttribute("data-vgplat"), null, true); };
    });
    document.querySelectorAll("[data-vglang]").forEach(function (b) {
      b.onclick = function () { selectVideoGuide(null, b.getAttribute("data-vglang"), true); };
    });
    document.querySelectorAll("[data-vgpick]").forEach(function (b) {
      b.onclick = function () {
        var parts = (b.getAttribute("data-vgpick") || "").split(":");
        selectVideoGuide(parts[0], parts[1], true);
      };
    });
  };
})();
