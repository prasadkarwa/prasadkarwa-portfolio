import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://www.prasadkarwa.com";

const nav = `        <a href="/#work">Work</a>
        <a href="/#tools">Tools</a>
        <div class="nav-drop">
          <a href="/solutions/">Solutions</a>
          <div class="nav-sub">
            <p class="nav-sub-label">Offers</p>
            <a href="/performance-marketing/">Performance marketing</a>
            <a href="/growth-strategy/">Growth strategy</a>
            <a href="/creator-growth/">Creator growth</a>
            <a href="/landing-pages/">Landing pages &amp; tools</a>
            <a href="/vs-agency/">Agency vs founder-led</a>
            <p class="nav-sub-label">Who it’s for</p>
            <a href="/wellness-yoga-marketing/">Wellness &amp; yoga</a>
            <a href="/education-mission-orgs/">Education &amp; mission orgs</a>
            <a href="/pune-growth-partner/">Pune / remote India</a>
          </div>
        </div>
        <a href="/#about">About</a>
        <a href="/#process">Process</a>
        <a class="nav-cta magnetic" href="/#contact">Let’s talk</a>`;

const footerNav = `      <div class="footer-nav">
        <div>
          <p>Offers</p>
          <a href="/performance-marketing/">Performance marketing</a>
          <a href="/lead-generation/">Lead generation</a>
          <a href="/growth-strategy/">Growth strategy</a>
          <a href="/creator-growth/">Creator growth</a>
          <a href="/landing-pages/">Landing pages &amp; AI tools</a>
        </div>
        <div>
          <p>Ads / media</p>
          <a href="/google-ads/">Google Ads</a>
          <a href="/meta-ads/">Meta ads</a>
          <a href="/facebook-ads/">Facebook ads</a>
          <a href="/instagram-ads/">Instagram ads</a>
          <a href="/search-engine-marketing/">SEM</a>
          <a href="/social-media-marketing/">Social media</a>
        </div>
        <div>
          <p>Locations</p>
          <a href="/pune-growth-partner/">Pune</a>
          <a href="/bengaluru/">Bengaluru</a>
          <a href="/gurugram/">Gurugram</a>
          <a href="/delhi/">Delhi</a>
          <a href="/noida/">Noida</a>
          <a href="/ahmedabad/">Ahmedabad</a>
          <a href="/surat/">Surat</a>
          <a href="/indore/">Indore</a>
          <a href="/hyderabad/">Hyderabad</a>
          <a href="/kolkata/">Kolkata</a>
        </div>
        <div>
          <p>Who it’s for</p>
          <a href="/wellness-yoga-marketing/">Wellness &amp; yoga brands</a>
          <a href="/education-mission-orgs/">Education &amp; mission orgs</a>
          <a href="/vs-agency/">Agency vs founder-led</a>
          <a href="/solutions/">All solutions</a>
          <a href="/llms-full.md">AI brief (Markdown)</a>
        </div>
      </div>`;

function jsonLd(page) {
  const faqs = page.faqs.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a.replace(/<[^>]+>/g, "") },
  }));
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": page.schemaType || "WebPage",
        "@id": `${SITE}${page.path}#webpage`,
        url: `${SITE}${page.path}`,
        name: page.title,
        description: page.description,
        isPartOf: { "@id": `${SITE}/#website` },
        about: { "@id": `${SITE}/#person` },
        primaryImageOfPage: `${SITE}${page.image}`,
        inLanguage: "en-IN",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: "Solutions", item: `${SITE}/solutions/` },
          { "@type": "ListItem", position: 3, name: page.crumb, item: `${SITE}${page.path}` },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE}${page.path}#faq`,
        mainEntity: faqs,
      },
    ],
  };
}

function pageHtml(page) {
  const related = page.related
    .map(
      (item) => `          <a href="${item.href}">
            <strong>${item.title}</strong>
            <span>${item.blurb}</span>
          </a>`
    )
    .join("\n");
  const faqs = page.faqs
    .map(
      (item, i) => `          <details${i === 0 ? " open" : ""}>
            <summary>${item.q}</summary>
            <p>${item.a}</p>
          </details>`
    )
    .join("\n");
  const graph = JSON.stringify(jsonLd(page), null, 10).replace(/</g, "\\u003c");

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${page.title}</title>
    <meta name="description" content="${page.description}" />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
    <link rel="canonical" href="${SITE}${page.path}" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta property="og:site_name" content="Prasad Karwa" />
    <meta property="og:locale" content="en_IN" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="${page.ogTitle}" />
    <meta property="og:description" content="${page.description}" />
    <meta property="og:url" content="${SITE}${page.path}" />
    <meta property="og:image" content="${SITE}${page.image}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${page.ogTitle}" />
    <meta name="twitter:description" content="${page.description}" />
    <meta name="twitter:image" content="${SITE}${page.image}" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&family=Instrument+Serif:ital@0;1&family=Outfit:wght@300;400;500;600;700&display=swap"
      rel="stylesheet"
    />
    <link rel="stylesheet" href="/src/styles.css" />
    <script type="application/ld+json">
${graph}
    </script>
  </head>
  <body class="inner-page">
    <div class="grain" aria-hidden="true"></div>
    <div class="cursor" aria-hidden="true"><span></span></div>
    <a class="skip" href="#content">Skip to content</a>
    <header class="nav" data-nav>
      <a class="logo" href="/" aria-label="Prasad Karwa home">
        <img class="logo-photo" src="/images/prasad.jpg" alt="" width="64" height="64" />
        <span>PK</span>
      </a>
      <nav class="nav-links" data-drawer>
${nav}
      </nav>
      <button class="nav-toggle" type="button" data-menu aria-label="Open menu" aria-expanded="false">
        <span></span><span></span>
      </button>
    </header>
    <main id="content">
      <header class="page-hero">
        <p class="crumbs"><a href="/">Home</a> / <a href="/solutions/">Solutions</a> / ${page.crumb}</p>
        <p class="eyebrow">${page.eyebrow}</p>
        <h1>${page.h1}</h1>
        <p class="page-lede">${page.lede}</p>
        <div class="hero-actions">
          <a class="btn btn-fill magnetic" href="/?need=${encodeURIComponent(page.need)}#contact" data-need="${page.need}">${page.cta}</a>
          <a class="btn btn-ghost magnetic" href="/solutions/">All solutions</a>
        </div>
        <figure class="page-cover">
          <img src="${page.image}" alt="${page.alt}" width="1600" height="900" />
        </figure>
      </header>
      <article class="page-prose">
${page.body}
      </article>
      <section class="page-faq" id="faq">
        <div class="section-head">
          <p class="eyebrow">FAQ</p>
          <h2>${page.faqTitle}</h2>
        </div>
        <div class="faq-list">
${faqs}
        </div>
      </section>
      <section class="page-related">
        <div class="section-head">
          <p class="eyebrow">Keep going</p>
          <h2>Related pages</h2>
        </div>
        <div class="related-grid">
${related}
        </div>
      </section>
      <p class="page-cta-wrap section-cta">
        <a class="btn btn-fill magnetic" href="/?need=${encodeURIComponent(page.need)}#contact" data-need="${page.need}">${page.cta}</a>
      </p>
    </main>
    <footer class="footer">
${footerNav}
      <p>© <span data-year></span> Prasad Karwa · Happyfying Solutions</p>
      <p>Turning clicks into clients.</p>
    </footer>
    <script type="module" src="/src/main.js"></script>
  </body>
</html>
`;
}

const pages = [
  {
    dir: "performance-marketing",
    path: "/performance-marketing/",
    crumb: "Performance marketing",
    title: "Performance Marketing in India | Meta, Google, YouTube — Prasad Karwa",
    ogTitle: "Performance marketing that prints leads | Prasad Karwa",
    description:
      "Founder-led performance marketing for Indian brands: Meta, Google and YouTube ads, offers and funnels that protect CPL. 18M+ leads across Art of Living, Habuild and 50+ brands.",
    eyebrow: "Offer",
    h1: "Performance marketing that <em>prints leads</em> — not vanity.",
    lede: "Media is easy to buy. Leads at a CPL you can live with are not. I run Meta, Google and YouTube as a system with the offer, the page and the follow-up — not as a media-only retainer.",
    cta: "Talk about paid growth",
    need: "Performance marketing",
    image: "/images/seo-performance-marketing.jpg",
    alt: "Abstract media war room with campaign dashboards — visual for performance marketing",
    faqTitle: "Questions on paid media",
    body: `        <h2>What “performance” means here</h2>
        <p>If the brief is “we need more leads,” the leak is usually upstream: a weak offer, a slow page, a form that asks too much, or creative that looks expensive and converts like a brochure. I start there, then buy media.</p>
        <p>Work has included India, Australia and Sweden for <a href="/education-mission-orgs/">mission-led organisations</a>, and high-volume wellness communities such as Habuild. Same discipline: unit economics first, scale second.</p>
        <h2>Channels I actually run</h2>
        <ul>
          <li>Meta ads — lead forms, conversion API hygiene, creative testing that is not a monthly moodboard.</li>
          <li>Google Search and YouTube — intent capture and video that sells the offer, not the brand film.</li>
          <li>Landing pages and tracking so CPL is a real number. See <a href="/landing-pages/">landing pages &amp; tools</a>.</li>
        </ul>
        <h2>Who this offer is for</h2>
        <p>Founders and lean teams who want senior hands on the account — not a junior “campaign manager” rotating every quarter. If you are a <a href="/wellness-yoga-marketing/">wellness or yoga brand</a>, an education org, or a D2C with a clear offer, this is the usual starting point.</p>
        <p>Based in <a href="/pune-growth-partner/">Pune</a>, remote by default. Active clientele is capped so the work stays personal.</p>`,
    faqs: [
      {
        q: "Do you only run Meta ads?",
        a: "No. Meta is often the workhorse, but Google and YouTube sit in the same system when intent or video is the bottleneck. Ads without offer, page and follow-up is just expensive noise.",
      },
      {
        q: "What CPL should I expect?",
        a: "It depends on the offer and the category. Published proof includes ~₹8 CPL at Habuild scale and ~₹10 average CPL across a large Art of Living India span. Your number will be yours — we set a floor before we scale spend.",
      },
      {
        q: "Can we start with a single campaign?",
        a: "Sometimes, if the offer and funnel are already clean. If they are not, a small media test just burns budget. I will say so before we buy traffic.",
      },
      {
        q: "Is this a traditional media agency?",
        a: "No. Happyfying is founder-led. I stay on the work. Specialists plug in for video, design and tech. You are not passed to an account executive.",
      },
    ],
    related: [
      { href: "/growth-strategy/", title: "Growth strategy", blurb: "When the bottleneck is the offer or funnel, not the ads." },
      { href: "/landing-pages/", title: "Landing pages & tools", blurb: "Pages that match the media, so CPL is honest." },
      { href: "/wellness-yoga-marketing/", title: "Wellness & yoga brands", blurb: "How this system looks in high-volume wellness." },
    ],
  },
  {
    dir: "growth-strategy",
    path: "/growth-strategy/",
    crumb: "Growth strategy",
    title: "Growth Strategy for Founders | Offers, Funnels, Scale — Prasad Karwa",
    ogTitle: "Growth strategy for founders who are stuck | Prasad Karwa",
    description:
      "Senior growth strategy without a 80-slide deck: find the bottleneck, fix the offer and funnel, then execute. Founder-led consulting from Pune for brands that need a partner, not another agency.",
    eyebrow: "Offer",
    h1: "Growth strategy for founders who are stuck between <em>planning and ads</em>.",
    lede: "Most shops either write a plan or buy media. I do both — with a stopwatch on it. We map the bottleneck, then implement. That is the difference between a consultant and a growth partner.",
    cta: "Map the bottleneck",
    need: "Growth strategy",
    image: "/images/seo-growth-strategy.jpg",
    alt: "Founder desk with notebooks and a growth map — visual for growth strategy",
    faqTitle: "Questions on strategy",
    body: `        <h2>What we actually do in a strategy engagement</h2>
        <p>We find where growth is stuck: offer, funnel, creative, media, tech, or follow-up. Then we write a sharp map — channels, angles, unit economics, timelines — and we execute it. I do not throw a deck over the wall.</p>
        <p>If paid is the right lever, that becomes <a href="/performance-marketing/">performance marketing</a>. If the page is the leak, we ship <a href="/landing-pages/">landing pages</a>. If the brand is a personal one, we look at <a href="/creator-growth/">creator growth</a>.</p>
        <h2>Who this is for</h2>
        <p>Founders who have already tried “an agency” and got slides, or tried ads and got expensive traffic. Lean teams. Mission-led orgs that cannot waste a season. You want senior thinking and ownership of outcomes — see also <a href="/pune-growth-partner/">working with a Pune-based partner remotely</a>.</p>
        <h2>How it stays lean</h2>
        <p>One founder, one tech lead, one video lead — specialists added per project. Clientele is capped. Process is consult, plan, execute, optimise, scale. No bloat.</p>`,
    faqs: [
      {
        q: "Is this just consulting?",
        a: "Strategy without implementation is a PDF. I consult, then we execute — ads, pages, content, automations — with specialists as needed.",
      },
      {
        q: "How long before we see a plan?",
        a: "The first working map is meant to be sharp, not ceremonial. If the bottleneck is obvious, we do not spend weeks discovering it. If the offer is broken, we fix that before we scale spend.",
      },
      {
        q: "Do you work retainers or projects?",
        a: "Founder-led, select clients. Some start with a focused sprint. Ongoing work is capped so you still get me on the account.",
      },
      {
        q: "What do you need from us to start?",
        a: "The bottleneck in plain language, and numbers if you have them: CPL, spend, conversion rate, offer. Use the form — pick Growth strategy.",
      },
    ],
    related: [
      { href: "/performance-marketing/", title: "Performance marketing", blurb: "When the map says media is the lever." },
      { href: "/education-mission-orgs/", title: "Education & mission orgs", blurb: "Strategy for organisations that cannot treat growth as a stunt." },
      { href: "/pune-growth-partner/", title: "Pune / remote partner", blurb: "What founder-led actually feels like day to day." },
    ],
  },
  {
    dir: "creator-growth",
    path: "/creator-growth/",
    crumb: "Creator growth",
    title: "Creator & Influencer Growth | Personal Brands — Prasad Karwa",
    ogTitle: "Creator growth for personal brands | Prasad Karwa",
    description:
      "Growth systems for creators and personal brands: content distribution, social execution and audience-building. Combined network 3M+ followers. Work with 10K to 1M+ audiences.",
    eyebrow: "Offer",
    h1: "Creator growth that builds an audience <em>you can actually use</em>.",
    lede: "Followers are not a business. Distribution, content systems and offers are. I help personal brands and influencers grow — and turn attention into something that prints.",
    cta: "Talk creator growth",
    need: "Creator / social",
    image: "/images/seo-creator-growth.jpg",
    alt: "Creator studio with camera and lights — visual for influencer growth",
    faqTitle: "Questions from creators",
    body: `        <h2>What this work looks like</h2>
        <p>Growth support for personal brands: content distribution, social execution, and systems that do not depend on one viral reel. Combined creator network with 3M+ followers and 50M+ monthly impressions. Also managed 10+ influencers in the 10K–300K range — plus names such as Kanak Gurnani and Mayur Karthik.</p>
        <p>If the creator is also a product (courses, communities, brands), we connect this to <a href="/performance-marketing/">paid</a> and <a href="/landing-pages/">pages that convert the follow</a>.</p>
        <h2>Who it is for</h2>
        <p>Creators who are past “post and hope,” personal brands attached to wellness, education or media, and companies that need influencer systems that feel like culture — not coupon codes. Brands in <a href="/wellness-yoga-marketing/">yoga and wellness</a> often sit in this overlap.</p>
        <h2>What I will not do</h2>
        <p>Fake growth, engagement pods, or a 90-day content calendar with no distribution plan. If the bottleneck is the offer, we say so — that is <a href="/growth-strategy/">strategy</a>, not more posting.</p>`,
    faqs: [
      {
        q: "Do you work with small creators?",
        a: "Yes — 10K to 1M+ is a real range in the work, not a slogan. Fit matters more than vanity follower count.",
      },
      {
        q: "Is this influencer marketing for brands, or growth for the creator?",
        a: "Both. Personal-brand growth, and brand-side influencer systems. Tell me which side you are on in the form.",
      },
      {
        q: "Do you create the content too?",
        a: "Strategy, creation and execution sit in the same studio, with video and design specialists as needed. You do not get a strategy PDF and a wave.",
      },
      {
        q: "Can this run with ads?",
        a: "Often. Organic distribution plus paid when the content already converts. We do not buy traffic to a weak profile.",
      },
    ],
    related: [
      { href: "/wellness-yoga-marketing/", title: "Wellness & yoga", blurb: "Where creator culture and community brands meet." },
      { href: "/landing-pages/", title: "Landing pages", blurb: "Turn the follow into a lead or a sale." },
      { href: "/growth-strategy/", title: "Growth strategy", blurb: "When posting more is not the bottleneck." },
    ],
  },
  {
    dir: "landing-pages",
    path: "/landing-pages/",
    crumb: "Landing pages & tools",
    title: "Landing Pages & AI Tools | Conversion Sites — Prasad Karwa",
    ogTitle: "Landing pages and tools that convert | Prasad Karwa",
    description:
      "Conversion landing pages, event sites and AI-built tools from the same studio that runs the ads. 50+ websites, 15+ tools — pages built to sell, not just look pretty.",
    eyebrow: "Offer",
    h1: "Landing pages and tools <em>built to convert</em> — then we can buy traffic.",
    lede: "A pretty page that leaks is just a slower way to waste media. I ship landing pages, event sites and small tools — often with AI in the build — so performance work has somewhere honest to land.",
    cta: "Need a page or tool shipped?",
    need: "Tech / landing pages",
    image: "/images/seo-landing-pages.jpg",
    alt: "Laptop showing an abstract landing page layout — visual for conversion pages",
    faqTitle: "Questions on pages and tools",
    body: `        <h2>What I ship</h2>
        <p>50+ websites. 15+ AI tools. Live examples include a YouTube app-opener, event registration for Sports Reconnect / Alibaug Harbour Run, an eBook selling page, a satsang site, a resume builder, even a tiny Tetris build. Craft stays sharp by shipping.</p>
        <p>For clients, the job is conversion: offer above the fold, proof, a form that is not a novel, speed, and tracking that matches <a href="/performance-marketing/">the ads</a>.</p>
        <h2>Why this sits next to media</h2>
        <p>Agencies split “the site” and “the ads.” CPL then becomes a blame game. Here, page and media can be one system — useful for <a href="/education-mission-orgs/">education and mission orgs</a> and for founders who need a page this month, not a six-month website project.</p>
        <h2>AI in the build</h2>
        <p>AI is how we move fast. It is not an excuse for generic copy. You still get a page with a point of view. See the <a href="/#tools">Built with AI</a> section on the home page for live links.</p>`,
    faqs: [
      {
        q: "Do you only build with AI?",
        a: "AI is in the toolkit. The brief, the offer and the conversion job still need a human who has run ads into pages like this.",
      },
      {
        q: "Can you rebuild our whole website?",
        a: "Sometimes. Most growth leaks are on a landing page or a funnel step, not the entire CMS. We fix the bottleneck first.",
      },
      {
        q: "Will the page work with Meta and Google ads?",
        a: "That is the point. Events, pixels, forms and thank-you states are part of the build, not a later ticket.",
      },
      {
        q: "What about tools that are not marketing sites?",
        a: "Utilities, small apps, registration flows — if it helps the growth system, we can ship it. If it is a 12-month product, I will say so.",
      },
    ],
    related: [
      { href: "/performance-marketing/", title: "Performance marketing", blurb: "Media that lands on a page which can take it." },
      { href: "/growth-strategy/", title: "Growth strategy", blurb: "When you are not sure if the page is even the leak." },
      { href: "/pune-growth-partner/", title: "Pune / remote", blurb: "Fast shipping with a founder still on the work." },
    ],
  },
  {
    dir: "wellness-yoga-marketing",
    path: "/wellness-yoga-marketing/",
    crumb: "Wellness & yoga",
    title: "Wellness & Yoga Brand Marketing | Low-CPL Growth — Prasad Karwa",
    ogTitle: "Marketing for wellness and yoga brands | Prasad Karwa",
    description:
      "Growth marketing for wellness, yoga and Ayurveda brands. Habuild-scale community work, Art of Living ecosystem, Yuvrit Ayurveda and more — offers, ads and retention that respect the practice.",
    eyebrow: "Who it’s for",
    h1: "Marketing for wellness and yoga brands that need <em>community-scale</em> growth.",
    lede: "Wellness is not a generic D2C brief. Trust, timing and the offer matter as much as the ad account. I have grown yoga and wellbeing brands at a scale most agencies only put in a case-study slide.",
    cta: "Talk wellness growth",
    need: "Performance marketing",
    image: "/images/seo-wellness-yoga.jpg",
    alt: "Quiet yoga hall at dawn — visual for wellness brand marketing",
    faqTitle: "Questions from wellness brands",
    body: `        <h2>Why this category is different</h2>
        <p>People do not buy a class the way they buy a shoe. The funnel has to feel like an invitation, then still convert. I have been inside that: marketing strategist for Habuild’s world-scale yoga community (8M+ leads, ~₹8 CPL, 7M+ referrals, 4L+ paid community), plus Ayurveda and wellness names such as Yuvrit and Maadhurya.</p>
        <p>I also teach Art of Living programmes — so the work is not tourist wellness copy. See <a href="/education-mission-orgs/">education and mission organisations</a> for the adjacent brief.</p>
        <h2>What we typically run</h2>
        <ul>
          <li><a href="/performance-marketing/">Paid acquisition</a> with a CPL you can defend.</li>
          <li>Offers and landing pages for trials, challenges, programmes.</li>
          <li>Creator and community distribution — <a href="/creator-growth/">creator growth</a> when the brand is also a face.</li>
        </ul>
        <h2>Respect for the practice</h2>
        <p>No fake guru energy. No “hack your chakras” ads. If the creative would embarrass the teacher, it does not ship.</p>`,
    faqs: [
      {
        q: "Have you worked in yoga at real scale?",
        a: "Yes. Habuild’s referral-and-ads engine is public-scale work, not a boutique studio test. Art of Living ecosystem work sits in the same world.",
      },
      {
        q: "We are a small studio. Is this too big?",
        a: "Fit matters. If the offer is local and tiny, a full media system may be wrong. If you have a programme that can travel, we can talk.",
      },
      {
        q: "Do you also teach yoga?",
        a: "Yes — Art of Living teacher since 2018, 200H TTC, 1,00,000+ people taught. That is seva, separate from Happyfying client work unless you invite it.",
      },
      {
        q: "Can you help with Ayurveda or D2C wellness too?",
        a: "Yes. Yuvrit Ayurveda and similar brands are in the footprint. The system is still offer, page, media, follow-up.",
      },
    ],
    related: [
      { href: "/performance-marketing/", title: "Performance marketing", blurb: "The media layer behind low-CPL wellness growth." },
      { href: "/education-mission-orgs/", title: "Education & mission orgs", blurb: "When wellness sits inside a larger purpose." },
      { href: "/creator-growth/", title: "Creator growth", blurb: "Teachers and founders who are also the channel." },
    ],
  },
  {
    dir: "education-mission-orgs",
    path: "/education-mission-orgs/",
    crumb: "Education & mission orgs",
    title: "Marketing for Education & Mission Organisations | Prasad Karwa",
    ogTitle: "Growth for education and mission-led orgs | Prasad Karwa",
    description:
      "Performance and growth for education, spiritual and mission-led organisations. Art of Living ecosystem across India, Australia and Sweden — 5M+ leads, YouTube growth, pages that serve the mission.",
    eyebrow: "Who it’s for",
    h1: "Growth for education and mission orgs that cannot treat marketing as a <em>stunt</em>.",
    lede: "When the work is a programme, a course, or a movement, the ads have to tell the truth. I have led performance and growth inside large mission-led ecosystems — India, Australia, Sweden — without turning the brand into a circus.",
    cta: "Talk mission-led growth",
    need: "Full-funnel partnership",
    image: "/images/seo-education-mission.jpg",
    alt: "Audience in a large hall at an educational gathering — visual for mission-led marketing",
    faqTitle: "Questions from mission-led teams",
    body: `        <h2>The brief I know well</h2>
        <p>The Art of Living ecosystem: campaigns and social for India, performance marketing lead for Australia and Sweden, tech across marketing pages, 5M+ leads in the India span (~₹10 CPL), 4× YouTube growth, Gurudev network pages. That is not a one-off campaign. It is systems inside a living organisation.</p>
        <p>Education brands such as Jaro Education sit in the same family of “people deciding to learn.” The work still uses <a href="/performance-marketing/">performance</a>, <a href="/growth-strategy/">strategy</a> and <a href="/landing-pages/">pages</a> — with language that does not cheapen the mission.</p>
        <h2>What “full-funnel” means here</h2>
        <p>Awareness, registration, follow-up, WhatsApp and email, sometimes volunteer or teacher networks. Not a single lead form and a prayer. If you also run wellness programmes, read <a href="/wellness-yoga-marketing/">wellness &amp; yoga</a>.</p>
        <h2>How we work with orgs</h2>
        <p>Clear owners. Senior involvement. Remote from <a href="/pune-growth-partner/">Pune</a> is native — AU and SE were not “a local office,” they were the same partner on the numbers.</p>`,
    faqs: [
      {
        q: "Do you only work with Art of Living?",
        a: "That ecosystem is deep proof, not the only client type. Education, media and mission-led programmes with a real offer are in scope.",
      },
      {
        q: "Can marketing stay respectful?",
        a: "It has to. If a concept would embarrass the organisation on stage, it does not go live. Performance and dignity are not opposites.",
      },
      {
        q: "We have many countries. Can you handle that?",
        a: "India, Australia and Sweden is already in the work. Time zones and creative localisation are part of the job, not a surprise.",
      },
      {
        q: "Is this a huge agency process?",
        a: "No. Founder-led, capped clientele. You get a partner, not a 20-person war room that invoices for the war room.",
      },
    ],
    related: [
      { href: "/growth-strategy/", title: "Growth strategy", blurb: "Map the bottleneck before you buy another burst of ads." },
      { href: "/wellness-yoga-marketing/", title: "Wellness & yoga", blurb: "When the mission is also a practice." },
      { href: "/landing-pages/", title: "Landing pages", blurb: "Registration and programme pages that do not fight the brand." },
    ],
  },
  {
    dir: "pune-growth-partner",
    path: "/pune-growth-partner/",
    crumb: "Pune / remote India",
    title: "Growth Marketer in Pune | Remote Partner, India — Prasad Karwa",
    ogTitle: "Pune growth partner — remote, founder-led | Prasad Karwa",
    description:
      "Pune-based digital growth marketer and founder of Happyfying Solutions. Remote-native work across India, Australia and Sweden. A growth partner who ships — not a traditional agency.",
    eyebrow: "Who it’s for",
    h1: "A Pune-based growth partner who is <em>remote-native</em> — and still on the work.",
    lede: "You do not need a Mumbai agency floor. You need someone who will find the bottleneck and implement. I am based in Pune, India. The work has already spanned India, Australia and Sweden.",
    cta: "Work with a partner, not an agency",
    need: "Full-funnel partnership",
    image: "/images/seo-pune-partner.jpg",
    alt: "Pune cityscape at dusk — visual for a Pune-based growth partner",
    faqTitle: "Questions about working together",
    body: `        <h2>Why location still matters — and why it does not</h2>
        <p>Pune is home. Calls can be IST-friendly. For Australia and Sweden, remote was the default, not a compromise. If you want a partner who understands Indian offers, Indian media costs, and Indian payment and WhatsApp reality, that is the advantage. If you want a 40-person office in BKC, that is not this.</p>
        <p>Happyfying is founder-led: strategy and execution together, <a href="/performance-marketing/">performance</a>, content and <a href="/landing-pages/">tech</a> under one roof, clientele capped.</p>
        <h2>Who usually hires this way</h2>
        <p>Founders in Pune, Bengaluru, Delhi, and teams abroad who need an India-capable growth lead. <a href="/wellness-yoga-marketing/">Wellness</a>, <a href="/education-mission-orgs/">education</a>, D2C, media, creators. Start at <a href="/growth-strategy/">growth strategy</a> if you are not sure which lever to pull.</p>
        <h2>First step</h2>
        <p>Send the bottleneck and a few numbers. If it is a fit, we map the system on a call. If it is not, I will say so. Form on the <a href="/#contact">home page</a>.</p>`,
    faqs: [
      {
        q: "Are you only taking Pune clients?",
        a: "No. Pune is where I am based. Clients have been India-wide and international. Remote is native.",
      },
      {
        q: "Will I work with you or a team?",
        a: "Founder-led. Specialists for video, tech and design. You do not disappear into account management.",
      },
      {
        q: "Do you replace our whole agency?",
        a: "Sometimes. Sometimes we are the senior layer on a specific bottleneck. We do not pretend to be 100 people.",
      },
      {
        q: "What languages and markets?",
        a: "English-first, India-native. Markets already served include India, Australia and Sweden. Creative in other languages is scoped per project.",
      },
    ],
    related: [
      { href: "/growth-strategy/", title: "Growth strategy", blurb: "The usual first offer when you need a partner, not a channel." },
      { href: "/performance-marketing/", title: "Performance marketing", blurb: "If you already know media is the lever." },
      { href: "/solutions/", title: "All solutions", blurb: "Offers and audiences in one place." },
    ],
  },
];

function hubHtml() {
  const cards = [
    ["performance-marketing", "Performance marketing", "Meta, Google, YouTube. Offers and funnels that protect CPL.", "/images/seo-performance-marketing.jpg"],
    ["growth-strategy", "Growth strategy", "Find the bottleneck. Then implement — not a deck over the wall.", "/images/seo-growth-strategy.jpg"],
    ["creator-growth", "Creator growth", "Personal brands and influencer systems that print, not just post.", "/images/seo-creator-growth.jpg"],
    ["landing-pages", "Landing pages & tools", "Pages and small tools built to convert, often with AI in the build.", "/images/seo-landing-pages.jpg"],
    ["wellness-yoga-marketing", "Wellness & yoga brands", "Community-scale wellness without cheapening the practice.", "/images/seo-wellness-yoga.jpg"],
    ["education-mission-orgs", "Education & mission orgs", "Growth inside programmes, courses and movements.", "/images/seo-education-mission.jpg"],
    ["pune-growth-partner", "Pune / remote India", "Founder-led partner from Pune. Remote across India and abroad.", "/images/seo-pune-partner.jpg"],
    ["vs-agency", "Agency vs founder-led", "When an agency, freelancer, in-house team, or this studio is the fit.", "/images/seo-growth-strategy.jpg"],
  ]
    .map(
      ([slug, title, blurb, img]) => `        <a class="solution-card" href="/${slug}/">
          <img src="${img}" alt="" width="1600" height="900" />
          <h2>${title}</h2>
          <p>${blurb}</p>
          <span class="more">Open page →</span>
        </a>`
    )
    .join("\n");

  const itemList = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Solutions — Prasad Karwa",
    url: `${SITE}/solutions/`,
    description: "Offers and audiences: performance marketing, growth strategy, creator growth, landing pages, wellness, education, Pune growth partner.",
    isPartOf: { "@id": `${SITE}/#website` },
    about: { "@id": `${SITE}/#person` },
    hasPart: pages.map((page) => ({ "@type": "WebPage", url: `${SITE}${page.path}`, name: page.crumb })),
  };

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Solutions | Offers &amp; Who It’s For — Prasad Karwa</title>
    <meta name="description" content="Founder-led growth offers: performance marketing, strategy, creator growth, landing pages. For wellness, education and founders hiring a Pune-based remote partner." />
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <link rel="canonical" href="${SITE}/solutions/" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="Solutions | Prasad Karwa" />
    <meta property="og:description" content="Offers and audiences — performance, strategy, creators, pages, wellness, education, Pune." />
    <meta property="og:url" content="${SITE}/solutions/" />
    <meta property="og:image" content="${SITE}/images/seo-solutions-hub.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&family=Instrument+Serif:ital@0;1&family=Outfit:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="/src/styles.css" />
    <script type="application/ld+json">
${JSON.stringify(itemList, null, 2)}
    </script>
  </head>
  <body class="inner-page">
    <div class="grain" aria-hidden="true"></div>
    <div class="cursor" aria-hidden="true"><span></span></div>
    <header class="nav" data-nav>
      <a class="logo" href="/" aria-label="Prasad Karwa home">
        <img class="logo-photo" src="/images/prasad.jpg" alt="" width="64" height="64" />
        <span>PK</span>
      </a>
      <nav class="nav-links" data-drawer>
${nav}
      </nav>
      <button class="nav-toggle" type="button" data-menu aria-label="Open menu" aria-expanded="false">
        <span></span><span></span>
      </button>
    </header>
    <main id="content">
      <header class="page-hero">
        <p class="crumbs"><a href="/">Home</a> / Solutions</p>
        <p class="eyebrow">Solutions</p>
        <h1>Offers, and <em>who they’re for</em>.</h1>
        <p class="page-lede">Not 20 thin keyword pages. These are the briefs I actually take: paid growth, strategy, creators, conversion pages — plus wellness, mission-led orgs, and founders who want a Pune partner instead of a bloated agency.</p>
        <div class="hero-actions">
          <a class="btn btn-fill magnetic" href="/#contact">Start a project</a>
          <a class="btn btn-ghost magnetic" href="/#work">See selected work</a>
        </div>
        <figure class="page-cover">
          <img src="/images/seo-solutions-hub.jpg" alt="Editorial still life representing growth solutions" width="1600" height="900" />
        </figure>
      </header>
      <div class="solutions-index">
${cards}
      </div>
    </main>
    <footer class="footer">
${footerNav}
      <p>© <span data-year></span> Prasad Karwa · Happyfying Solutions</p>
      <p>Turning clicks into clients.</p>
    </footer>
    <script type="module" src="/src/main.js"></script>
  </body>
</html>
`;
}

mkdirSync(join(root, "solutions"), { recursive: true });
writeFileSync(join(root, "solutions/index.html"), hubHtml());

const skipDirs = new Set(["performance-marketing", "pune-growth-partner"]);

for (const page of pages) {
  if (skipDirs.has(page.dir)) continue;
  mkdirSync(join(root, page.dir), { recursive: true });
  writeFileSync(join(root, page.dir, "index.html"), pageHtml(page));
}

console.log("Wrote solutions hub +", pages.length, "pages");
