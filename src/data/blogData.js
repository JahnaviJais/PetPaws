import consultationImg from "../assets/AboutUs/consultation.png";
import groomingAreaImg from "../assets/AboutUs/grooming-area.png";
import playAreaImg from "../assets/AboutUs/play-area.png";
import nutritionImg from "../assets/home/nutrition.jpg";
import playtimeImg from "../assets/home/playtime.jpg";
import petVisitImg from "../assets/home/pet-visit.jpg";

export const blogCategories = [
  "All Categories",
  "Health & Wellness",
  "Nutrition & Diet",
  "Grooming & Hygiene",
  "Play & Training",
];

export const blogArticles = [
  {
    id: "signs-pet-needs-checkup",
    category: "Health & Wellness",
    date: "15 Dec 2025",
    title: "Signs Your Pet May Need a Checkup",
    author: "Sarah Miller",
    readTime: "4 min read",
    image: playtimeImg,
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
    image: nutritionImg,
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
    image: groomingAreaImg,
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
    id: "daily-playtime-matters",
    category: "Play & Training",
    date: "28 Nov 2025",
    title: "Why Daily Playtime Keeps Pets Happy",
    author: "Sarah Miller",
    readTime: "3 min read",
    image: playAreaImg,
    cardImage: consultationImg,
    excerpt:
      "Easy indoor and outdoor enrichment ideas to support healthy movement, curiosity, and joyful companionship.",
    content: [
      "Dedicated playtime gives pets both physical exercise and mental stimulation, helping ease boredom and encourage restful sleep.",
      "For dogs, mixing brisk walks with sniff breaks, gentle fetch, or short recall games keeps minds engaged without over-exercising joints.",
      "Indoor cats thrive on short, energetic sessions with feather wands, puzzle feeders, and cozy climbing perches that mimic natural stalking and pouncing instincts.",
      "Even ten to fifteen minutes of focused, screen-free play each day strengthens trust and keeps your companion feeling loved.",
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
      "Stay proactive with understanding your pet's everyday needs and noticing changes in their well-being.",
    tips: [
      {
        title: "Schedule Regular Checkups",
        description:
          "Keep up with routine veterinary visits to monitor your pet's overall health.",
      },
      {
        title: "Notice Behaviour Changes",
        description:
          "Pay attention to changes in appetite, energy, sleep patterns, or behaviour.",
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
    headline: "Good Meals Fuel Happy Days.",
    description:
      "Thoughtful feeding habits support healthy growth, steady energy, and comfortable digestion at every age.",
    tips: [
      {
        title: "Measure Daily Portions",
        description:
          "Follow feeding guides suited to your pet's age, weight, and activity level.",
      },
      {
        title: "Keep Fresh Water Nearby",
        description:
          "Refresh water bowls daily and clean them regularly to encourage steady hydration.",
      },
      {
        title: "Transition Foods Gradually",
        description:
          "Blend any new diet slowly over a week to avoid upsetting sensitive stomachs.",
      },
    ],
  },
  {
    id: "grooming-hygiene",
    number: "03",
    tabLabel: "Grooming & Hygiene",
    eyebrow: "Grooming & Hygiene",
    headline: "Clean Coats, Comfortable Paws.",
    description:
      "Simple weekly grooming routines keep skin healthy, prevent matting, and help pets feel fresh every day.",
    tips: [
      {
        title: "Brush Consistently",
        description:
          "Remove loose fur and prevent tangles with a brush matched to your pet's coat.",
      },
      {
        title: "Check Nails & Paws",
        description:
          "Trim overgrown nails gently and wipe muddy paws after outdoor walks.",
      },
      {
        title: "Use Pet-Safe Cleansers",
        description:
          "Stick to gentle shampoos and wipes formulated specifically for dogs and cats.",
      },
    ],
  },
  {
    id: "exercise-stimulation",
    number: "04",
    tabLabel: "Exercise & Mental Stimulation",
    eyebrow: "Exercise & Mental Stimulation",
    headline: "Active Paws, Calm Minds.",
    description:
      "Daily movement and curious play help pets release energy, build confidence, and bond closely with you.",
    tips: [
      {
        title: "Create a Daily Walk Habit",
        description:
          "Short, regular outings keep muscles strong and let dogs explore new scents.",
      },
      {
        title: "Rotate Enrichment Toys",
        description:
          "Swap puzzle toys and teaser wands weekly so playtime continues to feel exciting.",
      },
      {
        title: "Practice Positive Training",
        description:
          "Use brief, reward-based sessions to reinforce helpful habits and build trust.",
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
    title: "Build Healthy Routines",
    description:
      "Maintain consistent feeding, grooming, and activity schedules.",
  },
  {
    number: "03",
    title: "Keep Them Safe",
    description:
      "Create a comfortable environment free from common household hazards.",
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
