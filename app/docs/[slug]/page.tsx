import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Helpful } from "@/components/helpful";
import { Icon } from "@/components/icons";
import { articles, getArticle, getArticlesByCategory, getCategory, getRelatedArticles } from "@/lib/docs";
import { workforceAudience, workforceGroups } from "@/lib/workforce-navigation";

export function generateStaticParams() { return articles.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  return article ? { title: article.title, description: article.description } : {};
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(`${value}T00:00:00Z`));
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();
  const category = getCategory(article.category)!;
  const categoryArticles = getArticlesByCategory(article.category);
  const employeeGuide = article.category === "workforce" && workforceAudience(article.slug).length === 1 && workforceAudience(article.slug).includes("employee");
  const sidebarArticles = employeeGuide ? categoryArticles.filter(item => workforceAudience(item.slug).includes("employee")) : categoryArticles;
  const related = getRelatedArticles(article);

  return (
    <main id="main-content" className="docs-page">
      <div className="shell docs-layout">
        <aside className="docs-sidebar">
          <Link className="sidebar-back" href="/categories"><span>‹</span> All categories</Link>
          <div className="sidebar-category"><span className={`category-icon accent-${category.accent}`}><Icon name={category.icon} size={19} /></span><strong>{category.title}</strong></div>
          {employeeGuide && <p className="workforce-reader-hint">Employee guides</p>}
          <nav className={category.slug === "workforce" ? "is-workforce" : undefined} aria-label={`${category.title} articles`}>{category.slug === "workforce" ? workforceGroups.filter(group => group.slugs.some(slug => sidebarArticles.some(item => item.slug === slug))).map(group =>
            <div className="sidebar-guide-group" key={group.id}><strong>{group.title}</strong>{group.slugs.map(slug => sidebarArticles.find(item => item.slug === slug)).filter(item => item != null).map(item =>
              <Link key={item.slug} aria-current={item.slug === article.slug ? "page" : undefined} className={item.slug === article.slug ? "is-active" : ""} href={`/docs/${item.slug}`}>{item.title}</Link>)}</div>) :
            categoryArticles.map((item) => <Link key={item.slug} className={item.slug === article.slug ? "is-active" : ""} href={`/docs/${item.slug}`}>{item.title}</Link>)}</nav>
          <div className="sidebar-support"><Icon name="info" /><strong>Need more help?</strong><p>Our support team can help with account-specific issues.</p><Link href="/docs/contacting-support">Contact support</Link></div>
        </aside>

        <article className="article-content">
          <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Help center</Link><Icon name="chevron" size={14} /><Link href={`/categories/${category.slug}`}>{category.title}</Link><Icon name="chevron" size={14} /><span>Guide</span></nav>
          <header className="article-header"><span className="eyebrow">Step-by-step guide</span><h1>{article.title}</h1><p>{article.description}</p><div className="article-meta"><span><Icon name="clock" size={15} /> {article.minutes} min read</span><span>{article.sections.length} sections</span><span>Updated {formatDate(article.updated)}</span></div></header>
          <div className="article-overview" aria-label="Guide overview">
            <span className={`category-icon accent-${category.accent}`}><Icon name={category.icon} size={20} /></span>
            <div><span>Workspace</span><strong>{category.title}</strong></div>
            <div><span>Best used for</span><strong>{article.keywords.slice(0, 3).join(" · ")}</strong></div>
            <div><span>How to follow</span><strong>{category.slug === "workforce" && workforceAudience(article.slug).length === 2 ? "Follow sections for your role" : "Complete sections in order"}</strong></div>
          </div>
          {category.slug === "workforce" && <p className="workforce-audience-label">For {workforceAudience(article.slug).map(value => value === "manager" ? "managers and administrators" : "employees").join(" and ")} · <Link href="/categories/workforce">Browse Staff & employee guides →</Link></p>}
          <div className="article-mobile-toc"><strong>In this guide</strong>{article.sections.map((section) => <a key={section.id} href={`#${section.id}`}>{section.title}</a>)}</div>
          <div className="article-body">
            {article.sections.map((section) => (
              <section key={section.id} id={section.id}>
                <h2>{section.title}</h2>
                {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.flow && <ol className="guide-flow" aria-label={section.title}>{section.flow.map((label,index) => <li key={label}><span>{index+1}</span><strong>{label}</strong>{index<section.flow!.length-1 && <Icon name="arrow" size={18} />}</li>)}</ol>}
                {section.table && <div className="guide-table-wrap"><table className="guide-table"><caption>{section.title}</caption><thead><tr>{section.table.columns.map(column => <th key={column} scope="col">{column}</th>)}</tr></thead><tbody>{section.table.rows.map((row,index) => <tr key={index}>{row.map((cell,cellIndex) => cellIndex === 0 ? <th key={cellIndex} scope="row">{cell}</th> : <td key={cellIndex}>{cell}</td>)}</tr>)}</tbody></table></div>}
                {section.steps && <ol className="steps">{section.steps.map((step, index) => <li key={step}><span>{index + 1}</span><p>{step}</p></li>)}</ol>}
                {section.bullets && <ul className="bullets">{section.bullets.map((bullet) => <li key={bullet}><Icon name="check" size={16} /><span>{bullet}</span></li>)}</ul>}
                {section.callout && <div className={`callout is-${section.callout.tone}`}><span><Icon name={section.callout.tone === "warning" ? "warning" : section.callout.tone === "success" ? "check" : "info"} /></span><div><strong>{section.callout.title}</strong><p>{section.callout.text}</p></div></div>}
                {section.links && <nav className="guide-next-links" aria-label={`${section.title}: related tasks`}>{section.links.map(link => <Link key={link.slug} href={`/docs/${link.slug}`}>{link.label} →</Link>)}</nav>}
              </section>
            ))}
          </div>
          <Helpful />
          {related.length > 0 && <section className="related"><span className="eyebrow">Keep learning</span><h2>Related guides</h2><div>{related.map((item) => <Link key={item.slug} href={`/docs/${item.slug}`}><span><strong>{item.title}</strong><small>{item.minutes} min read</small></span><Icon name="arrow" size={17} /></Link>)}</div></section>}
        </article>

        <aside className="article-toc"><strong>In this guide</strong>{article.sections.map((section) => <a key={section.id} href={`#${section.id}`}>{section.title}</a>)}<span className="toc-divider" /><Link href={`/categories/${category.slug}`}>All {category.title} guides</Link></aside>
      </div>
    </main>
  );
}
