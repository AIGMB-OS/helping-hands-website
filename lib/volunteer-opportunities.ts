import { askAggyActions, signupGeniusBackpacks } from "@/lib/ask-aggy-actions";
import { donateFormUrl, rakeFormUrl } from "@/lib/facts";

export const volunteerInterests = [
  { id: "food", label: "Food & pantry" },
  { id: "children", label: "Children & schools" },
  { id: "foster", label: "Foster & families" },
  { id: "homeless", label: "Homelessness partners" },
  { id: "hands-on", label: "Hands-on projects" },
  { id: "mentoring", label: "Mentoring & tutoring" },
  { id: "prayer", label: "Prayer & care" },
  { id: "seasonal", label: "Seasonal events" },
] as const;

export type VolunteerInterestId = (typeof volunteerInterests)[number]["id"];

export type VolunteerOpportunity = {
  id: string;
  title: string;
  term: "short" | "long";
  cadence: "recurring" | "one-time";
  interests: VolunteerInterestId[];
  summary: string;
  schedule: string;
  requirements: string;
  leads?: string;
  programHref?: string;
  signup?: { label: string; href: string };
  inquiry?: { label: string; button: string; caption?: string };
  extraInquiries?: { label: string; button: string; caption?: string }[];
};

/** Published ministry pages and the volunteer directory only. Missing facts stay "not published." */
export const volunteerOpportunities: VolunteerOpportunity[] = [
  {
    id: "asbury",
    title: "Asbury Resource Center",
    term: "short",
    cadence: "recurring",
    interests: ["children", "hands-on"],
    summary: "Sort donations and assist families when shopping.",
    schedule:
      "The October newsletter asks for volunteers every Tuesday 10:00 a.m.–3:00 p.m. to sort clothing, and at shopping days on November 3 and November 7, 9:00 a.m.–2:30 p.m. A street address for the center is not published.",
    requirements: "Not published.",
    leads: "Leslie Barlowe",
    programHref: "/programs#asbury",
    inquiry: { label: "How Do I Sign Up?", button: askAggyActions.asbury },
  },
  {
    id: "backpacks",
    title: "Backpacks for Kids",
    term: "short",
    cadence: "recurring",
    interests: ["food", "children"],
    summary:
      "Pack and deliver weekend food for Rock Springs Elementary, North Lincoln Middle and High, and Lincoln Charter.",
    schedule:
      "The October newsletter lists the next packing session as November 3 at 9 a.m. and says delivery drivers are needed. A packing location is not published.",
    requirements: "Not published.",
    leads: "Julie Doss and Jamie Sidler",
    programHref: "/programs#backpacks",
    signup: { label: "Published Signup Genius", href: signupGeniusBackpacks },
    inquiry: { label: "How Do I Sign Up?", button: askAggyActions.backpacks },
  },
  {
    id: "garden",
    title: "Community Garden",
    term: "long",
    cadence: "recurring",
    interests: ["food", "hands-on"],
    summary: "Harvest and maintain the garden. New and experienced gardeners are welcome.",
    schedule:
      "A standing weekly shift is not published. The October newsletter lists a workday at Denver United Methodist Church on October 24 at 8:00 a.m.",
    requirements: "New and experienced gardeners are welcome. Other requirements are not published.",
    leads: "Carol",
    programHref: "/programs#community-garden",
    inquiry: { label: "How Do I Sign Up?", button: askAggyActions.garden },
  },
  {
    id: "lunch",
    title: "First Thursday Lunch",
    term: "short",
    cadence: "recurring",
    interests: ["food", "seasonal"],
    summary:
      "Pick chicken the Wednesday before lunch, then serve and clean up on Thursday. Desserts are welcome. This is a fundraiser, September–May.",
    schedule:
      "Wednesday before the lunch at 9:00 a.m. in the FLC to pick chicken. Thursday 11:00 a.m.–1:00 p.m. in the FLC to serve and clean up. First Thursday, September–May.",
    requirements: "Not published.",
    leads: "Denzil Bell. Desserts: Wendi Sweet. Pie orders: Beth Bynum at the church office.",
    programHref: "/programs#first-thursday",
    inquiry: {
      label: "How Do I Sign Up?",
      button: askAggyActions.lunch,
      caption: "Serving and cleanup",
    },
    extraInquiries: [
      {
        label: "How Do I Sign Up?",
        button: askAggyActions.lunchDesserts,
        caption: "Dessert donations",
      },
    ],
  },
  {
    id: "faf-sort",
    title: "Furnish a Future — sorting",
    term: "long",
    cadence: "recurring",
    interests: ["hands-on"],
    summary: "Sort donated furniture and household goods.",
    schedule:
      "The program page says sorting is Tuesdays 10:00 a.m.–noon. The October newsletter also says Mission Depot is open Tuesdays 9:00–11:00 a.m., or by appointment, and that sorting is 9:00–11:00 a.m. A separate street address is not published.",
    requirements: "Not published.",
    leads: "Dale Webster",
    programHref: "/programs/furnish-a-future",
    inquiry: { label: "How Do I Sign Up?", button: askAggyActions.fafSort },
  },
  {
    id: "faf-move",
    title: "Furnish a Future — moving team",
    term: "short",
    cadence: "recurring",
    interests: ["hands-on"],
    summary: "Pickups and deliveries for furniture and household goods.",
    schedule: "Volunteers are notified of pickups and deliveries. Standing hours are not published.",
    requirements: "Not published.",
    leads: "Dennis Lee",
    programHref: "/programs/furnish-a-future",
    inquiry: { label: "How Do I Sign Up?", button: askAggyActions.fafMove },
  },
  {
    id: "pantry",
    title: "The Little Pantry",
    term: "long",
    cadence: "recurring",
    interests: ["food"],
    summary: "Provide non-perishable food and help fill the pantry daily.",
    schedule:
      "Fill the pantry daily. Shift times are not published. The pantry is in the Denver United Methodist Church parking lot, 3910 N. Hwy 16 Business, Denver, NC 28037.",
    requirements: "Not published. The pantry itself is no questions asked for people taking food.",
    leads: "Darlene Melton",
    programHref: "/programs/the-little-pantry",
    inquiry: { label: "How Do I Sign Up?", button: askAggyActions.pantry },
  },
  {
    id: "prayer-shawl",
    title: "Prayer Shawl Ministry",
    term: "long",
    cadence: "recurring",
    interests: ["prayer"],
    summary:
      "Make shawls for hope, comfort, and healing. Shawls can be made at home and given to a member to be blessed.",
    schedule:
      "Monthly gathering in the library. A published meeting was Sunday, October 18, 2026, 4:00–6:00 p.m., in the library. The next meeting date is not published.",
    requirements: "Open to all skill levels. New knitters and crocheters are welcome.",
    leads: "Shawn Eudy and Carla Freeman",
    programHref: "/programs#prayer-shawl",
    inquiry: { label: "How Do I Sign Up?", button: askAggyActions.prayer },
  },
  {
    id: "sewing",
    title: "Sewing Ladies",
    term: "long",
    cadence: "recurring",
    interests: ["hands-on", "children"],
    summary: "Sew, measure, cut, or iron. Projects include pillowcase dresses, stockings, and other published items.",
    schedule: "Mondays, 9:00 a.m.–noon. A room name is not published.",
    requirements: "Published ways to help are sew, measure, cut, or iron. Other requirements are not published.",
    leads: "Wanda Reynolds",
    programHref: "/programs#sewing-ladies",
    inquiry: { label: "How Do I Sign Up?", button: askAggyActions.sewing },
  },
  {
    id: "mentoring-rs",
    title: "Rock Springs mentoring",
    term: "long",
    cadence: "recurring",
    interests: ["mentoring", "children"],
    summary:
      "Pair with a student and guide them in making good decisions and handling difficult situations. Mentors and students meet weekly.",
    schedule:
      "Weekly. The October newsletter asks for mentors to spend one hour a week with a child. A meeting place is not published.",
    requirements: "Not published.",
    leads: "Mary Repko",
    programHref: "/programs#school-mentoring",
    inquiry: { label: "How Do I Sign Up?", button: askAggyActions.mentoringRs },
  },
  {
    id: "mentoring-asbury",
    title: "Asbury Academy",
    term: "long",
    cadence: "recurring",
    interests: ["mentoring", "children"],
    summary: "Mentor, tutor, and teach job skills to middle and high school students, and make facility improvements.",
    schedule: "A weekly time and location are not published.",
    requirements: "Not published.",
    leads: "Christina Sutton",
    programHref: "/programs#school-mentoring",
    inquiry: { label: "How Do I Sign Up?", button: askAggyActions.mentoringAsbury },
  },
  {
    id: "mentoring-battleground",
    title: "Battleground Elementary reading",
    term: "long",
    cadence: "recurring",
    interests: ["mentoring", "children"],
    summary: "Increase reading levels for students reading below grade level.",
    schedule: "A weekly time and location are not published.",
    requirements: "Not published.",
    leads: "Bob Smith",
    programHref: "/programs#school-mentoring",
    inquiry: { label: "How Do I Sign Up?", button: askAggyActions.mentoringBg },
  },
  {
    id: "birdies",
    title: "Birdies",
    term: "long",
    cadence: "recurring",
    interests: ["children"],
    summary:
      "Fill needs identified with Lincoln County Schools social workers, including lice kits, caps and gowns, and 100 Christmas stockings for middle and high school students.",
    schedule: "A volunteer shift is not published. The program is funded through First Thursday Lunch.",
    requirements: "Requests for help go through the school social workers. Other volunteer requirements are not published.",
    leads: "Carol Brown",
    programHref: "/programs#birdies",
    inquiry: {
      label: "How Do I Sign Up?",
      button: askAggyActions.birdies,
      caption: "Birdies",
    },
    extraInquiries: [
      {
        label: "How Do I Sign Up?",
        button: askAggyActions.stockings,
        caption: "Christmas stockings",
      },
    ],
  },
  {
    id: "rake",
    title: "Rake 'n Run",
    term: "short",
    cadence: "one-time",
    interests: ["seasonal", "hands-on"],
    summary: "Annual leaf cleanup with East Lincoln Christian Ministry. All ages are encouraged to participate.",
    schedule:
      "The published form is titled Rake 'n Run (2025). It says Saturday, November 22, meet at 9:00 a.m. in the parking lot behind the Community Garden. November 22, 2025 has passed. A current date is not published.",
    requirements:
      "The 2025 form says to bring family, friends, rakes, blowers and gas, trucks, leaf bags, and water. It will be cancelled if the weather does not permit raking. Other requirements are not published.",
    leads: "Rich Benson, named on the 2025 form",
    programHref: "/programs#rake-n-run",
    signup: { label: "Rake 'n Run (2025) form", href: rakeFormUrl },
    inquiry: { label: "How Do I Sign Up?", button: askAggyActions.rake },
  },
  {
    id: "riti",
    title: "Room in the Inn",
    term: "short",
    cadence: "recurring",
    interests: ["homeless"],
    summary:
      "Partner ministry. Provide dinner, showers, a warm bed, and breakfast with other local churches in summer and winter.",
    schedule: "Summer and winter hosting. Specific dates are not published on this site.",
    requirements: "The published signup is to text RITI to 980-389-7674.",
    programHref: "/programs#homeless",
  },
  {
    id: "gal",
    title: "Guardian ad Litem",
    term: "long",
    cadence: "recurring",
    interests: ["foster", "mentoring"],
    summary: "Court advocates for children in District Court cases involving abuse and neglect.",
    schedule: "Not published.",
    requirements:
      "The Lincoln County program recruits and trains volunteers. An application link and a background-check link are not published on this site.",
    leads: "Lilly Fostvedt",
    programHref: "/programs#foster",
    signup: {
      label: "Guardian ad Litem Facebook",
      href: "https://www.facebook.com/lcncgal/",
    },
    inquiry: { label: "How Do I Sign Up?", button: askAggyActions.gal },
  },
  {
    id: "building",
    title: "Building & Repair Team",
    term: "short",
    cadence: "recurring",
    interests: ["hands-on"],
    summary: "Build handicap ramps and decks, and make certain repairs to unsafe homes.",
    schedule: "Not published. The October newsletter says the team removed a metal ramp in September and had work scheduled for a Thursday.",
    requirements: "Not published.",
    leads: "Wally Mlynarski",
    programHref: "/programs#building-repair",
    inquiry: { label: "How Do I Sign Up?", button: askAggyActions.building },
  },
  {
    id: "meeting",
    title: "Helping Hands monthly meeting",
    term: "long",
    cadence: "recurring",
    interests: ["prayer"],
    summary:
      "Hear how the community is being served and talk with a ministry lead about a specific ministry.",
    schedule:
      "First Monday, 10:30 a.m.–12:00 p.m., Chapel, Denver United Methodist Church, 3910 N. Hwy 16 Business, Denver, NC 28037.",
    requirements: "Not published.",
    programHref: "/who-we-are#meeting",
    inquiry: { label: "Message Our Team", button: askAggyActions.meeting },
  },
  {
    id: "lakewood",
    title: "Lakewood TV sponsorship",
    term: "long",
    cadence: "recurring",
    interests: ["prayer", "hands-on"],
    summary: "Sponsor TV service for a resident room at Lakewood Care Center.",
    schedule:
      "Not a shift schedule. The October newsletter says service for all 13 TVs is $200 a month.",
    requirements: "Not published.",
    programHref: "/programs#lakewood-tv",
    inquiry: { label: "Become a Sponsor", button: askAggyActions.lakewood },
  },
  {
    id: "cac",
    title: "Child Advocacy Center",
    term: "short",
    cadence: "recurring",
    interests: ["foster", "children"],
    summary: "Partner. Fundraising events and monetary and in-kind donations. Helping Hands partners with the CAC on Christmas gifts.",
    schedule: "Not published.",
    requirements: "Not published.",
    leads: "Sue Gauthier",
    programHref: "/programs#foster",
    signup: {
      label: "Child Advocacy Center",
      href: "http://www.cac-lincolncounty.org/",
    },
    inquiry: { label: "Ask a Question", button: askAggyActions.cac },
  },
  {
    id: "amys-house",
    title: "Amy's House",
    term: "long",
    cadence: "recurring",
    interests: ["foster"],
    summary: "Partner. Volunteer or donate through Amy's House. Amy's Closet supports Amy's House.",
    schedule:
      "The October newsletter says Amy's Closet is open Tuesday–Saturday starting at 10:00 a.m. Store addresses are on the program page.",
    requirements: "The October newsletter says volunteer applications are available in the stores.",
    programHref: "/programs#amys",
    signup: {
      label: "Volunteer or donate",
      href: "https://lincolncounty-cadv.org/how-you-can-help/",
    },
  },
  {
    id: "elcm",
    title: "East Lincoln Christian Ministry",
    term: "long",
    cadence: "recurring",
    interests: ["food", "hands-on"],
    summary: "Partner. Volunteers are needed for every part of the ministry and can apply on-site.",
    schedule: "Tuesday, Thursday, and Saturday, 9:00 to noon. 4278 Catawba Burris Rd., Denver, NC.",
    requirements: "Apply on-site. Other requirements are not published here.",
    programHref: "/programs#elcm",
    signup: { label: "(704) 483-4415", href: "tel:+17044834415" },
  },
  {
    id: "missional",
    title: "Missional Network",
    term: "long",
    cadence: "recurring",
    interests: ["hands-on", "children"],
    summary:
      "Church network. Home repairs, bi-annual workdays, bi-annual community fun days, and a spring and summer program for children.",
    schedule:
      "Bi-annual workdays and fun days, plus a spring and summer children's program. The next date is not published.",
    requirements: "Not published.",
    programHref: "/programs#missional-network",
    inquiry: { label: "How Do I Sign Up?", button: askAggyActions.missional },
  },
  {
    id: "golf-volunteer",
    title: "Charlie Blackburn Memorial Golf Tournament — volunteers",
    term: "short",
    cadence: "one-time",
    interests: ["seasonal"],
    summary:
      "The annual tournament supports ministries and fellowship. Volunteer duties for the 2027 tournament are not published.",
    schedule:
      "Monday, April 26, 2027, 11:00 a.m.–6:00 p.m. Save the date. The course and a registration link are not published. The 2026 tournament was April 27.",
    requirements: "Not published.",
    programHref: "/get-involved#golf",
    signup: {
      label: "April 26, 2027 event page",
      href: "https://www.denverumc.org/events/golf-tournament/2027-04-26",
    },
    inquiry: { label: "How Do I Sign Up?", button: askAggyActions.golfVolunteer },
  },
  {
    id: "golf-sponsor",
    title: "Charlie Blackburn Memorial Golf Tournament — sponsorships",
    term: "short",
    cadence: "one-time",
    interests: ["seasonal"],
    summary: "Sponsorship levels, fees, and what a sponsor receives are not published.",
    schedule: "Monday, April 26, 2027, 11:00 a.m.–6:00 p.m. Save the date.",
    requirements: "Not published.",
    programHref: "/get-involved#golf",
    inquiry: { label: "Become a Sponsor", button: askAggyActions.golfSponsor },
  },
  {
    id: "spiritual",
    title: "Spiritual Gift Connection",
    term: "long",
    cadence: "recurring",
    interests: ["prayer"],
    summary:
      "Talk with ministry leads about service that fits your gifts and interests. Duties for a separate program by this name are not published.",
    schedule:
      "The published way to connect is the monthly meeting: first Monday, 10:30 a.m.–12:00 p.m., Chapel.",
    requirements: "Not published.",
    programHref: "/get-involved#spiritual-gifts",
    inquiry: { label: "How Do I Sign Up?", button: askAggyActions.spiritual },
  },
  {
    id: "garmon",
    title: "David Garmon fundraiser",
    term: "short",
    cadence: "one-time",
    interests: ["seasonal"],
    summary: "Support Helping Hands through the published donation form.",
    schedule: "The October newsletter lists David Moves, Edisto Island Half-Triathlon, on October 24.",
    requirements: "Not a volunteer shift. Giving uses the Support Helping Hands form.",
    signup: { label: "Support Helping Hands!", href: donateFormUrl },
  },
];
