"use client";
import Link from "next/link";
import { useState } from "react";
import type { Article } from "@/lib/docs";
import { workforceAudience, workforceGroups, type WorkforceAudience } from "@/lib/workforce-navigation";

const employeeTitles: Record<string,string> = { start: "Getting started", team: "Documents & help", schedule: "Your schedule & requests", attendance: "Your attendance & hours" };
import { ArticleList } from "./article-list";

export function WorkforceGuideIndex({ articles }: { articles: Pick<Article,"slug" | "title" | "description" | "minutes">[] }) {
  const [audience, setAudience] = useState<"all" | WorkforceAudience>("all");
  const visible = articles.filter(article => audience === "all" || workforceAudience(article.slug).includes(audience));
  return <div className="workforce-guide-index">
    <div className="workforce-start-cards">
      {audience !== "employee" && <Link href="/docs/set-up-staff-workspace"><span>Managers & administrators</span><h2>Set up and run your team</h2><p>Start with profiles, access and location rules, then plan your first week.</p><strong>Manager setup guide →</strong></Link>}
      {audience !== "manager" && <Link href="/docs/set-up-employee-portal"><span>Employees</span><h2>Get ready for your first shift</h2><p>Sign in, view your schedule, record work and send requests.</p><strong>Employee getting started →</strong></Link>}
    </div>
    {audience === "employee" && <p className="workforce-reader-hint">Start with Employee getting started above. In shared guides, follow the Employees sections; Managers sections explain what happens after you send a request.</p>}
    <div className="workforce-guide-filters" role="group" aria-label="Filter guides by audience">
      {([ ["all","All guides"], ["manager","Managers & admins"], ["employee","Employees"] ] as const).map(([value,label]) =>
        <button key={value} type="button" aria-pressed={audience === value} onClick={() => setAudience(value)}>{label}</button>)}
      <span role="status">{visible.length} guides</span>
    </div>
    <nav className="workforce-topic-links" aria-label="Guide topics">{workforceGroups.filter(group => group.slugs.some(slug => visible.some(article => article.slug === slug))).map(group => <a key={group.id} href={`#${group.id}`}>{audience === "employee" ? employeeTitles[group.id] || group.title : group.title}</a>)}</nav>
    {workforceGroups.map(group => {
      const items = group.slugs.flatMap(slug => visible.filter(article => article.slug === slug));
      return items.length ? <section className="workforce-guide-group" id={group.id} key={group.id}>
        <h2>{audience === "employee" ? employeeTitles[group.id] || group.title : group.title}</h2><p>{audience === "employee" ? ({ start: "Sign in and find help if you cannot access your account.", team: "Find the documents and workplace contacts you need.", schedule: "Check your shifts, request time off and manage your availability.", attendance: "Record work and breaks, check your hours and request corrections." } as Record<string,string>)[group.id] || group.description : group.description}</p><ArticleList articles={items} />
      </section> : null;
    })}
  </div>;
}
