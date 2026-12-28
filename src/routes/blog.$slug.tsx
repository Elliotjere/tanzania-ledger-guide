import { createFileRoute, notFound, Link } from '@tanstack/react-router';
import { getArticle, AUTHOR, articles } from '@/content/articles';
import { getArticlePhoto } from '@/content/photos';
import { seo, absUrl, breadcrumbLd } from '@/lib/site';
import { Container, Breadcrumbs, CtaBand, InlineCta } from '@/components/site/Blocks';
import { Sections, GuideGrid, ArticlePhoto } from '@/components/site/Content';
export const Route = createFileRoute('/blog/$slug')({
  staticData: { sitemap: true },
  loader: ({ params }) => {
    const a = getArticle(params.slug);
    if (!a) throw notFound();
    return a;
  },
  head: ({ loaderData: a }) => {
    if (!a) {
      return seo({
        path: '/blog/',
        title: 'Guide unavailable | StellarTech',
        description: 'The requested accounting guide could not be found.',
        noindex: true,
      });
    }
    const photo = getArticlePhoto(a.slug);
    return seo({
      path: `/blog/${a.slug}/`,
      title: a.title,
      description: a.description,
      type: 'article',
      ...(photo ? { image: absUrl(photo.url), imageAlt: photo.alt } : {}),
      jsonLd: [
        breadcrumbLd([
          { name: 'Home', path: '/' },
          { name: 'Guides', path: '/blog/' },
          { name: a.h1, path: `/blog/${a.slug}/` },
        ]),
        {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: a.h1,
          description: a.description,
          datePublished: a.published,
          dateModified: a.updated,
          author: { '@type': 'Organization', name: AUTHOR.name },
          mainEntityOfPage: absUrl(`/blog/${a.slug}/`),
          ...(photo ? { image: [absUrl(photo.url)] } : {}),
        },
      ],
    });
  },
  component: Article,
});
function Article(){const a=Route.useLoaderData();return <><section className="border-b bg-muted py-12"><Container><Breadcrumbs items={[{name:'Guides',to:'/blog/'},{name:a.category}]}/><p className="mt-6 text-sm font-semibold text-primary">{a.category}</p><h1 className="mt-3 max-w-4xl text-4xl font-bold">{a.h1}</h1><p className="mt-5 max-w-3xl text-lg text-muted-foreground">{a.excerpt}</p><p className="mt-6 text-sm text-muted-foreground">By {AUTHOR.name} · Published <time dateTime={a.published}>{a.published}</time> · Updated <time dateTime={a.updated}>{a.updated}</time> · {a.readMins} min read</p><div className="mt-8 max-w-4xl"><ArticlePhoto slug={a.slug} /></div></Container></section><section className="py-12"><Container className="grid gap-12 lg:grid-cols-[240px_1fr]"><aside><nav aria-label="Table of contents" className="border-l-2 pl-5 lg:sticky lg:top-32"><h2 className="font-bold">In this guide</h2><ul className="mt-4 space-y-3 text-sm text-muted-foreground">{a.sections.map(s=><li key={s.id}><a href={`#${s.id}`} className="hover:text-primary">{s.h2}</a></li>)}</ul></nav></aside><article className="max-w-3xl"><Sections sections={a.sections}/><InlineCta text="Want to test these ideas against your business?"/><div className="border-t pt-6"><h2 className="text-xl font-bold">Further reading</h2><ul className="mt-4 space-y-3">{a.links.map(l=><li key={l.label}>{l.to==='/blog/$slug'&&l.params?<Link className="text-primary" to="/blog/$slug/" params={l.params}>{l.label} →</Link>:l.to==='/industries/$slug'&&l.params?<Link className="text-primary" to="/industries/$slug/" params={l.params}>{l.label} →</Link>:l.to==='/zoho-books'?<Link className="text-primary" to="/zoho-books/">{l.label} →</Link>:l.to==='/pricing'?<Link className="text-primary" to="/pricing/">{l.label} →</Link>:l.to==='/contact'?<Link className="text-primary" to="/contact/">{l.label} →</Link>:<Link className="text-primary" to="/accounting-software-comparison/">{l.label} →</Link>}</li>)}</ul></div><div className="mt-8 border-t pt-6"><h2 className="text-xl font-bold">About the publisher</h2><p className="mt-3 text-muted-foreground">Stellar Technologies Limited provides Zoho implementation, configuration and training. Our commercial interest in Zoho is disclosed; product suitability depends on your requirements.</p><p className="mt-3 text-sm text-muted-foreground">Use this guide as a starting point, not tax or legal advice. Verify current product details with <a href="https://www.zoho.com/books/" className="text-primary underline">Zoho</a>, <a href="https://quickbooks.intuit.com/" className="text-primary underline">Intuit</a>, <a href="https://tallysolutions.com/" className="text-primary underline">Tally</a> and applicable obligations with <a href="https://www.tra.go.tz/" className="text-primary underline">TRA</a>.</p><Link to="/editorial-standards/" className="mt-4 inline-block text-primary">Our editorial standards →</Link></div></article></Container></section><section className="bg-muted py-12"><Container><h2 className="mb-8 text-2xl font-bold">You may also find useful</h2><GuideGrid slugs={articles.filter(x=>x.slug!==a.slug).slice(0,3).map(x=>x.slug)}/></Container></section><CtaBand/></>}
