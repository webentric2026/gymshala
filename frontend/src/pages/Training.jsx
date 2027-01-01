import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Seo from "../components/Seo";
import { FAQS } from "../lib/training-data";
import heroImg from "../assets/imgs/physique-arm-flex-selfie.webp";
import coachingImg from "../assets/vids/dumbbell-curl-coaching-poster.webp";
import dietImg from "../assets/imgs/diet-plan.webp";
import groupImg from "../assets/vids/group-fitness-class-poster.webp";

/* ------------------------------------------------------------------ */
/* Workout plans                                                       */
/* ------------------------------------------------------------------ */

const WORKOUT_PLANS = [
  {
    id: "beginner",
    label: "Beginner",
    title: "Beginner Full-Body Workout Plan",
    level: "Beginner",
    frequency: "3 days / week",
    duration: "60 min",
    goal: "Build strength & habit",
    intro:
      "The perfect first 8–12 weeks at any gym: three full-body sessions that teach the basic movements — squat, press, row and hinge — with light weights and plenty of coaching on form. Alternate Day A and Day B each week (A-B-A, then B-A-B).",
    days: [
      {
        name: "Day A — Full Body",
        exercises: [
          ["Goblet Squat", "3 × 10–12", "90 sec"],
          ["Dumbbell Bench Press", "3 × 10", "90 sec"],
          ["One-Arm Dumbbell Row", "3 × 10 / side", "60 sec"],
          ["Dumbbell Romanian Deadlift", "2 × 12", "90 sec"],
          ["Plank", "3 × 30 sec", "60 sec"],
        ],
      },
      {
        name: "Day B — Full Body",
        exercises: [
          ["Leg Press", "3 × 12", "90 sec"],
          ["Lat Pulldown", "3 × 10–12", "90 sec"],
          ["Seated Cable Row", "2 × 12", "60 sec"],
          ["Dumbbell Shoulder Press", "2 × 10", "60 sec"],
          ["Bicep Curl + Tricep Pushdown (superset)", "2 × 12", "60 sec"],
        ],
      },
    ],
    tip: "Finish with a 10-minute easy walk on the treadmill. Add a little weight only when you can complete every set with good form.",
  },
  {
    id: "fat-loss",
    label: "Fat Loss",
    title: "Fat Loss HIIT & Strength Plan",
    level: "All levels",
    frequency: "4 days / week",
    duration: "45–55 min",
    goal: "Burn fat, keep muscle",
    intro:
      "Fat loss works best when strength training protects your muscle and cardio creates the calorie deficit. This plan pairs two full-body strength circuits with two HIIT days on our spin bikes, treadmills and steppers — at Gymshala, Paschim Vihar.",
    days: [
      {
        name: "Day 1 — Strength Circuit",
        exercises: [
          ["Goblet Squat", "3 rounds × 40 sec work", "20 sec"],
          ["Push-Ups (or knee push-ups)", "3 rounds × 40 sec", "20 sec"],
          ["Bent-Over Dumbbell Row", "3 rounds × 40 sec", "20 sec"],
          ["Glute Bridge", "3 rounds × 40 sec", "20 sec"],
          ["Dead Bug Core", "3 rounds × 40 sec", "20 sec"],
        ],
      },
      {
        name: "Day 2 — HIIT Cardio",
        exercises: [
          ["Spin Bike / Treadmill Intervals", "8 × (30 sec hard / 60 sec easy)", "—"],
          ["Step-Up Workout", "2 × 40 sec on / 20 sec off", "60 sec"],
          ["Bodyweight Circuit (squats, push-ups, lunges)", "2 rounds", "90 sec"],
        ],
      },
      {
        name: "Day 3 — Full-Body Strength",
        exercises: [
          ["Leg Press", "3 × 12", "90 sec"],
          ["Chest Press Machine", "3 × 10–12", "90 sec"],
          ["Lat Pulldown", "3 × 10–12", "90 sec"],
          ["Step-Ups", "2 × 10 / leg", "60 sec"],
          ["Tricep Pushdown", "2 × 12", "60 sec"],
        ],
      },
      {
        name: "Day 4 — HIIT + Core",
        exercises: [
          ["Treadmill Incline Intervals", "6 × (40 sec fast / 80 sec easy)", "—"],
          ["Mountain Climbers", "2 × 40 sec", "60 sec"],
          ["Plank + Side Plank", "2 × 30 sec each", "60 sec"],
        ],
      },
    ],
    tip: "Training alone is not enough — pair this plan with our fat-loss diet chart below and aim for a small, sustainable calorie deficit.",
  },
  {
    id: "muscle",
    label: "Muscle Gain",
    title: "Muscle Building Push / Pull / Legs Plan",
    level: "Intermediate",
    frequency: "6 days / week",
    duration: "75 min",
    goal: "Hypertrophy & size",
    intro:
      "The classic Push/Pull/Legs split trains every muscle twice a week for maximum growth. Run Push → Pull → Legs, rest a day, then repeat. Eat in a slight calorie surplus with high protein (see diet plans below) and chase progressive overload every week.",
    days: [
      {
        name: "Push — Chest, Shoulders, Triceps",
        exercises: [
          ["Barbell Bench Press", "4 × 6–10", "2 min"],
          ["Incline Dumbbell Press", "3 × 8–12", "90 sec"],
          ["Overhead Press", "3 × 8–10", "90 sec"],
          ["Lateral Raises", "3 × 12–15", "60 sec"],
          ["Tricep Pushdown", "3 × 10–12", "60 sec"],
        ],
      },
      {
        name: "Pull — Back & Biceps",
        exercises: [
          ["Barbell Row", "4 × 8–10", "2 min"],
          ["Lat Pulldown", "3 × 10–12", "90 sec"],
          ["Seated Cable Row", "3 × 10–12", "90 sec"],
          ["Face Pulls", "2 × 15", "60 sec"],
          ["Barbell Curl", "3 × 8–12", "60 sec"],
        ],
      },
      {
        name: "Legs — Quads, Hamstrings, Calves",
        exercises: [
          ["Barbell Squat", "4 × 6–10", "2–3 min"],
          ["Leg Press", "3 × 10–12", "90 sec"],
          ["Romanian Deadlift", "3 × 10", "90 sec"],
          ["Leg Curl + Leg Extension", "2 × 12 (superset)", "60 sec"],
          ["Standing Calf Raises", "4 × 12–15", "60 sec"],
        ],
      },
    ],
    tip: "Take a full rest day after Legs before repeating the split, and sleep 7–8 hours — muscles grow during recovery, not during the workout.",
  },
  {
    id: "strength",
    label: "Strength",
    title: "Strength & Powerlifting Plan",
    level: "Intermediate–Advanced",
    frequency: "4 days / week",
    duration: "90 min",
    goal: "Squat, bench & deadlift",
    intro:
      "Built around the big three lifts — squat, bench press and deadlift — this 4-day plan uses low-rep, heavy sets with proper technique coaching. Always train these lifts with a spotter at Gymshala, Paschim Vihar, and log every session.",
    days: [
      {
        name: "Day 1 — Squat Focus",
        exercises: [
          ["Back Squat", "5 × 5", "3 min"],
          ["Pause Squat", "2 × 3", "2 min"],
          ["Leg Press", "2 × 8", "90 sec"],
          ["Plank", "3 × 45 sec", "60 sec"],
        ],
      },
      {
        name: "Day 2 — Bench Focus",
        exercises: [
          ["Barbell Bench Press", "5 × 5", "3 min"],
          ["Incline Dumbbell Press", "3 × 8", "90 sec"],
          ["Weighted Dips / Chest Press", "3 × 8", "90 sec"],
          ["Tricep Pushdown", "2 × 10–12", "60 sec"],
        ],
      },
      {
        name: "Day 3 — Deadlift Focus",
        exercises: [
          ["Deadlift", "5 × 3–5", "3–5 min"],
          ["Barbell Row", "4 × 8", "2 min"],
          ["Hip Thrust", "3 × 8–10", "90 sec"],
          ["Leg Curl", "2 × 12", "60 sec"],
        ],
      },
      {
        name: "Day 4 — Overhead & Accessories",
        exercises: [
          ["Overhead Press", "5 × 5", "2–3 min"],
          ["Lat Pulldown", "3 × 10", "90 sec"],
          ["Lateral Raises", "3 × 12–15", "60 sec"],
          ["Barbell Curl", "2 × 10–12", "60 sec"],
        ],
      },
    ],
    tip: "When you complete all sets at a weight, add 2.5 kg next week. Form and safety come before ego — our trainers will check your technique every heavy session.",
  },
];

/* ------------------------------------------------------------------ */
/* Diet plans                                                          */
/* ------------------------------------------------------------------ */

const DIET_PLANS = [
  {
    id: "veg-gain",
    label: "Veg · Muscle Gain",
    title: "Vegetarian Muscle-Gain Diet Plan",
    target: "~2,700 kcal · ~120 g protein",
    note: "Pure-veg Indian meals built around paneer, dal, curd, milk and whey. Adjust portions up or down by ±200 kcal based on your weight trend.",
    meals: [
      ["Breakfast", "Oats (50 g) cooked in milk (250 ml) with 1 banana + 1 tbsp peanut butter — or poha/upma with curd", "~620", "~24 g"],
      ["Mid-Morning", "Whey protein shake (1 scoop) + 1 apple", "~180", "~25 g"],
      ["Lunch", "2 roti + 1½ katori cooked rice + dal + sabzi + paneer (80 g) + salad", "~900", "~32 g"],
      ["Pre-Workout", "1 banana + black coffee (no sugar)", "~110", "~1 g"],
      ["Dinner", "Moong dal khichdi (1½ katori) + paneer bhurji (80 g) + 1 roti + curd", "~750", "~30 g"],
      ["Before Bed (optional)", "Warm milk (200 ml) or a bowl of hung curd", "~140", "~8 g"],
    ],
  },
  {
    id: "nonveg-gain",
    label: "Non-Veg · Muscle Gain",
    title: "Non-Veg Muscle-Gain Diet Plan",
    target: "~2,800 kcal · ~155 g protein",
    note: "Egg- and chicken-based high-protein meals for faster muscle gain. Swap chicken with fish or soya chunks if you prefer.",
    meals: [
      ["Breakfast", "3-egg masala omelette + 2 slices brown bread + 250 ml milk", "~650", "~35 g"],
      ["Mid-Morning", "Whey protein shake (1 scoop) + 1 banana", "~230", "~26 g"],
      ["Lunch", "Grilled chicken breast (100 g) + 1½ katori rice + dal + sabzi + salad", "~800", "~45 g"],
      ["Pre-Workout", "1 banana + black coffee (no sugar)", "~110", "~1 g"],
      ["Dinner", "Egg curry (3 eggs) or fish curry (120 g) + 2 roti + sabzi + curd", "~850", "~42 g"],
      ["Before Bed (optional)", "Warm milk (200 ml)", "~140", "~8 g"],
    ],
  },
  {
    id: "fat-loss",
    label: "Fat Loss",
    title: "Vegetarian Fat-Loss Diet Plan",
    target: "~1,750 kcal · ~100 g protein",
    note: "High-protein, high-fibre meals that keep you full on fewer calories. Weigh yourself weekly and adjust by ~150 kcal if progress stalls for 2 weeks.",
    meals: [
      ["Breakfast", "Vegetable daliya upma (1 bowl) + skim-milk coffee, no sugar — or sprouts bowl + 1 fruit", "~350", "~12 g"],
      ["Mid-Morning", "Whey protein shake, unsweetened (1 scoop) + 1 apple/guava", "~160", "~25 g"],
      ["Lunch", "1 roti + 1 katori dal + large salad + grilled paneer/soya chaap (100 g)", "~550", "~32 g"],
      ["Evening Snack", "Roasted makhana or chana (1 fistful) + green tea", "~150", "~6 g"],
      ["Dinner", "Vegetable soup + paneer/tofu stir-fry (100 g) + 1 small roti or 1 katori khichdi", "~500", "~28 g"],
    ],
  },
];

/* ------------------------------------------------------------------ */

const STEPS = [
  {
    n: "01",
    title: "Free Assessment",
    desc: "Visit Gymshala in Paschim Vihar for a free trial workout. A coach checks your experience, injuries and goal before writing anything down.",
  },
  {
    n: "02",
    title: "Your Plan Is Built",
    desc: "You get a structured workout plan and a veg or non-veg diet chart matched to your body weight, schedule and food preference.",
  },
  {
    n: "03",
    title: "Train, Track, Review",
    desc: "Train in morning or evening batches, log every workout, and review progress with your coach every few weeks to adjust the plan.",
  },
];

const TIPS = [
  {
    title: "Progressive Overload",
    desc: "Add a little weight or an extra rep every week. Small, consistent jumps beat occasional max efforts.",
  },
  {
    title: "Protein Every Meal",
    desc: "Aim roughly 1.6–2 g protein per kg of body weight daily for muscle gain, spread across your meals — our diet charts above show how.",
  },
  {
    title: "Warm Up Properly",
    desc: "Spend 5–10 minutes on light cardio and mobility, then warm-up sets with the bar before your working sets.",
  },
  {
    title: "Sleep & Recover",
    desc: "7–8 hours of sleep and at least one full rest day a week. Training breaks muscle down; recovery builds it back stronger.",
  },
  {
    title: "Track Everything",
    desc: "Log weights, reps and body weight. Take progress photos every 4 weeks — the mirror lies, the logbook doesn't.",
  },
  {
    title: "Consistency Wins",
    desc: "A simple plan followed for 6 months beats a perfect plan followed for 6 days. Show up, especially on low-motivation days.",
  },
];


function TabBar({ items, active, onChange, ariaLabel }) {
  return (
    <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0" role="tablist" aria-label={ariaLabel}>
      {items.map((item) => {
        const isActive = active === item.id;
        return (
          <button
            key={item.id}
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(item.id)}
            className={`shrink-0 whitespace-nowrap rounded-none px-5 py-2 text-xs font-bold uppercase tracking-widest transition active:scale-95 ${
              isActive
                ? "bg-[#feff00] text-black"
                : "border border-white/15 text-gray-300 hover:border-[#feff00]/70 hover:text-[#feff00]"
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

export default function Training() {
  const [activeWorkout, setActiveWorkout] = useState(WORKOUT_PLANS[0].id);
  const [activeDiet, setActiveDiet] = useState(DIET_PLANS[0].id);

  const workout = WORKOUT_PLANS.find((p) => p.id === activeWorkout);
  const diet = DIET_PLANS.find((p) => p.id === activeDiet);

  const faqSchema = {
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  const breadcrumbSchema = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://gymshala.vn-nawal02.workers.dev/" },
      {
        "@type": "ListItem",
        position: 2,
        name: "Training & Workout Plans",
        item: "https://gymshala.vn-nawal02.workers.dev/training-and-workout",
      },
    ],
  };

  return (
    <main className="min-h-screen bg-[#141414] font-sans text-white antialiased">
      <Seo path="/training-and-workout" jsonLd={[faqSchema, breadcrumbSchema]} />
      <Navbar />

      {/* Page header */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="pointer-events-none absolute -left-32 top-0 h-[320px] w-[320px] rounded-none bg-[#feff00]/10 blur-[120px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[1.15fr_0.85fr] lg:px-10">
          <div data-aos="fade-up">
            <nav aria-label="Breadcrumb" className="text-xs font-bold uppercase tracking-widest text-gray-400">
              <Link to="/" className="transition hover:text-[#feff00]">Home</Link>
              <span aria-hidden className="mx-2 text-gray-600">/</span>
              <span aria-current="page" className="text-[#feff00]">Training &amp; Workout</span>
            </nav>
            <h1 className="mt-4 max-w-2xl text-4xl font-black uppercase leading-[1.02] sm:text-5xl">
              Training &amp; Workout Plans in{" "}
              <span className="text-stroke">Paschim Vihar, Delhi</span>
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-gray-400 sm:text-base">
              Looking for a workout plan that actually fits your goal? At Gymshala — a
              gym in Paschim Vihar, Delhi — our certified trainers build structured
              workout plans and personalised diet charts for fat loss, muscle gain and
              strength. Pick a plan below to start, then walk in for a free trial and
              we&apos;ll tailor it to you.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                to="/contact"
                className="rounded-none bg-[#feff00] px-7 py-3 text-center text-sm font-semibold text-black shadow-[0_0_30px_rgba(254,255,0,0.3)] transition hover:brightness-110 active:scale-95 sm:text-left"
              >
                Claim Free Trial Workout
              </Link>
              <a
                href="#workout-plans"
                className="rounded-none border border-white/20 px-7 py-3 text-center text-sm font-bold transition hover:border-[#feff00] hover:text-[#feff00] active:scale-95 sm:text-left"
              >
                View Workout Plans
              </a>
            </div>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs font-bold uppercase tracking-widest text-gray-400">
              <li>Mon–Sat · 6 AM–11 PM</li>
              <li>Certified Trainers</li>
              <li>Veg &amp; Non-Veg Diet Charts</li>
            </ul>
          </div>
          <figure data-aos="zoom-in" data-aos-delay="120" className="overflow-hidden rounded-none border border-white/10">
            <img
              src={heroImg}
              alt="Member flexing his bicep in a mirror selfie at Gymshala gym, Paschim Vihar Delhi"
              className="aspect-[3/4] w-full object-cover object-top sm:aspect-[4/3] lg:aspect-[4/5]"
            />
          </figure>
        </div>
      </section>

      {/* How it works */}
      <section aria-labelledby="how-it-works" className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        <p className="text-xs font-bold tracking-widest text-[#feff00]">HOW IT WORKS</p>
        <h2 id="how-it-works" className="mt-3 text-3xl font-black uppercase sm:text-4xl">
          From first visit to <span className="text-stroke">first result</span>
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:gap-5">
          {STEPS.map((s) => (
            <article key={s.n} data-aos="fade-up" className="rounded-none border border-white/10 bg-white/[0.03] p-6 transition hover:border-[#feff00]/50">
              <span className="text-sm font-black text-[#feff00]">{s.n}</span>
              <h3 className="mt-3 text-lg font-bold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-400">{s.desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Workout plans */}
      <section id="workout-plans" aria-labelledby="workout-plans-heading" className="scroll-mt-28 border-t border-white/10">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
          <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div data-aos="fade-up">
              <p className="text-xs font-bold tracking-widest text-[#feff00]">WORKOUT PLANS</p>
              <h2 id="workout-plans-heading" className="mt-3 text-3xl font-black uppercase sm:text-4xl">
                Pick your <span className="text-stroke">training plan</span>
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-gray-400 sm:text-base">
                Four coach-built plans for every level — from your first week in the gym
                to serious strength training. Every exercise below can be done with the
                equipment available at Gymshala, Paschim Vihar. Swap exercises with your
                trainer if anything hurts.
              </p>
            </div>
            <figure data-aos="fade-up" data-aos-delay="100" className="overflow-hidden rounded-none border border-white/10">
              <img
                src={coachingImg}
                alt="Coach correcting a member's dumbbell curl form during training in Paschim Vihar, Delhi"
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
              <figcaption className="bg-white/[0.03] px-4 py-3 text-xs leading-relaxed text-gray-400">
                Every plan is supervised — a coach checks your form in every batch.
              </figcaption>
            </figure>
          </div>

          <div className="mt-8" data-aos="fade-up">
            <TabBar items={WORKOUT_PLANS} active={activeWorkout} onChange={setActiveWorkout} ariaLabel="Workout plans" />
          </div>

          <article key={workout.id} className="mt-6 rounded-none border border-white/10 bg-white/[0.02] p-5 sm:p-8" aria-label={workout.title}>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="min-w-0 flex-1 basis-full sm:basis-auto">
                <h3 className="text-2xl font-black uppercase">{workout.title}</h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-gray-400">{workout.intro}</p>
              </div>
              <ul className="flex max-w-full flex-wrap gap-2 text-[11px] font-bold uppercase tracking-widest">
                {[workout.level, workout.frequency, workout.duration, workout.goal].map((chip) => (
                  <li key={chip} className="border border-[#feff00]/40 bg-[#feff00]/10 px-3 py-1.5 text-[#feff00]">{chip}</li>
                ))}
              </ul>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
              {workout.days.map((day) => (
                <div key={day.name} className="rounded-none border border-white/10 bg-black/30 p-4 sm:p-5">
                  <h4 className="text-sm font-black uppercase tracking-wide text-[#feff00]">{day.name}</h4>
                  <ul className="mt-4 flex flex-col divide-y divide-white/10">
                    {day.exercises.map(([name, sets, rest]) => (
                      <li key={name} className="flex flex-col gap-0.5 py-2.5 text-sm sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
                        <span className="font-medium text-gray-200">{name}</span>
                        <span className="sm:shrink-0 sm:text-right">
                          <span className="font-bold text-white">{sets}</span>
                          <span className="ml-2 text-xs text-gray-400">rest {rest}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="mt-6 border-l-2 border-[#feff00] bg-[#feff00]/5 px-4 py-3 text-sm leading-relaxed text-gray-300">
              <strong className="text-[#feff00]">Coach tip:</strong> {workout.tip}
            </p>
          </article>
        </div>
      </section>

      {/* Diet plans */}
      <section id="diet-plans" aria-labelledby="diet-plans-heading" className="scroll-mt-28 border-t border-white/10">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
          <div className="grid items-center gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <figure data-aos="fade-up" className="overflow-hidden rounded-none border border-white/10">
              <img
                src={dietImg}
                alt="Healthy balanced diet plan meal for gym members in Paschim Vihar, Delhi"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </figure>
            <div data-aos="fade-up" data-aos-delay="100">
              <p className="text-xs font-bold tracking-widest text-[#feff00]">DIET PLANS</p>
              <h2 id="diet-plans-heading" className="mt-3 text-3xl font-black uppercase sm:text-4xl">
                Diet charts that <span className="text-stroke">fit Indian food</span>
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-gray-400 sm:text-base">
                Training gets you started; food gets you results. These sample Indian
                diet plans — veg, non-veg and fat-loss — show how we structure meals
                around protein, not supplements. At Gymshala there is no supplement
                sales pressure: your chart is built from regular home food, adjusted to
                your body weight and goal.
              </p>
            </div>
          </div>

          <div className="mt-8" data-aos="fade-up">
            <TabBar items={DIET_PLANS} active={activeDiet} onChange={setActiveDiet} ariaLabel="Diet plans" />
          </div>

          <article key={diet.id} className="mt-6 overflow-hidden rounded-none border border-white/10 bg-white/[0.02]" aria-label={diet.title}>
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 p-6 sm:px-8">
              <h3 className="text-xl font-black uppercase sm:text-2xl">{diet.title}</h3>
              <span className="border border-[#feff00]/40 bg-[#feff00]/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-widest text-[#feff00]">
                {diet.target}
              </span>
            </div>
            <div className="md:overflow-x-auto">
              <table className="w-full text-left text-sm md:min-w-[640px]">
                <caption className="sr-only">{diet.title} — sample one-day meal plan with approximate calories and protein</caption>
                <thead className="hidden md:table-header-group">
                  <tr className="border-b border-white/10 text-[11px] uppercase tracking-widest text-gray-400">
                    <th scope="col" className="px-8 py-3 font-bold">Meal</th>
                    <th scope="col" className="px-4 py-3 font-bold">What to eat</th>
                    <th scope="col" className="px-4 py-3 font-bold">Calories</th>
                    <th scope="col" className="px-8 py-3 text-right font-bold">Protein</th>
                  </tr>
                </thead>
                <tbody>
                  {diet.meals.map(([meal, items, kcal, protein]) => (
                    <tr key={meal} className="block border-b border-white/10 px-5 py-4 last:border-b-0 sm:px-6 md:table-row md:border-white/5 md:p-0">
                      <th scope="row" className="block pb-1 text-base font-bold text-white md:table-cell md:px-8 md:py-3.5 md:align-top md:text-sm md:whitespace-nowrap">{meal}</th>
                      <td className="block leading-relaxed text-gray-300 md:table-cell md:px-4 md:py-3.5">{items}</td>
                      <td className="mt-2 inline-block tabular-nums text-gray-300 md:mt-0 md:table-cell md:px-4 md:py-3.5 md:whitespace-nowrap">
                        <span className="mr-2 text-[10px] font-bold uppercase tracking-widest text-gray-400 md:hidden">Calories</span>
                        {kcal} kcal
                      </td>
                      <td className="ml-5 mt-2 inline-block font-bold tabular-nums text-[#feff00] md:ml-0 md:mt-0 md:table-cell md:px-8 md:py-3.5 md:text-right md:whitespace-nowrap">
                        <span className="mr-2 text-[10px] font-bold uppercase tracking-widest text-gray-400 md:hidden">Protein</span>
                        {protein}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="border-t border-white/10 px-6 py-4 text-sm leading-relaxed text-gray-400 sm:px-8">{diet.note}</p>
          </article>

          <p className="mt-4 text-xs leading-relaxed text-gray-400">
            Sample plans for general guidance only. Calorie and protein values are
            approximations — your trainer will personalise portions for your body weight,
            medical history and budget. If you have a medical condition, please consult
            your doctor before changing your diet.
          </p>
        </div>
      </section>

      {/* Training tips */}
      <section id="training-tips" aria-labelledby="tips-heading" className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
          <p className="text-xs font-bold tracking-widest text-[#feff00]">TRAINING TIPS</p>
          <h2 id="tips-heading" className="mt-3 text-3xl font-black uppercase sm:text-4xl">
            Six rules that <span className="text-stroke">drive results</span>
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {TIPS.map((t, i) => (
              <article key={t.title} data-aos="fade-up" data-aos-delay={(i % 3) * 90} className="rounded-none border border-white/10 bg-white/[0.03] p-6 transition hover:border-[#feff00]/50">
                <span className="text-sm font-black text-white/25">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-lg font-bold">{t.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-400">{t.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why train at Gymshala */}
      <section aria-labelledby="why-gymshala-heading" className="border-t border-white/10">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-2 lg:gap-12 lg:px-10">
          <figure data-aos="fade-up" className="overflow-hidden rounded-none border border-white/10">
            <img
              src={groupImg}
              alt="Group fitness class training on mats at Gymshala gym in Paschim Vihar, Delhi"
              loading="lazy"
              className="aspect-[16/10] w-full object-cover"
            />
          </figure>
          <div data-aos="fade-up" data-aos-delay="100">
            <p className="text-xs font-bold tracking-widest text-[#feff00]">WHY GYMSHALA</p>
            <h2 id="why-gymshala-heading" className="mt-3 text-3xl font-black uppercase leading-tight sm:text-4xl">
              The gym Paschim Vihar <span className="text-stroke">trains at</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-gray-300 sm:text-[15px]">
              Gymshala is a full-floor fitness club at DDA Market, Block BG-6, Paschim
              Vihar, Delhi — minutes from Pitampura, Nangloi, Janakpuri, Punjabi Bagh
              and Rohini. Members from across West Delhi train here for certified
              coaching, modern equipment and honest guidance: no supplement pressure,
              just structured plans and a coach who knows your name.
            </p>
            <ul className="mt-5 flex flex-col gap-2.5 text-sm text-gray-300">
              {[
                "Certified trainers in every morning and evening batch",
                "Workout + diet plans personalised to your goal and budget",
                "Strength, cardio, functional and yoga training zones",
                "Open Mon–Sat, 6 AM–11 PM — fits office and college schedules",
              ].map((t) => (
                <li key={t} className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-none bg-[#feff00]/15 text-[#feff00]">
                    <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/programs" className="rounded-none border border-white/20 px-6 py-2.5 text-sm font-bold transition hover:border-[#feff00] hover:text-[#feff00] active:scale-95">
                Explore Programs
              </Link>
              <Link to="/gallery" className="rounded-none border border-white/20 px-6 py-2.5 text-sm font-bold transition hover:border-[#feff00] hover:text-[#feff00] active:scale-95">
                See Gym Photos & Videos
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" aria-labelledby="faq-heading" className="border-t border-white/10">
        <div className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
          <p className="text-xs font-bold tracking-widest text-[#feff00]">COMMON QUESTIONS</p>
          <h2 id="faq-heading" className="mt-3 text-3xl font-black uppercase sm:text-4xl">
            Training &amp; diet <span className="text-stroke">FAQs</span>
          </h2>
          <div className="mt-8 flex flex-col divide-y divide-white/10 rounded-none border border-white/10 bg-white/[0.02]">
            {FAQS.map((f) => (
              <details key={f.q} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-left text-base font-bold transition hover:text-[#feff00] [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden className="flex h-8 w-8 shrink-0 items-center justify-center border border-white/20 text-lg leading-none transition group-open:rotate-45 group-open:border-[#feff00] group-open:text-[#feff00]">+</span>
                </summary>
                <p className="px-6 pb-6 text-sm leading-relaxed text-gray-400">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-white/10">
        <div data-aos="fade-up" className="mx-auto flex max-w-7xl flex-col items-center gap-5 px-5 py-12 text-center sm:px-8 lg:flex-row lg:justify-between lg:text-left">
          <div>
            <h2 className="text-2xl font-black uppercase sm:text-3xl">
              Get your free plan at <span className="text-[#feff00]">Gymshala</span>
            </h2>
            <p className="mt-2 text-sm text-gray-400 sm:text-base">
              Walk in Mon–Sat between 6 AM–11 PM for a free workout and a personalised
              workout + diet roadmap.
            </p>
          </div>
          <div className="flex w-full gap-3 sm:w-auto">
            <Link to="/" className="flex-1 rounded-none border border-white/20 px-6 py-3 text-center text-sm font-bold transition hover:border-[#feff00] hover:text-[#feff00] sm:flex-none">
              Back Home
            </Link>
            <Link to="/contact" className="flex-1 rounded-none bg-[#feff00] px-6 py-3 text-center text-sm font-bold text-black transition hover:brightness-110 active:scale-95 sm:flex-none">
              Book Free Trial
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
