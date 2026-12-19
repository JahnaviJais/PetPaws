import consultationImg from "../assets/AboutUs/consultation.png";
import groomingAreaImg from "../assets/AboutUs/grooming-area.png";
import playAreaImg from "../assets/AboutUs/play-area.png";
import nutritionImg from "../assets/home/nutrition.jpg";
import playtimeImg from "../assets/home/playtime.jpg";
import petVisitImg from "../assets/home/pet-visit.jpg";
import puppyKittenImg from "../assets/home/why-choose-us.jpg";
import seniorCareImg from "../assets/OurServices/senior-care.png";
import playtime from "../assets/blog/playtimeImg.png";
import petVisit from "../assets/blog/pet-visit.png";
import nutrition from "../assets/blog/nutrition.png";

export const blogCategories = [
  "All Categories",
  "Health & Wellness",
  "Nutrition & Diet",
  "Grooming & Hygiene",
  "Training & Behaviour",
  "Playtime & Lifestyle",
  "Puppy & Kitten Care",
  "Senior Pet Care",
];

export const blogArticles = [
  {
    id: "signs-pet-needs-checkup",
    category: "Health & Wellness",
    date: "15 Dec 2025",
    title: "Signs Your Pet May Need a Checkup",
    author: "Sarah Miller",
    readTime: "4 min read",
    image: playtime,
    cardImage: petVisitImg,
    excerpt:
      "Learn to recognize subtle changes in energy, appetite, and daily habits so you can schedule timely care for your furry friend.",
    content: [
      "Pets are remarkably good at hiding discomfort, which is why paying attention to small shifts in their everyday routine matters so much. Noticing a change early makes it easier for your veterinarian to support your companion quickly and comfortably.",
      "Keep an eye on appetite and water intake first. Skipping a meal occasionally can happen, but consistent disinterest in food, sudden weight changes, or drinking far more water than usual are worth discussing with a vet.",
      "Energy levels, sleep habits, and mobility also tell an important story. Stiffness after resting, reluctance to climb stairs, or withdrawing from favorite play sessions can signal discomfort that benefits from a routine checkup.",
      "When in doubt, keeping a short note of what you notice—and when it started—helps your veterinary team give the most accurate guidance during your visit.",
    ],
  },
  {
    id: "balanced-feeding-routine",
    category: "Nutrition & Diet",
    date: "10 Dec 2025",
    title: "Building a Balanced Feeding Routine",
    author: "Sarah Miller",
    readTime: "5 min read",
    image: nutrition,
    cardImage: nutritionImg,
    excerpt:
      "Simple habits for consistent mealtimes, proper portions, and keeping fresh water available for every stage of life.",
    content: [
      "A predictable feeding schedule supports steady digestion, healthy energy levels, and calmer daily habits for both dogs and cats. Most adult pets do well with measured meals served around the same times each day.",
      "Portion sizes depend on age, breed, activity level, and overall health. Measuring dry and wet food with a proper scoop instead of guessing helps prevent accidental overfeeding over time.",
      "Always pair balanced meals with clean, fresh drinking water refreshed daily. Some cats especially appreciate shallow bowls or gentle flowing fountains placed away from their food dish.",
      "If you are transitioning to a new formula, blend it gradually with your pet's current food over seven to ten days so their stomach adjusts comfortably.",
    ],
  },
  {
    id: "brush-cuddle-healthier-coat",
    category: "Grooming & Hygiene",
    date: "04 Dec 2025",
    title: "A Brush, a Cuddle, a Healthier Coat",
    author: "Sarah Miller",
    readTime: "4 min read",
    image: petVisit,
    cardImage: groomingAreaImg,
    excerpt:
      "How calm at-home brushing sessions reduce shedding, prevent tangles, and strengthen the bond with your companion.",
    content: [
      "Regular brushing does more than keep furniture free of loose fur—it spreads natural skin oils along the coat, improves airflow, and prevents uncomfortable knots before they tighten.",
      "Choose a brush suited to your pet's coat length and density. Short-haired pets often love soft rubber grooming mitts, while longer coats benefit from gentle slicker brushes and wide-tooth combs.",
      "Keep sessions brief and positive, pairing gentle strokes with calm praise or a small treat so grooming feels like quiet bonding time rather than a chore.",
      "Brushing also gives you a regular chance to check paws, ears, and skin for dryness, burrs, or irritation that might need attention.",
    ],
  },
  {
    id: "positive-training-habits",
    category: "Training & Behaviour",
    date: "30 Nov 2025",
    title: "Positive Training Habits That Build Trust",
    author: "Sarah Miller",
    readTime: "5 min read",
    image: playAreaImg,
    cardImage: playAreaImg,
    excerpt:
      "Use gentle rewards, clear cues, and short daily practice sessions to encourage calm behaviour and deepen your bond.",
    content: [
      "Positive reinforcement helps pets learn quickly while keeping them relaxed and eager to cooperate. Rewarding calm behaviour right as it happens makes it clear what you would like them to repeat.",
      "Keep training sessions brief—five to ten minutes at a time—so your pet stays focused and enjoys the process. Ending on an easy win builds confidence for both of you.",
      "Consistency across the whole household matters too. Agreeing on the same cues and boundaries helps avoid confusion around everyday habits like leash walking, greetings, and settling down.",
      "If you notice sudden behaviour changes alongside lower energy or reduced appetite, check in with your veterinarian before assuming it is purely a training issue.",
    ],
  },
  {
    id: "daily-playtime-matters",
    category: "Playtime & Lifestyle",
    date: "26 Nov 2025",
    title: "Why Daily Playtime Keeps Pets Happy",
    author: "Sarah Miller",
    readTime: "3 min read",
    image: playtimeImg,
    cardImage: playtimeImg,
    excerpt:
      "Easy indoor and outdoor enrichment ideas to support healthy movement, curiosity, and joyful companionship.",
    content: [
      "Dedicated playtime gives pets both physical exercise and mental stimulation, helping ease boredom and encourage restful sleep.",
      "For dogs, mixing brisk walks with sniff breaks, gentle fetch, or short recall games keeps minds engaged without over-exercising joints.",
      "Indoor cats thrive on short, energetic sessions with feather wands, puzzle feeders, and cozy climbing perches that mimic natural stalking and pouncing instincts.",
      "Even ten to fifteen minutes of focused, screen-free play each day strengthens trust and keeps your companion feeling loved.",
    ],
  },
  {
    id: "welcoming-puppy-or-kitten",
    category: "Puppy & Kitten Care",
    date: "21 Nov 2025",
    title: "Welcoming a New Puppy or Kitten Home",
    author: "Sarah Miller",
    readTime: "6 min read",
    image: puppyKittenImg,
    cardImage: puppyKittenImg,
    excerpt:
      "A gentle starter checklist for setting up a safe space, early routines, and your little companion's first vet visit.",
    content: [
      "Bringing home a young puppy or kitten is an exciting milestone. Start by creating a quiet, cozy corner with soft bedding, fresh water, and safe chew or play toys so they have a secure place to settle in.",
      "Young pets feel most comfortable with predictable rhythms. Gentle routines for meals, bathroom breaks, naps, and supervised play help build trust quickly during those first few weeks.",
      "Pet-proof your living area by tucking away loose cables, small objects, toxic plants, and household cleaners before curious paws start exploring.",
      "Schedule an early wellness visit with your veterinarian to review vaccination timelines, growth milestones, nutrition choices, and preventive care tailored to your new friend.",
    ],
  },
  {
    id: "keeping-senior-pets-comfortable",
    category: "Senior Pet Care",
    date: "15 Nov 2025",
    title: "Keeping Senior Pets Comfortable & Happy",
    author: "Sarah Miller",
    readTime: "5 min read",
    image: seniorCareImg,
    cardImage: seniorCareImg,
    excerpt:
      "Thoughtful ways to support joints, nutrition, daily rest, and routine checkups during your pet's golden years.",
    content: [
      "As dogs and cats enter their senior years, small home adjustments can make everyday life much more comfortable. Supportive orthopedic beds, non-slip rugs, and easy-to-reach water bowls help take pressure off aging joints.",
      "Regular, gentle movement remains important—try shorter, more frequent walks for dogs or low-impact interactive play for older cats so they stay active without overexertion.",
      "Nutritional needs often shift with age too. Ask your veterinarian whether a senior-formulated diet, portion adjustment, or hydration boost would suit your companion best.",
      "More frequent wellness checkups help catch age-related changes early, keeping your loyal friend feeling loved, relaxed, and comfortable.",
    ],
  },
  {
    id: "routine-wellness-visit-guide",
    category: "Health & Wellness",
    date: "08 Nov 2025",
    title: "What to Expect at a Routine Wellness Visit",
    author: "Sarah Miller",
    readTime: "4 min read",
    image: consultationImg,
    cardImage: consultationImg,
    excerpt:
      "Make every veterinary appointment calmer and more productive with simple preparation tips for pet parents.",
    content: [
      "Routine wellness visits give your veterinarian a clear baseline of your pet's health—from weight and coat condition to teeth, ears, heart, and mobility.",
      "Before arriving, jot down any small questions about diet, energy, sleep, or behaviour. Bringing previous vaccination or medical records is especially helpful for a first visit.",
      "A familiar blanket or favorite small treat can make waiting rooms and exam tables feel far more reassuring for nervous companions.",
      "Leaving with a clear preventive care plan helps you stay confident about vaccinations, parasite prevention, and daily wellness at home.",
    ],
  },
];

export const quickTipTabs = [
  {
    id: "health-wellness",
    number: "01",
    tabLabel: "Health & Wellness",
    eyebrow: "Health & Wellness",
    headline: "A Little Attention Goes a Long Way.",
    description:
      "Good health starts with understanding your pet's everyday needs and noticing changes in their behaviour.",
    tips: [
      {
        title: "Schedule Regular Checkups",
        description:
          "Keep up with veterinary wellness visits to monitor your pet's overall health.",
      },
      {
        title: "Notice Behaviour Changes",
        description:
          "Pay attention to changes in appetite, energy, sleeping patterns, or behaviour.",
      },
      {
        title: "Stay Up to Date",
        description:
          "Discuss appropriate vaccinations and preventive care with your veterinarian.",
      },
    ],
  },
  {
    id: "nutrition-feeding",
    number: "02",
    tabLabel: "Nutrition & Healthy Feeding",
    eyebrow: "Nutrition & Healthy Feeding",
    headline: "Good Food. Happy Tummies.",
    description:
      "A balanced feeding routine helps support your pet's health, energy, and overall well-being.",
    tips: [
      {
        title: "Choose Suitable Food",
        description:
          "Select food appropriate for your pet's species, age, and individual nutritional needs.",
      },
      {
        title: "Maintain Feeding Routines",
        description:
          "Follow consistent meal timings and suitable portion sizes.",
      },
      {
        title: "Keep Fresh Water Available",
        description:
          "Make sure your pet always has access to clean drinking water.",
      },
    ],
  },
  {
    id: "grooming-hygiene",
    number: "03",
    tabLabel: "Grooming & Hygiene",
    eyebrow: "Grooming & Hygiene",
    headline: "Clean Paws. Healthy Coats. Happy Pets.",
    description:
      "Regular grooming is about more than appearance. It helps maintain hygiene and everyday comfort.",
    tips: [
      {
        title: "Brush Regularly",
        description:
          "Choose a brushing routine suitable for your pet's coat type to help prevent tangles.",
      },
      {
        title: "Check Their Paws",
        description:
          "Look for dirt, irritation, or anything unusual between their paw pads.",
      },
      {
        title: "Maintain Hygiene",
        description:
          "Keep up with appropriate bathing, nail care, and dental hygiene.",
      },
    ],
  },
  {
    id: "exercise-stimulation",
    number: "04",
    tabLabel: "Exercise & Mental Stimulation",
    eyebrow: "Exercise & Mental Stimulation",
    headline: "More Playtime. More Happy Moments.",
    description:
      "Physical activity and mental stimulation help keep pets engaged, active, and entertained.",
    tips: [
      {
        title: "Make Time for Play",
        description:
          "Include enjoyable games and activities in your pet's daily routine.",
      },
      {
        title: "Try Interactive Toys",
        description:
          "Use suitable puzzle toys and enrichment activities to encourage curiosity.",
      },
      {
        title: "Explore Together",
        description:
          "Enjoy walks and outdoor activities appropriate for your pet's age and abilities.",
      },
    ],
  },
];

export const parentingReminders = [
  {
    number: "01",
    title: "Give Them Attention",
    description: "Spend quality time with your furry companion every day.",
  },
  {
    number: "02",
    title: "Keep Them Safe",
    description:
      "Create a comfortable environment free from common household hazards.",
  },
  {
    number: "03",
    title: "Build Healthy Routines",
    description:
      "Maintain consistent feeding, grooming, and activity schedules.",
  },
  {
    number: "04",
    title: "Ask the Experts",
    description: "Consult your veterinarian whenever you have health concerns.",
  },
];

export const newsletterFeatures = [
  {
    number: "01",
    title: "Helpful Pet Care Guides",
    description: "Practical advice to make everyday pet parenting easier.",
  },
  {
    number: "02",
    title: "Health & Wellness Tips",
    description:
      "Helpful reminders and information to support your pet's well-being.",
  },
  {
    number: "03",
    title: "Grooming & Lifestyle Ideas",
    description:
      "Discover simple ways to keep your furry companions comfortable and happy.",
  },
  {
    number: "04",
    title: "Latest Stories & Updates",
    description: "Stay connected with new articles and updates from Pet Paws.",
  },
];
