import { Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Clock,
  ArrowRight,
  Bell,
  ChevronRight,
  Calendar,
  TrendingUp,
  FlaskConical,
  GraduationCap,
  Building2,
  Globe,
  BookOpen,
} from "lucide-react";
import {
  articles,
  dateLabel,
  categories,
  quickTopics,
  getEditionStats,
  getPopularArticles,
  getUpcomingEvents,
  getResearchHighlights,
  getDepartmentCounts,
  getTypeCounts,
  readerGuides,
  type Article,
  type ReaderGuide,
} from "@/lib/news";

function articleImageAlt(category: string) {
  if (category === "Research") return "Illustrative agricultural university research";
  if (category === "Campus Life") return "Illustrative students connecting on campus";
  return "Illustrative university campus life";
}

export function ArticleCard({ article, compact = false }: { article: Article; compact?: boolean }) {
  return (
    <article className={compact ? "article-card compact" : "article-card"}>
      <Link to="/news/$slug" params={{ slug: article.slug }} className="card-image">
        <img src={article.image} alt={articleImageAlt(article.category)} loading="lazy" />
      </Link>
      <div className="card-copy">
        <span className="eyebrow">{article.category}</span>
        <Link to="/news/$slug" params={{ slug: article.slug }}>
          <h3>{article.title}</h3>
        </Link>
        {!compact && <p>{article.summary}</p>}
        <div className="meta">
          {dateLabel(article.date)}
          <span>·</span>
          {article.minutes} min read
        </div>
      </div>
    </article>
  );
}

export function SectionTitle({
  children,
  toCategory,
}: {
  children: React.ReactNode;
  toCategory?: string;
}) {
  return (
    <div className="section-title">
      <h2>{children}</h2>
      {toCategory ? (
        <Link to="/category/$category" params={{ category: toCategory }}>
          View all <ArrowRight size={15} />
        </Link>
      ) : (
        <Link to="/search">
          View all news <ArrowRight size={15} />
        </Link>
      )}
    </div>
  );
}

export function Announcements() {
  return (
    <section className="notice-panel">
      <div className="notice-title">
        <span>
          <Bell size={18} /> Announcements
        </span>
        <span className="live-dot" />
      </div>
      <p className="notice-sub">Important updates, all in one place.</p>
      {articles
        .filter((a) => a.category === "Announcements")
        .map((a, i) => (
          <Link className="notice" to="/news/$slug" params={{ slug: a.slug }} key={a.slug}>
            <span className="notice-date">
              {dateLabel(a.date)}
              {i === 0 && <b>NEW</b>}
            </span>
            <h3>{a.title}</h3>
            <span className="notice-tag">
              {a.topic} <ArrowUpRight size={14} />
            </span>
          </Link>
        ))}
      <Link to="/category/$category" params={{ category: "announcements" }} className="notice-all">
        All announcements <ArrowRight size={15} />
      </Link>
    </section>
  );
}

export function Breadcrumb({ label }: { label: string }) {
  return (
    <div className="breadcrumb">
      <Link to="/">Home</Link>
      <ChevronRight size={13} />
      <span>{label}</span>
    </div>
  );
}

export function CategoryLinks() {
  return (
    <div className="category-tiles">
      {categories.slice(0, 6).map((c, i) => (
        <Link key={c.slug} to="/category/$category" params={{ category: c.slug }}>
          <span className="tile-number">0{i + 1}</span>
          <h3>{c.name}</h3>
          <span>
            {c.topics[0]} <ArrowUpRight size={17} />
          </span>
        </Link>
      ))}
    </div>
  );
}

export function QuickTopics() {
  return (
    <div className="quick-topics" aria-label="Quick search topics">
      <span className="quick-topics-label">Quick topics:</span>
      <div className="quick-topics-list">
        {quickTopics.map((topic) => (
          <Link key={topic} to="/search" search={{ q: topic }} className="topic-chip">
            {topic}
          </Link>
        ))}
      </div>
    </div>
  );
}

export function EditionStats() {
  const stats = getEditionStats();
  const items = [
    { value: stats.stories, label: "Sample stories" },
    { value: stats.categories, label: "News categories" },
    { value: stats.announcements, label: "Sample notices" },
    { value: stats.departments, label: "Departments" },
  ];
  return (
    <section className="edition-stats" aria-label="Edition overview">
      <div className="edition-stats-intro">
        <span className="eyebrow">IN THIS EDITION</span>
        <p>Sample content organized by category, department, and publication date.</p>
      </div>
      <dl className="edition-stats-grid">
        {items.map((item) => (
          <div key={item.label}>
            <dt>{item.label}</dt>
            <dd>{String(item.value).padStart(2, "0")}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function ResearchSpotlight() {
  const researchStories = getResearchHighlights();
  const lead = researchStories[1] ?? researchStories[0];
  const secondary = researchStories.find((s) => s.slug !== lead?.slug);
  if (!lead) return null;

  return (
    <section className="research-spotlight" aria-labelledby="research-spotlight-heading">
      <div className="spotlight-copy">
        <span className="eyebrow">
          <FlaskConical size={13} /> RESEARCH & INNOVATION SPOTLIGHT
        </span>
        <h2 id="research-spotlight-heading">{lead.title}</h2>
        <p>{lead.summary}</p>
        <div className="spotlight-meta">
          <span>{lead.department}</span>
          <span>·</span>
          <span>{dateLabel(lead.date)}</span>
          <span>·</span>
          <span>
            <Clock size={12} /> {lead.minutes} min read
          </span>
        </div>
        <div className="spotlight-actions">
          <Link to="/news/$slug" params={{ slug: lead.slug }} className="spotlight-primary">
            Read story <ArrowUpRight size={15} />
          </Link>
          <Link
            to="/category/$category"
            params={{ category: "research" }}
            className="spotlight-link"
          >
            Explore research <ArrowRight size={14} />
          </Link>
        </div>
      </div>
      <div className="spotlight-media">
        <Link to="/news/$slug" params={{ slug: lead.slug }} className="spotlight-image">
          <img src={lead.image} alt={articleImageAlt(lead.category)} loading="lazy" />
        </Link>
        {secondary && (
          <Link to="/news/$slug" params={{ slug: secondary.slug }} className="spotlight-related">
            <span className="eyebrow">{secondary.topic}</span>
            <h3>{secondary.title}</h3>
            <span className="spotlight-related-meta">
              {secondary.author} · {secondary.department} <ArrowUpRight size={13} />
            </span>
          </Link>
        )}
      </div>
    </section>
  );
}

export function MostReadAndEvents() {
  const popular = getPopularArticles();
  const events = getUpcomingEvents();

  return (
    <section className="campus-pulse" aria-label="Popular stories and campus events">
      <div className="popular-panel">
        <div className="panel-heading">
          <h2>
            <TrendingUp size={18} /> Popular reads
          </h2>
          <Link to="/search">
            Full archive <ArrowRight size={14} />
          </Link>
        </div>
        <ol className="popular-list">
          {popular.map((article, index) => (
            <li key={article.slug}>
              <Link to="/news/$slug" params={{ slug: article.slug }} className="popular-item">
                <span className="popular-rank">0{index + 1}</span>
                <div>
                  <span className="eyebrow">
                    {article.category} · {article.topic}
                  </span>
                  <h3>{article.title}</h3>
                  <span className="meta">
                    {dateLabel(article.date)}
                    <span>·</span>
                    {article.minutes} min read
                  </span>
                </div>
                <ArrowUpRight size={16} className="popular-arrow" />
              </Link>
            </li>
          ))}
        </ol>
      </div>

      <aside className="events-panel">
        <div className="panel-heading">
          <h2>
            <Calendar size={18} /> Events & forums
          </h2>
        </div>
        <p className="events-sub">Sample workshops and campus gatherings.</p>
        <div className="events-list">
          {events.map((event) => {
            const eventDate = new Date(event.date + "T12:00:00Z");
            const month = eventDate.toLocaleDateString("en-US", {
              month: "short",
              timeZone: "UTC",
            });
            const day = eventDate.toLocaleDateString("en-US", { day: "2-digit", timeZone: "UTC" });
            return (
              <Link
                key={event.slug}
                to="/news/$slug"
                params={{ slug: event.slug }}
                className="event-item"
              >
                <div className="event-date-badge" aria-hidden="true">
                  <span>{month}</span>
                  <strong>{day}</strong>
                </div>
                <div>
                  <span className="event-topic">{event.topic}</span>
                  <h3>{event.title}</h3>
                  <span className="event-dept">{event.department}</span>
                </div>
              </Link>
            );
          })}
        </div>
        <Link to="/category/$category" params={{ category: "events" }} className="events-all">
          All events <ArrowRight size={15} />
        </Link>
      </aside>
    </section>
  );
}

function guideIcon(id: ReaderGuide["id"]) {
  switch (id) {
    case "students":
      return <GraduationCap size={19} />;
    case "staff":
      return <BookOpen size={19} />;
    case "administrators":
      return <Building2 size={19} />;
    case "alumni":
      return <Globe size={19} />;
  }
}

export function ReaderPathways() {
  return (
    <div className="reader-grid">
      {readerGuides.map((guide) => (
        <section className="reader-card" key={guide.id}>
          <span className="reader-icon">{guideIcon(guide.id)}</span>
          <h3>{guide.audience}</h3>
          <p>{guide.description}</p>
          <div className="reader-links">
            {guide.links.map((link) =>
              link.to === "/category/$category" && link.params ? (
                <Link
                  key={link.label}
                  to="/category/$category"
                  params={{ category: link.params.category }}
                  search={link.search?.topic ? { topic: link.search.topic } : {}}
                >
                  {link.label} <ArrowUpRight size={13} />
                </Link>
              ) : (
                <Link key={link.label} to="/search" search={link.search ?? {}}>
                  {link.label} <ArrowUpRight size={13} />
                </Link>
              ),
            )}
          </div>
        </section>
      ))}
    </div>
  );
}

export function DirectoryFilters() {
  const departments = getDepartmentCounts();
  const types = getTypeCounts();

  return (
    <section className="directory-panel" aria-label="Browse by department and content type">
      <div className="directory-group">
        <span className="eyebrow">BROWSE BY DEPARTMENT</span>
        <div className="directory-chips">
          {departments.map((dept) => (
            <Link
              key={dept.name}
              to="/search"
              search={{ department: dept.name }}
              className="directory-chip"
            >
              <span>{dept.name}</span>
              <b>{dept.count}</b>
            </Link>
          ))}
        </div>
      </div>
      <div className="directory-group">
        <span className="eyebrow">BY CONTENT FORMAT</span>
        <div className="directory-chips">
          {types.map((type) => (
            <Link
              key={type.name}
              to="/search"
              search={{ type: type.name }}
              className="directory-chip"
            >
              <span>{type.name}</span>
              <b>{type.count}</b>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
