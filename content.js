// Update text, links and featured projects here. Keep the order you want on screen.
// For custom project images, add a slides array of local file paths to the project.
// Example: slides: ["images/home.webp","images/results.webp","images/details.webp"]
const profile = {
  name: 'Roshan Sinha',
  bio: 'Computer science & engineering student building web apps and machine learning tools.',
  photo: 'portrait.webp',
  aboutPhoto: 'about.webp',
  about: [
    'I’m Roshan, a final-year Computer Science and Engineering student at USTM, based in Guwahati.',
    'I’ve built a campus ordering app and trained a model to detect synthetic speech. Away from the keyboard, I play electric guitar.'
  ],
  resume: 'resume.pdf',
  email: 'roshansinha2504@gmail.com',
  github: 'https://github.com/GymC0der',
  linkedin: 'https://www.linkedin.com/in/roshansinha-tech/',
  contact: 'Open to internships and software development roles'
};
// Keep each view caption in the same order as its image.
const projects = [
  {
    title:'Voiceprint', label:'AI audio deepfake detection', paper:'#203127',
    tools:'Python / Wav2Vec2',
    info:'I trained a classifier on ASVspoof 2019 using features from 13 frozen Wav2Vec2 layers. Upload a clip or record five seconds to see whether the model flags it as synthetic.',
    views:['Genuine speech result','Cloned voice flagged as spoof'],
    slides:['images/genuine.webp','images/spoof.webp']
  },
  {
    title:'SmartPay', label:'Smart contract payroll', paper:'#10131d',
    url:'https://smartpayvercel.vercel.app/', action:'Open SmartPay',
    tools:'Solidity / Ethereum / Sepolia',
    info:'I built a payroll contract that checks when workers are due for payment. These screens show simulated balances. The working Sepolia version pays test ETH through MetaMask.',
    views:['Payroll overview · demo data','Worker salaries · demo data'],
    slides:['images/payroll.webp','images/workers.webp']
  },
  {
    title:'Maison Aurelle', label:'Restaurant concept', paper:'#2a2019',
    url:'https://restrowebsite-sooty.vercel.app/', action:'Visit restaurant',
    tools:'Front-end / Responsive design',
    info:'I designed a fine-dining website with a seasonal menu and a reservation form. Guests can browse dishes by course and explore the dining room. The booking flow is a prototype.',
    views:['Restaurant home','Our story','Signature dishes','Dining room','Reservation prototype'],
    slides:['images/aurelle.webp','images/story.webp','images/dishes.webp','images/occasion.webp','images/reserve.webp']
  },
  
  {
    title: "Credora",
    info: "A decentralized university platform with blockchain-based course enrollment and verifiable certificates.",
    tools: "Solidity / Ethereum / Hardhat / IPFS",
    paper: "#161616",
    slides: [
      "images/home.webp",
      "images/verify.webp",
      "images/instructor.webp"
    ],
    views: [
      "University Dashboard",
      "Certificate Verification",
      "Instructor Dashboard"
    ],
    url: "http://credora-drab.vercel.app/",
    action: "Visit website"
  }

  {
    title:'Scribble', label:'Word search game', paper:'#e7f5fd',
    url:'https://roshanscribble.vercel.app/', action:'Play Scribble',
    tools:'JavaScript / HTML / CSS',
    info:'I built a browser word search with 50 themed levels. Each grid hides ten words. Players can ask for a hint and track the words they’ve found as the puzzles get harder.',
    views:['Fresh Fruit · level 1 of 50'],
    slides:['images/scribble.webp']
  },
  {
    title:'NeerNetra', label:'Community water monitoring', paper:'#0c1722', mobileScreens:true,
    tools:'Web / Android / ML',
    info:'At Algorizon, I built and tested features for reporting water quality. Residents can map readings and submit photos for a visual assessment. Officials can review reports by district.',
    views:['Guwahati map','Water sample scan','District dashboard','Report a water source'],
    slides:['images/map.webp','images/scan.webp','images/district.webp','images/report.webp']
  },
  {
    title:'Canteen', label:'Campus ordering system', paper:'#101119',
    tools:'Python / Tkinter / Firestore',
    info:'I built a desktop app for campus meals. Students can pre-order and pay from a wallet. Staff can manage walk-in orders, issue QR receipts and export sales reports.',
    views:['Browse menu','Shopping cart','Student wallet','Admin dashboard','Sales and refunds'],
    slides:['images/menu.webp','images/cart.webp','images/wallet.webp','images/admin.webp','images/sales.webp']
  }
];
