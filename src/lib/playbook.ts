export const PLAYBOOK_SECTIONS: { title: string; items: string[] }[] = [
  {
    title: "Exterior, lot, and first impression",
    items: [
      "Lot is swept, striped, and free of abandoned vehicles or parts.",
      "Building signage is lit, intact, and readable from the road.",
      "Entry glass, mats, and door hardware are clean and working.",
      "Hours, phone, and after-hours instructions match the website and Google listing.",
      "Customer parking is marked and kept clear of shop overflow.",
      "Night drop and key box are labeled, locked, and easy to find.",
      "Exterior lighting covers the lot, bays, and walkways after dusk.",
      "Dumpsters, used-oil, and scrap tire storage are screened and orderly.",
    ],
  },
  {
    title: "Customer arrival and waiting area",
    items: [
      "A teammate greets every arrival within 60 seconds.",
      "Waiting area seating, restrooms, and coffee station are guest-ready.",
      "Wi-Fi, charging, and a visible service-status board are available.",
      "Posted labor rates, warranties, and payment options are current.",
      "Children's area and amenities are clean and safe.",
      "The counter is clear of clutter, personal items, and unfinished tickets.",
      "Customers can see the shop without entering an unsafe zone.",
      "A written estimate is offered before any work begins.",
    ],
  },
  {
    title: "Service advisor process",
    items: [
      "Advisor walks the vehicle with the customer or captures photo evidence.",
      "Concern, cause, and recommendation are written in plain language.",
      "Declined work is recorded with a reason and a follow-up date.",
      "Promise time is set, confirmed, and updated if the job changes.",
      "Upsell recommendations are tied to inspection findings, not a script.",
      "Digital vehicle inspection is completed and shared before authorization.",
      "Keys, hang tags, and work orders stay matched to the correct vehicle.",
      "Pickup includes a review of work performed and remaining recommendations.",
    ],
  },
  {
    title: "Shop floor, lifts, and safety",
    items: [
      "Lifts, jacks, and stands have current inspection tags.",
      "Torque procedures are posted and used on every wheel service.",
      "PPE is worn: eye protection, gloves, and hearing protection as required.",
      "Spill kits, eyewash, and fire extinguishers are accessible and charged.",
      "Bays are marked, tools are returned, and floors are free of trip hazards.",
      "Alignment, tire, and brake equipment calibrations are current.",
      "Used fluids and batteries are stored to environmental standard.",
      "A lockout / tagout practice is used when equipment is down.",
      "Technicians document findings before parts are ordered.",
      "Comebacks are tagged, reviewed, and closed with a named owner.",
    ],
  },
  {
    title: "Inventory, tires, and parts",
    items: [
      "Tire racks are labeled by size, brand, and load rating.",
      "On-hand counts match the POS for the top-moving SKUs.",
      "Special-order tires are tagged with the customer and promise date.",
      "Aged inventory over 12 months is flagged for a sell-down plan.",
      "Mounting supplies, valves, and TPMS kits are stocked to par.",
      "Parts returns and cores are processed the same day.",
      "Outside purchases are approved and attached to the repair order.",
      "A weekly cycle count covers one high-value category.",
    ],
  },
  {
    title: "People, paperwork, and close",
    items: [
      "The day's schedule, promised times, and waiter list are visible to the team.",
      "Every teammate can name the store's top three operating standards.",
      "Time clock, meal breaks, and overtime are reviewed before payroll close.",
      "Cash drawer, deposits, and card batches reconcile to the POS.",
      "Open repair orders older than 48 hours have a documented status.",
      "Customer callbacks for declined work are completed within two business days.",
      "The closing checklist covers lockup, alarm, lights, and key control.",
      "The store manager signs the daily recap before leaving.",
    ],
  },
];

export const ROTATION_PLAYBOOK = [
  "Split the store into Exterior & Website, Interior, Workflow, and Processes & People. Add an optional Culture interview when the team is ready.",
  "Assign one section to each teammate on a monthly rotation so every person audits one slice of the store.",
  "Require live camera photo proof on scored items. Camera-roll uploads do not count.",
  "A host store can issue a peer visit code so a teammate from another location can score one team without seeing financials or other stores.",
  "Failed items become corrective actions with an owner and a due date. Critical misses alert within 24 hours.",
  "Store managers review completion by Friday and coach each teammate in the DISC style that person actually uses.",
];

export function playbookPlainText(): string {
  const lines = [
    "Win at Scale",
    "50-Point Multi-Unit Tire & Auto Store Audit + 360 Rotation Playbook",
    "All Locations. One Direction.",
    "",
  ];
  let n = 1;
  for (const section of PLAYBOOK_SECTIONS) {
    lines.push(section.title.toUpperCase());
    for (const item of section.items) {
      lines.push(`${String(n).padStart(2, "0")}. ${item}`);
      n += 1;
    }
    lines.push("");
  }
  lines.push("360 ROTATION");
  ROTATION_PLAYBOOK.forEach((item, i) => {
    lines.push(`${i + 1}. ${item}`);
  });
  lines.push("");
  lines.push("Use this checklist as a weekly operating rhythm. Photo-proof the misses. Turn repeat misses into 5-minute lessons.");
  return lines.join("\n");
}
