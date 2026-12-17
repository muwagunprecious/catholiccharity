export const OFFICIAL_LINKS = {
  website: "https://www.catholiccharitiesusa.org/",
  donate: "https://www.catholiccharitiesusa.org/ways-to-give/give-now/",
  findHelp: "https://www.catholiccharitiesusa.org/about-us/find-a-local-agency/",
  annualReport: "https://www.catholiccharitiesusa.org/about-us/annual-reports/",
  social: {
    facebook: "https://www.facebook.com/catholiccharitiesusa",
    x: "https://x.com/CCharitiesUSA",
    instagram: "https://www.instagram.com/catholiccharitiesusa/",
    linkedin: "https://www.linkedin.com/company/catholic-charities-usa/",
    youtube: "https://www.youtube.com/user/CatholicCharitiesUSA",
  },
} as const;

export const OFFICIAL_CONTACT = {
  organization: "Catholic Charities USA",
  addressLine1: "2050 Ballenger Ave, Suite 400",
  addressLine2: "Alexandria, VA 22314",
  phone: "+1 (703) 549-1390",
  phoneHref: "tel:+17035491390",
  email: "info@catholiccharitiesusa.org",
  emailHref: "mailto:info@catholiccharitiesusa.org",
} as const;

export const INDEPENDENT_DISCLAIMER =
  "Independent Website Concept: This site is an independently designed and developed web concept inspired by Catholic Charities USA. It is not officially affiliated with, endorsed by, or operated by Catholic Charities USA. No donations or financial details are collected here; all donation links direct to the official Catholic Charities USA website.";

export interface ProgramItem {
  slug: string;
  href: string;
  title: string;
  shortTitle: string;
  category: string;
  description: string;
  longDescription: string;
  image: string;
  imageAlt: string;
  keyFocusAreas: string[];
  impactHighlight: string;
  featuredSpan?: "wide" | "tall" | "standard";
}

export const PROGRAMS: ProgramItem[] = [
  {
    slug: "affordable-housing",
    href: "/programs/affordable-housing",
    title: "Affordable Housing",
    shortTitle: "Affordable Housing",
    category: "Housing & Shelter",
    description:
      "Supporting access to safe, stable, and affordable housing for families, seniors, veterans, and vulnerable individuals.",
    longDescription:
      "Stable housing is the cornerstone of human dignity and long-term self-sufficiency. Across the nation, Catholic Charities agencies develop, preserve, and manage permanent affordable housing communities while pairing residences with wrap-around case management, homelessness prevention, and emergency shelter support.",
    image: "/images/program-housing.jpg",
    imageAlt:
      "A family walking together outside a welcoming, sunlit brick affordable housing community",
    keyFocusAreas: [
      "Permanent affordable housing for families, older adults, and veterans",
      "Permanent supportive housing paired with health and social services",
      "Emergency shelter, rapid re-housing, and eviction prevention",
      "Healthy Housing Initiative bridging healthcare and stable homes",
    ],
    impactHighlight:
      "Over 38,000 permanent housing units available, authorized, or under construction nationwide, alongside 2.8M+ nights of emergency shelter annually.",
    featuredSpan: "wide",
  },
  {
    slug: "workforce-development",
    href: "/programs/workforce-development",
    title: "Social Enterprise and Workforce Development",
    shortTitle: "Workforce Development",
    category: "Economic Opportunity",
    description:
      "Creating opportunities for employment, skills development, economic independence, and stronger communities.",
    longDescription:
      "Meaningful work restores confidence and breaks generational cycles of poverty. Local agencies operate culinary academies, vocational certifications, job readiness coaching, and community-based social enterprises that prepare individuals for living-wage careers.",
    image: "/images/program-workforce.jpg",
    imageAlt:
      "An experienced instructor mentoring an adult learner in a bright vocational training workshop",
    keyFocusAreas: [
      "Job readiness, resume coaching, and employer placement networks",
      "Vocational, culinary, healthcare, and skilled-trades training",
      "Mission-driven social enterprises creating transitional employment",
      "Financial literacy, savings coaching, and family economic stability",
    ],
    impactHighlight:
      "Equipping job seekers across dozens of local diocesan agencies with marketable credentials, mentorship, and pathways to lasting economic independence.",
    featuredSpan: "standard",
  },
  {
    slug: "immigration-services",
    href: "/programs/immigration-services",
    title: "Immigration Services",
    shortTitle: "Immigration Services",
    category: "Welcome & Protection",
    description:
      "Supporting vulnerable individuals and families through compassionate services, guidance, and community connections.",
    longDescription:
      "Guided by the call to welcome the stranger, Catholic Charities agencies provide accredited legal consultations, humanitarian reception, English language instruction, and community integration services so newcomers can navigate complex systems safely and contribute to their neighborhoods.",
    image: "/images/program-immigration.jpg",
    imageAlt:
      "A compassionate bilingual caseworker assisting a young family with community orientation paperwork in a bright office",
    keyFocusAreas: [
      "Accredited legal aid, naturalization, and family reunification guidance",
      "Refugee resettlement and initial housing reception support",
      "English as a Second Language (ESL) and civic integration classes",
      "Trauma-informed case management for vulnerable children and families",
    ],
    impactHighlight:
      "One of the largest networks of accredited nonprofit immigration legal service providers in the United States, upholding dignity and family unity.",
    featuredSpan: "standard",
  },
  {
    slug: "foundational-services",
    href: "/programs/foundational-services",
    title: "Foundational Services",
    shortTitle: "Foundational Services",
    category: "Essential Care",
    description:
      "Helping people access essential resources and support to improve their quality of life.",
    longDescription:
      "When families face sudden hardship, immediate and compassionate assistance prevents crisis from becoming chronic poverty. Foundational programs provide nutritious food, utility and rental assistance, behavioral healthcare, disaster response, and senior care.",
    image: "/images/program-foundational.jpg",
    imageAlt:
      "A volunteer helping a parent select fresh produce at a clean, welcoming neighborhood food market",
    keyFocusAreas: [
      "Choice-based community food pantries, mobile markets, and nutrition programs",
      "Emergency utility, prescription, and short-term rent assistance",
      "Integrated behavioral health, counseling, and addiction recovery",
      "Rapid disaster preparedness, immediate relief, and long-term recovery",
    ],
    impactHighlight:
      "More than 28 million meals and food assistance items distributed annually, alongside 50+ annual disaster response operations nationwide.",
    featuredSpan: "standard",
  },
  {
    slug: "parish-engagement",
    href: "/programs/parish-engagement",
    title: "Parish Engagement",
    shortTitle: "Parish Engagement",
    category: "Faith & Community",
    description:
      "Strengthening community participation and encouraging compassionate service through faith-based partnerships.",
    longDescription:
      "Local parishes are vital centers of neighborly care. Through parish social ministry partnerships, Catholic Charities connects parishioners with hands-on service, volunteer leadership, educational forums, and collaborative community outreach.",
    image: "/images/program-parish.jpg",
    imageAlt:
      "Multi-generational volunteers packing winter coats and care packages together inside a sunlit parish hall",
    keyFocusAreas: [
      "Parish social ministry training and volunteer mobilization",
      "Coordinated food drives, coat distributions, and seasonal outreach",
      "Faith-rooted formation on Catholic social teaching and human dignity",
      "Bridging local congregations with professional diocesan social services",
    ],
    impactHighlight:
      "Connecting thousands of parishes and hundreds of thousands of volunteers with local agencies to serve neighbors in every diocese.",
    featuredSpan: "wide",
  },
];

export interface ImpactStat {
  value: number;
  suffix: string;
  label: string;
  description: string;
  sourceNote: string;
}

export const IMPACT_STATS: ImpactStat[] = [
  {
    value: 16,
    suffix: "M+",
    label: "People Served Annually",
    description:
      "Individuals and families reached each year across 168+ local diocesan agencies regardless of faith or background.",
    sourceNote: "Catholic Charities USA Annual Reporting",
  },
  {
    value: 38,
    suffix: "K+",
    label: "Affordable Housing Units",
    description:
      "Permanent housing units available, authorized, or under construction for families, seniors, and veterans.",
    sourceNote: "CCUSA Housing Portfolio Data",
  },
  {
    value: 28,
    suffix: "M+",
    label: "Meals & Food Assistance",
    description:
      "Nutritious meals and food distributions provided annually to neighbors experiencing hunger.",
    sourceNote: "CCUSA Network Food & Nutrition Reporting",
  },
  {
    value: 50,
    suffix: "+",
    label: "Disaster Responses Each Year",
    description:
      "Natural and manmade disasters met annually with emergency supplies, shelter, and long-term rebuilding.",
    sourceNote: "CCUSA Disaster Operations Overview",
  },
];

export interface StoryItem {
  id: string;
  title: string;
  category: string;
  location: string;
  excerpt: string;
  fullStory: string[];
  quote: string;
  quoteAttribution: string;
  image: string;
  imageAlt: string;
  isIllustrative: boolean;
}

export const HUMAN_STORIES: StoryItem[] = [
  {
    id: "home-for-the-garcia-family",
    title: "A Key of Their Own: Finding Stability After Years of Uncertainty",
    category: "Stable Housing",
    location: "Midwest Community Housing Initiative",
    excerpt:
      "After navigating rising rents and temporary shelters, a working mother and her two children stepped into a permanent affordable apartment with on-site family support.",
    fullStory: [
      "For nearly three years, Elena worked full-time while juggling short-term leases and stays with extended relatives. Even with steady wages, rising housing costs kept a permanent lease out of reach, forcing her children to change schools twice.",
      "Through a local Catholic Charities affordable housing residence paired with family case management, Elena secured a two-bedroom apartment designed for working families. Within months, her children settled into a consistent school routine and Elena enrolled in a financial coaching program.",
      "Today, the family hosts Sunday dinners in a space they can reliably call home—demonstrating how safe, dignified housing transforms every part of a family's future.",
    ],
    quote:
      "Having a front door that stays yours changes how you wake up every morning. My children finally have a quiet place to study and dream.",
    quoteAttribution: "Elena M., Affordable Housing Resident (Illustrative Story)",
    image: "/images/program-housing.jpg",
    imageAlt: "Family walking together outside a sunlit brick residential community",
    isIllustrative: true,
  },
  {
    id: "rebuilding-after-the-storm",
    title: "Staying Long After the Floodwaters Recede",
    category: "Disaster Recovery",
    location: "Gulf Coast Disaster Operations",
    excerpt:
      "When severe storms damaged hundreds of homes, local volunteers and disaster case managers delivered immediate water and stayed for months of home restoration.",
    fullStory: [
      "In the hours immediately following a major coastal storm, Catholic Charities disaster response teams arrived with drinking water, hygiene kits, and hot meals for neighborhoods cut off from power.",
      "Yet the hardest work began weeks later, once emergency shelters closed and homeowners faced insurance paperwork, mold remediation, and structural repairs. Long-term disaster case managers walked beside older residents and low-income families to coordinate rebuilding grants and volunteer repair crews.",
      "By staying present from day one through final home repairs, community partners helped entire blocks return safely home.",
    ],
    quote:
      "Everyone came the first weekend, which meant the world. Catholic Charities was still here six months later making sure our roof was finished.",
    quoteAttribution: "Robert T., Homeowner & Community Member (Illustrative Story)",
    image: "/images/story-disaster.jpg",
    imageAlt:
      "Disaster relief volunteers in navy vests handing clean water and supply boxes to homeowners",
    isIllustrative: true,
  },
  {
    id: "new-beginnings-in-culinary-arts",
    title: "From Job Seeker to Kitchen Lead: Building a Career with Dignity",
    category: "Workforce Development",
    location: "Community Culinary & Workforce Academy",
    excerpt:
      "Through a 12-week culinary training and mentorship program, Marcus earned food-safety credentials and stepped into full-time hospitality leadership.",
    fullStory: [
      "After an unexpected layoff left Marcus searching for direction, he connected with a diocesan workforce development center offering hands-on culinary training and career coaching.",
      "Instructors combined commercial kitchen instruction with interview preparation, employer networking, and individualized mentoring. Beyond preparing meals for local senior centers during training, graduates were connected directly with regional hospitality employers.",
      "Within three weeks of graduation, Marcus accepted a full-time line cook role and was promoted to shift lead within his first year.",
    ],
    quote:
      "They did not just hand me a job listing—they invested in my skills, believed in my potential, and helped me build a real career.",
    quoteAttribution: "Marcus D., Workforce Academy Graduate (Illustrative Story)",
    image: "/images/program-workforce.jpg",
    imageAlt: "Mentor guiding an adult learner during a vocational skills training session",
    isIllustrative: true,
  },
  {
    id: "neighbors-serving-neighbors",
    title: "Three Generations Gathering to Serve Their Neighborhood",
    category: "Volunteer Service",
    location: "St. Jude Parish Social Ministry",
    excerpt:
      "Every Saturday morning, high school students, parents, and retired parishioners organize winter coats and fresh produce for local families.",
    fullStory: [
      "Inside a sunlit parish hall, long wooden tables fill each week with donated winter coats, children's shoes, and boxes of farm-fresh vegetables sourced through regional food bank partnerships.",
      "What began as a seasonal coat drive grew into a year-round parish engagement ministry connecting volunteers with professional social workers at the local Catholic Charities office. Families arriving for groceries also gain quiet, respectful access to utility assistance and healthcare navigation.",
      "For volunteers of every age, the work has reshaped how they see their own neighborhood—not as givers and receivers, but as one community caring for one another.",
    ],
    quote:
      "Service becomes transformative when you know your neighbors by name and listen to what their families truly need.",
    quoteAttribution: "Claire H., Parish Ministry Volunteer (Illustrative Story)",
    image: "/images/program-parish.jpg",
    imageAlt:
      "Multi-generational volunteers organizing winter coats and care kits inside a bright parish hall",
    isIllustrative: true,
  },
];

export interface NewsArticle {
  id: string;
  category: string;
  title: string;
  date: string;
  summary: string;
  body: string[];
  image: string;
  imageAlt: string;
  sampleLabel: string;
}

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: "expanding-permanent-affordable-housing",
    category: "Housing & Policy",
    title: "Expanding Permanent Affordable Housing Through Community Partnerships",
    date: "November 14, 2026",
    summary:
      "How diocesan agencies, healthcare systems, and local municipalities are pairing affordable housing development with supportive services for seniors and families.",
    body: [
      "Across the United States, the shortage of affordable homes remains one of the most urgent drivers of family instability. Catholic Charities member agencies have responded by expanding permanent housing initiatives that unite architecture, healthcare, and social services.",
      "Through collaborative financing and church-owned land stewardship, local agencies are creating dignified, transit-accessible residences for older adults, veterans, and working families. On-site case managers ensure residents can access preventive healthcare, nutrition programs, and employment coaching.",
      "To explore official national housing reports and policy briefs, visitors are encouraged to visit catholiccharitiesusa.org.",
    ],
    image: "/images/program-housing.jpg",
    imageAlt: "Sunlit modern affordable housing apartments with a family walking outside",
    sampleLabel: "Sample Editorial Feature",
  },
  {
    id: "rapid-disaster-preparedness-network",
    category: "Disaster Relief",
    title: "Strengthening Year-Round Disaster Preparedness Across Local Communities",
    date: "October 28, 2026",
    summary:
      "Responding to more than 50 disasters annually requires pre-positioned supplies, trained local caseworkers, and sustained commitment to long-term recovery.",
    body: [
      "Severe weather events increasingly affect both coastal and inland communities. Rather than waiting until a crisis strikes, local Catholic Charities agencies invest in year-round emergency preparedness, parish volunteer training, and regional supply hubs.",
      "When a hurricane, flood, wildfire, or tornado hits, local staff who already know the neighborhood are among the first to distribute water, food, and emergency financial aid—and they remain committed throughout the months of housing reconstruction.",
      "For verified disaster relief updates and official emergency appeals, please consult the official Catholic Charities USA website.",
    ],
    image: "/images/story-disaster.jpg",
    imageAlt: "Disaster relief volunteers distributing clean water and supplies on a residential street",
    sampleLabel: "Sample Editorial Feature",
  },
  {
    id: "dignity-centered-food-pantries",
    category: "Foundational Services",
    title: "Reimagining Community Food Pantries Around Choice and Human Dignity",
    date: "October 9, 2026",
    summary:
      "Market-style neighborhood pantries empower parents and seniors to select fresh produce and culturally familiar groceries in a welcoming setting.",
    body: [
      "With agencies distributing more than 28 million meals and food items each year, many local programs have transitioned from pre-packed boxes to warm, market-style food pantries.",
      "Allowing families to choose fresh vegetables, proteins, and pantry staples reduces food waste while affirming the dignity of every shopper. Many locations also host bilingual nutrition workshops and connect visitors to SNAP enrollment and utility assistance.",
      "This article is presented as sample editorial content within an independent website concept.",
    ],
    image: "/images/program-foundational.jpg",
    imageAlt: "Volunteer helping a mother select fresh vegetables in a bright community food market",
    sampleLabel: "Sample Editorial Feature",
  },
];

export const HELP_WAYS = [
  {
    title: "Give",
    subtitle: "Verified Official Giving",
    description:
      "Learn about verified ways to support charitable programs directly through the official Catholic Charities USA giving portal.",
    cta: "Visit Official Giving Page",
    href: OFFICIAL_LINKS.donate,
    external: true,
    image: "/images/mission-dignity.jpg",
    imageAlt: "A compassionate community counselor speaking warmly with an older adult",
  },
  {
    title: "Volunteer",
    subtitle: "Share Time & Skills",
    description:
      "Explore opportunities to contribute your time, professional skills, and compassion alongside local diocesan agencies.",
    cta: "Explore Volunteering",
    href: "/volunteer",
    external: false,
    image: "/images/program-parish.jpg",
    imageAlt: "Community volunteers organizing coats and care packages together",
  },
  {
    title: "Advocate",
    subtitle: "Promote Human Dignity",
    description:
      "Support public policies and community initiatives that uphold human dignity, housing stability, and social justice.",
    cta: "Learn About Advocacy",
    href: "/get-involved#advocate",
    external: false,
    image: "/images/program-immigration.jpg",
    imageAlt: "Community counselor assisting a family in a bright resource room",
  },
  {
    title: "Partner",
    subtitle: "Institutional Collaboration",
    description:
      "Discover opportunities for corporations, foundations, healthcare networks, and parishes to collaborate for lasting impact.",
    cta: "Explore Partnerships",
    href: "/get-involved#partner",
    external: false,
    image: "/images/program-workforce.jpg",
    imageAlt: "Instructor mentoring an adult learner in a workforce development workshop",
  },
] as const;
