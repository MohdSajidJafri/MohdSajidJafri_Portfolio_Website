import type { Metadata } from "next";
import { profile } from "@/content/profile";
import type { Project } from "@/content/projects";

function configuredOrigin(value?: string) {
  if (!value) return undefined;
  try {
    const url = new URL(value.trim());
    if (url.protocol === "https:" && !url.username && !url.password && url.pathname === "/" && !url.search && !url.hash) return url.origin;
  } catch {
    return undefined;
  }
}

// Only use the stable production host, never a branch or deployment URL.
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const origin = configuredOrigin(process.env.SITE_URL) ??
  (process.env.VERCEL_ENV === "production" && productionHost
    ? configuredOrigin(`https://${productionHost}`)
    : undefined);

export function metadataFor(label: string, description: string, path: string, showcase?: Project["showcase"]): Metadata {
  const title = path === "/" ? profile.name+" — "+label : label+" — "+profile.name;
  const url = origin ? origin+path : undefined;
  const images = origin ? [showcase ? {
    url: origin+showcase.directory+"/showcase-1672.webp?v=2",
    width: 1672, height: 941, alt: showcase.alt,
  } : {
    url: origin+"/share.png", width:1200, height:630,
    alt: profile.name+" — "+profile.role,
  }] : undefined;
  return {
    title, description,
    authors: [{name:profile.name}],
    metadataBase: origin ? new URL(origin) : null,
    alternates: url ? {canonical:url} : undefined,
    openGraph: {
      type: path === "/" ? "website" : "article",
      title, description, url, siteName:profile.name, images,
    },
    twitter: {card:images ? "summary_large_image":"summary",title,description,images},
  };
}

const person = {
  "@type": "Person",
  name: profile.name, jobTitle:profile.role,
  url: origin,
  sameAs: Object.values(profile.links),
  homeLocation: { "@type":"Place",name:profile.city+", "+profile.country },
};

function StructuredData({ data }: {data: Record<string,unknown>}) {
  const json = JSON.stringify({"@context":"https://schema.org",...data}).replace(/</g,"\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:json}}/>;
}

export function PersonSchema() { return <StructuredData data={person}/>; }

export function ProjectSchema({project}: {project:Project}) {
  return <StructuredData data={{
    "@type":"CreativeWork", name:project.title,
    description:project.summary, genre:project.category,
    author:project.collaboration
      ? [person, { "@type":"Person", name:project.collaboration.collaborator }]
      : person,
    keywords:project.technologies.join(", "),
    url:origin ? origin+"/work/"+project.slug : undefined,
    image:origin && project.showcase ? origin+project.showcase.directory+"/showcase-1672.webp?v=2" : undefined,
    sameAs:project.links?.map(link => link.href),
  }}/>;
}
