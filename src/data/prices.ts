// ─────────────────────────────────────────────────────────────
//  EmBee Creativity price list: the single source of truth.
//  Edit prices here and rebuild; the Price List page updates itself.
//  `price` is shown exactly as written. `unit` is the small text after it.
// ─────────────────────────────────────────────────────────────
export type Row = { label: string; price: string; unit?: string };
export type Group = { title?: string; note?: string; rows?: Row[]; subgroups?: { title: string; rows: Row[] }[] };
export type Category = {
  id: string;
  name: string;
  intro: string;
  from: string; // shown on Home featured cards
  fromUnit?: string;
  imageFolder: string; // folder inside src/assets/images/
  groups: Group[];
};

export const CATEGORIES: Category[] = [
  {
    id: 'business-cards',
    name: 'Business Cards',
    intro: 'Sharp, professional cards in two finishes.',
    from: '₦4,000',
    fromUnit: '50 pieces',
    imageFolder: 'business-cards',
    groups: [
      { title: 'Type 1', rows: [
        { label: '50 pieces', price: '₦4,000' },
        { label: '100 pieces', price: '₦8,000' },
        { label: '200 pieces', price: '₦15,000' },
      ]},
      { title: 'Type 2', rows: [
        { label: '50 pieces', price: '₦7,000' },
        { label: '100 pieces', price: '₦12,000' },
        { label: '200 pieces', price: '₦24,000' },
      ]},
    ],
  },
  {
    id: 'paper-bags',
    name: 'Paper Bags',
    intro: 'Branded paper bags in three sizes. The more you order, the lower the price each.',
    from: '₦400',
    fromUnit: 'each, 100+ A4',
    imageFolder: 'paper-bags',
    groups: [
      { title: 'A2 Paper Bag', rows: [
        { label: '1 piece', price: '₦2,000' },
        { label: '50 pieces', price: '₦1,700', unit: 'each' },
        { label: '100 pieces', price: '₦1,500', unit: 'each' },
        { label: '200 pieces', price: '₦1,300', unit: 'each' },
      ]},
      { title: 'A3 Paper Bag', rows: [
        { label: '1 piece', price: '₦1,000' },
        { label: '50 pieces', price: '₦800', unit: 'each' },
        { label: '100 pieces and above', price: '₦700', unit: 'each' },
      ]},
      { title: 'A4 Paper Bag', rows: [
        { label: '1 piece', price: '₦600' },
        { label: '50 pieces', price: '₦500', unit: 'each' },
        { label: '100 pieces and above', price: '₦400', unit: 'each' },
      ]},
    ],
  },
  {
    id: 'labels',
    name: 'Labels',
    intro: 'Circular and rectangular labels for your products.',
    from: '₦4,000',
    fromUnit: '50 pieces',
    imageFolder: 'labels',
    groups: [
      { title: 'Circular Label', rows: [
        { label: '50 pieces', price: '₦4,000' },
        { label: '100 pieces', price: '₦8,000' },
        { label: '200 pieces', price: '₦15,000' },
      ]},
      { title: 'Rectangular Label', rows: [
        { label: '50 pieces', price: '₦5,000' },
        { label: '100 pieces', price: '₦10,000' },
        { label: '200 pieces', price: '₦18,000' },
      ]},
    ],
  },
  {
    id: 'polythene-bags',
    name: 'Polythene Bags',
    intro: 'Printed polythene bags, priced per 100.',
    from: '₦10,000',
    fromUnit: 'per 100',
    imageFolder: 'polythene-bags',
    groups: [
      { title: 'Normal Polythene Bag · Per 100', subgroups: [
        { title: 'One Colour', rows: [
          { label: 'Size 10', price: '₦10,000' },
          { label: 'Size 12', price: '₦12,000' },
          { label: 'Size 14', price: '₦14,000' },
          { label: 'Size 16', price: '₦16,000' },
        ]},
        { title: 'Two Colours', rows: [
          { label: 'Size 10', price: '₦12,000' },
          { label: 'Size 12', price: '₦14,000' },
          { label: 'Size 14', price: '₦16,000' },
          { label: 'Size 16', price: '₦18,000' },
        ]},
      ]},
      { title: 'Singlet Polythene Bag · Per 100', subgroups: [
        { title: 'One Colour', rows: [
          { label: 'Size 10', price: '₦12,000' },
          { label: 'Size 12', price: '₦14,000' },
          { label: 'Size 14', price: '₦16,000' },
          { label: 'Size 16', price: '₦18,000' },
        ]},
      ]},
      { title: 'Singlet · Two Colours', note: 'Add ₦2,000 to the one-colour price for each size.' },
    ],
  },
  {
    id: 'wedding-invitation-cards',
    name: 'Wedding Invitation Cards',
    intro: 'Invitation cards for the party and for the main event.',
    from: '₦6,000',
    fromUnit: '100 pieces',
    imageFolder: 'wedding-cards',
    groups: [
      { rows: [
        { label: 'Wedding Party Invitation Card · 100 pieces', price: '₦10,000' },
        { label: 'Wedding Event Invitation Card · 100 pieces', price: '₦6,000' },
      ]},
    ],
  },
  {
    id: 'frames',
    name: 'Frames',
    intro: 'Frames for photos, certificates and keepsakes.',
    from: '₦6,000',
    imageFolder: 'frames',
    groups: [
      { rows: [
        { label: 'Normal Frameless Frame', price: '₦7,000' },
        { label: 'Acrylic Frame', price: '₦20,000' },
        { label: 'Glass Frame', price: '₦6,000' },
      ]},
    ],
  },
  {
    id: 'customized-items',
    name: 'Customized Items',
    intro: 'Personalised gifts and event wear.',
    from: '₦3,000',
    imageFolder: 'customized-items',
    groups: [
      { rows: [
        { label: 'Graduation T-shirt', price: '₦7,000' },
        { label: 'Customized P-cap / Trucker Hat', price: '₦3,500' },
        { label: 'Customized Sash', price: '₦3,000' },
        { label: 'Normal Mug', price: '₦3,000' },
        { label: 'Magic Cup', price: '₦5,000' },
      ]},
    ],
  },
  {
    id: 'banner',
    name: 'Banner',
    intro: 'Banners are priced to your size.',
    from: 'On quotation',
    imageFolder: 'banners',
    groups: [
      { note: 'Price on quotation, depending on measurement. Send us your size on WhatsApp and we will quote you.' },
    ],
  },
];
