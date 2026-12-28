// Licensed stock photography used by the industry and editorial pages.
// These are real Pexels photographs, resized locally to 1200 × 800 WebP files.
import mining from "@/assets/industries/mining.webp.asset.json";
import automotive from "@/assets/industries/automotive.webp.asset.json";
import spareParts from "@/assets/industries/spare-parts.webp.asset.json";
import medicalSupplies from "@/assets/industries/medical-supplies.webp.asset.json";
import manufacturing from "@/assets/industries/manufacturing.webp.asset.json";
import wholesaleDistribution from "@/assets/industries/wholesale-distribution.webp.asset.json";
import retail from "@/assets/industries/retail.webp.asset.json";
import construction from "@/assets/industries/construction.webp.asset.json";
import hospitality from "@/assets/industries/hospitality.webp.asset.json";
import professionalServices from "@/assets/industries/professional-services.webp.asset.json";
import ngos from "@/assets/industries/ngos.webp.asset.json";
import bestAccounting from "@/assets/guides/best-accounting-software-tanzania.webp.asset.json";
import zohoGuide from "@/assets/guides/zoho-books-tanzania-guide.webp.asset.json";
import quickbooksComparison from "@/assets/guides/zoho-books-vs-quickbooks-tanzania.webp.asset.json";
import tallyComparison from "@/assets/guides/zoho-books-vs-tally-prime.webp.asset.json";
import chooseSoftware from "@/assets/guides/how-to-choose-accounting-software-tanzania.webp.asset.json";
import traCompliance from "@/assets/guides/tra-compliance-accounting-software.webp.asset.json";

export type Photo = {
  url: string;
  alt: string;
  width: number;
  height: number;
  credit: string;
  source: string;
};

function photo(
  asset: { url: string },
  alt: string,
  credit: string,
  source: string,
): Photo {
  return { url: asset.url, alt, width: 1200, height: 800, credit, source };
}

export const industryPhotos: Record<string, Photo> = {
  mining: photo(
    mining,
    "Workers and rail transport at a mining site",
    "Safi Erneste / Pexels",
    "https://www.pexels.com/photo/mining-site-with-workers-and-rail-transport-35082155/",
  ),
  automotive: photo(
    automotive,
    "Mechanics repairing cars in an automotive workshop",
    "Jose Ricardo Barraza Morachis / Pexels",
    "https://www.pexels.com/photo/mechanics-working-with-cars-4116231/",
  ),
  "spare-parts": photo(
    spareParts,
    "Engine parts and equipment on shelves in a car workshop",
    "Mike van Schoonderwalt / Pexels",
    "https://www.pexels.com/photo/engine-parts-on-shelves-in-car-workshop-5506059/",
  ),
  "medical-supplies": photo(
    medicalSupplies,
    "Pharmacists working among shelves of medicines",
    "cottonbro studio / Pexels",
    "https://www.pexels.com/photo/pharmacists-in-a-pharmacy-8657287/",
  ),
  manufacturing: photo(
    manufacturing,
    "Factory worker operating machinery in Dar es Salaam",
    "Pexels",
    "https://www.pexels.com/photo/glass-factory-worker-operating-machinery-in-dar-es-salaam-36423817/",
  ),
  "wholesale-distribution": photo(
    wholesaleDistribution,
    "Warehouse workers organizing boxes and preparing shipments",
    "Tiger Lily / Pexels",
    "https://www.pexels.com/photo/men-working-in-a-warehouse-4481260/",
  ),
  retail: photo(
    retail,
    "Shopkeeper standing inside a local grocery store",
    "Muhammad-Taha Ibrahim / Pexels",
    "https://www.pexels.com/photo/nigerian-shopkeeper-in-local-grocery-store-30020992/",
  ),
  construction: photo(
    construction,
    "Construction workers in safety gear collaborating on a site",
    "Jerome Govender / Pexels",
    "https://www.pexels.com/photo/construction-workers-working-together-5298215/",
  ),
  hospitality: photo(
    hospitality,
    "Hotel receptionist assisting a guest at the front desk",
    "FAKHRUL HASSAN / Pexels",
    "https://www.pexels.com/photo/friendly-hotel-reception-interaction-in-dhaka-37680832/",
  ),
  "professional-services": photo(
    professionalServices,
    "Professional team discussing work in a Lagos office",
    "Ninthgrid / Pexels",
    "https://www.pexels.com/photo/diverse-team-in-business-meeting-at-lagos-office-30677714/",
  ),
  ngos: photo(
    ngos,
    "Volunteers distributing food and medicine in a community",
    "RDNE Stock project / Pexels",
    "https://www.pexels.com/photo/love-people-africa-travel-6646878/",
  ),
};

export const articlePhotos: Record<string, Photo> = {
  "best-accounting-software-tanzania": photo(
    bestAccounting,
    "Accountant working with financial reports, calculator and laptop",
    "Tima Miroshnichenko / Pexels",
    "https://www.pexels.com/photo/an-accountant-s-workspace-6694492/",
  ),
  "zoho-books-tanzania-guide": photo(
    zohoGuide,
    "Colleagues collaborating around a laptop in an office",
    "Ninthgrid / Pexels",
    "https://www.pexels.com/photo/professional-team-collaboration-meeting-in-lagos-30689320/",
  ),
  "zoho-books-vs-quickbooks-tanzania": photo(
    quickbooksComparison,
    "Two colleagues discussing business in an office",
    "Ninthgrid / Pexels",
    "https://www.pexels.com/photo/professional-business-meeting-in-lagos-office-30677710/",
  ),
  "zoho-books-vs-tally-prime": photo(
    tallyComparison,
    "Person reviewing financial documents with a calculator",
    "Mikhail Nilov / Pexels",
    "https://www.pexels.com/photo/a-person-examining-documents-8296970/",
  ),
  "how-to-choose-accounting-software-tanzania": photo(
    chooseSoftware,
    "Business team collaborating on a laptop in an office",
    "Ninthgrid / Pexels",
    "https://www.pexels.com/photo/professional-team-collaborating-on-laptop-in-office-30678212/",
  ),
  "tra-compliance-accounting-software": photo(
    traCompliance,
    "Calculator, laptop and financial papers on a desk",
    "Jakub Zerdzicki / Pexels",
    "https://www.pexels.com/photo/counting-bills-accountant-table-with-glasses-and-calculator-16098005/",
  ),
};

export function getIndustryPhoto(slug: string) {
  return industryPhotos[slug];
}

export function getArticlePhoto(slug: string) {
  return articlePhotos[slug];
}
