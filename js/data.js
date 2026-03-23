// ============================================
// FUTURE LEARNING — DATA
// ============================================

const COURSES = [
  {
    id: 1, category: "tech", emoji: "💻",
    bg: "linear-gradient(135deg,#0D1426,#1a2640)",
    label: "HOT", labelColor: "#FF6B00",
    cat: "Web Development", title: "Full Stack Web Development Bootcamp",
    duration: "6 months", students: "2.4k", level: "Beginner",
    price: "₹4,999", oldPrice: "₹9,999", rating: 4.9
  },
  {
    id: 2, category: "data", emoji: "📊",
    bg: "linear-gradient(135deg,#0a1628,#0e2040)",
    label: "NEW", labelColor: "#00C8FF",
    cat: "Data Science", title: "Data Science & Machine Learning with Python",
    duration: "4 months", students: "1.8k", level: "Intermediate",
    price: "₹5,499", oldPrice: "₹10,999", rating: 4.8
  },
  {
    id: 3, category: "tech", emoji: "🤖",
    bg: "linear-gradient(135deg,#0d1020,#1a0d28)",
    label: "TRENDING", labelColor: "#A8C500",
    cat: "Artificial Intelligence", title: "AI & Deep Learning Masterclass",
    duration: "5 months", students: "3.1k", level: "Advanced",
    price: "₹6,999", oldPrice: "₹12,999", rating: 4.9
  },
  {
    id: 4, category: "design", emoji: "🎨",
    bg: "linear-gradient(135deg,#120a20,#1c0a2e)",
    label: "POPULAR", labelColor: "#E0007A",
    cat: "UI/UX Design", title: "UI/UX Design: From Figma to Product",
    duration: "3 months", students: "1.2k", level: "Beginner",
    price: "₹3,499", oldPrice: "₹6,999", rating: 4.7
  },
  {
    id: 5, category: "business", emoji: "📈",
    bg: "linear-gradient(135deg,#0a1820,#0a2010)",
    label: "HOT", labelColor: "#FF6B00",
    cat: "Digital Marketing", title: "Digital Marketing & SEO Mastery",
    duration: "2 months", students: "980", level: "Beginner",
    price: "₹2,999", oldPrice: "₹5,999", rating: 4.6
  },
  {
    id: 6, category: "tech", emoji: "🔐",
    bg: "linear-gradient(135deg,#0a1010,#102020)",
    label: "NEW", labelColor: "#00C8FF",
    cat: "Cybersecurity", title: "Ethical Hacking & Cybersecurity Fundamentals",
    duration: "4 months", students: "760", level: "Intermediate",
    price: "₹5,999", oldPrice: "₹11,999", rating: 4.8
  }
];

const INSTRUCTORS = [
  { name: "Arun Krishnan", role: "Full Stack Expert", emoji: "👨‍💻", courses: 12, rating: "4.9" },
  { name: "Priya Sharma", role: "Data Scientist", emoji: "👩‍🔬", courses: 8, rating: "4.8" },
  { name: "Rahul Dev", role: "AI/ML Engineer", emoji: "🧑‍🚀", courses: 6, rating: "4.9" },
  { name: "Meena Rajan", role: "UI/UX Designer", emoji: "👩‍🎨", courses: 10, rating: "4.7" },
  { name: "Karthik S.", role: "Cloud Architect", emoji: "👨‍💼", courses: 7, rating: "4.8" },
  { name: "Divya Nair", role: "Cybersecurity Lead", emoji: "👩‍💻", courses: 5, rating: "4.9" },
  { name: "Sanjay Kumar", role: "Mobile Dev", emoji: "🧑‍💻", courses: 9, rating: "4.7" },
  { name: "Anjali Menon", role: "Digital Marketing", emoji: "👩‍🏫", courses: 6, rating: "4.6" }
];

const TESTIMONIALS = [
  {
    text: "Future Learning completely transformed my career. The Full Stack bootcamp was incredibly structured — I landed a job at a top MNC within 2 months of completing the course. Best investment I ever made!",
    name: "Vikram Anand", course: "Full Stack Web Dev", emoji: "🧑‍💻", stars: 5
  },
  {
    text: "I was skeptical about online learning, but the live classes and personal mentoring here are next level. The instructors genuinely care about your progress. I went from zero to a data analyst in 5 months!",
    name: "Sneha Pillai", course: "Data Science", emoji: "👩‍🔬", stars: 5
  },
  {
    text: "The offline classroom experience is world-class. State-of-the-art labs, dedicated instructors, and an amazing peer community. Future Learning is hands down the best training institute I've attended.",
    name: "Arjun Balasubramaniam", course: "AI & ML", emoji: "🧑‍🚀", stars: 5
  },
  {
    text: "I enrolled in the UI/UX Design course and the curriculum is spot on with industry needs. Already freelancing and earning 3x my previous salary. Thank you Future Learning!",
    name: "Kavya Reddy", course: "UI/UX Design", emoji: "👩‍🎨", stars: 5
  }
];
