/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const BRAND = {
  name: "Barberton Training Centre",
  company: "Ultra Ultimate Security CC",
  psira: "3948267/T501",
  address: "18 Platt Street, Barberton, 1300",
  phones: ["076 516 4868", "064 144 9840"],
  email: "admin@ultragroup.co.za",
  whatsapp: "27765164868",
};

export const COURSES = {
  psiraGrades: [
    { grade: "Grade E", price: 1550, detail: "(incl. R290 PSIRA Reg Fee)" },
    { grade: "Grade D", price: 1350 },
    { grade: "Grade C", price: 1450 },
    { grade: "Grade B", price: 1750 },
    { grade: "Grade A", price: 1850 },
  ],
  packages: [
    { name: "Grades E, D & C", price: 3400, detail: "(incl. R290 PSIRA Reg Fee)", featured: true },
    { name: "Grades E, D, C & B", price: 5800, detail: "(incl. R290 PSIRA Reg Fee)" },
    { name: "Grades E, D, C, B & A", price: 7700, detail: "(incl. R290 PSIRA Reg Fee)", highlight: true },
    { name: "E, D, C, B, A + 1 Spec", price: 8800, detail: "(incl. R290 PSIRA Reg Fee)" },
  ],
  specialised: [
    { name: "Armed Response", price: 1850 },
    { name: "CIT (Asset-in-Transit)", price: 1850 },
    { name: "Banking", price: 1850 },
    { name: "Retail", price: 1850 },
    { name: "Special Events", price: 2000 },
    { name: "AR Refresher", price: 2500 },
  ],
  firearms: [
    { type: "Basic Proficiency", detail: "Handgun, Shotgun, SLR, Manual Rifle", price: "Contact for Pricing" },
    { type: "Business Purposes", detail: "Professional use training", price: "Enquire" },
  ]
};

export const ACCREDITATIONS = [
  { name: "PSIRA", logo: "https://www.psira.co.za/images/logo.png" }, // Placeholders for now
  { name: "SASSETA", logo: "https://www.sasseta.org.za/wp-content/themes/sasseta/images/logo.png" },
  { name: "NRCS", logo: "" },
  { name: "Natshot", logo: "" },
];

export const BANKING = {
  bank: "Capitec Business",
  accountName: "Barberton Training",
  accountNumber: "105 471 5475",
  branchCode: "470010",
  swift: "CABLZAJJ",
  reference: "Student ID Number",
};
