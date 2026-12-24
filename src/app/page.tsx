import Image from "next/image";
import Link from "next/link";
import { getAllPosts, type Post } from "@/lib/posts";
import { websiteJsonLd } from "@/lib/ld";
import { SITE_CONFIG } from "@/lib/site-config";
import { CountUp, HeroSlideshow, StatText, type SlideItem } from "@/components/MotionPrimitives";

function formatBadge(post: Post): string {
  const parts: string[] = [];
  if (post.printableRows?.length) parts.push("Printable");
  if (post.calculatorType) parts.push("Calculator");
  if (post.table) parts.push("Chart");
  return parts.join(" + ") || "Guide";
}

function GuideCard({ post, eager = false }: { post: Post; eager?: boolean }) {
  return (
    <article className="card guide-card">
      <Link href={`/${SITE_CONFIG.postRoute}/${post.slug}`} className="card-img-link" aria-label={post.title}>
        <Image
          src={post.image}
          alt={post.imageAlt}
          width={1200}
          height={800}
          priority={eager}
          className="card-img"
        />
        <span className="format-badge">{formatBadge(post)}</span>
      </Link>
      <div className="card-body">
        <span className="card-cat">{post.category}</span>
        <h3>
          <Link href={`/${SITE_CONFIG.postRoute}/${post.slug}`}>{post.title}</Link>
        </h3>
        <p>{post.excerpt}</p>
        <div className="card-meta">
          <span>{post.readTime}</span>
          <span aria-hidden="true">•</span>
          <span>{post.keyFacts[0]?.value ?? "Step-by-step"}</span>
        </div>
      </div>
    </article>
  );
}

export default function HomePage() {
  const posts = getAllPosts();
  const bySlug = new Map(posts.map((p) => [p.slug, p]));
  const featuredTracker =
    bySlug.get("52-week-savings-challenge-chart-1-378-total") ?? posts[0];
  const collage = [
    "no-spend-challenge-tracker-30-day-printable-rules",
    "zero-based-monthly-budget-template-for-beginners",
    "grocery-budget-tracker-cut-waste-without-extreme-coupons",
    "100-envelope-savings-challenge-explained-5-050-math",
  ]
    .map((s) => bySlug.get(s))
    .filter((p): p is Post => Boolean(p));
  const startHere = posts.slice(0, 6);
  const moreGuides = posts.slice(6);
  const printableCount = posts.filter((p) => p.printableRows?.length).length;
  const calculatorCount = posts.filter((p) => p.calculatorType).length;

  const stats = [
    { value: String(posts.length), label: "money guides" },
    { value: String(SITE_CONFIG.categories.length), label: "categories" },
    { value: String(printableCount), label: "printable trackers" },
    { value: String(calculatorCount), label: "browser calculators" },
  ];

  const slides: SlideItem[] = (collage.length ? collage : posts.slice(0, 4)).map((post) => ({
    src: post.image,
    alt: post.imageAlt,
    caption: `${post.title} · ${post.readTime}`,
    href: `/${SITE_CONFIG.postRoute}/${post.slug}`,
  }));
  const marqueeText = posts.map((p) => p.title.toUpperCase()).join("  ·  ") + "  ·  ";

  const method = [
    {
      title: "See the real numbers",
      text: "Start from last month's actual spending — rent, groceries, subscriptions — not a guessed budget.",
    },
    {
      title: "Give every dollar a job",
      text: "Assign income to bills, food, savings, and fun until the plan adds up to exactly what you earn.",
    },
    {
      title: "Track it where you can see it",
      text: "Print the tracker or use the calculator on each guide, then tick off one small milestone at a time.",
    },
    {
      title: "Review weekly, adjust once",
      text: "A 10-minute weekly check catches leaks early. Change one category at a time so you know what worked.",
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd()) }}
      />

      <section className="hero hero-lively">
        <div className="wrap">
          <div className="hero-grid">
            <div>
              <p className="kicker fade-up" style={{ animationDelay: "0.05s" }}>
                {SITE_CONFIG.niche} · <CountUp target={posts.length} /> guides
              </p>
              <h1 className="fade-up" style={{ animationDelay: "0.12s" }}>Budgeting you can actually see, tick off, and finish.</h1>
              <p className="lede hero-lede fade-up" style={{ animationDelay: "0.2s" }}>
                Printable savings charts with verified totals, a 30-day no-spend
                tracker with clear rules, and beginner budget templates with
                worked dollar examples — every number on this site adds up.
              </p>
              <form action={`/${SITE_CONFIG.postRoute}`} method="get" className="search-row fade-up" style={{ animationDelay: "0.26s" }} role="search">
                <input
                  type="search"
                  name="q"
                  placeholder="Search trackers, challenges, templates..."
                  aria-label="Search guides"
                />
                <button type="submit" className="btn-primary">Search</button>
              </form>
              <div className="hero-ctas fade-up" style={{ animationDelay: "0.32s" }}>
                <Link href={`/${SITE_CONFIG.postRoute}/${featuredTracker.slug}`} className="btn-primary">
                  Start the $1,378 challenge
                </Link>
                <Link href={`/${SITE_CONFIG.postRoute}`} className="btn-secondary">
                  Browse all <CountUp target={posts.length} /> guides
                </Link>
              </div>
              <dl className="stat-strip fade-up" style={{ animationDelay: "0.38s" }} aria-label="Penny Plan at a glance">
                {stats.map((s) => (
                  <div key={s.label} className="stat-item">
                    <dt>{s.label}</dt>
                    <dd><StatText value={s.value} /></dd>
                  </div>
                ))}
              </dl>
            </div>

            <HeroSlideshow slides={slides} ariaLabel="Featured Penny Plan trackers" />
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          <span>{marqueeText}</span>
          <span>{marqueeText}</span>
        </div>
      </div>

      <section className="section">
        <div className="wrap">
          <article className="cover-feature">
            <Link href={`/${SITE_CONFIG.postRoute}/${featuredTracker.slug}`} className="cover-img-link">
              <Image
                src={featuredTracker.image}
                alt={featuredTracker.imageAlt}
                width={1200}
                height={800}
                className="cover-img"
              />
            </Link>
            <div className="cover-body">
              <p className="kicker">Cover feature • {featuredTracker.category}</p>
              <h2>{featuredTracker.title}</h2>
              <p>
                Save $1 in week 1, $2 in week 2, all the way to $52 in week 52.
                The quarters add up in plain sight — $91 + $260 + $429 + $598 —
                for exactly <strong>$1,378</strong> in a year, with a printable
                chart and a calculator that shows your running total.
              </p>
              <ul className="cover-points">
                <li>Too steep at the end? Run it in reverse, or pair weeks that sum to $53.</li>
                <li>Prefer flat? $26.50 a week reaches the same $1,378.</li>
                <li>Missed a week? The guide shows the exact catch-up amount.</li>
              </ul>
              <Link href={`/${SITE_CONFIG.postRoute}/${featuredTracker.slug}`} className="btn-primary">
                Open the chart &amp; calculator
              </Link>
            </div>
          </article>
        </div>
      </section>

      <section className="section section-band">
        <div className="wrap">
          <div className="section-head">
            <h2>Browse by Category</h2>
            <Link href={`/${SITE_CONFIG.postRoute}`}>View all {posts.length} guides →</Link>
          </div>
          <div className="grid-cats">
            {SITE_CONFIG.categories.map((cat) => {
              const inCat = posts.filter((p) => p.categorySlug === cat.slug);
              const cover = inCat[0];
              const slides: SlideItem[] = (collage.length ? collage : posts.slice(0, 4)).map((post) => ({
    src: post.image,
    alt: post.imageAlt,
    caption: `${post.title} · ${post.readTime}`,
    href: `/${SITE_CONFIG.postRoute}/${post.slug}`,
  }));
  const marqueeText = posts.map((p) => p.title.toUpperCase()).join("  ·  ") + "  ·  ";

  return (
                <Link key={cat.slug} href={`/category/${cat.slug}`} className="cat-tile cat-tile-img">
                  {cover && (
                    <Image
                      src={cover.image}
                      alt=""
                      width={800}
                      height={500}
                      className="cat-tile-photo"
                    />
                  )}
                  <span className="cat-tile-body">
                    <strong>{cat.name}</strong>
                    <span>
                      {inCat.length} {inCat.length === 1 ? "guide" : "guides"} with printables &amp; calculators
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>The Penny Plan Method</h2>
          </div>
          <ol className="method-grid">
            {method.map((step, i) => (
              <li key={step.title} className="method-step">
                <span className="method-num" aria-hidden="true">{i + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
          <p className="method-note">
            Educational examples only — not personalised financial advice, and no
            savings outcome is guaranteed. Your income and bills decide what fits.
          </p>
        </div>
      </section>

      <section className="section section-band">
        <div className="wrap">
          <div className="section-head">
            <h2>Start Here</h2>
            <Link href={`/${SITE_CONFIG.postRoute}`}>See full archive →</Link>
          </div>
          <div className="grid-3">
            {startHere.map((post) => (
              <GuideCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>

      {moreGuides.length > 0 && (
        <section className="section">
          <div className="wrap">
            <div className="section-head">
              <h2>More Trackers &amp; Challenges</h2>
              <Link href={`/${SITE_CONFIG.postRoute}`}>All {posts.length} guides →</Link>
            </div>
            <div className="grid-3">
              {moreGuides.map((post) => (
                <GuideCard key={post.slug} post={post} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="wrap">
          <div className="pinterest-cta">
            <div>
              <p className="kicker">Save it for payday</p>
              <h2>Follow Penny Plan on Pinterest</h2>
              <p>
                New tracker Pins, savings challenges, and printable budget ideas
                from <strong>{SITE_CONFIG.pinterest}</strong> — save the chart
                today, start it on your next paycheck.
              </p>
            </div>
            <a
              href="https://www.pinterest.com/thepennyplan/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary btn-pin"
            >
              Follow {SITE_CONFIG.pinterest}
            </a>
          </div>

          <div className="tool-box about-strip">
            <h2>About {SITE_CONFIG.brand}</h2>
            <p style={{ color: "var(--muted)", marginBottom: "14px" }}>
              {SITE_CONFIG.aboutSummary} {SITE_CONFIG.honestyNote}
            </p>
            <Link href="/about" className="btn-secondary">Read Editorial Standards</Link>
          </div>
        </div>
      </section>
    </>
  );
}
