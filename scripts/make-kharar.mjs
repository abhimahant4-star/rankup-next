// Creates content/kharar/*.json from the Patiala pages: same course facts (syllabus, durations, tools),
// with copy written for Kharar so the two sets of pages are not near-duplicates for search engines.
// Running it again OVERWRITES content/kharar, so edit COPY below rather than the generated files.
import fs from "fs";
import path from "path";

const SRC = path.resolve("content/patiala");
const OUT = path.resolve("content/kharar");
const PIN = "140301";
const AREAS = [
  "Sunny Enclave", "Gillco Valley", "Mundi Kharar", "Sante Majra", "Landran", "Gharuan", "Balongi", "Daun", "Kurali", "Morinda", "Mohali",
];

const COPY = {
  "ai-course": {
    desc: "Learn AI in Kharar with hands-on projects: AI tools, prompt engineering, Python, Machine Learning and Generative AI, with certification and free demo classes.",
    lead: "Learn Artificial Intelligence close to home. Our <strong>AI Course in Kharar</strong> covers AI tools, prompt engineering, Python, Machine Learning, Generative AI and automation, all through projects you build yourself, with certification from Rank Up Digitaly.",
    about: [
      "Most people use AI only to ask questions. At <strong>Rank Up Digitaly Kharar</strong>, you learn to put it to work: building chatbots, training simple models and automating tasks that normally take hours.",
      "The AI Course in Kharar starts from zero, so students, working professionals and business owners can all follow it. You move step by step from everyday AI tools to Python, Machine Learning and AI agents, and finish with projects you can show.",
    ],
    sub: "What students learn and take away from our AI training in Kharar.",
    band: "Come and see what you can build with AI. Attend a free demo at our Kharar branch before you decide.",
    faq: [
      ["Is the AI course in Kharar useful for college students?", "Yes. It starts from the basics and gives you real projects for your portfolio. Evening and weekend timings help you learn alongside college."],
      ["I run a business in Kharar. Can AI training help me?", "Yes. You learn to use AI for content, customer replies, reports and everyday automation, even if you have no technical background."],
    ],
  },
  "computer-course": {
    desc: "Practical Computer Course in Kharar for beginners and job seekers: computer basics, MS Word, Excel, PowerPoint, typing, internet and AI tools, with certificate.",
    lead: "Become confident on a computer with our <strong>Computer Course in Kharar</strong>. Learn the basics, MS Word, Excel, PowerPoint, typing, internet and AI tools at a comfortable pace, with a certificate and placement support from Rank Up Digitaly.",
    about: [
      "Online forms, office work, school projects, shop accounts: almost everything now needs a computer. At <strong>Rank Up Digitaly Kharar</strong>, you learn by doing these tasks yourself in class, with one computer per student.",
      "The Computer Course in Kharar suits every age. School and college students, homemakers, shopkeepers, job seekers and senior citizens can each pick a program that matches what they already know.",
    ],
    sub: "Why learners of every age choose our computer classes in Kharar.",
    band: "Not sure which program fits you? Visit our Kharar branch, try a free demo class and ask our trainers.",
    faq: [
      ["Which computer program in Kharar should a complete beginner choose?", "Start with the basic program. It covers computer basics, Windows, typing, MS Word, internet and email, and you can continue to the advanced program later."],
      ["Are there evening computer classes in Kharar?", "Yes. Morning, afternoon, evening and weekend batches are available, so you can learn around school, work or home."],
    ],
  },
  "computer-diploma-course": {
    desc: "6-month Computer Diploma Course in Kharar covering MS Office, Tally and accounting basics, internet tools and typing, with practical training and diploma certificate.",
    lead: "Prepare for office work with our <strong>Computer Diploma Course in Kharar</strong>. In one structured program you learn MS Word, Excel, PowerPoint, Tally &amp; accounting basics, internet tools and fast typing, and earn a diploma certificate from Rank Up Digitaly.",
    about: [
      "Employers look for people who can prepare a document, manage a sheet and handle basic accounts without help. The diploma at <strong>Rank Up Digitaly Kharar</strong> is built around exactly that kind of daily office work.",
      "Our Computer Diploma Course in Kharar takes you from switching on the system to advanced Excel and Tally, one skill at a time. You practise on your own computer in every class and finish with a diploma certificate for your resume.",
    ],
    sub: "What makes our six-month diploma in Kharar a strong start for office jobs.",
    band: "The next diploma batch is open for admissions. Book a free demo and visit our Kharar branch.",
    faq: [
      ["Can I join the diploma in Kharar after 12th?", "Yes. It is a good choice after 12th if you want office skills and a diploma certificate. No previous computer experience is needed."],
      ["Does the Kharar diploma include Tally?", "Yes. Tally and accounting basics are part of the diploma, along with MS Office, internet tools and typing."],
    ],
  },
  "digital-marketing-course": {
    desc: "Digital Marketing Course in Kharar with live campaigns: SEO, Google Ads, Meta Ads, social media, analytics and AI tools, plus certification and placement support.",
    lead: "Learn marketing by running real campaigns. Our <strong>Digital Marketing Course in Kharar</strong> covers SEO, Google Ads, Meta Ads, Social Media, Analytics and AI tools, with a portfolio, certifications and placement support from Rank Up Digitaly.",
    about: [
      "Rank Up Digitaly is a working digital marketing agency as well as an institute. At our <strong>Kharar branch</strong>, you learn from people who manage SEO, ads and social media for clients, so classes follow how the work is actually done.",
      "With the Digital Marketing Course in Kharar, you plan campaigns, work in ad accounts and read real reports. By the end you have results and a portfolio to talk about in interviews or with your first client.",
    ],
    sub: "How our Kharar program takes you from beginner to job-ready digital marketer.",
    band: "Meet the trainers, see live campaigns and attend a free demo class at our Kharar branch.",
    faq: [
      ["Can I promote my own Kharar business with this course?", "Yes. You learn Google Business Profile, local SEO, Meta Ads and social media, which are the main channels for reaching customers nearby."],
      ["Can I learn digital marketing in Kharar while working or studying?", "Yes. Evening, weekend, live online and hybrid batches let you learn alongside a job or college."],
    ],
  },
  "graphic-designing-course": {
    desc: "Graphic Designing Course in Kharar: learn Photoshop, Illustrator, CorelDRAW, InDesign, Canva and AI design tools on real briefs and build a job-ready portfolio.",
    lead: "Turn your ideas into professional designs with our <strong>Graphic Designing Course in Kharar</strong>. Learn Photoshop, Illustrator, CorelDRAW, InDesign, Canva and AI design tools, and create logos, posters, social posts, packaging and brand identities for your portfolio.",
    about: [
      "Good design is more than knowing the software. At <strong>Rank Up Digitaly Kharar</strong>, you learn layout, colour and typography first, then use professional tools to solve real briefs the way an agency designer does.",
      "The Graphic Designing Course in Kharar is hands-on from the first week. Trainers review your work personally, show you what to improve and help you build a portfolio of 30+ designs.",
    ],
    sub: "Design skills, tools and portfolio work you get at our Kharar branch.",
    band: "Bring your ideas. Attend a free design demo class at our Kharar branch and see how we work.",
    faq: [
      ["Will I work on real design briefs in the Kharar course?", "Yes. You design logos, posters, social media posts, packaging and brand identities, and get personal feedback on each one."],
      ["Can I join the graphic designing course in Kharar after 10th or 12th?", "Yes. You need basic computer knowledge and an interest in design. The course starts with design fundamentals."],
    ],
  },
  "mean-stack-course": {
    desc: "MEAN Stack Course in Kharar: build full stack applications with MongoDB, Express.js, Angular, Node.js and TypeScript, with live projects and placement support.",
    lead: "Become a full stack developer with our <strong>MEAN Stack Course in Kharar</strong>. Build complete applications with MongoDB, Express.js, Angular and Node.js, learn TypeScript and AI coding tools, and get placement support from Rank Up Digitaly.",
    about: [
      "A full stack developer should be able to take an idea from database to finished screen. At <strong>Rank Up Digitaly Kharar</strong>, you practise that complete flow again and again, with guidance from working developers.",
      "The MEAN Stack Course in Kharar starts with HTML and JavaScript, then moves into TypeScript, Angular, Node.js and MongoDB. You deploy your own projects and finish with a GitHub profile you can share with recruiters.",
    ],
    sub: "What you gain from our six-month full stack program in Kharar.",
    band: "Thinking about a developer career? Sit in on a free coding demo at our Kharar branch.",
    faq: [
      ["Is the MEAN Stack course in Kharar good for BCA, MCA and B.Tech students?", "Yes. It adds practical project work to what you study in college and gives you deployed applications for your resume."],
      ["Will I deploy projects during the Kharar course?", "Yes. You build and deploy complete applications, and your code goes on your own GitHub profile."],
    ],
  },
  "react-course": {
    desc: "React Course in Kharar: learn JavaScript, React.js, Hooks, Redux Toolkit, Next.js and Tailwind CSS by building real apps, with certification and placement support.",
    lead: "Build modern web apps with our <strong>React Course in Kharar</strong>. Learn JavaScript, React.js, Hooks, Redux Toolkit, Next.js, Tailwind CSS and AI coding tools by writing real code in every class, with certification and placement support from Rank Up Digitaly.",
    about: [
      "React is best learned at the keyboard. At <strong>Rank Up Digitaly Kharar</strong>, each topic ends with something you build: a component, a page or a small app that works.",
      "Our React Course in Kharar first makes your JavaScript strong, then covers Hooks, state management, APIs and Next.js. You finish with deployed projects and a GitHub portfolio ready for frontend interviews.",
    ],
    sub: "Why frontend learners choose our React training in Kharar.",
    band: "Write your first React component with us. Book a free demo class at our Kharar branch.",
    faq: [
      ["I know HTML and CSS. Can I join the React course in Kharar?", "Yes, that is a good starting point. We refresh HTML and CSS and teach the JavaScript you need before moving to React."],
      ["Will I build my own React projects in Kharar?", "Yes. You build components and mini apps through the course and add your projects to GitHub."],
    ],
  },
  "seo-course": {
    desc: "SEO Course in Kharar: learn keyword research, on-page, technical, local and AI SEO by working on real websites, with tools practice and placement support.",
    lead: "Learn how websites reach the top of Google with our <strong>SEO Course in Kharar</strong>. Work on real websites as you master keyword research, on-page, technical and local SEO, link building, Search Console, GA4 and AI SEO, with placement support from Rank Up Digitaly.",
    about: [
      "SEO changes often, so it has to be learned by doing. At <strong>Rank Up Digitaly Kharar</strong>, you learn from people who handle SEO for client websites and you test every technique on a live site.",
      "The SEO Course in Kharar covers the full job: finding keywords, improving pages, fixing technical issues, building links and reporting results. You leave with ranking case studies instead of only notes.",
    ],
    sub: "Practical SEO skills you build at our Kharar branch.",
    band: "Want to see how ranking really works? Attend a free SEO demo class at our Kharar branch.",
    faq: [
      ["Will I learn local SEO for Kharar and Mohali businesses?", "Yes. Local SEO is a full module covering Google Business Profile, reviews, citations and Maps ranking."],
      ["Should I learn SEO or full digital marketing in Kharar?", "Choose SEO if you want to specialise in Google rankings. Choose digital marketing if you also want ads, social media and email. Our counsellor can help you decide."],
    ],
  },
  "ui-ux-design-course": {
    desc: "UI UX Design Course in Kharar: learn user research, wireframing, Figma, prototyping and design systems on real projects and build a case-study portfolio.",
    lead: "Design apps and websites people enjoy using. Our <strong>UI UX Design Course in Kharar</strong> teaches user research, wireframing, Figma, prototyping, design systems and AI design tools, with real projects and placement support from Rank Up Digitaly.",
    about: [
      "Why do some apps feel easy and others confusing? At <strong>Rank Up Digitaly Kharar</strong>, you learn to answer that question with research, then fix it with clear, attractive screens in Figma.",
      "Our UI UX Design Course in Kharar follows a complete design process: research, wireframe, design, prototype and test. Each project becomes a case study you can present in interviews.",
    ],
    sub: "From first wireframe to finished case study at our Kharar branch.",
    band: "Open Figma with us for a day. Book a free UI UX demo class at our Kharar branch.",
    faq: [
      ["Will I learn Figma in the Kharar UI UX course?", "Yes. You learn Figma from the basics to auto layout, components, variables and prototyping."],
      ["Can a graphic designer move to UI UX with this course in Kharar?", "Yes. Your visual skills help with UI. The course adds user research, wireframing, prototyping and usability testing."],
    ],
  },
  "web-designing-course": {
    desc: "Web Designing Course in Kharar: learn Figma, Photoshop, HTML, CSS, Tailwind and WordPress by designing and building real websites, with placement support.",
    lead: "Design a website, then build it yourself. Our <strong>Web Designing Course in Kharar</strong> covers Figma, Photoshop, HTML, CSS, Tailwind, WordPress and AI design tools, with a live portfolio, certification and placement support from Rank Up Digitaly.",
    about: [
      "A good web designer can both plan a page and make it work in the browser. At <strong>Rank Up Digitaly Kharar</strong>, you learn the two together from people who create websites for clients.",
      "The Web Designing Course in Kharar begins with layout and colour, moves to Figma, and then to HTML, CSS and WordPress. You publish responsive websites and use them as your portfolio.",
    ],
    sub: "Design and build skills you get from our Kharar web designing classes.",
    band: "Start with one page. Attend a free web designing demo class at our Kharar branch.",
    faq: [
      ["Can I make my own website after the Kharar course?", "Yes. You design and publish responsive websites during the course using HTML, CSS and WordPress."],
      ["Can I take web designing clients from Kharar and Mohali after this course?", "Yes. You learn to plan, design and deliver complete websites, and the course includes freelancing guidance."],
    ],
  },
};

const swap = (s) =>
  s
    .replaceAll("147001", PIN)
    .replaceAll("Mohali, Chandigarh and now Patiala", "Mohali, Chandigarh, Patiala and now Kharar")
    .replaceAll("Patiala", "Kharar")
    .replaceAll("patiala", "kharar");

fs.mkdirSync(OUT, { recursive: true });
for (const [key, c] of Object.entries(COPY)) {
  const src = fs.readFileSync(path.join(SRC, `${key}-in-patiala.json`), "utf8");
  const d = JSON.parse(swap(src));
  delete d.oldFile; // Kharar never existed on the old site
  const get = (type) => d.blocks.find((b) => b.type === type);

  d.meta.description = c.desc;
  d.meta.ogDescription = c.desc;
  get("hero").lead = c.lead;
  get("about").paragraphs = c.about;
  get("cards").sub = c.sub;
  get("ctaBand").text = c.band;

  const areas = d.blocks.filter((b) => b.type === "chips").at(-1);
  const online = areas.chips.includes("Online Across India");
  areas.title = "Easy to Reach From Kharar and Nearby Areas";
  areas.sub = `Our ${get("hero").title.replace(/^Best /, "").replace(/( Course)? in Kharar$/, " Course in Kharar")} is convenient for learners from Kharar, Mohali and the surrounding towns${online ? ", with live online batches for everyone else" : ""}.`;
  areas.chips = online ? [...AREAS, "Online Across India"] : AREAS;

  const faq = get("faq");
  faq.items.splice(3, 0, ...c.faq.map(([q, a]) => ({ q, a })));

  // Keep structured data identical to what the page shows.
  for (const node of d.jsonLd.flatMap((ld) => ld["@graph"] ?? [ld])) {
    if (node["@type"] === "Course") node.description = c.desc;
    if (node["@type"] === "FAQPage")
      node.mainEntity = faq.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } }));
  }
  const out = JSON.stringify(d, null, 2);
  if (/patiala/i.test(out.replaceAll("Mohali, Chandigarh, Patiala and now Kharar", ""))) throw new Error(`Patiala left in ${key}`);
  fs.writeFileSync(path.join(OUT, `${d.slug}.json`), out + "\n");
  console.log(d.slug);
}
