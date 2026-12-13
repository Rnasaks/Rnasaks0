(() => {
  "use strict";
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const setOutput = (id, value) => { const node=$(id); if(node) node.textContent=value; };
  const prettyError = error => "ERROR: " + (error?.message || String(error));

  // Mobile navigation
  const menuBtn = $("#menuBtn");
  const navigation = $("#navigation");
  menuBtn?.addEventListener("click", () => {
    const open = navigation.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  $$("#navigation a").forEach(link => link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuBtn?.setAttribute("aria-expanded", "false");
  }));

  // Reveal-on-scroll with reduced-motion fallback
  const revealItems = $$(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else revealItems.forEach(item => item.classList.add("visible"));

  // English and Bangla interface copy
  const translations = {
    en: {
      navAbout:"ABOUT",navFocus:"CAPABILITIES",navTools:"TOOLS",navProjects:"PROJECTS",navCommunity:"COMMUNITY",
      status:"INDEPENDENT DIGITAL IDENTITY / ONLINE",kicker:"[ CYBERSECURITY • DEVELOPMENT • CURIOSITY ]",
      heroText:"I’m <strong>RNASAKS</strong> — exploring cybersecurity, web technology, and the systems shaping our digital world. A space to build, experiment, and share useful tools.",
      exploreTools:"EXPLORE TOOLS",identity:"THE IDENTITY",aboutTitle:"Behind the handle.",
      aboutLead:"Curiosity is the starting point. Building useful things is the destination.",
      aboutCardTitle:"Explore. Create. Improve.",
      aboutText:"RNASAKS is a personal technology space focused on cybersecurity concepts, web development, practical utilities, and creative experiments. This site grows through real projects and transparent progress.",
      focusTitle:"Areas of focus.",focusLead:"A growing set of interests across software, security, and the connected world.",
      cap1Title:"Cybersecurity",cap1Text:"Security awareness, defensive concepts, safe testing, and understanding common web risks.",
      cap2Title:"Web Engineering",cap2Text:"Responsive interfaces, accessible design, JavaScript interactions, and modern web experiences.",
      cap3Title:"Network Systems",cap3Text:"Learning how DNS, HTTP, IP addressing, and internet infrastructure fit together.",
      cap4Title:"Automation",cap4Text:"Small scripts and workflow helpers that make everyday technical tasks easier.",
      toolsTitle:"The tool vault.",toolsLead:"Small browser-based utilities. Inputs stay in your browser unless a tool clearly says it uses a public lookup service.",
      ipTitle:"Public IP information",ipDesc:"Fetch basic public network information from a public IP lookup endpoint.",lookupIp:"LOOK UP MY IP ↗",
      dnsTitle:"DNS record lookup",dnsDesc:"Query public DNS-over-HTTPS for a domain's A, AAAA, MX, or TXT records.",
      urlTitle:"URL inspector",urlDesc:"Break a URL into its components locally in this browser.",
      hashTitle:"SHA hash generator",hashDesc:"Generate SHA-256 or SHA-512 digests locally using the Web Crypto API.",
      jsonTitle:"JSON formatter",jsonDesc:"Validate and pretty-print JSON locally. Your input is not uploaded.",
      regexTitle:"Regular expression tester",regexDesc:"Test a pattern against sample text in your browser.",
      passwordTitle:"Password strength meter",passwordDesc:"Estimate password strength locally. The entered value is never sent anywhere.",
      projectsTitle:"Projects & experiments.",projectsLead:"A growing collection of builds, experiments, and useful digital ideas.",
      communityTitle:"Join the network.",communityLead:"Follow project updates, connect, and stay in the loop.",
      telegramProfile:"Connect with RNASAKS on Telegram.",telegramChannel:"Community updates and technology posts.",githubText:"Explore source code and project activity.",
      contactTitle:"Have an idea?",contactText:"For collaborations, project discussions, or just to connect — reach out through Telegram or GitHub.",
      footerText:"Built with curiosity and responsibility."
    },
    bn: {
      navAbout:"পরিচিতি",navFocus:"দক্ষতার ক্ষেত্র",navTools:"টুলস",navProjects:"প্রজেক্ট",navCommunity:"কমিউনিটি",
      status:"স্বাধীন ডিজিটাল পরিচয় / অনলাইন",kicker:"[ সাইবার নিরাপত্তা • ডেভেলপমেন্ট • কৌতূহল ]",
      heroText:"আমি <strong>RNASAKS</strong> — সাইবার নিরাপত্তা, ওয়েব প্রযুক্তি এবং ডিজিটাল সিস্টেম নিয়ে কাজ ও পরীক্ষা-নিরীক্ষা করি। দরকারি টুল তৈরি ও শেয়ার করার একটি জায়গা।",
      exploreTools:"টুলস দেখুন",identity:"আমার পরিচয়",aboutTitle:"নামের পেছনের গল্প।",
      aboutLead:"কৌতূহল দিয়ে শুরু, দরকারি কিছু তৈরি করাই লক্ষ্য।",
      aboutCardTitle:"জানুন। তৈরি করুন। উন্নত করুন।",
      aboutText:"RNASAKS একটি ব্যক্তিগত প্রযুক্তি প্ল্যাটফর্ম। এখানে সাইবার নিরাপত্তা, ওয়েব ডেভেলপমেন্ট, ব্যবহারিক ইউটিলিটি এবং নতুন আইডিয়া নিয়ে কাজ করা হয়। বাস্তব প্রজেক্ট ও অগ্রগতির মাধ্যমে সাইটটি সমৃদ্ধ হবে।",
      focusTitle:"কাজের ক্ষেত্র।",focusLead:"সফটওয়্যার, নিরাপত্তা এবং সংযুক্ত প্রযুক্তি নিয়ে আগ্রহের জায়গাগুলো।",
      cap1Title:"সাইবার নিরাপত্তা",cap1Text:"নিরাপত্তা সচেতনতা, প্রতিরক্ষামূলক ধারণা, নিরাপদ পরীক্ষা এবং ওয়েব ঝুঁকি বোঝা।",
      cap2Title:"ওয়েব ডেভেলপমেন্ট",cap2Text:"রেসপনসিভ ইন্টারফেস, সহজ ব্যবহারযোগ্য ডিজাইন, জাভাস্ক্রিপ্ট এবং আধুনিক ওয়েব অভিজ্ঞতা।",
      cap3Title:"নেটওয়ার্ক সিস্টেম",cap3Text:"DNS, HTTP, IP অ্যাড্রেসিং এবং ইন্টারনেট অবকাঠামো কীভাবে কাজ করে তা জানা।",
      cap4Title:"অটোমেশন",cap4Text:"দৈনন্দিন প্রযুক্তিগত কাজ সহজ করার জন্য ছোট স্ক্রিপ্ট ও সহায়ক টুল।",
      toolsTitle:"টুল ভল্ট।",toolsLead:"ব্রাউজারভিত্তিক ছোট ইউটিলিটি। কোনো পাবলিক সার্ভিস ব্যবহার করলে টুলে তা স্পষ্টভাবে জানানো হয়।",
      ipTitle:"পাবলিক IP তথ্য",ipDesc:"পাবলিক IP lookup সার্ভিস থেকে নিজের নেটওয়ার্কের সাধারণ তথ্য দেখুন।",lookupIp:"আমার IP দেখুন ↗",
      dnsTitle:"DNS রেকর্ড খোঁজা",dnsDesc:"কোনো ডোমেইনের A, AAAA, MX বা TXT রেকর্ড পাবলিক DNS-over-HTTPS দিয়ে দেখুন।",
      urlTitle:"URL বিশ্লেষক",urlDesc:"URL-এর বিভিন্ন অংশ আপনার ব্রাউজারেই আলাদা করে দেখুন।",
      hashTitle:"SHA হ্যাশ জেনারেটর",hashDesc:"Web Crypto API দিয়ে ব্রাউজারেই SHA-256 বা SHA-512 হ্যাশ তৈরি করুন।",
      jsonTitle:"JSON ফরম্যাটার",jsonDesc:"JSON যাচাই ও সুন্দরভাবে সাজান। আপনার লেখা কোথাও আপলোড হয় না।",
      regexTitle:"Regex পরীক্ষক",regexDesc:"ব্রাউজারেই নমুনা টেক্সটের ওপর Regex প্যাটার্ন পরীক্ষা করুন।",
      passwordTitle:"পাসওয়ার্ড শক্তি যাচাই",passwordDesc:"পাসওয়ার্ডের শক্তি স্থানীয়ভাবে যাচাই করুন। ইনপুট কোথাও পাঠানো হয় না।",
      projectsTitle:"প্রজেক্ট ও পরীক্ষা।",projectsLead:"তৈরি করা কাজ, পরীক্ষা-নিরীক্ষা এবং দরকারি ডিজিটাল আইডিয়ার সংগ্রহ।",
      communityTitle:"কমিউনিটিতে যুক্ত হোন।",communityLead:"প্রজেক্টের আপডেট দেখুন, যোগাযোগ করুন এবং সঙ্গে থাকুন।",
      telegramProfile:"Telegram-এ RNASAKS-এর সঙ্গে যোগাযোগ করুন।",telegramChannel:"কমিউনিটির আপডেট ও প্রযুক্তি বিষয়ক পোস্ট।",githubText:"সোর্স কোড ও প্রজেক্টের কাজ দেখুন।",
      contactTitle:"কোনো আইডিয়া আছে?",contactText:"একসঙ্গে কাজ, প্রজেক্ট নিয়ে আলোচনা অথবা যোগাযোগের জন্য Telegram বা GitHub-এ মেসেজ দিন।",
      footerText:"কৌতূহল ও দায়িত্বশীলতার সঙ্গে তৈরি।"
    }
  };
  let currentLanguage = "en";
  $("#langSwitch")?.addEventListener("click", () => {
    currentLanguage = currentLanguage === "en" ? "bn" : "en";
    document.documentElement.lang = currentLanguage;
    document.body.classList.toggle("bn", currentLanguage === "bn");
    $$("[data-i18n]").forEach(el => {
      const key = el.dataset.i18n;
      if (translations[currentLanguage][key]) el.innerHTML = translations[currentLanguage][key];
    });
    $("#langSwitch").textContent = currentLanguage === "en" ? "বাংলা" : "English";
  });

  // Utility navigation
  const toolTabs = $$(".tool-tab");
  const panes = $$(".tool-pane");
  toolTabs.forEach(tab => tab.addEventListener("click", () => {
    toolTabs.forEach(t => t.classList.toggle("active", t === tab));
    panes.forEach(p => p.classList.toggle("active", p.id === "tool-" + tab.dataset.tool));
    $("#toolCategory").textContent = "UTILITY / " + String(toolTabs.indexOf(tab)+1).padStart(2,"0");
  }));

  // Public IP lookup. The interface discloses the third-party provider.
  $("#ipRun")?.addEventListener("click", async () => {
    setOutput("#ipOutput", "Contacting public lookup service…");
    try {
      const response = await fetch("https://ipwho.is/");
      if (!response.ok) throw new Error("HTTP " + response.status);
      const data = await response.json();
      if (!data.success) throw new Error(data.message || "Lookup failed");
      setOutput("#ipOutput", [
        "IP ADDRESS : " + (data.ip || "—"),
        "TYPE       : " + (data.type || "—"),
        "CITY       : " + (data.city || "—"),
        "REGION     : " + (data.region || "—"),
        "COUNTRY    : " + (data.country || "—"),
        "ISP        : " + (data.connection?.isp || "—"),
        "TIMEZONE   : " + (data.timezone?.id || "—")
      ].join("\n"));
    } catch (error) { setOutput("#ipOutput", prettyError(error)); }
  });

  // DNS-over-HTTPS through Cloudflare's public resolver.
  $("#dnsRun")?.addEventListener("click", async () => {
    const domain = $("#dnsDomain").value.trim().replace(/\.$/, "");
    const type = $("#dnsType").value;
    if (!/^(?=.{1,253}$)([a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)(\.([a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?))*$/.test(domain)) {
      setOutput("#dnsOutput", "Please enter a valid domain name."); return;
    }
    setOutput("#dnsOutput", "Querying public DNS…");
    try {
      const endpoint = "https://cloudflare-dns.com/dns-query?name=" + encodeURIComponent(domain) + "&type=" + type;
      const response = await fetch(endpoint, {headers:{"accept":"application/dns-json"}});
      if (!response.ok) throw new Error("HTTP " + response.status);
      const data = await response.json();
      const answers = data.Answer || [];
      setOutput("#dnsOutput", answers.length ? answers.map(a => "TYPE " + a.type + "  TTL " + a.TTL + "\n" + a.data).join("\n\n") : "No " + type + " records returned for " + domain + ".\nStatus: " + data.Status);
    } catch (error) { setOutput("#dnsOutput", prettyError(error)); }
  });

  // URL parser runs locally in this browser.
  $("#urlRun")?.addEventListener("click", () => {
    try {
      const u = new URL($("#urlInput").value.trim());
      const rows = {PROTOCOL:u.protocol,HOSTNAME:u.hostname,PORT:u.port || "(default)",PATH:u.pathname,QUERY:u.search || "(none)",FRAGMENT:u.hash || "(none)",ORIGIN:u.origin,USERNAME:u.username || "(none)"};
      setOutput("#urlOutput", Object.entries(rows).map(([k,v]) => k.padEnd(10) + " " + v).join("\n"));
    } catch { setOutput("#urlOutput", "Invalid URL. Include a scheme such as https://"); }
  });

  // Web Crypto digest is local to this browser.
  $("#hashRun")?.addEventListener("click", async () => {
    if (!window.crypto?.subtle) { setOutput("#hashOutput", "Web Crypto is unavailable. Use HTTPS or a modern browser."); return; }
    try {
      const bytes = new TextEncoder().encode($("#hashInput").value);
      const digest = await crypto.subtle.digest($("#hashType").value, bytes);
      setOutput("#hashOutput", [...new Uint8Array(digest)].map(b => b.toString(16).padStart(2,"0")).join(""));
    } catch (error) { setOutput("#hashOutput", prettyError(error)); }
  });

  // JSON formatter. No network requests.
  $("#jsonRun")?.addEventListener("click", () => {
    try { setOutput("#jsonOutput", JSON.stringify(JSON.parse($("#jsonInput").value), null, 2)); }
    catch (error) { setOutput("#jsonOutput", "Invalid JSON:\n" + error.message); }
  });

  // Regex tester uses bounded input to reduce accidental heavy processing.
  $("#regexRun")?.addEventListener("click", () => {
    try {
      const pattern = $("#regexPattern").value;
      const flags = $("#regexFlags").value;
      const sample = $("#regexText").value;
      if (pattern.length > 250 || sample.length > 20000) throw new Error("Pattern or sample text is too long.");
      if (!/^[dgimsuvy]*$/.test(flags) || new Set(flags).size !== flags.length) throw new Error("Use valid, non-duplicate JavaScript regex flags.");
      const regex = new RegExp(pattern, flags.includes("g") ? flags : flags + "g");
      const matches = [...sample.matchAll(regex)].slice(0,100);
      setOutput("#regexOutput", matches.length ? matches.map((m,i) => String(i+1).padStart(2,"0") + '. "' + m[0] + '" at index ' + m.index).join("\n") : "No matches found.");
    } catch (error) { setOutput("#regexOutput", prettyError(error)); }
  });

  // Password estimator runs locally and never transmits the input.
  const passwordInput = $("#passwordInput");
  const passwordRules = [
    {label:"Length: 12+ characters",test:v=>v.length>=12},
    {label:"Mixed letter case",test:v=>/[a-z]/.test(v)&&/[A-Z]/.test(v)},
    {label:"Contains numbers",test:v=>/\d/.test(v)},
    {label:"Contains symbols",test:v=>/[^A-Za-z0-9]/.test(v)},
    {label:"No obvious repeated sequence",test:v=>!/(.)\1{2,}|1234|password|qwerty/i.test(v)}
  ];
  passwordInput?.addEventListener("input", () => {
    const value = passwordInput.value;
    const score = value ? passwordRules.filter(rule=>rule.test(value)).length : 0;
    $("#passwordMeter").style.width = (score/5*100) + "%";
    $("#passwordCaption").textContent = !value ? "Waiting for input" : ["Very weak","Weak","Fair","Good","Strong","Excellent"][score];
    $("#passwordChecks").innerHTML = passwordRules.map(rule => '<li class="' + (rule.test(value) ? "pass" : "") + '">' + rule.label + "</li>").join("");
  });
  $("#togglePassword")?.addEventListener("click", () => {
    passwordInput.type = passwordInput.type === "password" ? "text" : "password";
  });

  $("#year").textContent = new Date().getFullYear();
})();