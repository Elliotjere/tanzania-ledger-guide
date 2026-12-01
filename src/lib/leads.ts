import { z } from "zod";

export const INDUSTRIES_OPTIONS = [
  "Mining", "Automotive", "Spare parts", "Medical supplies", "Manufacturing",
  "Wholesale & distribution", "Retail", "Construction", "Hospitality",
  "Professional services", "NGO / nonprofit", "Other",
];
export const SIZE_OPTIONS = ["1–10 staff", "11–50 staff", "51–200 staff", "201+ staff"];
export const GOAL_OPTIONS = [
  "Move from Excel or manual books",
  "Replace my current accounting software",
  "Get a Zoho Books demo",
  "Zoho Books implementation or setup",
  "Training for my finance team",
  "Licensing / subscription advice",
  "Get a custom quotation",
];

export const leadSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name").max(100),
  company: z.string().trim().min(2, "Please enter your company name").max(150),
  email: z.string().trim().email("Please enter a valid business email").max(200),
  phone: z.string().trim().min(9, "Please enter a phone number we can reach").max(25).regex(/^[+0-9 ()-]+$/, "Use digits, spaces and + only"),
  industry: z.string().min(1, "Choose your industry").max(60),
  size: z.string().min(1, "Choose your business size").max(40),
  currentSystem: z.string().trim().max(120),
  goal: z.string().min(1, "Tell us what you want to achieve").max(80),
  message: z.string().trim().max(2000),
  intent: z.string().max(30),
  page: z.string().max(200),
  consent: z.literal(true, { message: "Please agree so we can contact you" }),
  website: z.string().max(0), // honeypot: must stay empty
  startedAt: z.number(),
});
export type LeadInput = z.infer<typeof leadSchema>;
