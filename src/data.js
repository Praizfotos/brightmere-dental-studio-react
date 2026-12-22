// Data extracted verbatim from the live Brightmere Dental Studio export.
import drAmaraOsei from './assets/dr-amara-osei.webp';
import drSofiaLindqvist from './assets/dr-sofia-lindqvist.webp';
import drMarcusHale from './assets/dr-marcus-hale.webp';
import heroPatient from './assets/hero-patient.webp';
import treatment from './assets/treatment.webp';
import reception from './assets/reception.webp';
import drJamesWhitfield from './assets/dr-james-whitfield.webp';
import smileAfter from './assets/smile-after.webp';
import smileClose from './assets/smile-close.webp';
import kids from './assets/kids.webp';
import smileBefore from './assets/smile-before.webp';
import whitening from './assets/whitening.webp';

export const IMG = {'dr-amara-osei': drAmaraOsei, 'dr-sofia-lindqvist': drSofiaLindqvist, 'dr-marcus-hale': drMarcusHale, 'hero-patient': heroPatient, 'treatment': treatment, 'reception': reception, 'dr-james-whitfield': drJamesWhitfield, 'smile-after': smileAfter, 'smile-close': smileClose, 'kids': kids, 'smile-before': smileBefore, 'whitening': whitening};

export const TREATMENTS = [
 {
  "id": "checkup",
  "name": "Check-up & clean",
  "price": 65,
  "mins": 40,
  "desc": "Examination, scale & polish, gum health check and a home-care plan.",
  "meta": [
   "40 minutes",
   "X-rays included",
   "All ages"
  ]
 },
 {
  "id": "whitening",
  "name": "Teeth whitening",
  "price": 299,
  "mins": 60,
  "desc": "Enamel-safe professional whitening that lifts deep staining by 4–6 shades in one visit.",
  "meta": [
   "60 minutes",
   "Sensitivity control",
   "Take-home top-up kit"
  ]
 },
 {
  "id": "aligners",
  "name": "Clear aligners consult",
  "price": 45,
  "mins": 45,
  "desc": "3D smile scan, preview of your result and a fixed quote — credited against treatment.",
  "meta": [
   "45 minutes",
   "Free 3D preview",
   "0% finance available"
  ]
 },
 {
  "id": "implants",
  "name": "Implants consultation",
  "price": 95,
  "mins": 60,
  "desc": "3D imaging and a staged plan to replace missing teeth with natural-looking implants.",
  "meta": [
   "60 minutes",
   "3D CBCT scan",
   "Written fixed quote"
  ]
 },
 {
  "id": "filling",
  "name": "Tooth-coloured filling",
  "price": 145,
  "mins": 45,
  "desc": "Restore decayed or damaged teeth with natural-looking, long-lasting composite that blends seamlessly.",
  "meta": [
   "45 minutes",
   "Colour-matched",
   "5-year guarantee"
  ]
 },
 {
  "id": "kids",
  "name": "Children's check-up",
  "price": 45,
  "mins": 30,
  "desc": "A gentle first-visit experience for little patients, with parents welcome in the room.",
  "meta": [
   "30 minutes",
   "Under-16s",
   "Sticker guaranteed"
  ]
 }
];

export const DENTISTS = [
 {
  "id": "amara",
  "name": "Dr Amara Osei",
  "role": "Lead dentist · Cosmetic",
  "img": drAmaraOsei,
  "rate": "4.9",
  "reviews": 412,
  "bio": "Fifteen years crafting natural smiles. Amara leads our whitening and veneer work — and our nervous-patient programme."
 },
 {
  "id": "marcus",
  "name": "Dr Marcus Hale",
  "role": "Implants & surgery",
  "img": drMarcusHale,
  "rate": "4.9",
  "reviews": 358,
  "bio": "Marcus places and restores implants in-house, so your whole journey happens under one roof, with one familiar face."
 },
 {
  "id": "sofia",
  "name": "Dr Sofia Lindqvist",
  "role": "Clear aligners & orthodontics",
  "img": drSofiaLindqvist,
  "rate": "5.0",
  "reviews": 296,
  "bio": "Sofia has straightened 600+ smiles with clear aligners and plans every case digitally before you commit."
 },
 {
  "id": "james",
  "name": "Dr James Whitfield",
  "role": "Family & children's dentistry",
  "img": drJamesWhitfield,
  "rate": "4.8",
  "reviews": 274,
  "bio": "James looks after our youngest patients and three generations of several Brightmere families."
 }
];

export const SLOTS = [
 "08:30",
 "09:15",
 "10:00",
 "10:45",
 "11:30",
 "13:00",
 "13:45",
 "14:30",
 "15:15",
 "16:00",
 "16:45"
];

export const TESTI = [
 {
  "q": "“I avoided dentists for six years. The Brightmere team never made me feel judged — I actually look forward to check-ups now.”",
  "n": "Maya R.",
  "m": "Check-up & clean · patient since 2023",
  "img": smileClose
 },
 {
  "q": "“My aligners were planned on screen before I spent a penny. Fourteen weeks later, my smile looks exactly like the preview.”",
  "n": "Daniel K.",
  "m": "Clear aligners with Dr Lindqvist",
  "img": heroPatient
 },
 {
  "q": "“Whitening before my wedding, zero sensitivity, six shades brighter. The before-and-after photos speak for themselves.”",
  "n": "Sofia M.",
  "m": "Teeth whitening · one visit",
  "img": smileAfter
 },
 {
  "q": "“They saw my daughter the same morning she chipped a tooth, and explained everything to her first. Wonderful with kids.”",
  "n": "The Hartley family",
  "m": "Children's dentistry with Dr Whitfield",
  "img": kids
 }
];

export const FAQS = [
 [
  "I'm a nervous patient. Can you help?",
  "Absolutely — nervous patients are our speciality. Tell us when you book and we'll allow extra time, explain every step before it happens, agree a stop signal, and never rush you. Sedation options are available for longer treatments."
 ],
 [
  "How much will my treatment cost?",
  "You'll always know before we start. Check-ups are £65, whitening from £299, and larger plans come with a written fixed quote. Membership spreads routine care at £19/month, and 0% finance is available over 12 months."
 ],
 [
  "Do you offer same-day emergency appointments?",
  "Yes. We hold emergency slots every day for pain, swelling, broken teeth and lost fillings. Call from 8:30am on +234 902 765 7685 and we'll see you the same day wherever possible."
 ],
 [
  "Can I reschedule or cancel online?",
  "Any time, free of charge, up to 24 hours before your visit. Use the link in your confirmation text or email, or call us — your old slot is released instantly and your booking reference stays the same."
 ],
 [
  "Do you treat children?",
  "We love to. Children's check-ups are £45, parents are welcome in the room, and first visits are kept short and friendly so little patients build confidence early."
 ],
 [
  "Where are you, and is there parking?",
  "14 Brightmere Lane, two minutes from Brightmere station, with step-free access throughout. There's a public car park on Brightmere Lane and secure bike parking outside the studio."
 ]
];

export const TDETAIL = {
 "checkup": {
  "cat": "Everyday care",
  "img": treatment,
  "dentist": "amara",
  "long": "The twice-yearly visit that keeps small problems small. We examine every tooth, check your gums and bite, screen the soft tissues of your mouth, then scale and polish away plaque and staining — finishing with a home-care plan built around your actual routine, not a leaflet.",
  "includes": [
   "Full examination of teeth, gums and bite",
   "Scale, polish and fluoride finish",
   "Digital X-rays when clinically needed",
   "Oral-cancer soft-tissue screening",
   "Personal home-care plan"
  ],
  "steps": [
   [
    "We listen first",
    "Tell us about sensitivity, bleeding gums or anything that has changed since your last visit."
   ],
   [
    "Examination",
    "Tooth-by-tooth check with magnification, gum measurements and X-rays only if needed."
   ],
   [
    "Clean & polish",
    "Ultrasonic scale to lift tartar, gentle polish, fluoride to strengthen enamel."
   ],
   [
    "Your plan",
    "Plain-language summary, fixed prices for anything we found, and your next visit booked."
   ]
  ],
  "good": "Everyone, twice a year — and anyone who has not seen a dentist in over 12 months.",
  "after": "Eat and drink as normal straight away. Mild gum tenderness after a deep clean settles within a day or two.",
  "faqs": [
   [
    "Does a check-up hurt?",
    "For most patients, no. We use numbing gel for sensitive areas and agree a stop signal before we start."
   ],
   [
    "How often do I really need one?",
    "Twice a year suits most people. If your gums and teeth are consistently healthy, we may stretch to annual visits."
   ]
  ]
 },
 "whitening": {
  "cat": "Cosmetic",
  "img": smileAfter,
  "dentist": "amara",
  "long": "Professional whitening lifts years of tea, coffee and red-wine staining in a single 60-minute visit. Unlike strips that only brighten the surface, our enamel-safe gel reaches deeper discolouration — with sensitivity control at every step and a take-home kit to keep the result.",
  "includes": [
   "Shade assessment before and after",
   "Enamel-safe professional whitening gel",
   "Sensitivity control throughout",
   "Take-home top-up kit included",
   "Aftercare plan for lasting brightness"
  ],
  "steps": [
   [
    "Shade check",
    "We record your starting shade and check your teeth and gums are healthy enough to whiten."
   ],
   [
    "Protection",
    "Gums are carefully shielded; only enamel meets the gel."
   ],
   [
    "Whitening cycles",
    "Three gentle cycles under a activating light, checking sensitivity between each."
   ],
   [
    "Reveal & kit",
    "Compare shades together and take home your top-up kit and aftercare guide."
   ]
  ],
  "good": "Adults with healthy teeth and gums who want a brighter smile for an event — or just for themselves.",
  "after": "For 48 hours, avoid strongly coloured food and drink (the 'white diet'). Use the top-up kit every few months to maintain your shade.",
  "faqs": [
   [
    "Will it damage my enamel?",
    "No. Professional whitening at controlled strength is enamel-safe and does not weaken teeth."
   ],
   [
    "How white will my teeth get?",
    "Most patients brighten by 4–6 shades. We agree a natural target shade with you before we begin."
   ]
  ]
 },
 "aligners": {
  "cat": "Cosmetic",
  "img": whitening,
  "dentist": "sofia",
  "long": "Straighten your teeth discreetly with clear, removable aligners planned digitally from day one. At this consultation we scan your smile in 3D, show you a preview of the finished result, and give you a fixed quote — credited in full against treatment if you go ahead.",
  "includes": [
   "3D digital smile scan (no messy impressions)",
   "Preview of your predicted result",
   "Fixed written quote, no surprises",
   "Consultation fee credited against treatment",
   "0% finance over 12 months available"
  ],
  "steps": [
   [
    "3D scan",
    "A small wand maps your teeth in minutes — comfortable and impression-free."
   ],
   [
    "Smile preview",
    "See your teeth move on screen and the predicted final alignment."
   ],
   [
    "Your plan",
    "Number of aligners, timeline and fixed price, explained in plain language."
   ],
   [
    "Decide in your time",
    "No pressure on the day. Your scan and quote stay valid for 90 days."
   ]
  ],
  "good": "Adults and older teens with crowding, gaps or mild bite issues who want a discreet alternative to braces.",
  "after": "Wear aligners 20–22 hours a day, removing them to eat and brush. Most cases finish in 4–9 months, with retainers to hold the result.",
  "faqs": [
   [
    "Do aligners hurt?",
    "Each new set feels snug for a day or two — a sign they are working. Most patients describe pressure, not pain."
   ],
   [
    "What does treatment cost in total?",
    "Clear aligners at Brightmere start from £1,895, confirmed as a fixed quote at this consultation."
   ]
  ]
 },
 "implants": {
  "cat": "Restorative",
  "img": smileClose,
  "dentist": "marcus",
  "long": "Replace missing teeth with implants that look, feel and function like your own. Dr Hale places and restores implants in-house, so your whole journey happens under one roof. This consultation includes 3D imaging and a staged, fixed-price plan.",
  "includes": [
   "3D CBCT scan of jaw and bone",
   "Suitability assessment with Dr Hale",
   "Staged treatment plan with fixed quote",
   "Finance options explained clearly",
   "No obligation to proceed"
  ],
  "steps": [
   [
    "Assessment",
    "We examine the gap, neighbouring teeth and your general health."
   ],
   [
    "3D imaging",
    "A CBCT scan shows bone volume and the safest implant position."
   ],
   [
    "Your plan",
    "Stages, timings and a fixed quote — including the crown — in writing."
   ],
   [
    "Questions",
    "Implant versus bridge versus denture, compared honestly for your case."
   ]
  ],
  "good": "Anyone missing one or more teeth who wants a fixed, natural-feeling replacement without disturbing neighbouring teeth.",
  "after": "Treatment is staged over a few months while the implant integrates with bone. Most patients return to work the next day after placement.",
  "faqs": [
   [
    "How long do implants last?",
    "With good care, implants routinely last decades. We review them at every check-up."
   ],
   [
    "Is implant surgery painful?",
    "Placement is done under local anaesthetic and most patients report less discomfort than a tooth extraction."
   ]
  ]
 },
 "filling": {
  "cat": "Restorative",
  "img": heroPatient,
  "dentist": "marcus",
  "long": "Restore decayed, chipped or worn teeth with tooth-coloured composite that blends seamlessly with your natural enamel. We remove only the damaged tissue, match the shade precisely, and shape the filling to your bite — backed by our 5-year guarantee.",
  "includes": [
   "Colour-matched composite material",
   "Only damaged tissue removed",
   "Bite checked and adjusted precisely",
   "5-year guarantee on the filling",
   "Fixed price agreed before we start"
  ],
  "steps": [
   [
    "Numbing & comfort",
    "Local anaesthetic and a stop signal, so you are always in control."
   ],
   [
    "Gentle preparation",
    "Decayed tissue is removed conservatively, preserving healthy tooth."
   ],
   [
    "Layered restoration",
    "Composite is placed in layers and shade-matched to your enamel."
   ],
   [
    "Polish & bite check",
    "Shaped, polished and tested against your bite before you leave."
   ]
  ],
  "good": "Anyone with decay, a chipped tooth, or an old metal filling they would like replaced with a natural-looking alternative.",
  "after": "Eat once the numbness wears off (2–3 hours). Brief sensitivity to cold is normal and settles within a couple of weeks.",
  "faqs": [
   [
    "Will the filling be visible?",
    "No — composite is shade-matched and polished to blend with the surrounding tooth."
   ],
   [
    "What if it falls out?",
    "Fillings are guaranteed for 5 years; if one fails in that time, we repair it free."
   ]
  ]
 },
 "kids": {
  "cat": "Family care",
  "img": kids,
  "dentist": "james",
  "long": "A gentle first-visit experience for little patients, with parents welcome in the room throughout. Dr Whitfield keeps appointments short, friendly and full of praise, so children build confidence early and grow up unafraid of the dentist.",
  "includes": [
   "Friendly examination at your child's pace",
   "Parents welcome in the room",
   "Brushing and diet advice for the family",
   "Fluoride varnish when appropriate",
   "A sticker, guaranteed"
  ],
  "steps": [
   [
    "Meet & explore",
    "Your child rides the chair, meets the tools and asks anything."
   ],
   [
    "Gentle count",
    "We count teeth together and check gums and bite."
   ],
   [
    "Clean & fluoride",
    "A soft polish and fluoride varnish if needed — always explained first."
   ],
   [
    "Praise & plan",
    "Sticker, praise, and honest advice for parents on brushing and snacks."
   ]
  ],
  "good": "Children from their first tooth onwards. We recommend a first visit by age one, then every six months.",
  "after": "Nothing special — just keep up twice-daily brushing with fluoride toothpaste and limit sugary snacks between meals.",
  "faqs": [
   [
    "My child is scared. Can you help?",
    "Yes. We never force treatment; early visits are about trust. Tell us when booking and we allow extra time."
   ],
   [
    "When should my child first visit?",
    "By their first birthday, or when the first tooth appears — whichever comes first."
   ]
  ]
 }
};

export const DDETAIL = {
 "amara": {
  "quals": "BDS (King's College London) · MSc Aesthetic Dentistry",
  "langs": "English, Twi",
  "spec": [
   "Teeth whitening & veneers",
   "Nervous-patient care",
   "Smile design",
   "Preventive family dentistry"
  ],
  "treats": [
   "checkup",
   "whitening",
   "filling"
  ],
  "quote": "A great smile should still look like you — just the best-rested, brightest version."
 },
 "marcus": {
  "quals": "BDS (Leeds) · MSc Implant Dentistry",
  "langs": "English, German",
  "spec": [
   "Dental implants",
   "Oral surgery",
   "Full-mouth restoration",
   "Tooth-coloured fillings"
  ],
  "treats": [
   "implants",
   "filling",
   "checkup"
  ],
  "quote": "My job is to make complex treatment feel calm, staged and completely predictable."
 },
 "sofia": {
  "quals": "DDS (Karolinska Institutet) · MSc Orthodontics",
  "langs": "English, Swedish",
  "spec": [
   "Clear aligners",
   "Adult orthodontics",
   "Bite correction",
   "Retainers & maintenance"
  ],
  "treats": [
   "aligners",
   "whitening",
   "checkup"
  ],
  "quote": "You should see your finished smile on screen before you spend a penny on aligners."
 },
 "james": {
  "quals": "BDS (Bristol) · Diploma in Paediatric Dentistry",
  "langs": "English, Welsh",
  "spec": [
   "Children's dentistry",
   "Family check-ups",
   "Dental anxiety in children",
   "Preventive care"
  ],
  "treats": [
   "kids",
   "checkup",
   "filling"
  ],
  "quote": "If a child leaves smiling and asking when they can come back, we have done our job."
 }
};

export const ARTICLES = [
 {
  "slug": "whitening-vs-strips",
  "cat": "Whitening",
  "mins": 4,
  "img": whitening,
  "author": "amara",
  "date": "12 December 2026",
  "title": "Professional whitening vs. strips: what actually works?",
  "excerpt": "Strips brighten the surface; professional whitening reaches deeper staining — safely. Here's the honest comparison.",
  "body": [
   [
    "The short answer",
    "Whitening strips can lift light surface staining by a shade or two. Professional whitening, done in the chair with stronger, controlled gel, typically brightens teeth by 4–6 shades in a single visit — and the result lasts far longer."
   ],
   [
    "Why the difference?",
    "Strips use a low concentration of peroxide and sit unevenly on curved teeth, so results are patchy and fade quickly. In the studio we protect your gums, apply gel evenly to every tooth, and check sensitivity between cycles. The chemistry is stronger, but the control is what makes it safer."
   ],
   [
    "pull",
    "The question is not how white your teeth can get — it is how white they can get while still looking like yours."
   ],
   [
    "What about sensitivity?",
    "Sensitivity is the main reason people abandon strips. Professional treatment includes desensitising agents before and after, and we stop or adjust the moment you feel a twinge. Most of our patients report no sensitivity at all."
   ],
   [
    "The honest verdict",
    "If you have an event coming up, or years of tea and coffee to undo, professional whitening is worth it. If you just want a small top-up between visits, strips are fine — use them as directed and stop if sensitivity builds. Either way, whitening works best on clean teeth, so book it after a check-up and clean."
   ]
  ]
 },
 {
  "slug": "first-dental-visit",
  "cat": "Family care",
  "mins": 3,
  "img": kids,
  "author": "james",
  "date": "5 December 2026",
  "title": "Your child's first dental visit, without the tears",
  "excerpt": "When to start, what happens in the chair, and the phrases that help little patients feel brave.",
  "body": [
   [
    "Start earlier than you think",
    "We recommend a first visit by your child's first birthday, or when the first tooth appears. Early visits are short and playful — riding the chair, counting teeth, meeting the team — so the dentist becomes a familiar, friendly place long before any treatment is ever needed."
   ],
   [
    "What actually happens",
    "Parents stay in the room throughout. We count teeth together, check gums and bite, and explain every tool before it goes near your child's mouth. If your child is not ready for a step, we stop. Trust built slowly lasts a lifetime."
   ],
   [
    "pull",
    "Children borrow their courage from us. Calm parents and unhurried appointments make brave patients."
   ],
   [
    "Phrases that help",
    "Try 'the dentist counts and polishes your teeth' rather than 'it won't hurt' — which plants the idea that it might. Avoid sharing your own dental anxiety in front of your child, and never use the dentist as a threat."
   ],
   [
    "After the visit",
    "Expect a sticker, plenty of praise, and honest advice on brushing and snacks. Twice-daily brushing with fluoride toothpaste, and keeping sugary treats to mealtimes, will do more for your child's teeth than anything we can do in the chair."
   ]
  ]
 },
 {
  "slug": "inside-the-checkup",
  "cat": "Prevention",
  "mins": 5,
  "img": treatment,
  "author": "amara",
  "date": "28 November 2026",
  "title": "The 40-minute check-up: what we really look for",
  "excerpt": "Gums, bite, old fillings, early decay — a look inside the most important appointment of your year.",
  "body": [
   [
    "More than a quick look",
    "A Brightmere check-up takes 40 minutes because there is a lot to check: every tooth surface, gum health measurements, your bite, existing fillings and crowns, and the soft tissues of your mouth, tongue and jaw."
   ],
   [
    "Gums tell the story",
    "Gum disease is painless in its early stages and is the leading cause of tooth loss in adults. We measure the pockets around each tooth and record bleeding points, so we can spot change early — when it is fully reversible with cleaning and home care."
   ],
   [
    "pull",
    "Most dental problems are cheap and painless to fix early, and expensive to fix late. The check-up is where early happens."
   ],
   [
    "Old dentistry, reviewed",
    "Fillings and crowns do not last forever. We check margins for leakage and cracks under magnification, so a failing filling is replaced before it takes the tooth with it."
   ],
   [
    "You leave with a plan",
    "Every check-up ends with a plain-language summary: what is healthy, what we are watching, and fixed prices for anything that needs treatment. No surprises, no pressure — just a plan you understand."
   ]
  ]
 },
 {
  "slug": "aligners-what-to-expect",
  "cat": "Aligners",
  "mins": 5,
  "img": smileAfter,
  "author": "sofia",
  "date": "20 November 2026",
  "title": "Clear aligners: an honest guide to the first month",
  "excerpt": "Snug trays, new habits and the 22-hour rule — what aligner treatment really feels like, week by week.",
  "body": [
   [
    "Week one: the snug phase",
    "Your first aligners will feel tight, and your teeth may ache gently for a day or two after each change. That pressure is the treatment working. Most patients describe it as awareness rather than pain, and it fades fast."
   ],
   [
    "The 22-hour rule",
    "Aligners only work while you wear them — 20 to 22 hours a day, out only for eating and brushing. The patients who finish on time are simply the ones who build the habit: aligners in, unless food is involved."
   ],
   [
    "pull",
    "Aligners are not magic; they are a plan you wear. Wear them, and the plan works."
   ],
   [
    "Eating, coffee and life",
    "Remove aligners to eat and for hot or coloured drinks; water is fine with them in. Brush before putting them back. It sounds like a lot for the first week, then it becomes as automatic as your phone in your pocket."
   ],
   [
    "Seeing the change",
    "Most patients notice straighter front teeth within 6–8 weeks. We review progress digitally and in person, and your preview from the first consultation shows exactly where you are heading."
   ]
  ]
 },
 {
  "slug": "implants-explained",
  "cat": "Implants",
  "mins": 6,
  "img": smileClose,
  "author": "marcus",
  "date": "13 November 2026",
  "title": "Dental implants, explained without the jargon",
  "excerpt": "What an implant actually is, how long treatment takes, and how it compares with bridges and dentures.",
  "body": [
   [
    "Three parts, one tooth",
    "An implant replaces a missing tooth in three parts: a small titanium post that acts as the root, a connector, and a crown made to match your neighbouring teeth. Because it stands alone, it does not rely on — or damage — the teeth either side."
   ],
   [
    "The timeline, honestly",
    "Treatment is staged over a few months. The post is placed under local anaesthetic, then left to integrate with the bone for 8–12 weeks before the crown is fitted. Most patients are back at work the next day after placement."
   ],
   [
    "pull",
    "An implant is the closest thing dentistry has to giving you your own tooth back."
   ],
   [
    "Implant, bridge or denture?",
    "A bridge is faster and cheaper but involves shaping healthy neighbouring teeth. A denture is the least invasive but moves when you eat and speak. An implant costs more upfront and lasts longest — with care, decades."
   ],
   [
    "Is it right for you?",
    "Most healthy adults are suitable. The consultation includes a 3D scan of your bone and a fixed, staged quote, so you can decide with full information and no obligation."
   ]
  ]
 },
 {
  "slug": "nervous-patient-guide",
  "cat": "Nervous patients",
  "mins": 4,
  "img": reception,
  "author": "amara",
  "date": "6 November 2026",
  "title": "Nervous about the dentist? Read this first",
  "excerpt": "Stop signals, slower appointments and zero judgement — how we care for anxious patients at Brightmere.",
  "body": [
   [
    "You are not alone",
    "Around a third of adults feel anxious about dental visits, and many of our happiest patients arrived terrified. Nervous patients are our speciality, not an inconvenience."
   ],
   [
    "Control stays with you",
    "Before treatment we agree a stop signal — raise a hand and everything pauses immediately. We explain each step before it happens, check in constantly, and never rush. Knowing you can stop makes it far easier to continue."
   ],
   [
    "pull",
    "The bravest thing you will do is book the appointment. After that, we carry the rest together."
   ],
   [
    "Practical comforts",
    "Longer appointments so nothing feels hurried, numbing gel before any injection, headphones and your own music, and sedation options for longer treatments. Tell us what helps; we adapt."
   ],
   [
    "No judgement, ever",
    "However long it has been, and whatever state your teeth are in, you will not be lectured. We start from where you are and build a plan at a pace you can handle."
   ]
  ]
 }
];

export const NAV = [
 [
  "home",
  "Home",
  "#/"
 ],
 [
  "treatments",
  "Treatments",
  "#/treatments"
 ],
 [
  "dentists",
  "Dentists",
  "#/dentists"
 ],
 [
  "pricing",
  "Pricing",
  "#/pricing"
 ],
 [
  "results",
  "Results",
  "#/results"
 ],
 [
  "about",
  "About",
  "#/about"
 ],
 [
  "blog",
  "Journal",
  "#/blog"
 ],
 [
  "contact",
  "Contact",
  "#/contact"
 ]
];

export const SEED_APPOINTMENTS = [
 {
  "id": 1,
  "ref": "BM-8K2Q4",
  "patient": "Priya Shah",
  "treatment": "checkup",
  "dentist": "amara",
  "date": 0,
  "time": "08:30",
  "status": "done",
  "mine": false
 },
 {
  "id": 2,
  "ref": "BM-3M7XD",
  "patient": "Tom Becker",
  "treatment": "filling",
  "dentist": "marcus",
  "date": 0,
  "time": "09:15",
  "status": "checked",
  "mine": false
 },
 {
  "id": 3,
  "ref": "BM-9P1ZA",
  "patient": "Grace Liu",
  "treatment": "whitening",
  "dentist": "amara",
  "date": 0,
  "time": "10:00",
  "status": "confirmed",
  "mine": false
 },
 {
  "id": 4,
  "ref": "BM-5R8WN",
  "patient": "Omar Farouk",
  "treatment": "implants",
  "dentist": "marcus",
  "date": 0,
  "time": "11:30",
  "status": "confirmed",
  "mine": false
 },
 {
  "id": 5,
  "ref": "BM-2T6HB",
  "patient": "Ella Novak",
  "treatment": "aligners",
  "dentist": "sofia",
  "date": 0,
  "time": "13:45",
  "status": "confirmed",
  "mine": false
 },
 {
  "id": 6,
  "ref": "BM-7V4KC",
  "patient": "Sam Whitaker",
  "treatment": "kids",
  "dentist": "james",
  "date": 0,
  "time": "15:15",
  "status": "confirmed",
  "mine": false
 },
 {
  "id": 7,
  "ref": "BM-4D9MF",
  "patient": "Alex Morgan",
  "treatment": "checkup",
  "dentist": "amara",
  "date": 1,
  "time": "10:00",
  "status": "confirmed",
  "mine": true
 },
 {
  "id": 8,
  "ref": "BM-6H3PS",
  "patient": "Alex Morgan",
  "treatment": "whitening",
  "dentist": "sofia",
  "date": 9,
  "time": "14:30",
  "status": "confirmed",
  "mine": true
 },
 {
  "id": 9,
  "ref": "BM-1B5QJ",
  "patient": "Alex Morgan",
  "treatment": "checkup",
  "dentist": "james",
  "date": -42,
  "time": "09:15",
  "status": "done",
  "mine": true
 }
];
