import burgerImg from "./images/BBpng.png";
import tcgImg from "./images/tt.png";
import SSImg from "./images/SS.png";
import lorImg from "./images/LOR.png";
import morecoinImg from "./images/mc.png";
import cqImg from "./images/cq.png";
import sportPic from "./images/ss2.png";
import lkPic from "./images/LK.png";
import keepsafeImg from "./images/kslarge.png";

export const projects = [
  {
    id: 0,
    name: "Keepsafe",
    image: keepsafeImg, // Replace with actual project image
    short: "My First AWS Application, built for users to store bookmarks for their favorite websites securely",
    details: "Keepsake is a serverless bookmark manager that lets users create an account, sign in, and save, edit, delete, search, and organize website links by category. It combines a React frontend hosted on Amazon S3 and CloudFront with Cognito authentication, an API Gateway HTTP API, Node.js Lambda functions, and per-user DynamoDB storage. Route 53 and AWS Certificate Manager provide its custom HTTPS domain, while CodePipeline and CodeBuild automate frontend testing and deployment; CloudWatch and SNS support monitoring.",
    stack: ["AWS", "React", "Node.js", "Lambda", "S3", "DynamoDB", "API Gateway", "Cloudfront", "Cognito"],
    url: "https://bookmarks.awscourse1.click/",
  },
  {
    id: 1,
    name: "TCGTracker",
    image: tcgImg, // Replace with actual project image
    short: "Full-stack Web App for Pokémon TCG collectors to get info on cards and manage collections",
    details: "A full-stack website for Pokémon TCG collectors to get info on cards and manage collections. Features include card sale searching using both eBay and PokemonTCG API, collection management, and user authentication. ",
    stack: ["Typescript", "React", "Node.js", "Express", "Firebase", "CSS", "eBay API", "PokemonTCG API",],
    url: "https://www.tcgtracker.ca/",
  },
  {
    id: 2,
    name: "SportSync",
    image: sportPic, // Replace with actual project image
    short: "SportSync is a free sports hub for live scores, standings, and player stats across the NFL, NBA, NHL, and MLB with daily game predictions that let you pick winners and track your accuracy.",
    details: "SportSync keeps you close to the game across the NFL, NBA, NHL, and MLB, all in one clean, fast app. Follow live scores and game details, browse up-to-date standings, and dive into team and player stats for every league. Sign in to make daily Predictions. Pick the winners of up to three of today's games before kickoff, then watch your results and accuracy build as games wrap up. Available on the web at sportsync.cc, with light and dark themes and a mobile-friendly design.",
    stack: ["AWS", "PostgreSQL", "React", "TailwindCSS","Node.js", "Express", "Firebase", "CSS", "ESPN API",],
    url: "https://www.sportsync.cc/",
  },  
  {
    id: 3,
    name: "The Lantern Keeper",
    image: lkPic, // Replace with actual project image
    short: "Fantasy-themed Chat bot for Dungeons and Dragons players to generate new characters.",
    details: "A fantasy-themed chat bot designed for Dungeons and Dragons players to generate new characters. Features include character attribute creation and rich background storytelling. Users can input character preferences, and the bot will generate a unique, savable character profile complete with attributes, backstory, and potential plot hooks for their D&D campaigns.",
    stack: ["Groq", "NoSQL", "TypeScript", "Vite","Node.js", "Express", "Firebase", "CSS", "LLM",],
    url: "https://lantern-keeper-yqzo.vercel.app/",
  },    
{
    id: 4,
    name: "BurgerBros Restaurant",
    image: burgerImg, // Replace with actual project image
    short: "Full-stack website for a burger restaurant.",
    details: "A full-stack website for a burger restaurant, featuring a dynamic menu, online ordering, and admin dashboard for managing orders and menu items.",
    stack: ["JavaScript", "React", "Node.js", "Express", "Firebase", "CSS"],
    url: 'https://burgerbros-site.vercel.app/',
  },
  {
    id: 5,
    name: "SOLScanner",
    image: SSImg, // Replace with actual project image
    short: "Wallet Lookup and Memecoin Viewer for the Solana Blockchain",
    details: "Simple web app for looking up Solana wallets and viewing memecoins. Features include wallet address input and portfolio display.",
    stack: ["JavaScript", "React", "Node.js", "Express", "RESTful API", "CSS", "Helius API", ],
    url: 'https://sl-frontend-psi.vercel.app/',

  },
  {
    id: 6,
    name: "MoreCoin",
    image: morecoinImg, // Replace with actual project image
    short: "MoreCoin - A Fictional Memecoin Landing Page",
    details: "A fictional memecoin landing page for MoreCoin, featuring a modern design, responsive layout, and sections for features, roadmap, and team.",
    stack: ["JavaScript", "React", "CSS", "Animate On Scroll" ],
    url: 'https://more-coin.vercel.app/', 
  },
  {
    id: 7,
    name: "League of Random",
    image: lorImg, // Replace with actual project image
    short: "Random Champion and Build Generator for League of Legends",
    details: "Simple web app for generating random League of Legends champions and builds. Features include champion selection and build randomization with user input.",
    stack: ["Typescript", "React", "Express", "RESTful API", "CSS", "LOL API", ],
    url: 'https://leagueofrandom-dusky.vercel.app/',
  },
    {
    id: 8,
    name: "Crossing Quizzes",
    image: cqImg, // Replace with actual project image
    short: "Crossing Quizzes - A Quiz App for Animal Crossing Fans",
    details: "A quiz app for Animal Crossing fans, featuring questions about characters, using the Nookipedia API, and a scoring system.",
    stack: ["JavaScript", "React", "CSS", "RESTful API", "Nookipedia API" ],
    url: 'https://ac-quiz.vercel.app/',
    },
  // Add more projects here
];