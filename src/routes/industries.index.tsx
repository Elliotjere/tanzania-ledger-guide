import { createFileRoute } from '@tanstack/react-router';
import { Container, PageHeader, CtaBand } from '@/components/site/Blocks';
import { IndustryGrid } from '@/components/site/Content';
import { seo } from '@/lib/site';
export const Route=createFileRoute('/industries/')({head:()=>seo({path:'/industries/',title:'Industry Accounting Software in Tanzania | StellarTech',description:'Explore accounting systems for mining, retail, manufacturing, construction, NGOs and more. Find industry-specific Zoho Books guidance for Tanzania.'}),component:Industries});
function Industries(){return <><PageHeader crumbs={[{name:'Industries'}]} eyebrow="YOUR INDUSTRY, YOUR WORKFLOWS" title="Accounting built around your business." lead="A mine, a medical supplier and a hotel need different answers from their accounts. Start with the guide for your industry."/><section className="py-14"><Container><IndustryGrid/></Container></section><CtaBand/></>}
