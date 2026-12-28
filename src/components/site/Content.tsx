import { Link } from '@tanstack/react-router';
import { ArrowUpRight, Receipt, Landmark, Package, BarChart3, Users, RefreshCw, Check } from 'lucide-react';
import { Container } from './Blocks';
import { industries } from '@/content/industries';
import { articles, type Section } from '@/content/articles';
import { getArticlePhoto, getIndustryPhoto, type Photo } from '@/content/photos';
import desktop from '@/assets/zoho-books-desktop.webp.asset.json';
import invoicing from '@/assets/zoho-books-invoicing.webp.asset.json';

export const features = [
 { icon: Receipt, title: 'Invoicing & receivables', text: 'Create quotes and invoices, follow up on payments and see what customers owe.' },
 { icon: Landmark, title: 'Banking & reconciliation', text: 'Import statements, match transactions and reconcile your TZS and foreign-currency accounts.' },
 { icon: Package, title: 'Purchasing & stock', text: 'Keep supplier bills, purchases and stock values connected to your accounts.' },
 { icon: BarChart3, title: 'Reports that answer questions', text: 'Understand profit, cash flow and overdue balances without another spreadsheet.' },
 { icon: Users, title: 'Your team, working together', text: 'Give your accountant and colleagues the access they need, with appropriate permissions.' },
 { icon: RefreshCw, title: 'Less repetitive work', text: 'Use recurring transactions, reminders and supported approval workflows.' },
];
export function Features() { return <section className="py-16"><Container><div className="max-w-2xl"><p className="text-sm font-semibold text-primary">EVERYDAY ACCOUNTING, CONNECTED</p><h2 className="mt-3 text-3xl font-bold">A clearer picture of your business.</h2><p className="mt-4 text-muted-foreground">From the first invoice to your month-end reports, keep the important numbers in one place.</p></div><div className="mt-10 grid gap-x-12 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">{features.map(f => <div key={f.title}><f.icon className="mb-4 size-7 text-primary" strokeWidth={1.6}/><h3 className="text-xl font-semibold">{f.title}</h3><p className="mt-3 text-muted-foreground">{f.text}</p></div>)}</div><p className="mt-8 text-sm text-muted-foreground">Feature availability varies by subscription and edition. Confirm your requirements before choosing a plan.</p></Container></section> }
export function IndustryGrid({ limit }: { limit?: number }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {industries.slice(0, limit ?? industries.length).map((i, n) => {
        const photo = getIndustryPhoto(i.slug);
        return (
          <Link key={i.slug} to="/industries/$slug/" params={{ slug: i.slug }} className="group overflow-hidden rounded-lg border bg-background transition hover:border-primary">
            {photo ? (
              <div className="aspect-[3/2] overflow-hidden bg-muted">
                <img src={photo.url} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" decoding="async" className="size-full object-cover" />
              </div>
            ) : null}
            <div className="flex items-start justify-between gap-3 p-5">
              <div className="min-w-0">
                <span className="text-xs font-semibold text-primary">{String(n + 1).padStart(2, '0')}</span>
                <h3 className="mt-2 text-xl font-semibold">{i.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{i.short}</p>
              </div>
              <ArrowUpRight className="mt-2 size-5 shrink-0 text-muted-foreground group-hover:text-primary" aria-hidden />
            </div>
          </Link>
        );
      })}
    </div>
  );
}

export function GuideGrid({ slugs }: { slugs?: string[] }) {
  const list = slugs ? articles.filter((a) => slugs.includes(a.slug)) : articles;
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {list.map((a) => {
        const photo = getArticlePhoto(a.slug);
        return (
          <Link key={a.slug} to="/blog/$slug/" params={{ slug: a.slug }} className="group overflow-hidden rounded-lg border bg-background">
            {photo ? (
              <div className="aspect-[3/2] overflow-hidden bg-muted">
                <img src={photo.url} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" decoding="async" className="size-full object-cover" />
              </div>
            ) : null}
            <div className="p-5">
              <p className="text-sm font-semibold text-primary">{a.category}</p>
              <p className="mt-2 text-xs text-muted-foreground">{a.readMins} min read · {a.published}</p>
              <h3 className="mt-3 text-xl font-semibold group-hover:text-primary">{a.h1}</h3>
              <p className="mt-3 text-sm text-muted-foreground">{a.excerpt}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">Read guide <ArrowUpRight className="size-4" aria-hidden /></span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

export function PhotoFigure({ photo, priority = false }: { photo: Photo; priority?: boolean }) {
  return (
    <figure className="overflow-hidden rounded-lg border bg-background">
      <img
        src={photo.url}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        loading={priority ? undefined : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
        className="aspect-[3/2] w-full object-cover"
      />
      <figcaption className="border-t px-4 py-2 text-xs text-muted-foreground">
        Photo: <a href={photo.source} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">{photo.credit}</a>
      </figcaption>
    </figure>
  );
}

export function IndustryPhoto({ slug }: { slug: string }) {
  const photo = getIndustryPhoto(slug);
  return photo ? <PhotoFigure photo={photo} priority /> : null;
}

export function ArticlePhoto({ slug }: { slug: string }) {
  const photo = getArticlePhoto(slug);
  return photo ? <PhotoFigure photo={photo} priority /> : null;
}

export function ProductVisual({ invoice = false }: { invoice?: boolean }) { return <figure><img src={(invoice?invoicing:desktop).url} width={invoice?1400:1400} height={invoice?686:996} alt={invoice?'Zoho Books sample invoice and accounts receivable interface':'Zoho Books desktop dashboard showing receivables, payables and cash flow'} className="mx-auto h-auto w-full max-w-4xl"/><figcaption className="mt-3 text-center text-xs text-muted-foreground">Zoho Books product visual, courtesy of Zoho. Sample vendor data; not a Tanzania configuration.</figcaption></figure> }
export function Sections({ sections }: { sections: Section[] }) { return <div className="prose-site">{sections.map(s=><section key={s.id} id={s.id}><h2>{s.h2}</h2>{s.paras.map(p=><p key={p}>{p}</p>)}{s.bullets&&<ul>{s.bullets.map(b=><li key={b}>{b}</li>)}</ul>}</section>)}</div> }
export function Implementation() { return <section className="border-y bg-muted py-16"><Container><div className="grid gap-10 lg:grid-cols-[1fr_2fr]"><div><p className="text-sm font-semibold text-primary">LOCAL PEOPLE. PRACTICAL SUPPORT.</p><h2 className="mt-3 text-3xl font-bold">Good software needs a good setup.</h2><p className="mt-4 text-muted-foreground">StellarTech helps your team move from choosing a system to confidently using it.</p></div><div className="grid gap-8 sm:grid-cols-2">{[['Understand your business','Map your transactions, reporting needs, stock and approval processes.'],['Configure & migrate','Set up accounts, taxes, currencies and clean opening balances.'],['Train your team','Practice your daily workflows with the people who will use the system.'],['Go live & support','Agree on a cutover date, reconcile balances and resolve questions.']].map(([t,d],n)=><div key={t}><span className="inline-flex size-8 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">{n+1}</span><h3 className="mt-3 text-xl font-semibold">{t}</h3><p className="mt-2 text-muted-foreground">{d}</p></div>)}</div></div></Container></section> }
export function CheckList({ items }: { items: string[] }) { return <ul className="space-y-3">{items.map(x=><li key={x} className="flex items-start gap-3"><Check className="mt-1 size-4 shrink-0 text-success"/><span>{x}</span></li>)}</ul> }
