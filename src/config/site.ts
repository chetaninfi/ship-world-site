// Edit company details and menu here once; header, top bar, footer and forms all read from this file.
export const site = {
  name: 'Shipsa Global Logistics',
  tagline: 'Freight forwarding, customs clearance and project cargo from Vadodara.',
  phones: [{ label: '+91 99248 40681', href: '+919924840681' }, { label: '+91 99248 40681', href: '+919924840681' }],
  emails: ['email@email.com', 'order@email.com'],
  address: 'C-304, Siddharth Annexe-3 Nr.Hotel Plazzo, Dhumad Crossing, NH-48, Vadodara, Gujarat, India, 391740',
  whatsapp: '9193769 40681',
  linkedin: 'https://www.linkedin.com/company/#/',
  formKey: 'YOUR_WEB3FORMS_ACCESS_KEY',
  nav: [
    { label: 'Home', href: '/' }, { label: 'About', href: '/about' }, { label: 'Why us', href: '/why' },
    { label: 'Services', href: '/services' }, { label: 'Contact', href: '/contact' },
  ],
};
export const waLink = (text = 'Hello Ship World, I would like a freight quote.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
