/* EDIT BUSINESS DETAILS, SERVICES, FAQS AND REVIEWS HERE.
   Keep each service ID unique. Put new image files in assets/. */
const business = {
  name: 'ALBATROSS LIMITED',
  phone: '07520 654824',
  internationalPhone: '+447520654824',
  email: 'info@albatrossuk.site',
  domain: 'albatrossuk.site',
  address: 'C/O Mas Associates Ltd, Spear House, Cobbett Road, Burntwood, Staffordshire, England, WS7 3GR',
  companyNumber: '04162266',
  logo: 'logo.webp',
  hero: 'servicing.webp',
  headline: 'Plumbing & heating engineers',
  region: 'Burntwood, Lichfield & Cannock',
  intro: 'Boiler installation, servicing and repairs for homes and businesses, plus plumbing and commercial heating across Staffordshire and nearby areas.',
  about: 'Our Gas Safe registered team works on domestic and commercial gas boilers and central heating systems. From an annual boiler service to a full system replacement, we explain the work and discuss pricing before it starts.',
  areas: ['Burntwood', 'Lichfield', 'Cannock', 'Tamworth', 'Walsall', 'Wolverhampton', 'Stafford', 'Birmingham', 'Stoke-on-Trent'],
  accreditations: [], // Optional entries: { file: 'example.webp', name: 'Accreditation name' }
  services: [
    {
      id: 'boiler-installations', name: 'Boiler installation',
      photo: 'boiler-installation.webp', alt: 'Wall-mounted boiler with copper pipework',
      summary: 'New gas boilers, replacements and upgrades for your property.',
      intro: 'We install and replace gas boilers in Burntwood, Lichfield, Cannock and nearby areas. We’ll discuss your hot water use, existing pipework and budget before recommending a boiler.',
      work: ['Combi, system and conventional boiler installations', 'Replacing older boilers and upgrading existing systems', 'Commissioning and safety checks after new boiler installation'],
      note: 'Tell us about your current heating setup and how many bathrooms the property has when you get in touch.'
    },
    {
      id: 'boiler-servicing', name: 'Boiler servicing',
      photo: 'servicing.webp', alt: 'Engineer testing the internal components of a boiler',
      summary: 'Annual boiler checks and routine heating maintenance.',
      intro: 'Regular servicing helps identify wear and faults early. We service boilers and maintain central heating systems for homes and businesses.',
      work: ['Annual boiler servicing', 'Checking the boiler and its controls', 'Identifying potential faults and discussing any repairs needed'],
      note: 'Have your boiler make and model to hand if you can. Mention any recurring noises, error codes or heating problems when booking.'
    },
    {
      id: 'boiler-repair', name: 'Boiler repair',
      photo: 'repair.webp', alt: 'Technician working on a boiler control panel',
      summary: 'Fault diagnosis for leaks, pressure drops and loss of heat or hot water.',
      intro: 'If your boiler keeps switching off, loses pressure or stops providing heat or hot water, we can investigate the cause and explain your repair options.',
      work: ['Diagnosing faults in gas and electric boilers', 'Investigating leaks, pressure changes and unusual noises', 'Repairing problems with controls and other faulty components'],
      note: 'Call with the boiler model, any fault code and a brief description of what happened.'
    },
    {
      id: 'local-plumbing', name: 'Local plumbing',
      photo: 'plumbing.webp', alt: 'Plumber using a wrench on a sink waste fitting',
      summary: 'Help with leaks, blocked drains, faulty fittings and pipework.',
      intro: 'We provide domestic and commercial plumbing in Burntwood, Lichfield, Cannock and nearby areas, from a dripping tap to new pipework and fittings.',
      work: ['Leak detection and repairs to taps, pipes, toilets and valves', 'Clearing blocked sinks, toilets and drains', 'Installing and upgrading water supply and waste pipework'],
      note: 'For a burst pipe or major leak, call to ask about availability.'
    },
    {
      id: 'commercial-heating', name: 'Commercial heating',
      photo: 'commercial.webp', alt: 'Plant room with a hot water cylinder and interconnected pipework',
      summary: 'Commercial gas boiler installation, replacement and maintenance.',
      intro: 'We install, maintain and repair commercial heating systems. We discuss your building’s needs and how to schedule the work around your operations.',
      work: ['Commercial gas installations and boiler replacements', 'Heating fault diagnosis, repairs and planned maintenance', 'Commercial gas safety checks and heating system upgrades'],
      note: 'Tell us the property type, details of your heating equipment and any access or scheduling requirements.'
    },
    {
      id: 'central-heating', name: 'Central heating',
      photo: 'heating-system.webp', alt: 'Hot water cylinder and heating pipework',
      summary: 'Heating system installation, repairs and radiator work.',
      intro: 'We install and repair central heating systems for homes and businesses. We can investigate cold rooms, uneven radiator heat and noisy pipes before discussing the work needed.',
      work: ['New central heating installations and upgrades', 'Heating fault diagnosis and repairs', 'Radiator installation, repairs and power flushing'],
      note: 'Tell us which rooms or radiators are affected and when you first noticed the problem.'
    },
    {
      id: 'kitchen-installation', name: 'Kitchen installation',
      photo: 'sink-pipework.webp', alt: 'Water supply and waste pipework under a sink',
      summary: 'Kitchen plumbing, fittings and appliance connections.',
      intro: 'We install and update plumbing for kitchens in homes and commercial properties. We can help with a replacement sink or discuss the plumbing for a wider kitchen installation.',
      work: ['Installing sinks and taps', 'Connecting kitchen appliances', 'Fitting or moving water supply and waste pipework'],
      note: 'Let us know what you’re fitting and whether the existing plumbing needs to move.'
    },
    {
      id: 'sanitary-ware', name: 'Bathroom & sanitary ware',
      photo: 'sanitary.webp', alt: 'Toilet fitted in a tiled bathroom',
      summary: 'Bathroom plumbing and commercial sanitary ware installation.',
      intro: 'We fit bathroom fixtures and connect the associated plumbing for homes and commercial properties.',
      work: ['Fitting toilets, basins, baths and showers', 'Connecting water and waste pipes', 'Testing fittings and pipework for leaks'],
      note: 'Tell us which fixtures you need installed and whether you’re refurbishing an existing space.'
    },
    {
      id: 'water-supplies', name: 'Water supply & tank maintenance',
      photo: 'water.webp', alt: 'Copper pipework and valves beside water equipment',
      summary: 'Water supply chlorination and storage tank maintenance.',
      intro: 'We carry out chlorination of water supplies and maintenance of water storage tanks. Contact us to discuss the equipment and work required at your site.',
      work: ['Chlorination of water supplies', 'Storage tank maintenance'],
      note: 'Have the site address and any details of the water system or storage tank ready when you call.'
    }
  ],
  faqs: [
    ['How often should I service my boiler?', 'Book a boiler service once a year to help keep it working safely and efficiently. If you notice leaks, unusual noises or reduced heating, arrange an inspection sooner.'],
    ['What are the signs that my boiler needs repairing or replacing?', 'Leaks, repeated pressure loss, unusual noises, poor hot water and frequent breakdowns are reasons to get it checked. If repairs are becoming frequent or expensive, ask about replacement options.'],
    ['Why is my radiator not heating up properly?', 'Trapped air, sludge or a faulty valve can affect how evenly a radiator heats. If the problem persists, an engineer can check the radiator and the wider system.'],
    ['Why is my boiler making strange noises?', 'Banging, whistling or gurgling can point to trapped air, low pressure or limescale. If the noise persists, have a heating engineer inspect the boiler.'],
    ['What is a power flush, and when is it needed?', 'A power flush removes sludge, rust and debris from a central heating system. Cold radiator spots, noisy pipes and discoloured water can be reasons to have the system assessed.'],
    ['How can I prevent my pipes from freezing in winter?', 'Insulate exposed pipes and keep some background heat on during cold spells, especially if you’re away. Pay particular attention to pipes in unheated spaces.'],
    ['What is the best type of heating system for my home?', 'It depends on your property, insulation, hot water demand and available fuel supply. We can discuss your current system and help you choose a suitable option.']
  ],
  reviews: [
    ['Liz Austin', 'Ian has been servicing my boiler for many yrs now. I can honestly say hes very efficient,friendly,tidy and always turns up on time. I would highly recommend hes services.'],
    ['Becci Fisher', 'I have used Ian’s services for the last few years, both for work and home. Ian always delivers and sorts out any issues. Ian has fitted two boilers for us and services them every year. I would highly recommend Ian for all plumbing and heating jobs.'],
    ['Ian Hawkesford', 'Ian (Albatross) completed a replacement boiler installation for me. The price was very competitive, the workspace was clean and tidy, finished timely and to a high standard. I would certainly use Ian again and would recommend him to anyone.'],
    ['Simon Slade', 'I have had ian complete numerous plumbing jobs for me and can say his services are impeccable and always completes jobs to a very high standard and can highly recommend for anybody thinking of using him.'],
    ['Linda Bishop', 'Would recommend Ian to anyone. Always does a great job.'],
    ['Lisa Payne', 'Brilliant service. Would highly recommend. Very trustworthy.']
  ]
};

const main = document.querySelector('#main');
const header = document.querySelector('#header');
const footer = document.querySelector('#footer');
const asset = file => 'assets/' + encodeURIComponent(file);
const escape = value => String(value).replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[character]));

const brand = () => `<a class="brand" href="#home" aria-label="${escape(business.name)} home">
  <span class="brand-mark"><img src="${asset(business.logo)}" alt=""></span>
  <span class="brand-name">${escape(business.name)}</span>
</a>`;
const call = (label = 'Call ' + business.phone, style = 'button') =>
  `<a class="${style}" href="tel:${escape(business.internationalPhone)}">${escape(label)}</a>`;
const email = (label = business.email, style = '') =>
  `<a class="${style}" href="mailto:${escape(business.email)}">${escape(label)}</a>`;
const list = items => items.map(item => `<li>${escape(item)}</li>`).join('');
const photo = (file, alt, eager = false) => `<img src="${asset(file)}" alt="${escape(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}>`;

header.innerHTML = `<div class="wrap header-inner">
  ${brand()}
  <button type="button" class="menu-toggle" aria-expanded="false" aria-controls="navigation" aria-label="Open navigation" hidden><span class="menu-icon" aria-hidden="true"><span></span></span></button>
  <nav id="navigation" aria-label="Primary">
    <details class="service-menu">
      <summary>Services</summary>
      <div class="service-options">
        <a href="#services">All services</a>
        ${business.services.map(service => `<a href="#service/${encodeURIComponent(service.id)}">${escape(service.name)}</a>`).join('')}
      </div>
    </details>
    <a href="#areas">Areas</a><a href="#faqs">FAQs</a><a href="#contact">Contact</a>
  </nav>
  ${call(undefined, 'header-call')}
</div>`;

footer.innerHTML = `<div class="wrap footer-inner">
  <div>${brand()}<p>Company number ${escape(business.companyNumber)}</p></div>
  <div><p class="footer-label">Registered office</p><address>${escape(business.address)}</address></div>
  <div><p class="footer-label">Get in touch</p>${call(business.phone, 'footer-link')}${email(undefined, 'footer-link')}</div>
</div>`;

const menu = header.querySelector('.menu-toggle');
const navigation = header.querySelector('nav');
const serviceMenu = navigation.querySelector('.service-menu');
const serviceSummary = serviceMenu.querySelector('summary');
const narrow = matchMedia('(max-width: 780px)');
document.body.insertAdjacentHTML('beforeend', `<div class="mobile-call">${call()}</div>`);

document.addEventListener('click', event => {
  if (!serviceMenu.contains(event.target)) serviceMenu.open = false;
});
function setMenu(open) {
  if (!open) serviceMenu.open = false;
  menu.hidden = !narrow.matches;
  menu.setAttribute('aria-expanded', String(open && narrow.matches));
  menu.setAttribute('aria-label', open && narrow.matches ? 'Close navigation' : 'Open navigation');
  navigation.hidden = narrow.matches && !open;
}
setMenu(false);
narrow.addEventListener('change', () => setMenu(false));
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') === 'false'));
navigation.addEventListener('click', event => {
  const link = event.target.closest('a');
  if (!link) return;
  setMenu(false);
  if (link.hash === location.hash) {
    event.preventDefault();
    render();
  }
});
header.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (serviceMenu.open) {
    serviceMenu.open = false;
    serviceSummary.focus();
    return;
  }
  if (menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});

const serviceCard = service => `<li><a class="service-card" href="#service/${encodeURIComponent(service.id)}">
  <div class="card-image">${photo(service.photo, '')}</div>
  <div class="card-copy"><h3>${escape(service.name)}</h3><p>${escape(service.summary)}</p></div>
</a></li>`;

function contact() {
  return `<section class="contact" id="contact" aria-labelledby="contact-title"><div class="wrap contact-inner">
    <div><h2 id="contact-title">Talk to our team</h2><p>Tell us what needs doing and where the property is. We’ll discuss the work and your next steps.</p></div>
    <div class="actions">${call(undefined, 'button dark-button')}${email('Email us', 'button dark-outline')}</div>
  </div></section>`;
}

function home() {
  const badges = business.accreditations.map(badge => photo(badge.file, badge.name)).join('');
  return `<section class="hero" id="home">
    <div class="hero-copy">
      <p class="eyebrow">${escape(business.region)}</p>
      <h1>${escape(business.headline)}</h1>
      <p class="hero-intro">${escape(business.intro)}</p>
      <div class="actions">${call()}<a class="hero-services" href="#services">See our services</a></div>
    </div>
    <figure class="hero-figure"><div class="hero-photo">${photo(business.hero, 'Engineer carrying out a boiler service', true)}</div><figcaption><a href="#service/boiler-servicing">Boiler servicing</a></figcaption></figure>
  </section>
  <section class="section wrap" id="services"><div class="section-head">
    <h2>What we do</h2><p>Plumbing and heating for homes and businesses.</p>
  </div><ul class="service-grid">${business.services.map(serviceCard).join('')}</ul></section>
  <section class="coverage" id="areas"><div class="wrap coverage-inner">
    <div><p class="eyebrow">Where we work</p><h2>From Burntwood across Staffordshire and beyond</h2>
    <p>${escape(business.about)}</p>${badges ? `<div class="accreditations">${badges}</div>` : ''}</div>
    <div><h3>Areas we cover</h3><ul class="areas-list">${list(business.areas)}</ul><p>Call to check coverage for your postcode.</p></div>
  </div></section>
  <section class="section wrap" id="reviews"><div class="section-head"><h2>Customer reviews</h2></div>
    <div class="reviews">${business.reviews.map(([name, quote]) => `<figure><div class="rating" aria-label="5 out of 5 stars">★★★★★</div><blockquote><p>${escape(quote)}</p></blockquote><figcaption>${escape(name)}</figcaption></figure>`).join('')}</div>
  </section>
  <section class="faq section" id="faqs"><div class="wrap faq-inner"><div><h2>Heating FAQs</h2><p>For advice about your own system, give us a call.</p></div>
    <div class="questions">${business.faqs.map(([question, answer]) => `<details><summary>${escape(question)}<span class="plus" aria-hidden="true"></span></summary><p>${escape(answer)}</p></details>`).join('')}</div>
  </div></section>${contact()}`;
}

function serviceView(service) {
  const related = business.services.filter(item => item.id !== service.id).slice(0, 3);
  return `<article>
    <section class="detail-head"><div class="wrap detail-head-inner">
      <div><a class="back" href="#services">All services</a>
        <p class="eyebrow">${escape(business.region)}</p><h1>${escape(service.name)}</h1>
        <p class="hero-intro">${escape(service.intro)}</p><div class="actions">${call()}${email('Email us', 'button outline')}</div>
      </div><div class="detail-photo">${photo(service.photo, service.alt, true)}</div>
    </div></section>
    <section class="wrap section detail-body">
      <div><h2>What we can help with</h2><ul class="work-list">${list(service.work)}</ul></div>
      <aside class="enquiry"><h2>Before you call</h2><p>${escape(service.note)}</p><a href="#areas">Check our service areas</a></aside>
    </section>
  </article>
  <section class="wrap section related"><div class="section-head"><h2>Related services</h2></div><ul class="service-grid">${related.map(serviceCard).join('')}</ul></section>
  ${contact()}`;
}

const homeTitle = 'Albatross Limited | Plumbing & Heating in Burntwood';
const description = document.querySelector('meta[name="description"]');
const homeDescription = description.content;
let currentView;
function render() {
  const hash = location.hash.slice(1);
  const requestedService = hash.startsWith('service/');
  const service = requestedService && business.services.find(entry =>
    encodeURIComponent(entry.id) === hash.slice('service/'.length)
  );
  const view = service ? service.id : 'home';
  const changed = currentView !== view;
  if (changed) {
    main.innerHTML = service ? serviceView(service) : home();
    document.title = service ? `${service.name} in Burntwood | ${business.name}` : homeTitle;
    description.content = service ? `${service.summary} Serving ${business.region} and nearby areas.` : homeDescription;
    currentView = view;
  }
  const atTop = service || !hash || hash === 'home';
  if (atTop) window.scrollTo(0, 0);
  const target = atTop ? main : document.getElementById(requestedService ? 'services' : hash);
  if (target) {
    if (!atTop) target.scrollIntoView({ block: 'start' });
    if (hash) {
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    }
  }
}
window.addEventListener('hashchange', render);
render();

document.querySelector('.skip').addEventListener('click', event => {
  event.preventDefault();
  main.scrollIntoView({ block: 'start' });
  main.focus({ preventScroll: true });
});






