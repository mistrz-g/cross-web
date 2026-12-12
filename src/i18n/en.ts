import type { Content } from './types';

export const en: Content = {
  meta: { ogLocale: 'en_GB' },

  company: {
    name: 'CROSS - Custom Software, Big Data & AI Analytics, System Integration & Modernization',
    shortName: 'Cross',
    description:
      'CROSS and its people create custom software tailored to your needs, analyze Big Data to gain often unexpected and eye-opening insights for your business as well as integrate and modernize your IT systems. All with a pedigree of a stable, family run business since 1988.',
    metaTitle: 'CROSS - Custom Software, Big Data Analytics, System Integration & Modernization',
    phoneDisplay: '+48 (22) 637 52 54',
    phoneLink: '+48226375254',
    email: 'hello@cross.pl',
    domainDisplay: 'www.crossbm.com',
    copyright: 'All rights reserved. Copyright Cross 2020',
    address: { street: 'Al. Jana Pawła II 11/310', postalCode: '00-828', city: 'Warsaw', country: 'Poland' },
    blurb: 'Custom software, Big Data & AI and system integration — a stable, family-run software house since 1988.',
  },

  nav: [
    { key: 'services', title: 'Services', subtitle: 'What we do' },
    { key: 'portfolio', title: 'Portfolio', subtitle: 'What we did' },
    { key: 'about', title: 'About', subtitle: 'Who we are' },
    { key: 'clients', title: 'Clients', subtitle: 'Who chose us' },
    { key: 'contact', title: 'Contact', subtitle: 'Where we are' },
    { key: 'login', title: 'Log in', subtitle: 'Work with us' },
  ],

  ui: {
    skip: 'Skip to content',
    headerTagline: 'Custom software since 1988',
    menuPanelLine1: 'custom',
    menuPanelLine2: 'software',
    phoneLabel: 'phone:',
    emailLabel: 'email:',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    readCaseStudy: 'Read the case study',
    caseStudy: 'Case study',
    challenge: 'Challenge',
    solution: 'Solution',
    results: 'Results',
    seeOurPortfolio: 'see our portfolio',
    moreAboutCross: 'more about Cross',
    getFreeQuote: 'Get free quote',
    openInMaps: 'Open in Google Maps',
    workWithUs: 'Work with us',
    scrollToContent: 'Scroll to content',
    homeAria: 'home',
    footer: { navigate: 'Navigate', contact: 'Contact', offices: 'Offices', privacy: 'Privacy policy' },
  },

  home: {
    hero: {
      line1: 'no limit',
      line2: 'software',
      subhead:
        'Custom software, Big Data & AI, system integration — crafted for utilities, banking and beyond since 1988.',
      cta: 'explore the possibilities',
    },
    custom: {
      kicker: 'What we do',
      title: 'Custom Solutions',
      p1a: 'We at Cross believe that the best products are born out of meaningful relations between clients and vendors. This is why we strive to cooperate with our customers mindfully. Hence our philosophy is: to ',
      understand: 'understand',
      p1mid: ' and to ',
      execute: 'execute',
      p1end: '.',
      p2: 'Using this approach we have successfully delivered hundreds of projects and we are ready to deliver hundreds more. We offer you our expertise and a common journey into:',
      cards: [
        { image: 'custom-software-ico.jpg', title: 'Custom Software', anchor: 'custom-software' },
        { image: 'system-integration-ico.jpg', title: 'Blockchain & Smartcontracts', anchor: 'blockchain' },
        { image: 'big-data-analytics-ico.jpg', title: 'Big Data, AI & Data Science', anchor: 'big-data-analytics' },
        { image: 'robotic-process-automation.png', title: 'Robotic Process Automation', anchor: 'rpa' },
      ],
    },
    quickFacts: {
      kicker: 'By the numbers',
      title: 'Quick Facts',
      items: [
        { image: 'quick_facts_1.jpg', text: '30+ years in business' },
        { image: 'quick_facts_2.jpg', text: '200+ projects completed' },
        { image: 'quick_facts_3.jpg', text: '50+ team members' },
        { image: 'quick_facts_4.jpg', text: '1 500 000+ end users' },
        { image: 'quick_facts_5.jpg', text: 'quality ISO 9001:2008' },
      ],
    },
    portfolio: {
      kicker: 'What we did',
      title: 'Portfolio',
      projects: [
        {
          title: 'CyfrowaSpółka (DigitalCompany)',
          subtitle: 'web platform for digitalisation of firm management [B2B]',
          image: 'portfolio/image-4.jpg',
          shortText:
            'A comprehensive webportal for managing all formal and regulatory issues of a firm in a single place: register of shares, CRBR (Transparency Register on Beneficial Owners), documents, general, supervisory and management board meetings, mass correspondance and more. All with a focus on security, transparency, regulatory-compliance and error-mitigation. Perfect both for individual firms as well as holdings, investement firms and law offices.',
          challenge:
            'Companies need to be organised, manage their documents and processes efficiently and be transparent. They must also focus on business rather than spend long hours on following complicated law. It is easy to miss an update or wrongly fillout a form and consequences of such mistakes can be devastating for a firm. Communicating with officials and meeting the regulatory requirements take also an immense amount of time and eat up ten of thousands of złoty/euros on lawyer fees.',
          solution:
            'While law with its complicated nature is often a doom for firms, it is a perfect fit for software. Automate away tidous, long and error-prone procedures and form-filling and make sure your company is run in a regulatory-safe and transparent manner.',
          results:
            'Using CyfrowaSpolka.pl improves transparency and control over documents, formal requirements and management processses. It also gives you an ability to work in a remote fashion having vital issues under supervision. Thanks to the platform you will also lower your lawyer fees and mitigate the risk of stress connected with regulatory-compliance.',
        },
        {
          title: 'MeGa',
          subtitle: 'complex system for utilities traders and suppliers [B2B|B2C]',
          image: 'portfolio/image-2.jpg',
          shortText:
            "System for companies trading and supplying utilities that require complex and trustworthy tools to run their business. Some of the functionalities of our solution: recording consumption, managing reading's schedules, network's inventory, sale of products and services, billing, debt collection, advanced reporting, integration with external and internal systems.",
          challenge:
            'Energy sector is very competitive and demanding. The main reason being that all competitors sell the same product. Because of that companies need to maintain their competitive edge by utilising the best technology that allows them to offer customers best rates and service.',
          solution:
            "Deploying MeGa allows to overcome the sector's challenges and emerge as a market leader having reliable software compliant with a need of a fast and a scalable solution.",
          results:
            'Our clients have seen a drastic decrease in operational costs of IT systems (MeGa requires less cores, less memory and fewer hardware licences), decreased processing time, increased reliability (minimal downtime) as well as better control over business processes and efficient reporting.',
        },
        {
          title: 'e-Bok',
          subtitle: 'customer support portal [B2B|B2C]',
          image: 'portfolio/image-3.jpg',
          shortText:
            'An advanced web portal that allows customers to manage their accounts, inspect consumption data and invoices using advanced analytic tools, execute quick payments and have an easy access to Customer Service.',
          challenge:
            'One of the leading gas and electricity suppliers on the Polish market has decided to modernize its communication channels in order to improve customer experience. With over 1,5 million active users and a requirement for a constant, reliable and uninterrupted service it was an impactful change to the previous way customer support functioned.',
          solution:
            'Maintenance of telephone call centres serving millions of users is drastically more expensive than web-based solutions. This is why it has been decided that a web portal is needed in order to accomplish given objectives. e-BOK solution by Cross was implemented.',
          results:
            'As a result of Cross e-BOK being deployed all requirements for the new system have been met. This in consequence led to decreased costs of customer support and increased customer satisfaction.',
        },
        {
          title: 'Banking Solutions',
          subtitle: 'EMIR reports and trading platform [B2B]',
          image: 'portfolio/image-1.jpg',
          shortText:
            'Cross has worked with clients in the banking industry for over 20 years. During this time we have implemented a number of critical solutions that are constantly maintained and developed broadening their scope and functionalities. These solutions range from EMIR compliant reporting to complex solutions for trading bonds.',
          challenge:
            'One of the challenges for financial institutions in Poland after economic transformation was a rapidly growing banking market. In order to stay competitive banks had to acquire or develop systems for trading government bonds and treasury securities, among others. One of the later challenges was staying compliant with regulatory legislations such as EMIR.',
          solution:
            "In order to keep the leader's position on Polish financial market our client decided to entrust Cross with implementing a solution for trading bonds and securities as well as a back-office platform with reporting capabilities. The application is in use since 20 years. Building on that success Cross provided also the bank with a solution for derivatives reporting for the purposes of EMIR.",
          results:
            "Fulfilment of market requirements that ensured client's leading role in the sector. Full satisfaction in regards to reliability, performance and security of processes handled by our systems.",
        },
      ],
    },
    clients: {
      kicker: 'Who chose us',
      title: 'Clients',
      items: [
        { image: 'client-1.jpg', name: 'EWE', description: 'Leading provider of gas and energy in Germany' },
        { image: 'client-2.jpg', name: 'PGNiG', description: 'Leading provider of gas and energy in Poland' },
        { image: 'client-3.jpg', name: 'PKO Bank Polski', description: 'Biggest Polish bank' },
        { image: 'client-4.jpg', name: 'Vervis', description: 'Polish provider of energy for big and medium companies' },
        { image: 'client-5.jpg', name: 'Elektrix', description: 'European provider of gas and energy' },
        { image: 'client-6.jpg', name: 'Ministerstwo Finansów', description: 'Polish Ministry of Finance' },
        { image: 'client-7.jpg', name: 'PSG', description: 'Leading distributor of gas in Poland' },
        { image: 'client-8.jpg', name: 'Nestle', description: "The world's largest, most diversified food and beverages company" },
        { image: 'client-9.jpg', name: 'Green', description: 'Polish provider of gas and energy' },
      ],
    },
    contact: {
      kicker: 'Where we are',
      title: 'Contact',
      subtitle: 'Got questions? We have the answers. Get in touch today.',
      hqHeading: 'Headquarters',
      officesHeading: 'Offices',
      offices: [
        { city: 'Warsaw, PL', role: 'Headquarters & delivery' },
        { city: 'Opole, PL', role: 'Engineering' },
        { city: 'Hamburg, DE', role: 'DACH & client services' },
      ],
    },
    mapAlt: 'CROSS headquarters — Al. Jana Pawła II 11, Warsaw',
  },

  about: {
    metaTitle: 'About | CROSS',
    metaDesc: 'Cross Ltd. was established in 1988 — one of the most experienced IT companies in Poland.',
    kicker: 'Who we are',
    title: 'About Us',
    whoHeading: 'Who we are',
    whoBefore:
      'Cross Ltd. was established in 1988. It was founded by a group of enthusiasts - cybernetics, IT and electronics graduates centred around Włodek "Cross" Glinka. The first company headquarters was located in a garage in the Warsaw Mokotów district. Our company history therefore resembles - toutes proportions gardées - the history of development of giants from the Silicon Valley. Nowadays Cross is one of the most experienced IT companies in Poland. We specialize in development and implementation of innovative custom solutions. Our company attracts ',
    whoLink: 'top talent from top IT faculties in the world',
    whoAfter:
      '. This creative and highly experienced team of software engineers has skills across multiple programming languages and technologies. This translates to high performance solutions, which enable our clients to succeed. Our customer-centric focus helps us deliver value while creating and nurturing long-term relationships.',
    whatHeading: 'What we do',
    whatBody:
      'We help our clients turn their ideas and business needs into smart, one-of-a-kind products. We take advantage of cutting-edge technologies and our decades-long expertise to offer a wide range of services from concept and strategy, to design, implementation and support of custom-made solutions. Besides that you should reach out to us should you be in need of technology consulting, data analysis, system integration or QA and testing. We are highly specialized in competitive, technology- and data- driven industries of Utilities and Banking.',
    techTitle: 'Technologies',
    techIntro: 'Some of the technologies we love to apply in order to create solid value for our customers.',
    deliveryTitle: 'Delivery Process',
    deliveryIntro:
      'We work according to industry best practices with great energy and commitment. Whichever approach is needed, we have the skills and the experience to work independently or integrate seamlessly with you project team to incrementally build a magnificent solution.',
    waterfallCaption: 'classic approach Waterfall',
    kanbanCaption: 'Agile approach kanban',
    infographicAlt: 'Why CROSS? — our strengths',
    teamAlt: 'The Cross team',
  },

  services: {
    metaTitle: 'Services | CROSS',
    kicker: 'What we do',
    title: 'Services',
    introPrefix: 'Cross and its people',
    introRest:
      ' create custom software tailored to your needs, analyse Big Data to gain often unexpected and eye-opening insights for your business as well as integrate and modernize your IT systems. All with a pedigree of a stable, family run business since 1988. Tell us your story and we will help you unearth potential and create a product.',
    items: [
      {
        id: 'custom-software',
        title: 'Custom software',
        image: 'services-custom-software.png',
        blocks: [
          {
            heading: 'Desktop development',
            left: 'We have developed custom software for a diverse range of high profile clients across a wide range of sectors (public, private and third) and industry types. We work with industry-leading technology and will re-use a wide range of existing components and services to support the rapid delivery of a custom digital solution.',
            right: "We will work collaboratively with you, from analysis and consultancy, through to the design, development and delivery of your custom software solution. As experts in the delivery of digital services, our skilled consultants understand that no two clients are the same and that's why we typically take an agile approach to meet your specific needs.",
          },
          {
            heading: 'Mobile applications',
            left: 'Mobile devices have already conquered the internet. Social sharing, geo tagging and information search has taken the mobile to a different level altogether. If you have a business that seeks to reach its customers through internet, the mobile users need to be tapped. The most effective way to do it right now is having your own mobile application.',
            right: "We design and develop advanced, intuitive, full-featured and stable Android and iOS mobile applications to enable our clients to capitalize on the opportunities of the Mobile (R)evolution. Here our knowledge of the hardware, drawing on our extensive embedded software development expertise is particularly applicable to helping us eliminate various bottlenecks caused by the mobile devices' physical limitations.",
          },
          {
            heading: 'Web development',
            left: 'We specialize in developing highly engaging web and e-Commerce solutions that will help you dominate the digital marketplace. With our services and expertise in the latest tools, we create great websites, useful web apps and satisfied customers. Our website development professionals recognize the value of solid information architecture design and integrative branding that engages the customer from the first stop at your site.',
            leadIn: 'Our websites stand out because they are:',
            leftBullets: [
              'Secure, scalable and optimized for high performance, anticipating business growth and security challenges',
            ],
            rightBullets: [
              'Mobile-friendly and offer a responsive web design across all browsers and screens',
              'Easy to manage for non-technical users owing to predefined content formatting styles (headings, paragraphs, multimedia and so on) and a smooth navigation between various kinds of digital assets (texts, images, videos and others)',
              'Interactive, media-rich and personalized to make your visitors stay always engaged',
              'Automatically integrated with business systems (CRM, ERP, e-commerce and so on), social media, data analysis tools and mobile apps',
              'Compliant with SEO best practices',
            ],
          },
        ],
      },
      {
        id: 'blockchain',
        title: 'Blockchain & Smartcontracts',
        image: 'services-system-integration.png',
        blocks: [
          {
            left: 'Blockchain technology is one of the most revolutionary innovations developed over the last decade that can streamline processes across many industries on the market, making them faster, more efficient and cost-effective. We can help you define a Blockchain Development strategy, select the appropriate blockchain-based software solutions according to your requirements and budget and deliver a fast and reliable product.',
            right: 'Our team of experts will cooperate with you to integrate the blockchain solutions into your products and services, to make sure you take full advantage of the many benefits this technology can bring to your business. We also provide cost-effective maintenance, support and optimization of your solutions.',
          },
        ],
      },
      {
        id: 'big-data-analytics',
        title: 'Big Data, AI & Data Science',
        image: 'services-big-data-analytics.png',
        blocks: [
          {
            left: 'We can help you define a Big Data strategy and select appropriate technologies and vendors based on your requirements and budget. We also ensure it complements your existing data warehouse / BI investments. Our consultants have a comprehensive view of the many options available and help you evaluate both commercial product vendors and Open Source options. Additionally we have expertise in building a variety of well-performing AI models such as classification, prediction and recommendation systems based on structured and unstructured data.',
            right: 'Our team of experts will cooperate with you to design proof-of-concept prototypes utilizing Big Data technologies and Machine Learning algorithms to take full advantage of information within data. On successful validation of the prototype, we help you to scale and deploy your solution to a production-grade implementation. We also provide cost-effective maintenance, support and optimization of your solutions.',
          },
        ],
      },
      {
        id: 'rpa',
        title: 'Robotic Process Automation',
        image: 'robotic-process-automation-transparent.png',
        blocks: [
          {
            left: 'There are a lot of processes within businesses that are recurring, repetitive and manual e.g. data inputting (invoices, orders), data copying (from one system to another) or spreadsheet calculations. They generate massive costs because they are time-consuming and error-prone. However these processes can be automated using software robots that mimic human workers but are able to perform duties 24/7 without the common mistakes made by people due to stress, hurry or negligence.',
            leadIn: "Some of the 'long-tail' processes, as they are called, that you may want to automate using RPA are presented below:",
            rightBullets: [
              'Banking: credit granting process, KYC/AML processes, customer registration, regulatory compliance reporting, claim settlement',
              'Finance: order processing, inputting and approving invoices, tracking payments, closing billing periods',
              'Customer Service: monitoring tickets, communication management',
              'Logistics: planning and tracking shipments, sending bids, monitoring capacity, billing and debt collection',
              'Human Resources: reporting holiday billing, use of company equipment and benefits, renumeration.',
            ],
          },
        ],
      },
    ],
  },

  portfolio: {
    metaTitle: 'Portfolio | CROSS',
    metaDesc: 'Selected projects delivered by CROSS across utilities, banking and the public sector.',
    kicker: 'What we did',
    title: 'Portfolio',
    subtitle: 'A selection of solutions we have delivered across utilities, banking and the public sector.',
    projects: [
      { title: 'MeGa', image: 'megaz.jpg', shortText: 'complex system for utilities traders and suppliers', subtitle: 'complex system for utilities traders and suppliers [B2B]', fullText: "System for companies trading and supplying utilities that require complex and trustworthy tools to run their business. Some of the functionalities provided by our solution: recording and handling of consumption, managing readings schedules, network's inventory, sale of products and services, invoice generation and processing, debt collection, advanced reporting, integration with external and internal systems." },
      { title: 'e-Bok', image: 'ebok.jpg', shortText: 'customer support portal', subtitle: 'customer support portal [B2B]', fullText: 'A full fletched web portal that allows customers to manage their accounts, inspect consumption data and invoices using advanced analytic tools, execute quick payments and have an easy access to Customer Service.' },
      { title: 'MeVi', image: 'mevi.jpg', shortText: 'Payment & debt collection & eviction', subtitle: 'Payment & debt collection & eviction [B2B]', fullText: 'MeVi is a comprehensive system for payments and debts collection. Building on our experiences from gas industry where we have already implemented such systems we decided to develop the module further into a separate application.' },
      { title: 'e-ZUD', image: 'ezud.jpg', shortText: 'portal for business partners', subtitle: 'portal for business partners [B2B]', fullText: "A web portal that facilitates communication between gas distribution companies and independent gas sellers. Data is processed according to EDIFACT standard. It's scope includes:", bullets: ['gas start/gas stop requests,', 'readings data,', "information on receiver's status."] },
      { title: 'BIK', image: 'bik.jpg', shortText: 'web service to Polish National Debt Registry', subtitle: 'web service to Polish National Debt Registry [B2B]', fullText: 'Interface that sends data about debtors and reasons for becoming a debtor to Polish National Debt Registry. It allows for active management of companies debtors from within MeGa with no need to log in to external BIK systems. The interface facilitates also performing credibility checks on new clients.' },
      { title: 'SAP ASE Migration', image: 'ase.jpg', shortText: 'SAP ASE databases consolidation with a functional division of the system', subtitle: 'SAP ASE databases consolidation with a functional division of the system [B2B]', fullText: 'In order to be compliant with a EU directive our client had to divide its operations into two distinct companies. Cross has consolidated 8 separate instances of SAP ASE database into one centralized entity and migrated the data which encompassed over 1.5 million users with all of their records on readings, history, technical data and documents (commercial, finance and accounting, debt collection information).' },
      { title: 'IBM Websphere', image: 'ibm.jpg', shortText: 'IBM Websphere MQ Adapter Integration', subtitle: 'IBM Websphere MQ Adapter Integration [B2B]', fullText: 'Java application for communication with corporate bus (ESB) based on IBM WebSphere MQ server. It is used for data exchange between MeGa and other systems with which MeGa cooperates such as SAP, SCADA, inventory management systems and other instances of MeGa. It processes vast amounts of current data on the go or works according to predefined schedules. It serves as a hub by addressing data to appropriate recipients.' },
      { title: 'KRD', image: 'krd.jpg', shortText: 'web service to Polish National Debt Registry', subtitle: 'web service to Polish National Debt Registry [B2B]', fullText: 'Interface that sends data about debtors and reasons for becoming a debtor to Polish National Debt Registry. It allows for active management of companies debtors from within MeGa with no need to log in to external KRD systems. The interface facilitates also performing credibility checks on new clients.' },
      { title: 'JPK', image: 'jpk.jpg', shortText: 'web service to Polish Ministry of Finance', subtitle: 'web service to Polish Ministry of Finance [B2GOV]', fullText: 'Homogeneous Control File is a way of providing Polish Ministry of Finance with data for tax control purposes using their webservice. The aim of implementing JPK is improvement on the current control process. It is based on guidelines provided by OECD. So far similar regulations have been implemented in Austria Luxembourg, Portugal and Czech Republic.' },
      { title: 'Inkasent', image: 'inkasent.jpg', shortText: 'mobile application for payments collector', subtitle: 'mobile application for payments collector [B2B]', fullText: 'Mobile application for collectors on the ground that facilitates taking readings from consumption-measuring devices. It features synchronisation with distribution servers that allows for active management of tasks and routes including algorithmic route-optimisation.' },
      { title: 'SAP IQ reports', image: 'iq-reports.jpg', shortText: 'replication of transaction data to SAP IQ along with reporting', subtitle: 'replication of transaction data to SAP IQ along with reporting [B2B]', fullText: 'Reports of arbitrary degree of complexity are generated by leveraging the computational capabilities of SAP IQ BI server. Source data is provided 24/7 from transactional system and can be transformed accordingly to predefined needs. Reports can be generated manually by a user or its creation is automatically triggered by a background process. SAP IQ allows also for executing ad hoc queries and synchronisation of results with transactional source database.' },
      { title: 'Invoice Archive', image: 'invoice-archive.jpg', shortText: 'archive of invoices with mechanism of storing and fetching data', subtitle: 'archive of invoices with mechanism of storing and fetching data [B2B]', fullText: 'Archivisation application that transfers settled invoiced out of transactional database and into storage database for decreasing the size of the first one. It allows for accessing data in read-only mode. restoring data for a specific client and performing data analysis on legacy invoices.' },
      { title: 'e-Court interface', image: 'ecourt.jpg', shortText: 'web service to the Polish Court debt collecting system', subtitle: 'web service to the Polish Court debt collecting system [B2GOV]', fullText: 'Interface relaying debt collection information to e-Court allowing for starting a legal case against a debtor. Its biggest advantage is the functionality to transfer en mase data on a number of debtors together.' },
      { title: 'EMIR reporting', image: 'emir.jpg', shortText: 'EMIR compliant reports exchange platform', subtitle: 'EMIR compliant reports exchange platform [B2B]', fullText: 'Cross has developed and deployed a modern application based on eCross system that allows for sending, status monitoring, edition and archivisation of reports. Application is also fully integrated with internal systems responsible for creating the reports based on source data from transactional systems.' },
      { title: 'Bonds and securities', image: 'bonds.jpg', shortText: 'System for trading bonds and securities', subtitle: 'System for trading bonds and securities [B2B]', fullText: 'Our company has been entrusted with creating a complex system for trading, performing back-office activities and reporting on government bonds and treasury securities. Since its birth the application has been constantly developed by adding new features and increasing its scope.' },
      { title: 'AI-powered sentiment analysis', image: 'sentiment.jpg', shortText: 'System for customer relations and brand management', subtitle: 'System for customer relations and brand management [B2B]', fullText: 'We have developed a system that tracks and analyses customer opinions on brands and products. The solution is powered by state-of-the-art AI algorithms and Big Data solutions. This technology has been also utilised in our cryptocurrency trading bot.' },
      { title: 'AI-powered cryptocurrency trading', image: 'crypto-bot.jpg', shortText: 'An automated trading tool for speculation on cryptocurrency assets', subtitle: 'An automated trading tool for speculation on cryptocurrency assets [B2B]', fullText: 'Cryptocurrencies emerge as a new asset class. Given their very high volatility and long-term appreciation potential they are an asset worth considering trading. We have created a bot that predicts cryptocurrency prices taking into account both their fundamentals and technicals as well as market sentiment. The bot takes also advantage of hedging opportunities between exchanges. We utilise supervised and reinforcement learning AI algorithms.' },
      { title: 'CyfrowaSpółka (DigitalCompany)', image: 'registry-of-shares.jpg', shortText: 'web platform for digitalisation of firm management', subtitle: 'web platform for digitalisation of firm management [B2B]', fullText: 'A comprehensive webportal (CyfrowaSpolka.pl) for managing all formal and regulatory issues of a firm in a single place: register of shares, CRBR (Transparency Register on Beneficial Owners), documents, general, supervisory and management board meetings, mass correspondance and more. All with a focus on security, transparency, regulatory-compliance and error-mitigation. Perfect both for individual firms as well as holdings, investement firms and law offices.' },
    ],
  },

  privacy: {
    metaTitle: 'Privacy policy | CROSS',
    metaDesc: 'CROSS privacy policy.',
    kicker: 'Legal',
    title: 'Privacy policy',
    lastUpdated: 'Last updated: January 2026',
    blocks: [
      { heading: 'Information Collection and Use', body: 'For a better experience while using our Service, we may require you to provide us with certain personally identifiable information, including but not limited to your name, phone number, and postal address. The information that we collect will be used to contact or identify you.' },
      { heading: 'Log Data', body: 'We want to inform you that whenever you visit our Service, we collect information that your browser sends to us that is called Log Data. This Log Data may include information such as your computer\'s Internet Protocol ("IP") address, browser version, pages of our Service that you visit, the time and date of your visit, the time spent on those pages, and other statistics.' },
      { heading: 'Cookies', body: 'Cookies are files with small amount of data that is commonly used an anonymous unique identifier. These are sent to your browser from the website that you visit and are stored on your computer\'s hard drive. Our website uses these "cookies" to collection information and to improve our Service. You have the option to either accept or refuse these cookies, and know when a cookie is being sent to your computer. If you choose to refuse our cookies, you may not be able to use some portions of our Service.' },
      { heading: 'Service Providers', body: 'We may employ third-party companies and individuals due to the following reasons:', bullets: ['To facilitate our Service;', 'To provide the Service on our behalf;', 'To perform Service-related services; or', 'To assist us in analyzing how our Service is used.'], after: 'We want to inform our Service users that these third parties have access to your Personal Information. The reason is to perform the tasks assigned to them on our behalf. However, they are obligated not to disclose or use the information for any other purpose.' },
      { heading: 'Security', body: 'We value your trust in providing us your Personal Information, thus we are striving to use commercially acceptable means of protecting it. But remember that no method of transmission over the internet, or method of electronic storage is 100% secure and reliable, and we cannot guarantee its absolute security.' },
      { heading: 'Links to Other Sites', body: 'Our Service may contain links to other sites. If you click on a third-party link, you will be directed to that site. Note that these external sites are not operated by us. Therefore, we strongly advise you to review the Privacy Policy of these websites. We have no control over, and assume no responsibility for the content, privacy policies, or practices of any third-party sites or services.' },
      { heading: "Children's Privacy", body: 'Our Services do not address anyone under the age of 13. We do not knowingly collect personal identifiable information from children under 13. In the case we discover that a child under 13 has provided us with personal information, we immediately delete this from our servers. If you are a parent or guardian and you are aware that your child has provided us with personal information, please contact us so that we will be able to do necessary actions.' },
      { heading: 'Changes to This Privacy Policy', body: 'We may update our Privacy Policy from time to time. Thus, we advise you to review this page periodically for any changes. We will notify you of any changes by posting the new Privacy Policy on this page. These changes are effective immediately, after they are posted on this page.' },
      { heading: 'Contact Us', body: 'If you have any questions or suggestions about our Privacy Policy, do not hesitate to contact us.' },
    ],
  },

  login: {
    metaTitle: 'Log in | CROSS',
    metaDesc: 'Client area log in.',
    kicker: 'Work with us',
    title: 'Log in',
    error: 'Wrong credentials. Please contact the admin.',
    loginLabel: 'Login',
    passwordLabel: 'Password',
    submit: 'Log in',
    panelKicker: 'Client area',
    panelHeading: 'Welcome back to your Cross workspace.',
    helpIntro: 'Should you need help logging in please contact us at:',
  },

  notFound: {
    metaTitle: 'Page not found | CROSS',
    title: 'Page not found',
    message: "The page you're looking for doesn't exist or has moved.",
    cta: 'Back to homepage',
  },
};
