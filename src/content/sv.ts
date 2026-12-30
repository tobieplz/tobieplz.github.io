import type { Content } from './schema'
import { hidden, text } from './text'

export const content: Content = {
  locale: 'sv',
  title: 'Senior Product Engineer',
  tagline: 'Fullstack, design & AI',

  meta: {
    index: {
      title: 'Tobias Sjösten · Senior Product Engineer',
      description:
        'Senior product engineer med över 13 års erfarenhet av fullstackutveckling, design och AI. Utvalda uppdrag, kunder och erfarenhet.',
    },
    notFound: {
      title: 'Sidan finns inte · Tobias Sjösten',
      description: 'Det finns ingen sida på den här adressen.',
    },
  },

  nav: {
    skip: 'Hoppa till innehållet',
    language: 'Språk',
    invert: 'Invertera färgerna',
  },

  vault: {
    client: 'Kund',
    hiddenName: (label) => `${label}, namnet är dolt. Tryck för att ange lösenfrasen.`,
    passphrase: 'Lösenfras',
    withheld: (count) => `${count} namn dolda`,
    hint: 'Har du lösenfrasen? Tryck på ett dolt namn.',
    entering: 'Skriv lösenfrasen. Enter för att testa, Esc för att avbryta.',
    checking: 'Härleder nyckel',
    denied: 'Nekad. Det där är inte lösenfrasen.',
    unavailable: 'Upplåsning kräver en säker anslutning (https).',
    declassified: (count) => `Avhemligat. ${count} namn synliga.`,
    lock: 'Lås',
  },

  index: {
    lead: text`Jag bygger webbplatser och appar, från frontend till backend, och oftast designar jag dem också. Efter 13+\u00a0år har jag hunnit vara utvecklaren, designern och under en period utvecklingsansvarig, åt startups, byråer och några riktigt stora organisationer.`,

    about: {
      heading: 'Om mig',
      portraitAlt: 'Porträtt av Tobias Sjösten',
      facts: [
        { label: 'Roll', value: 'Senior Product Engineer' },
        { label: 'Sedan', value: '2013' },
        { label: 'Fokus', value: 'Fullstack, design, AI' },
        { label: 'Kunder', value: 'Över 20, från startups till stora organisationer' },
        { label: 'Språk', value: 'Svenska, engelska' },
      ],
      bio: [
        text`Hej, jag heter Tobias. Jag började 2013 med iOS-appar och webbplatser, gled över i design engineering, ledde utvecklingen av en fintechprodukt och har de senaste åren varit seniorkonsult. På vägen har jag jobbat i hela stacken, från Vue och React till appar, API:er och backend, och ungefär lika mycket i Figma som i editorn.`,
        text`Jag gillar att vara tidigt ute med nya verktyg. På sistone betyder det AI, som numera är en del av allt jag gör: att lista ut vad som ska byggas, skissa och designa det, skriva koden och testa den.`,
        text`Rollen som passar mig bäst är tech lead. Jag har lett utvecklingen av en produkt och tagit en plattform från arkitektur till produktion på egen hand, och jag kan visa ett team hur man får nytta av AI utan att tumma på kvaliteten.`,
        text`Uppdragen finns här nedanför. De flesta kundnamnen är dolda eftersom kunder uppskattar diskretion. Har du fått en lösenfras av mig, tryck på ett dolt namn och skriv in den.`,
      ],
    },

    columns: {
      number: 'Nr',
      years: 'År',
      client: 'Kund',
      role: 'Roll',
      stack: 'Teknik',
      sector: 'Bransch',
      project: 'Projekt',
      employer: 'Arbetsgivare',
      school: 'Skola',
      programme: 'Program',
      principle: 'Princip',
      practice: 'I praktiken',
      channel: 'Kanal',
      address: 'Adress',
    },

    work: {
      heading: 'Utvalda uppdrag',
      details: (label) => `Detaljer om ${label}`,
      projects: [
        {
          client: 'c01',
          years: '2025–nu',
          sector: 'Hälsa & friskvård',
          role: 'Designer, fullstack- & apputvecklare',
          stack: ['PHP 8', 'WordPress', 'WooCommerce', 'React Native'],
          story: [
            text`Ett enmansprojekt åt ${hidden('c01')} som började 2025 och fortfarande pågår: en medlemsplattform för träning online, med webbplats och app för iOS och Android. Jag gör allt, från arkitektur och design till test och driftsättning. Den gick i produktion i november 2026.`,
            text`Kärnan är ett WordPress-plugin som jag skrivit från grunden i modern PHP 8, med närmare 40 databastabeller, 67 versionsstyrda migreringar och ett REST API med över 100 endpoints som både webbplatsen och appen bygger på. Det driver träningsprogram och kurser, en formulärbyggare, ett videoarkiv, livesändningar med chatt och pushnotiser. WooCommerce och Stripe sköter kassa, medlemskap och prenumerationer.`,
            text`Appen är React Native med Expo och TypeScript: video, offlinenedladdning, Chromecast och over-the-air-uppdateringar. Drygt 4\u00a0000 PHPUnit-tester körs i GitLab CI, och jag flyttade innehåll och medlemsdata från den gamla lösningen med egna WP-CLI-kommandon. AI har varit acceleratorn hela vägen (Claude Code), från krav och arkitektur till kod, tester och QA.`,
          ],
        },
        {
          client: 'c02',
          years: '2026',
          sector: 'Hälsa & friskvård',
          role: 'Designer & fullstackutvecklare',
          stack: ['SvelteKit', 'TypeScript', 'Cloudflare Workers', 'D1'],
          story: [
            text`En webbapp åt ${hidden('c02')}, en instruktör med egen verksamhet vars klientarbete gick via mejlade PDF:er, Google Forms och bifogade foton. Nu finns en publik webbplats med självbokning, en mobilanpassad app för klienternas dagliga övningar, och en admin för att bygga program och jämföra foton sida vid sida. Den kostar ungefär fem dollar i månaden att driva.`,
            text`Det är SvelteKit, serverrenderat på Cloudflare Workers, med databas och filer låsta till EU eftersom det handlar om hälsodata: uttryckligt samtycke, radering på begäran och ingen spårning från tredje part. Klienterna loggar in med engångskoder, instruktören med en passkey, och foton rensas på metadata i webbläsaren innan de laddas upp. 325 enhetstester och 90 end-to-end-tester körs vid varje push, och gränssnittet är byggt för WCAG 2.2 AA.`,
          ],
        },
        {
          client: 'c03',
          years: '2025',
          sector: 'Heminredning',
          role: 'Frontendutvecklare',
          stack: ['Magento 2', 'PHP', 'JavaScript', 'Docker'],
          story: [
            text`Analys och vidareutveckling av e-handeln hos ${hidden('c03')}, byggd på Magento 2 med en .NET-tjänst vid sidan av som pratar med affärssystemet. Jag satte upp utvecklingsmiljön med Docker och Ansible och gick igenom butikens moduler, PHP-mallar, JavaScript och stilmallar.`,
            text`Ur det kom en prioriterad åtgärdsplan för prestanda och stabilitet: produktvisualiseringen, hur skript, typsnitt och tredjepartsbibliotek laddas, och botskydd för sökfunktionen. Sedan gjorde jag de första åtgärderna i butikens PHTML-mallar.`,
          ],
        },
        {
          client: 'c04',
          years: '2026',
          sector: 'E-handel',
          role: 'AI-engineer & frontendutvecklare',
          stack: ['Vue 3', 'TypeScript', 'Pinia', 'Shopify'],
          story: [
            text`Designade och byggde hela webbplattformen åt ${hidden('c04')}, från den första visuella riktningen till färdig lösning för desktop och mobil.`,
            text`Frontenden är Vue 3 och TypeScript: responsiva vyer, animationer, flera språk och ordentlig SEO med metadata och strukturerad data. Bakom den ligger en headless Shopify-lösning med produktlistor, produktsidor, variantval, kundvagn och kassa, plus ett bokningsflöde via en extern formulärtjänst.`,
          ],
        },
        {
          client: 'c05',
          years: '2024–2025',
          sector: 'Mat & dryck',
          role: 'AI-engineer & frontendutvecklare',
          stack: ['React', 'TypeScript', 'Next.js'],
          story: [
            text`Frontend i nästa version av det interna systemet hos ${hidden('c05')}, det som personalen använder för att hålla koll på maskinerna ute hos kund. Mest handlade det om att göra det responsivt och trevligt att använda, med en hel del datahantering och grafer. De mindre designbesluten tog jag längs vägen.`,
            text`Det var också här jag på allvar började använda AI, för att bygga och förbättra grafer och visualiseringar.`,
          ],
        },
        {
          client: 'c06',
          years: '2024–2026',
          sector: 'Vård',
          role: 'AI-engineer & frontendutvecklare',
          stack: ['WordPress', 'React'],
          story: [
            text`Löpande frontendarbete på webbplatserna och de digitala tjänsterna hos ${hidden('c06')}: WordPress med React-komponenter ovanpå, trimmat för snabbhet, små skärmar och en bra upplevelse.`,
            text`Temaanpassningar, plus integrationer mot WordPress REST API så att innehållet hålls dynamiskt och redaktörernas vardag enkel.`,
          ],
        },
        {
          client: 'c07',
          years: '2023–2025',
          sector: 'Offentlig sektor',
          role: 'Frontendutvecklare',
          stack: ['WordPress', 'WooCommerce', 'Python'],
          story: [
            text`Förvaltade och vidareutvecklade webbkatalogen hos ${hidden('c07')}, en e-handel som skolor och kommuner beställer från. Frontend i WordPress och WooCommerce, med temaanpassningar, REST API-integrationer och mycket produktdata. Jag gick också in i den äldre koden för att få upp farten.`,
            text`Vid sidan av byggde jag vidare på Python-skripten som importerar Excel- och CSV-filer till WooCommerce, och skrev nya för att hämta, konvertera och kvalitetssäkra produktdata.`,
          ],
        },
        {
          client: 'c08',
          years: '2023–2024',
          sector: 'Branschorganisation',
          role: 'Frontendutvecklare',
          stack: ['Optimizely'],
          story: [
            text`Frontendutvecklare i bygget av nya ${hidden('c08', 'site')}, i Optimizely CMS, med stort fokus på tillgänglighet (WCAG) och användarvänlighet.`,
          ],
        },
        {
          client: { name: 'Skicka Direkt / PostNord' },
          years: '2021–2023',
          sector: 'Logistik',
          role: 'Frontendutvecklare & designer',
          stack: ['Vue', 'Figma'],
          story: [
            text`Designer och frontendutvecklare för alla företagstjänster hos Skicka Direkt. Vue i frontenden, responsiv design och flöden anpassade för både desktop och mobil.`,
          ],
        },
        {
          client: 'c10',
          years: '2019–2021',
          sector: 'Insurtech',
          role: 'Utvecklingsansvarig & frontendutvecklare',
          stack: ['Vue', 'Figma'],
          story: [
            text`Utvecklingsansvarig och frontendutvecklare på ${hidden('c10', 'short')}, en digital kreditförsäkring för små och medelstora företag. Jag drev produkten framåt tillsammans med produkt och design.`,
            text`Jag byggde webbappen, med inloggning och signering via BankID, och ett API som levererar kreditförsäkring per faktura, där försäkrings-PDF:erna signeras via Scrive. Jag skrev också API- och utvecklardokumentationen i ReadMe, med en livedemo.`,
            text`Runt det: utvärdering och förvaltning av tredjepartsintegrationer (valutadata, regionala betalmetoder, KYC, bolagsdata, e-signering), rådgivning i innovationsprojekt i koncernen, och samarbete med juridik och compliance kring EU-anpassade avtal och försäkringsvillkor.`,
          ],
        },
      ],
    },

    clients: {
      heading: 'Fler kunder',
      more: (count) => `${count} kunder till`,
      engagements: [
        { client: { name: 'StoEr' }, sector: 'Fintech', work: 'Lånesystem för banker' },
        { client: 'c12', sector: 'Handel', work: 'Webbplats' },
        { client: 'c13', sector: 'Spel', work: 'Webbplats' },
        { client: { name: 'Deloitte' }, sector: 'Konsult', work: 'Webbplats' },
        { client: 'c15', sector: 'Försäkring', work: 'Chattbot' },
        { client: { name: 'Mobiento' }, sector: 'Byrå', work: 'Webbplats' },
        { client: 'c17', sector: 'Industri', work: 'iOS-app' },
        { client: 'c18', sector: 'Försäkring', work: 'Säljverktyg online' },
        { client: 'c19', sector: 'Bygg', work: 'Digitala tjänster' },
        { client: 'c20', sector: 'Ideell sektor', work: 'Webbplats' },
        { client: 'c21', sector: 'Handel', work: 'iOS-app' },
        { client: 'c22', sector: 'Media', work: 'Digitalt system' },
        { client: 'c23', sector: 'Industri', work: 'iOS-app' },
      ],
    },

    experience: {
      heading: 'Erfarenhet',
      jobs: [
        {
          employer: 'Esatto',
          years: '2023–nu',
          title: 'AI-engineer & senior fullstackutvecklare',
        },
        {
          employer: 'PostNord',
          years: '2021–2023',
          title: 'Senior frontendutvecklare & design engineer',
        },
        { employer: 'Utvecklarbolaget', years: '2019–2021', title: 'Senior frontendutvecklare' },
        { employer: 'StoEr', years: '2018–2019', title: 'Design engineer' },
        {
          employer: 'Mobiento / Deloitte Digital',
          years: '2015–2018',
          title: 'iOS- & webbutvecklare',
        },
        { employer: 'HiQ', years: '2013–2015', title: 'iOS- & webbutvecklare' },
      ],
    },

    education: {
      heading: 'Utbildning',
      courses: [
        {
          years: '2012–2014',
          school: 'YHC3L',
          programme: 'Yrkeshögskoleutbildning i iOS- och webbutveckling',
        },
      ],
    },

    approach: {
      heading: 'Så jobbar jag',
      principles: [
        {
          title: 'Design och kod i samma huvud',
          body: 'Jag både designar och bygger: webbplatser, appar och backenden bakom dem. Inget tappas bort på vägen däremellan.',
        },
        {
          title: 'AI med i loopen',
          body: 'Jag använder AI som en accelerator genom hela cykeln: krav, koncept, design och kod.',
        },
        {
          title: 'Litet team eller stort skepp',
          body: 'Snabbt och nära samarbete i ett litet team, eller långsiktigt arbete i ett stort. Jag har gjort mycket av båda.',
        },
      ],
    },

    contact: {
      heading: 'Kontakt',
      lead: 'Har du ett projekt, en roll eller en fråga? Hör av dig.',
      channels: { email: 'E-post', linkedin: 'LinkedIn', github: 'GitHub' },
    },
  },

  notFound: {
    heading: 'Inget arkiverat här',
    body: 'Det finns ingen sida på den här adressen.',
    back: 'Tillbaka till index',
  },

  footer: {
    source: 'Källkod',
    print: 'Skriv ut eller spara som PDF',
  },
}
