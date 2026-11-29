export interface FeaturedProject {
  title: string;
  subtitle: string;
  image: string;
  shortText: string;
  challenge: string;
  solution: string;
  results: string;
}

// The 4 featured projects in the homepage portfolio slider.
export const homePortfolio: FeaturedProject[] = [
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
];
