import { createFileRoute, notFound, Link } from '@tanstack/react-router';
import { industries } from '@/content/industries';
import { seo, absUrl, breadcrumbLd, faqLd } from '@/lib/site';
import { getIndustryPhoto } from '@/content/photos';
import { Container, PageHeader, Faq, CtaBand, InlineCta } from '@/components/site/Blocks';
import { CheckList, GuideGrid, Implementation, IndustryPhoto } from '@/components/site/Content';
export const Route = createFileRoute('/industries/$slug')({
  staticData: { sitemap: true },
  loader: ({ params }) => {
    const industry = industries.find((i) => i.slug === params.slug);
    if (!industry) throw notFound();
    return industry;
  },
  head: ({ loaderData: i }) => {
    if (!i) {
      return seo({
        path: '/industries/',
        title: 'Industry guide unavailable | StellarTech',
        description: 'The requested industry guide could not be found.',
        noindex: true,
      });
    }
    const photo = getIndustryPhoto(i.slug);
    return seo({
      path: `/industries/${i.slug}/`,
      title: i.title,
      description: i.description,
      ...(photo ? { image: absUrl(photo.url), imageAlt: photo.alt } : {}),
      jsonLd: [
        breadcrumbLd([
          { name: 'Home', path: '/' },
          { name: 'Industries', path: '/industries/' },
          { name: i.name, path: `/industries/${i.slug}/` },
        ]),
        faqLd(i.faqs),
      ],
    });
  },
  component: Industry,
});
function Industry(){const i=Route.useLoaderData();return <><PageHeader crumbs={[{name:'Industries',to:'/industries/'},{name:i.name}]} eyebrow={`${i.name} · TANZANIA`} title={i.h1} lead={i.lead}/><section className="py-10"><Container><IndustryPhoto slug={i.slug} /></Container></section><section className="py-14"><Container className="grid gap-12 lg:grid-cols-[2fr_1fr]"><div className="prose-site"><h2>Where your accounting gets complicated</h2>{i.intro.map(p=><p key={p}>{p}</p>)}{i.challenges.map(c=><div key={c.t}><h3>{c.t}</h3><p>{c.d}</p></div>)}</div><aside className="border-l pl-7"><h2 className="mb-5 text-2xl font-bold">Your system should cover</h2><CheckList items={i.requirements}/><InlineCta text="See your workflows in a demonstration." label="Request a demo" intent="demo"/></aside></Container></section><section className="bg-muted py-14"><Container><h2 className="text-3xl font-bold">Where Zoho Books fits</h2><div className="mt-8 grid gap-8 md:grid-cols-2">{i.zohoFit.map(f=><div key={f.t}><h3 className="text-xl font-semibold">{f.t}</h3><p className="mt-3 text-muted-foreground">{f.d}</p></div>)}</div><div className="mt-10 border-l-4 border-warning pl-5"><h3 className="text-xl font-semibold">What needs a separate solution</h3><p className="mt-3 text-muted-foreground">{i.limits}</p></div><p className="mt-6 text-sm text-muted-foreground">Confirm features, access controls and integrations in your chosen edition and plan during the demo.</p><Link to="/zoho-books/" className="mt-5 inline-block font-semibold text-primary">Explore Zoho Books in Tanzania →</Link></Container></section><section className="py-14"><Container className="grid gap-12 lg:grid-cols-2"><div><p className="text-sm font-semibold text-primary">ILLUSTRATIVE WORKFLOW — NOT A CLIENT CASE STUDY</p><h2 className="mt-3 text-2xl font-bold">{i.workflow.title}</h2><ol className="mt-6 list-decimal space-y-4 pl-5">{i.workflow.steps.map(s=><li key={s} className="pl-2 text-muted-foreground">{s}</li>)}</ol></div><div>{i.inventory&&<><h2 className="text-2xl font-bold">Stock and inventory</h2><p className="mt-4 text-muted-foreground">{i.inventory}</p></>}<h2 className="mb-5 mt-8 text-2xl font-bold">Reports worth having</h2><CheckList items={i.reporting}/></div></Container></section><Implementation/><Faq items={i.faqs}/><section className="bg-muted py-14"><Container><h2 className="mb-8 text-3xl font-bold">Related guides</h2><GuideGrid slugs={i.related}/></Container></section><CtaBand title={`Let's discuss your ${i.name.toLowerCase()} business.`} text="Bring your typical transactions, reporting needs and current challenges. We will help you assess the right accounting setup." primary="Request an Industry-specific Demo" intent="demo"/></>}
