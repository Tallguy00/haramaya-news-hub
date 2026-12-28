import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Search, ArrowRight, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { articles, dateLabel, pageHead } from "@/lib/news";
import {
  ArticleCard,
  Announcements,
  SectionTitle,
  CategoryLinks,
  QuickTopics,
  EditionStats,
  ResearchSpotlight,
  MostReadAndEvents,
  ReaderPathways,
  DirectoryFilters,
} from "@/components/newspaper/content";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Your campus. Your stories.",
      "Explore university news, research, education, campus life, and important announcements in our student newspaper prototype.",
    ),
  component: Home,
});

function Home() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const hero = articles[0]!;

  return (
    <div className="wrap home">
      <div className="welcome">
        <div>
          <span className="eyebrow">THE CAMPUS, IN FOCUS</span>
          <h1>
            Stay informed. <em>Stay connected.</em>
          </h1>
          <p>The latest stories, discoveries, and opportunities from our university community.</p>
        </div>
        <span className="issue">
          THE DIGITAL EDITION <span>VOL. 01 / 2026</span>
        </span>
      </div>

      <form
        className="home-search"
        onSubmit={(e) => {
          e.preventDefault();
          navigate({ to: "/search", search: query ? { q: query } : {} });
        }}
      >
        <Search size={21} />
        <input
          aria-label="Search university news"
          placeholder="What would you like to discover?"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <span>News, research, events & more</span>
        <button type="submit">
          Search <ArrowRight size={17} />
        </button>
      </form>

      <QuickTopics />

      <div className="news-lead">
        <div className="lead-stories">
          <Link to="/news/$slug" params={{ slug: hero.slug }} className="hero-story">
            <img
              src={hero.image}
              alt="Illustrative tree-lined university campus"
              fetchPriority="high"
            />
            <div className="hero-shade" />
            <div className="hero-copy">
              <span className="hero-category">
                {hero.category.toUpperCase()} <span>FEATURED STORY</span>
              </span>
              <h2>{hero.title}</h2>
              <p>{hero.summary}</p>
              <div className="hero-bottom">
                <span>
                  {dateLabel(hero.date)} <b>·</b> {hero.minutes} min read
                </span>
                <span className="round-arrow">
                  <ArrowUpRight size={22} />
                </span>
              </div>
            </div>
          </Link>
          <div className="secondary-stories">
            {articles.slice(1, 3).map((a) => (
              <ArticleCard article={a} compact key={a.slug} />
            ))}
          </div>
        </div>
        <aside>
          <Announcements />
          <div className="community-note">
            <span className="eyebrow">MORE THAN HEADLINES</span>
            <h3>
              A community.
              <br />A thousand stories.
            </h3>
            <p>Meet the people and ideas making our university a place of possibility.</p>
            <Link to="/about">
              About our newspaper <ArrowUpRight size={15} />
            </Link>
          </div>
        </aside>
      </div>

      <EditionStats />

      <SectionTitle>Latest from campus</SectionTitle>
      <div className="latest-grid">
        {articles.slice(3, 6).map((a) => (
          <ArticleCard article={a} key={a.slug} />
        ))}
      </div>

      <ResearchSpotlight />

      <MostReadAndEvents />

      <SectionTitle toCategory="campus-life">Explore your interests</SectionTitle>
      <CategoryLinks />

      <DirectoryFilters />

      <SectionTitle>Built for every reader</SectionTitle>
      <ReaderPathways />

      <div className="project-strip">
        <div>
          <span className="eyebrow">BUILT AROUND YOU</span>
          <h3>Good stories deserve a clear path.</h3>
          <p>Explore the information architecture behind this student project.</p>
        </div>
        <Link to="/project">
          View the IA project <ArrowUpRight size={18} />
        </Link>
      </div>
    </div>
  );
}
