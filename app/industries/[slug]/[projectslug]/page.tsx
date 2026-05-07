"use client";

import React from "react";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import BreadcrumbWrapper from "@/components/BreadcrumbWrapper";

type TextContent = {
  type: "text";
  text?: string;
  heading?: string;
  subheading?: string;
  imgdesc?: string;
};

type ImageContent = {
  type: "image";
  img: string;
};

type ContentItem = TextContent | ImageContent;

interface Project {
  num: string;
  slug: string;
  aliases?: string[];
  title: string;
  img: string;
  content: ContentItem[];
}

interface IndustryPage {
  slug: string;
  title: string;
  projects: Project[];
}

const pageData: IndustryPage[] = [
  {
    slug: "metaverse-gaming",
    title: "Metaverse and Gaming",
    projects: [
      {
        num: "01",
        slug: "digital-twin-dubai",
        aliases: ["digital-twin-of-dubai"],
        title: "Digital Twin of Dubai",
        img: "/assets/images/project/dubai-dt.jpg",
        content: [
          { type: "text", text: "BzAnalytics has accomplished an incredible feat in digital technology by creating a virtual replica of Dubai, known as the Digital Twin of Dubai. BzAnalytics has transformed how users explore and learn about the iconic city by leveraging cutting-edge technology and innovative ideas. Let's delve deeper into the project and see how BzAnalytics turned data into immersive experiences." },
          { type: "text", subheading: "Objective: Replicating the Real-World Dubai", text: "The Dubai Government desired a virtual environment to simulate real-world Dubai for immersive exploration and interaction. BzAnalytics accepted the challenge and created the Digital Twin of Dubai to provide users with an authentic and visually stunning experience." },
          { type: "text", subheading: "Realistic Representation of Dubai", text: "BzAnalytics has meticulously recreated Dubai's iconic landmarks, infrastructure, and cityscape in virtual reality. Users can explore the city in detail and learn about Dubai's rich culture and heritage. The realistic representation was achieved through advanced technologies, which made the virtual environment nearly identical to the real-world city." },
          { type: "text", subheading: "Interactive Elements with the Monoverse and Decentraland", text: "BzAnalytics used the capabilities of Monoverse and Decentraland to incorporate interactive elements into Dubai's Digital Twin. Users can learn about the city by taking virtual tours, accessing historical information, and integrating real-time data. The interactive elements provide users a complete experience while making the virtual environment more engaging and informative." },
          { type: "text", subheading: "Community Engagement", text: "BzAnalytics has created a thriving virtual community within the Digital Twin of Dubai. Users can interact, socialize, and collaborate to improve their knowledge of the city. The platform enables virtual events, conferences, and exhibitions, increasing user engagement and knowledge sharing." },
          { type: "text", imgdesc: "Discover BzAnalytics' groundbreaking achievement with the Digital Twin of Dubai. Immerse yourself in an unparalleled digital experience in which data is brought to life most realistically. With interactive elements and community engagement, the project has already established a new standard for virtual environments. This innovative project has created limitless possibilities for technological advancement and paved the way for future digital transformation. Join us on this incredible journey to discover the limitless potential of data and technology!" },
        ],
      },
      {
        num: "02",
        slug: "bznftmart-decentralized-nft-marketplace",
        aliases: ["bznftmart"],
        title: "BzNFTMart",
        img: "/assets/images/project/bzmart-dt.jpg",
        content: [
          { type: "text", text: "The introduction of blockchain technology has dramatically impacted the gaming industry. BzNFTMart is a new decentralized marketplace that intends to capitalize on this trend by providing a secure and user-friendly platform for gamers, developers, and collectors to exchange non-fungible tokens (NFTs) associated with their favourite games. Here, we look into the technical architecture of BzNFTMart, highlighting its essential features and benefits." },
          { type: "text", subheading: "1.BzNFTMart Architecture", text: "BzNFTMart is built with Next.js, Solidity, and Node.js, three powerful technologies that work together to create a reliable, scalable, and secure platform. Let's take a closer look at each of these technologies." },
          { type: "image", img: "/assets/images/project/protfoliodetails/bzmart/bzmart1.png" },
          { type: "text", text: "1.1 Front-end Development with Next.js: Next.js, a React framework, is used for the front-end development of BzNFTMart. It provides server-side rendering, static site generation, and seamless client-side navigation, resulting in quick and dynamic user experiences. The Next.js design allows for seamless connectivity with the back-end and real-time updates to NFT listings, bids, and transactions.\n\n1.2 Smart Contract Development with Solidity: Solidity, the programming language for Ethereum-based smart contracts, is crucial to the BzNFTMart ecosystem. Smart contracts specify the behaviour and logic of NFTs, such as ownership, transfers, and royalties. Solidity enables secure and transparent transactions, promoting confidence and immutability in the marketplace." },
          { type: "image", img: "/assets/images/project/protfoliodetails/bzmart/bzmart2.png" },
          { type: "text", text: "1.3 Back-end Development with Node.js: BzNFTMart's back-end work will be done using Node.js. It offers a scalable and efficient server-side environment for user authentication, API integrations, database interfaces, and transaction processing. Node.js' event-driven architecture enables excellent performance and real-time changes, resulting in seamless user experiences." },
          { type: "text", subheading: "2. Key Features of BzNFTMart", text: "BzNFTMart offers several key features, making it a unique and valuable platform for gamers, developers, and collectors." },
          { type: "image", img: "/assets/images/project/protfoliodetails/bzmart/bzmart3.png" },
          { type: "text", text: "2.1 User-Friendly Interface: BzNFTMart provides a simple and user-friendly interface that allows gamers and collectors to effortlessly navigate the marketplace, examine NFTs, and make deals. The Next.js framework offers a responsive and engaging user experience across multiple devices.\n\n2.2 Secure Transactions: BzNFTMart ensures secure transactions by utilizing Solidity and blockchain technologies. Smart contracts make NFT ownership transfers clear, irreversible, and tamper-proof, reducing the danger of fraud and offering a trustworthy platform for users." },
          { type: "image", img: "/assets/images/project/protfoliodetails/bzmart/bzmart4.png" },
          { type: "text", text: "2.3 Instant Bidding and Trading: BzNFTMart enables real-time bidding and trading of NFTs, allowing users to make new offers or accept current ones. Node.js enables rapid communication between users and the marketplace, resulting in quick updates and seamless transactions.\n\n2.4 Community Features: BzNFTMart understands the value of community participation and provides tools such as user profiles, social sharing, and comments. Users can communicate with one another, discuss NFTs, and develop a thriving community on the site." },
          { type: "image", img: "/assets/images/project/protfoliodetails/bzmart/bzmart5.png" },
          { type: "text", subheading: "3. Benefits of BzNFTMart", text: "BzNFTMart brings several benefits to the gaming community, including:\n\n3.1 Empowering Game Developers: BzNFTMart empowers game developers by providing a platform to monetize their creations by selling NFTs. It opens new revenue streams and incentivizes the development of unique and engaging gaming experiences.\n\n3.2 Enriching Gaming Experience: By integrating NFTs into gaming, BzNFTMart enhances the player experience by allowing users to own, trade, and showcase in-game assets. This ownership fosters a sense of rarity, exclusivity, and personalization, enriching the overall gaming experience.\n\n3.3 Promoting Decentralization: BzNFTMart embraces the decentralized nature of blockchain technology, removing intermediaries and creating a peer-to-peer marketplace. It empowers gamers, creators, and collectors by giving them direct control over their assets and transactions." },
          { type: "image", img: "/assets/images/project/protfoliodetails/bzmart/bzmart6.png" },
          { type: "text", imgdesc: "Take the plunge into the world of decentralized gaming today! Connect with us to become a valued member of BzNFTMart and access a secure and easy-to-use platform that brings together gamers, developers, and collectors in an immersive and lucrative ecosystem. With Next.js, Solidity, and Node.js powering our platform, you can count on a seamless and efficient experience. Don't hesitate - reach out to us now and be a part of the groundbreaking BzNFTMart platform that is changing the game for the NFT marketplace." },
        ],
      },
      {
        num: "03",
        slug: "learning-with-minecraft",
        aliases: ["minecraft-game"],
        title: "Minecraft Game",
        img: "/assets/images/project/minecraft-dt.jpg",
        content: [
          { type: "text", heading: "The Future of Learning with Minecraft", text: "Minecraft is a popular sandbox game where players can explore a blocky, procedurally generated 3D world and build anything imaginable. With no set goals or objectives, players can build, mine, craft, and explore at their leisure. Since its release in 2009, the Minecraft game has gained a massive following, and its open-ended nature has allowed for limitless possibilities and creativity." },
          { type: "text", text: "BzAnalytics recognizes Minecraft's potential as a learning and development tool. Our company specializes in using the game to teach a wide range of skills, including coding and programming, as well as teamwork and problem-solving. We believe Minecraft is more than just a game; it is a platform for promoting learning and growth." },
          { type: "text", subheading: "Objective: Gamify the Minecraft Experience for Education", text: "The client, an educational institution, wanted to gamify the Minecraft experience. Minecraft in education is to encourage interactive and educational gameplay. BzAnalytics delivered by our data science and technology expertise with the popular Minecraft universe to create a unique gaming experience that appeals to players and demonstrates their adaptability across multiple platforms." },
          { type: "text", subheading: "Customized Game Modes: Tailored to Specific Educational Objectives", text: "BzAnalytics used 3.js and Babylon.js to create custom Minecraft game modes that were tailored to specific educational goals. These game modes made interactive learning enviroment possible while preserving the familiar and beloved Minecraft environment." },
          { type: "image", img: "/assets/images/project/protfoliodetails/minecraft/minecraft-1.jpg" },
          { type: "text", subheading: "Immersive Learning Environments: Incorporating Educational Content, Quizzes, and Challenges", text: "To further enhance student engagement and facilitate active learning, BzAnalytics designed immersive virtual learning environments within Minecraft that incorporated educational content, quizzes, and challenges. This Minecraft new update made learning fun and exciting for students, which in turn improved their retention of the material." },
          { type: "image", img: "/assets/images/project/protfoliodetails/minecraft/minecraft-2.png" },
          { type: "text", subheading: "Collaboration and Multiplayer: Promoting Teamwork, Communication, and Critical Thinking Skills", text: "BzAnalytics implemented multiplayer and collaborative features that allowed students to collaborate on projects, solve puzzles, and explore virtual learning environments; this promoted teamwork, communication, and critical thinking abilities, all of which are required for success in any educational or professional setting." },
          { type: "text", imgdesc: "BzAnalytics has revolutionized the Minecraft experience with its gamified and interactive platform. Our learning platform is highly interactive, engaging, and educational, and we have infused it with cutting-edge technology and data science to deliver customized solutions that are tailored to your unique requirements. By joining us, you will be a part of an innovative approach to education that is changing the future of learning for generations to come." },
        ],
      },
      {
        num: "04",
        slug: "virtual-treasure-hunt-game",
        aliases: ["treasure-hunt-game"],
        title: "Treasure Hunt Game",
        img: "/assets/images/project/hunt-dt.jpg",
        content: [
          { type: "text", text: "BzAnalytics is a cutting-edge technology company that has ventured into gaming, creating an exhilarating treasure hunt experience that requires players to navigate virtual worlds, solve puzzles, and discover hidden treasures. The project demonstrates BzAnalytics' versatility by seamlessly incorporating gamification principles into virtual environments to create exciting adventures. The objective of this project was to engage visitors through an exciting treasure hunt experience in a virtual environment." },
          { type: "text", subheading: "Objective", text: "The primary objective of BzAnalytics' treasure hunt game was to engage visitors through an exciting treasure hunt experience in a virtual environment. The game was designed for the tourism and hospitality industry to provide an immersive and engaging experience to our visitors." },
          { type: "text", subheading: "High-Resolution Visuals for Immersive Experience", text: "To create a visually stunning and immersive experience, BzAnalytics used high-resolution 3.js graphics to create detailed virtual landscapes for the treasure hunt game. The immersive visuals enhanced the sense of adventure and excitement for participants. BzAnalytics recognizes the value of high-quality visuals in engaging players and making the game more appealing to an audience." },
          { type: "image", img: "/assets/images/project/protfoliodetails/treasure/treasure1.jpg" },
          { type: "text", subheading: "Challenging Puzzles and Quests for Engagement", text: "The success of any treasure hunt game depends on its intricate puzzles and quests, which require players to explore the virtual environment, solve riddles, and overcome obstacles to discover hidden treasures. BzAnalytics created challenging puzzles and quests that required participants to use their problem-solving skills. The engaging gameplay kept participants interested and motivated to find out the secrets of the virtual world." },
          { type: "image", img: "/assets/images/project/protfoliodetails/treasure/treasure2.jpg" },
          { type: "text", subheading: "Real-Time Leaderboards for Competition and Participation", text: "To foster healthy competition among participants, BzAnalytics implemented real-time leaderboards that tracked participants' progress and scores. This feature drove engagement and encouraged repeat participation, making the game more competitive and exciting. Real-time leaderboards also provide a sense of achievement to the players and increase their motivation to play the game again." },
          { type: "text", imgdesc: "Treasure Hunt is an exciting game that is gaining widespread popularity in the gaming industry. The game involves players searching for hidden treasures by solving puzzles and clues. With its immersive gameplay, Treasure Hunt offers an engaging and thrilling experience for players. BzAnalytics has recognized the potential of this game and has invested in its development. Join us and experience the thrill of the Treasure Hunt game, which promises to be a game-changer in the gaming industry. Get ready to embark on a treasure hunt like never before!" },
        ],
      },
      {
        num: "05",
        slug: "virtual-hub",
        title: "Virtual Hub",
        img: "/assets/images/project/virtual-Land-dt.jpg",
        content: [
          { type: "text", heading: "Create Your Ultimate Virtual Space with BzAnalytics' Innovative Virtual Hub", text: "Welcome to the world of Virtual Hubs! You can build your virtual land with a range of amenities in this virtual world, including shops, entertainment halls, and restaurants, all meticulously designed to provide users with an authentic, engaging, and enjoyable experience. BzAnalytics, in collaboration with platforms like Monoverse and Decentraland, has created a virtual land that offers users an authentic, engaging, and enjoyable experience." },
          { type: "text", subheading: "Objective", text: "BzAnalytics developed a highly immersive and customizable virtual land with multiplayer functionality for a real estate development company. The project's objective was to create a virtual land with shops, entertainment halls, restaurants, and virtual office spaces to offer users an immersive and engaging experience." },
          { type: "text", subheading: "Immersive Environments - Using Unity to Create a 3D world", text: "BzAnalytics has developed highly immersive 3D environments for various establishments within the Virtual Hub. Unity is a popular game engine and powerful tool that allows developers to build complex 3D worlds with ease. BzAnalytics has leveraged this technology to create a virtual world that looks and feels like the real world. The attention to detail is impeccable, and users can enjoy a lifelike shopping, dining, or working experience within the Virtual Hub." },
          { type: "image", img: "/assets/images/project/protfoliodetails/virtualhub/virtual1.jpg" },
          { type: "text", subheading: "Multiplayer Functionality- Real-time Interaction with Other Users", text: "BzAnalytics has integrated multiplayer functionality into the Virtual Hub. This feature enables users to interact in real-time, facilitating virtual socializing, networking, and collaboration within the virtual land. Users can interact with others, explore the virtual world together, and share their experiences. Multiplayer functionality has enhanced the Virtual Hub's user engagement and interaction." },
          { type: "image", img: "/assets/images/project/protfoliodetails/virtualhub/land-img2 1.png" },
          { type: "text", subheading: "Customization Options - Personalizing Virtual Office Spaces", text: "BzAnalytics has added customization options for virtual office spaces in the Virtual Hub. Businesses can personalize their virtual workspaces to establish a consistent brand presence. Users can customize and decorate their offices to match their real-world counterparts, instilling a sense of ownership and identity. Customization options have made the Virtual Hub a more tailored experience for businesses and users." },
          { type: "text", imgdesc: "The future of virtual experiences lies with Virtual Hubs. At BzAnalytics, we are committed to helping you design your own unique online space that offers endless possibilities for networking, socializing, and conducting business. With our expertise and cutting-edge technology, we make it easy for you to bring your virtual world to life. Join us today and let's work together to create a virtual hub that is tailored to your specific needs and exceeds your expectations." },
        ],
      },
      {
        num: "06",
        slug: "augmented-reality",
        title: "Augmented Reality",
        img: "/assets/images/project/aureality-dt.jpg",
        content: [
          { type: "text", text: "Augmented Reality (AR) is a rapidly developing technology. It is a method of augmenting our world by overlaying it with digital information. With the advancement of voice recognition technology, we are bringing voice recognition and augmented Reality closer together. Here, we will discuss how BzAnalytics combined the technologies of AR, Automatic Speech Recognition (ASR), and Text-to-Speech Synthesis (TTS) to create a new system that can take the narrator's speech and convert it into readable text and display it directly on AR display." },
          { type: "text", subheading: "Augmented Reality and Voice Recognition - The Best of Both Worlds", text: "Augmented Reality is a technology that has been around for a long time but has only recently been integrated with voice recognition. This revolutionary system is taking the world by storm and altering how we engage with technology. We are opening up new possibilities by merging augmented reality and speech recognition. In this system, we translate voice to text using ASR and TTS and display it on AR displays. This approach applies to various disciplines, including education, entertainment, and gaming." },
          { type: "text", subheading: "The Benefits of Using AR and Voice Recognition", text: "The advantages of utilizing AR and speech recognition together are numerous. First, it enables us to provide customers with a more intuitive and engaging experience; this is especially valuable in the retail business, as buyers can use AR to perceive things in real time and have a better understanding of what they are purchasing. Second, it can help firms communicate with their customers more intelligently. Businesses can deliver a more personalized experience to their clients by incorporating the system as an assistant in portable communication devices." },
          { type: "text", subheading: "Improving Accuracy with Audio-Visual Speech Recognition (AVSR)", text: "We use Audio-Visual Speech Recognition (AVSR) to enhance system accuracy as a backup to the ASR engine in noisy conditions; this ensures that the system is always precise and trustworthy, regardless of the noise level in the environment." },
          { type: "text", subheading: "Scope", text: "The scope of this technology is enormous. We can design augmented reality apps with a distinct system architecture for speech recognition. AR-based shopping assistants are frequently employed by clothing and other companies. This technology enables us to link brands and consumers intelligently. We can also use the system as an assistant in portable devices for communication." },
          { type: "text", imgdesc: "The combination of ASR, TTS, and AR has brought us closer to a future in which technology is effortlessly incorporated into our lives. With the advancement of this system, we can anticipate more inventive AR applications in the future. BzAnalytics is continually looking for new methods to incorporate cutting-edge technologies into our products and services to provide the finest solutions for our clients." },
        ],
      },
    ],
  },
];

export default function ProjectDetailPage() {
  const { slug, projectslug } = useParams();
  const router = useRouter();
  const industrySlug = Array.isArray(slug) ? slug[0] : slug;
  const projectSlug = Array.isArray(projectslug) ? projectslug[0] : projectslug;

  const industry = pageData.find((ind) => ind.slug === industrySlug);
  const project = industry?.projects.find((p) => p.slug === projectSlug || p.aliases?.includes(String(projectSlug)));

  if (!project) return <div className="bg-black h-screen text-white flex items-center justify-center">Project Not Found</div>;

  return (
    <>
      <section className="page-header relative consultant min-h-[50vh] sm:min-h-[40vh] md:min-h-[60vh] flex items-center">
        <div className="absolute h-full bg-img inset-0 bg-gray-200 dark:bg-gray-900" />
        <div className="absolute overlay hidden dark:block" />
        <BreadcrumbWrapper />
      </section>

      <main className="bg-black text-white">
        <section className="relative w-full min-h-full flex flex-col items-center justify-center overflow-hidden pt-20 bg-black">
          <div>
            <img src={project.img} className="w-full h-full min-w-[1150px] max-h-[850px]" alt={project.title} />
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-2 py-8">
          {project.content?.map((item, index) => {
            if (item.type === "text") {
              return (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  key={index}
                  className="mb-8"
                >
                  {item.subheading && (
                    <span className="text-white text-[30px] font-extrabold leading-relaxed mb-8 block">
                      {item.subheading}
                    </span>
                  )}

                  {item.imgdesc && (
                    <span className="text-white/90 font-medium md:text-[16px] max-w-7xl leading-relaxed whitespace-pre-line">
                      {item.imgdesc}
                    </span>
                  )}

                  {item.heading && <h2 className="text-3xl md:text-[40px] font-extrabold mb-3">{item.heading}</h2>}
                  {item.text && (
                    <p className="text-white/90 font-medium md:text-[16px] max-w-7xl leading-relaxed whitespace-pre-line">
                      {item.text}
                    </p>
                  )}
                </motion.div>
              );
            }

            if (item.type === "image") {
              return (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  key={index}
                  className="w-full mb-8 overflow-hidden shadow-2xl"
                >
                  <img src={item.img} alt="Project section" className="w-full h-auto object-cover" />
                </motion.div>
              );
            }

            return null;
          })}
        </section>

        <section className="max-w-7xl mx-auto px-6 pb-32">
          <div className="flex justify-between items-center border-t border-white/10 py-12 mb-20">
            <button onClick={() => router.back()} className="flex items-center gap-4 group text-lg font-bold cursor-pointer">
              <div className="p-4 rounded-full border border-white/20 group-hover:bg-[#F5900D] group-hover:border-[#F5900D] transition-all">
                <ChevronLeft />
              </div>
              <span>Previous</span>
            </button>

            <button className="flex items-center gap-4 group text-lg font-bold">
              <span>Next</span>
              <div className="p-4 rounded-full border border-white/20 group-hover:bg-[#F5900D] group-hover:border-[#F5900D] transition-all">
                <ChevronRight />
              </div>
            </button>
          </div>

          <div className="text-center mb-16">
            <div className="w-2 h-2 bg-[#F5900D] rounded-full mx-auto mb-4" />
            <p className="uppercase text-xs tracking-widest mb-2 font-bold">Our Work Showcase</p>
            <h2 className="text-4xl md:text-6xl font-black">Explore similar portfolio<br />you might like it</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "AI Sustainability", img: "/single3.jpg" },
              { name: "Minecraft Game", img: "/minecraft.jpg" },
              { name: "AI Medical Imaging", img: "/medical.jpg" },
            ].map((item, i) => (
              <motion.div whileHover={{ y: -10 }} key={i} className="group cursor-pointer">
                <div className="aspect-square overflow-hidden rounded-xl mb-4">
                  <img src={item.img} className="w-full h-full object-cover" alt={item.name} />
                </div>
                <h4 className="text-2xl font-black group-hover:text-[#F5900D] transition-colors">{item.name}</h4>
              </motion.div>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
