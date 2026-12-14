// Edit company details and menu here once; header, top bar, footer and forms all read from this file.
export const site = {
  name: 'Ship World',
  tagline: 'Freight forwarding, customs clearance and project cargo from Navi Mumbai.',
  phones: [{ label: '+91 70468 77007', href: '+917046877007' }, { label: '+91 80008 77007', href: '+918000877007' }],
  emails: ['khushboo@cargocloud.world', 'amit@cargocloud.world'],
  address: 'Office No. A216, Shiv Chamber, Sector 11, CBD Belapur, Navi Mumbai 400614, Maharashtra',
  whatsapp: '918347111113',
  linkedin: 'https://www.linkedin.com/company/cargo-cloud-pvt-ltd/',
  formKey: 'YOUR_WEB3FORMS_ACCESS_KEY',
  nav: [
    { label: 'Home', href: '/' }, { label: 'About', href: '/about' }, { label: 'Why us', href: '/why-us' },
    { label: 'Services', href: '/services' }, { label: 'Contact', href: '/contact' },
  ],
};
export const waLink = (text = 'Hello Ship World, I would like a freight quote.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
