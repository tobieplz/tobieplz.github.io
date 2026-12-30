import type { Content } from './schema'
import { hidden, text } from './text'

export const content: Content = {
  locale: 'en',
  title: 'Senior Product Engineer',
  tagline: 'Full stack, design & AI',

  meta: {
    index: {
      title: 'Tobias Sjösten · Senior Product Engineer',
      description:
        'Senior product engineer with 13+ years across the full stack, design and AI. Selected work, clients and experience.',
    },
    notFound: {
      title: 'Not found · Tobias Sjösten',
      description: 'There is no page at this address.',
    },
  },

  nav: {
    skip: 'Skip to content',
    language: 'Language',
    invert: 'Invert colours',
  },

  vault: {
    client: 'Client',
    hiddenName: (label) => `${label}, name hidden. Press to enter the passphrase.`,
    passphrase: 'Passphrase',
    withheld: (count) => `${count} names withheld`,
    hint: 'Got the passphrase? Tap any hidden name.',
    entering: 'Type the passphrase. Enter to try, Esc to cancel.',
    checking: 'Deriving key',
    denied: 'Denied. That is not the passphrase.',
    unavailable: 'Unlocking needs a secure (https) connection.',
    declassified: (count) => `Declassified. ${count} names revealed.`,
    lock: 'Lock',
  },

  index: {
    lead: text`I build websites and apps, front end and back, and I usually design them too. 13+\u00a0years in, I have been the developer, the designer and, for a while, the head of development, for startups, agencies and some very large organisations.`,

    about: {
      heading: 'About',
      portraitAlt: 'Portrait of Tobias Sjösten',
      facts: [
        { label: 'Role', value: 'Senior Product Engineer' },
        { label: 'Since', value: '2013' },
        { label: 'Focus', value: 'Full stack, design, AI' },
        { label: 'Clients', value: '20+, from startups to large organisations' },
        { label: 'Languages', value: 'Swedish, English' },
      ],
      bio: [
        text`Hi, I’m Tobias. I started out in 2013 making iOS apps and websites, moved into design engineering, ran development for a fintech product, and have spent the last few years as a senior consultant. Along the way I have worked across the whole stack, from Vue and React to apps, APIs and backends, and in Figma about as much as in the editor.`,
        text`I like being early on new tools. Lately that means AI, which is now part of everything I do: working out what to build, sketching and designing it, writing the code and testing it.`,
        text`The role that suits me best is tech lead. I have run development for a product and taken a platform from architecture to production on my own, and I can show a team how to put AI to work without the quality slipping.`,
        text`The work is listed below. Most client names are hidden because clients like their privacy. If I gave you a passphrase, tap any hidden name and type it in.`,
      ],
    },

    columns: {
      number: 'No.',
      years: 'Years',
      client: 'Client',
      role: 'Role',
      stack: 'Stack',
      sector: 'Sector',
      project: 'Project',
      employer: 'Employer',
      school: 'School',
      programme: 'Programme',
      principle: 'Principle',
      practice: 'In practice',
      channel: 'Channel',
      address: 'Address',
    },

    work: {
      heading: 'Selected work',
      details: (label) => `Details for ${label}`,
      projects: [
        {
          client: 'c01',
          years: '2025–now',
          sector: 'Health & wellness',
          role: 'Designer, full-stack & app developer',
          stack: ['PHP 8', 'WordPress', 'WooCommerce', 'React Native'],
          story: [
            text`A one-person project for ${hidden('c01')}, started in 2025 and still going: a membership platform for online training, with a website and an app for iOS and Android. I do all of it, from architecture and design to testing and deployment. It went live in November 2026.`,
            text`At the core is a WordPress plugin I wrote from scratch in modern PHP 8, with close to 40 database tables, 67 versioned migrations and a REST API of more than 100 endpoints that both the website and the app are built on. It runs training programmes and courses, a form builder, a video library, live sessions with chat and push notifications. WooCommerce and Stripe handle checkout, memberships and subscriptions.`,
            text`The app is React Native with Expo and TypeScript: video, offline downloads, Chromecast and over-the-air updates. More than 4,000 PHPUnit tests run in GitLab CI, and I moved the content and member data over from the old system with my own WP-CLI commands. AI has been the accelerator all the way (Claude Code), from requirements and architecture to code, tests and QA.`,
          ],
        },
        {
          client: 'c02',
          years: '2026',
          sector: 'Health & wellness',
          role: 'Designer & full-stack developer',
          stack: ['SvelteKit', 'TypeScript', 'Cloudflare Workers', 'D1'],
          story: [
            text`A web app for ${hidden('c02')}, a solo practitioner whose client work ran on emailed PDFs, Google Forms and photo attachments. Now there is a public site with self-service booking, a mobile-first app for the clients’ daily exercises, and an admin for building programmes and comparing photos side by side. It costs about five dollars a month to run.`,
            text`It is SvelteKit, server-rendered on Cloudflare Workers, with the database and files pinned to the EU because this is health data: explicit consent, deletion on request and no third-party tracking. Clients log in with one-time codes, the practitioner with a passkey, and photos are stripped of metadata in the browser before upload. 325 unit tests and 90 end-to-end tests run on every push, and the interface is built to WCAG 2.2 AA.`,
          ],
        },
        {
          client: 'c03',
          years: '2025',
          sector: 'Home & interior',
          role: 'Frontend developer',
          stack: ['Magento 2', 'PHP', 'JavaScript', 'Docker'],
          story: [
            text`Analysis and further development of the online store of ${hidden('c03')}, built on Magento 2 with a .NET service beside it that talks to the business system. I set up the development environment with Docker and Ansible and went through the store’s modules, PHP templates, JavaScript and styles.`,
            text`Out of that came a prioritised plan for performance and stability: the product visualiser, how scripts, fonts and third-party libraries load, and bot protection for the search. Then I made the first fixes in the store’s PHTML templates.`,
          ],
        },
        {
          client: 'c04',
          years: '2026',
          sector: 'E-commerce',
          role: 'AI engineer & frontend developer',
          stack: ['Vue 3', 'TypeScript', 'Pinia', 'Shopify'],
          story: [
            text`Designed and built the whole web platform for ${hidden('c04')}, from the first visual direction to the finished thing on desktop and mobile.`,
            text`The frontend is Vue 3 and TypeScript: responsive views, animations, several languages, and proper SEO with metadata and structured data. Behind it sits a headless Shopify setup with product listings, product pages, variants, cart and checkout, plus a booking flow that runs through an external form service.`,
          ],
        },
        {
          client: 'c05',
          years: '2024–2025',
          sector: 'Food & beverage',
          role: 'AI engineer & frontend developer',
          stack: ['React', 'TypeScript', 'Next.js'],
          story: [
            text`Frontend on the next version of the internal system at ${hidden('c05')}, the one their staff use to keep track of machines out at customers. Mostly it was about making it responsive and pleasant to use, with a fair amount of data handling and charts. I made the smaller design calls as we went.`,
            text`This is also where I started using AI in earnest, to build and improve the charts and visualisations.`,
          ],
        },
        {
          client: 'c06',
          years: '2024–2026',
          sector: 'Healthcare',
          role: 'AI engineer & frontend developer',
          stack: ['WordPress', 'React'],
          story: [
            text`Ongoing frontend work on the websites and digital services of ${hidden('c06')}: WordPress with React components on top, tuned for speed, small screens and a good experience.`,
            text`Theme work, plus integrations with the WordPress REST API so the content stays dynamic and the editors’ day stays easy.`,
          ],
        },
        {
          client: 'c07',
          years: '2023–2025',
          sector: 'Public sector',
          role: 'Frontend developer',
          stack: ['WordPress', 'WooCommerce', 'Python'],
          story: [
            text`Kept the online catalogue of ${hidden('c07')} running and improving. It is an e-commerce site that schools and municipalities order from. Frontend in WordPress and WooCommerce, with theme work, REST API integrations and a lot of product data. I also went into the legacy code to make things faster.`,
            text`On the side I extended the Python scripts that import Excel and CSV files into WooCommerce, and wrote new ones to fetch, convert and sanity-check product data.`,
          ],
        },
        {
          client: 'c08',
          years: '2023–2024',
          sector: 'Industry organisation',
          role: 'Frontend developer',
          stack: ['Optimizely'],
          story: [
            text`Frontend developer on the build of the new ${hidden('c08', 'site')}, in Optimizely CMS, with a heavy focus on accessibility (WCAG) and on being easy to use.`,
          ],
        },
        {
          client: { name: 'Skicka Direkt / PostNord' },
          years: '2021–2023',
          sector: 'Logistics',
          role: 'Frontend developer & designer',
          stack: ['Vue', 'Figma'],
          story: [
            text`Designer and frontend developer for all the business services of Skicka Direkt. Vue on the frontend, responsive design, and flows tuned for both desktop and mobile.`,
          ],
        },
        {
          client: 'c10',
          years: '2019–2021',
          sector: 'Insurtech',
          role: 'Head of development & frontend developer',
          stack: ['Vue', 'Figma'],
          story: [
            text`Head of development and frontend developer at ${hidden('c10', 'short')}, a digital credit insurance for small and medium-sized businesses. I drove the product forward together with product and design.`,
            text`I built the web app, with BankID login and signing, and an API that issues credit insurance per invoice, with the insurance PDFs signed through Scrive. I also wrote the API and developer docs in ReadMe, complete with a live demo.`,
            text`Around that: evaluating and looking after third-party integrations (currency data, regional payment methods, KYC, company data, e-signing), advising on innovation projects across the group, and working with legal and compliance on EU-ready agreements and insurance terms.`,
          ],
        },
      ],
    },

    clients: {
      heading: 'More clients',
      more: (count) => `${count} more clients`,
      engagements: [
        { client: { name: 'StoEr' }, sector: 'Fintech', work: 'Loan system for banks' },
        { client: 'c12', sector: 'Retail', work: 'Website' },
        { client: 'c13', sector: 'Gaming', work: 'Website' },
        { client: { name: 'Deloitte' }, sector: 'Consulting', work: 'Website' },
        { client: 'c15', sector: 'Insurance', work: 'Chatbot' },
        { client: { name: 'Mobiento' }, sector: 'Agency', work: 'Website' },
        { client: 'c17', sector: 'Industry', work: 'iOS app' },
        { client: 'c18', sector: 'Insurance', work: 'Online sales tool' },
        { client: 'c19', sector: 'Construction', work: 'Digital services' },
        { client: 'c20', sector: 'Non-profit', work: 'Website' },
        { client: 'c21', sector: 'Retail', work: 'iOS app' },
        { client: 'c22', sector: 'Media', work: 'Digital system' },
        { client: 'c23', sector: 'Industry', work: 'iOS app' },
      ],
    },

    experience: {
      heading: 'Experience',
      jobs: [
        {
          employer: 'Esatto',
          years: '2023–now',
          title: 'AI engineer & senior full-stack developer',
        },
        {
          employer: 'PostNord',
          years: '2021–2023',
          title: 'Senior frontend developer & design engineer',
        },
        { employer: 'Utvecklarbolaget', years: '2019–2021', title: 'Senior frontend developer' },
        { employer: 'StoEr', years: '2018–2019', title: 'Design engineer' },
        {
          employer: 'Mobiento / Deloitte Digital',
          years: '2015–2018',
          title: 'iOS & web developer',
        },
        { employer: 'HiQ', years: '2013–2015', title: 'iOS & web developer' },
      ],
    },

    education: {
      heading: 'Education',
      courses: [
        {
          years: '2012–2014',
          school: 'YHC3L',
          programme: 'Vocational degree in iOS and web development',
        },
      ],
    },

    approach: {
      heading: 'How I work',
      principles: [
        {
          title: 'Design and code in one head',
          body: 'I design it and I build it: websites, apps and the backends behind them. Nothing gets lost on the way from one to the other.',
        },
        {
          title: 'AI in the loop',
          body: 'I use AI as an accelerator through the whole cycle: requirements, concepts, design and code.',
        },
        {
          title: 'Small team or big ship',
          body: 'Quick, close collaboration in a small team, or steady long-term work in a large one. I have done plenty of both.',
        },
      ],
    },

    contact: {
      heading: 'Contact',
      lead: 'Got a project, a role or a question? Say hi.',
      channels: { email: 'Email', linkedin: 'LinkedIn', github: 'GitHub' },
    },
  },

  notFound: {
    heading: 'Nothing filed here',
    body: 'There is no page at this address.',
    back: 'Back to the index',
  },

  footer: {
    source: 'Source',
    print: 'Print or save as PDF',
  },
}
