export type Stockist = {
  partner: string;
  branch: string;
  /** As the partner describes it, e.g. floor and building. */
  location: string;
  area: string;
  /** BWA's display is here; other branches get pieces on request. */
  onDisplay: boolean;
};

// Confirmed by the owner on 2026-10-26: the BWA display is at Mwanzi Market,
// and customers can get BWA through every ManCave branch. A second display
// went live at Nairobi Street Kitchen on 2026-12-11 and a third at Kitengela
// (Danka Plaza) on 2026-12-12 (owner). Naming ManCave and
// sending customers there is welcome; only social collabs and tags need
// their written approval. Hours are not confirmed, so the page omits them.
export const stockists: Stockist[] = [
  {
    partner: "ManCave",
    branch: "Mwanzi Market",
    location: "Mwanzi Market, 1st floor",
    area: "Nairobi",
    onDisplay: true,
  },
  {
    partner: "ManCave",
    branch: "Nairobi Street Kitchen",
    location: "Nairobi Street Kitchen (NSK)",
    area: "Nairobi",
    onDisplay: true,
  },
  {
    partner: "ManCave",
    branch: "Kitengela",
    location: "Danka Plaza, 2nd floor",
    area: "Kitengela",
    onDisplay: true,
  },
];

export function stockistMapLink(stockist: Stockist) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${stockist.partner} ${stockist.location} ${stockist.area} Kenya`,
  )}`;
}

// Inbound stockist enquiries are the first brand metric, so every
// "stock BWA" button opens the same prefilled WhatsApp message.
export const STOCKIST_ENQUIRY_URL = `https://wa.me/254745474586?text=${encodeURIComponent("Hello BWA, I would like to stock your bracelets in my shop.")}`;
