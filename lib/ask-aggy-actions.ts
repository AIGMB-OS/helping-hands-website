/**
 * Dashboard button labels the public site asks Ask Aggy to open.
 * widget.js matches these to configuration.widget.buttons[].label
 * (trimmed, case-insensitive, 80 characters max).
 * They are not created by this website.
 */
export const askAggyActions = {
  asbury: "Sign up: Asbury Resource Center",
  backpacks: "Sign up: Backpacks for Kids",
  garden: "Sign up: Community Garden",
  lunch: "Sign up: First Thursday Lunch",
  lunchDesserts: "Sign up: First Thursday desserts",
  fafSort: "Sign up: Furnish a Future sorting",
  fafMove: "Sign up: Furnish a Future moving",
  pantry: "Sign up: The Little Pantry",
  prayer: "Sign up: Prayer Shawl Ministry",
  sewing: "Sign up: Sewing Ladies",
  mentoringRs: "Sign up: Rock Springs mentoring",
  mentoringAsbury: "Sign up: Asbury Academy",
  mentoringBg: "Sign up: Battleground reading",
  rake: "Sign up: Rake n Run",
  building: "Sign up: Building and Repair",
  gal: "Sign up: Guardian ad Litem",
  cac: "Ask a Question: Child Advocacy Center",
  golfVolunteer: "Sign up: Golf tournament",
  golfSponsor: "Become a Sponsor: Golf tournament",
  spiritual: "Sign up: Spiritual Gift Connection",
  lakewood: "Become a Sponsor: Lakewood TV",
  birdies: "Sign up: Birdies",
  stockings: "Sign up: Christmas stockings",
  missional: "Sign up: Missional Network",
  meeting: "Message Our Team",
  pantryQuestion: "Ask a Question: The Little Pantry",
  backpacksQuestion: "Ask a Question: Backpacks for Kids",
  gardenQuestion: "Ask a Question: Community Garden",
  asburyQuestion: "Ask a Question: Asbury Resource Center",
  fafQuestion: "Ask a Question: Furnish a Future",
  buildingQuestion: "Ask a Question: Building and Repair",
  birdiesQuestion: "Ask a Question: Birdies",
  mentoringQuestion: "Ask a Question: School Mentoring",
  prayerQuestion: "Ask a Question: Prayer Shawl Ministry",
  lunchQuestion: "Ask a Question: First Thursday Lunch",
  sunrise: "Sign up: Sunrise Fall Festival",
} as const;

export type AskAggyActionLabel = (typeof askAggyActions)[keyof typeof askAggyActions];

export const volunteerThankYou =
  "Thank you for your interest in volunteering with Helping Hands! Your information has been sent to our team. Someone will be in touch with you about the next steps.";

export const signupGeniusBackpacks =
  "https://www.signupgenius.com/go/20F0D4EAFA823AAFB6-50558396-20242025";
