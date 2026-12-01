import { useState } from 'react';

const INSIGHTS_POSTS = [
  {
    id: 'ai-automation-roi',
    category: 'AI Automation',
    readTime: '5 min read',
    title: 'How Autonomous AI Agents Streamline Enterprise Operations',
    excerpt:
      'Moving beyond rule-based chatbots to LLM-driven agents that coordinate leads, documents, and internal workflows.',
    details:
      'Autonomous agents combine structured tool-calling with retrieval pipelines so teams can automate multi-step intake, CRM updates, and operational reporting with human-in-the-loop guardrails.',
  },
  {
    id: 'ai-native-web',
    category: 'Web Engineering',
    readTime: '4 min read',
    title: 'Architecting AI-Native Web Interfaces for Speed and Clarity',
    excerpt:
      'Why responsive layout engineering, accessible navigation, and predictable state management remain foundational for modern web apps.',
    details:
      'High-performing web platforms pair fluid CSS Grid layouts with strict accessibility standards—ensuring zero horizontal overflow and keyboard-friendly interactions across every viewport.',
  },
  {
    id: 'crm-scaling',
    category: 'Growth Systems',
    readTime: '6 min read',
    title: 'CRM Automation Strategies for Scaling Digital Businesses',
    excerpt:
      'Connecting technical SEO, performance ad attribution, and automated nurture pipelines into one measurable ROI engine.',
    details:
      'When CRM triggers are unified with landing-page analytics, growing teams eliminate manual lead handoffs and improve response speed without sacrificing personalization.',
  },
];

const CATEGORIES = ['All', 'AI Automation', 'Web Engineering', 'Growth Systems'];

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [expandedPostId, setExpandedPostId] = useState(null);

  const visiblePosts =
    selectedCategory === 'All'
      ? INSIGHTS_POSTS
      : INSIGHTS_POSTS.filter((post) => post.category === selectedCategory);

  const togglePost = (id) => {
    setExpandedPostId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="section-eyebrow">Insights &amp; Ideas</span>
          <h1 className="page-banner-title">
            Weekly engineering briefings, AI strategy, and architecture notes.
          </h1>
          <p className="page-banner-subtitle">
            Perspectives from Cynbit Technologies on AI transformation, resilient web engineering,
            and scalable growth systems.
          </p>
        </div>
      </section>

      <section className="notes-section" aria-labelledby="blog-list-heading">
        <div className="container">
          <div className="blog-toolbar">
            <h2 id="blog-list-heading" className="sr-only">
              Articles
            </h2>
            <div className="filter-pills" role="group" aria-label="Filter articles by category">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={`filter-pill${selectedCategory === category ? ' is-active' : ''}`}
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={selectedCategory === category}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="blog-grid">
            {visiblePosts.map((post) => {
              const isExpanded = expandedPostId === post.id;
              return (
                <article key={post.id} className="note-card">
                  <div className="note-meta-row">
                    <span className="note-tag">{post.category}</span>
                    <span className="note-read-time">{post.readTime}</span>
                  </div>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  {isExpanded && <p className="note-expanded-copy">{post.details}</p>}
                  <button
                    type="button"
                    className="note-read-btn"
                    onClick={() => togglePost(post.id)}
                    aria-expanded={isExpanded}
                  >
                    {isExpanded ? 'Show Less' : 'Read Briefing'}
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
