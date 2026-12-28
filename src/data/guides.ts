export interface OpsGuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface OpsGuideFaq {
  question: string;
  answer: string;
}

export interface OpsGuide {
  slug: string;
  title: string;
  h1: string;
  description: string;
  category: string;
  readTime: string;
  updatedAt: string;
  intro: string;
  targetLinks: Array<{ label: string; href: string }>;
  sections: OpsGuideSection[];
  faqs: OpsGuideFaq[];
}

export const OPS_GUIDES: OpsGuide[] = [
  {
    slug: 'small-business-employee-handbook-must-have-policies',
    title: 'Small Business Employee Handbook Checklist: 10 Core HR & Wage Policies',
    h1: 'Small Business Employee Handbook Checklist: 10 Policies That Prevent Costly HR Disputes',
    description:
      'Essential HR policies every U.S. small business needs in writing: at-will disclaimers, FLSA overtime and timekeeping rules, break logs, progressive discipline, and signed acknowledgments.',
    category: 'HR & Employment',
    readTime: '6 min read',
    updatedAt: '2026-12-28',
    intro:
      'Most founders wait until their first unemployment hearing, overtime wage dispute, or messy termination before writing an employee handbook. By then, verbal rules like "everyone knows you cannot clock in early without permission" carry almost no weight with a state labor board. A crisp, signed employee handbook sets expectations cleanly on Day 1 and protects both the business and the team.',
    targetLinks: [
      { label: 'Restaurant & Hospitality SOP Kit', href: '/restaurant-hospitality-sop-handbook-template' },
      { label: 'Coffee Shop SOP & Handbook', href: '/coffee-shop-sop-handbook-template' },
      { label: 'Browse All Industry Kits', href: '/#industries' },
    ],
    sections: [
      {
        heading: 'The Ten Clauses That Do 90% of the Risk-Reduction Work',
        paragraphs: [
          'A practical small-business handbook does not need 140 pages of corporate legalese. It needs clear, unambiguous language covering the ten operational areas where wage, safety, and termination claims actually start.',
        ],
        table: {
          headers: ['Policy Area', 'Core Operational Rule', 'Common Mistake to Avoid'],
          rows: [
            ['At-Will Employment Disclaimer', 'Confirms employment is mutual and at-will (except Montana post-probation) and handbook is not a contract', 'Promising "permanent employment" after a 90-day review'],
            ['Timekeeping & Off-the-Clock Ban', 'Requires hourly staff to clock in/out accurately for every shift and prohibits unauthorized overtime or unpaid pre-shift prep', 'Letting managers text hourly staff after hours without logging paid time'],
            ['Meal & Rest Break Compliance', 'Documents paid rest and unpaid duty-free meal break windows aligned to state labor rules', 'Auto-deducting 30 minutes even when busy shifts prevented a real break'],
            ['Anti-Harassment & Complaint Channel', 'Defines prohibited conduct and names at least two independent reporting paths (never only the direct supervisor)', 'Listing only one manager who might be the subject of the complaint'],
            ['Progressive Coaching (Flexible)', 'Outlines coaching, written warnings, and termination while explicitly reserving right to skip steps for gross misconduct', 'Making step 1-2-3 strictly mandatory so theft cannot trigger immediate dismissal'],
          ],
        },
      },
      {
        heading: 'Why Signed Receipt Acknowledgments Decide Unemployment Claims',
        paragraphs: [
          'Writing a clear attendance, cash-handling, or social-media policy accomplishes nothing if you cannot prove the employee ever received it. Every handbook must close with a standalone, detachable (or e-signed) Receipt & Acknowledgment page stored inside the employee personnel file alongside I-9 and W-4 records.',
          'Keep that receipt updated whenever you revise major policies (such as paid sick leave accrual or scheduling rules) rather than relying on a five-year-old onboarding signature.',
        ],
        bullets: [
          'Include explicit rules on POS cash handling, voids, comps, and personal discount limits for retail and hospitality teams.',
          'Define confidential information and customer-list ownership cleanly so departing staff do not export client phone numbers.',
          'Pair your handbook with state-specific mandatory addenda if you operate in states with strict paid-leave or scheduling statutes (such as California, New York, Washington, or Colorado).',
        ],
      },
      {
        heading: 'Separating Policy Handbooks From Daily Station Checklists',
        paragraphs: [
          'Do not cram espresso grinder calibration or autoclave sterilization steps into your HR Employee Handbook. Keep HR policies (pay periods, PTO, conduct, leave, safety reporting) in the Employee Handbook signed once a year, and keep step-by-step operational procedures in short station SOPs posted right where the work happens.',
        ],
      },
    ],
    faqs: [
      {
        question: 'At what employee headcount does a small business need an employee handbook?',
        answer:
          'You should put written policies in place as soon as you hire your very first non-owner W-2 employee. Federal thresholds like FMLA (50 employees) or Title VII (15 employees) kick in later, but wage-and-hour, safety, and unemployment rules apply from Employee #1.',
      },
      {
        question: 'Should I avoid promising strict three-strike progressive discipline in my handbook?',
        answer:
          'Yes. Describe verbal coaching and written warnings as general tools management may use at its discretion, while explicitly stating that serious infractions (theft, harassment, safety violations, no-call/no-show) may result in immediate termination on a first offense.',
      },
      {
        question: 'Can I customize a Word (.docx) handbook template to match my state labor laws?',
        answer:
          'Yes. Starting from a structured editable .docx handbook covers 85% of federal and operational policies cleanly, leaving you to drop in your exact state paid-sick-leave, meal-break, and final-paycheck rules.',
      },
    ],
  },
  {
    slug: 'restaurant-coffee-shop-opening-closing-sop-checklist',
    title: 'Restaurant & Coffee Shop Opening and Closing SOP Checklists (Food Safety & Cash)',
    h1: 'Restaurant and Coffee Shop Opening, Shift-Change & Closing SOPs That Actually Hold Up',
    description:
      'Operational playbooks for cafes and restaurants: FDA Food Code temperature logs (41F/135F), blind POS cash drops, FIFO rotation, and closing verification checklists.',
    category: 'Hospitality Ops',
    readTime: '6 min read',
    updatedAt: '2026-12-28',
    intro:
      'Every restaurant and cafe owner has experienced the Monday morning horror: you open the front door at 5:30 AM to find milk left out on the counter, an uncleaned steam wand, a $64 cash drawer shortage with zero notes, and a line of commuters arriving in 25 minutes. Inconsistent shifts are almost never a staff attitude problem. They are a checklist design problem.',
    targetLinks: [
      { label: 'Restaurant & Hospitality SOP Kit', href: '/restaurant-hospitality-sop-handbook-template' },
      { label: 'Coffee Shop SOP & Handbook', href: '/coffee-shop-sop-handbook-template' },
      { label: 'Fast Casual Restaurant SOPs', href: '/fast-casual-restaurant-sop-handbook-template' },
    ],
    sections: [
      {
        heading: 'Critical Food Safety Control Points Every Shift Must Log',
        paragraphs: [
          'Health department inspectors check two things immediately when they walk through your back door: live equipment temperatures and written logs showing your team monitors them consistently. Relying on memory fails both food safety and surprise inspections.',
        ],
        table: {
          headers: ['Control Point', 'FDA Food Code Target', 'Log Frequency', 'Corrective Action If Out of Range'],
          rows: [
            ['Walk-In & Reach-In Cold Holding', '41F (5C) or lower', 'Open, Mid-Shift, Close', 'Check door gasket/compressor; discard TCS foods held >41F for 4+ hours'],
            ['Hot Holding Steam Wells / Warmers', '135F (57C) or higher', 'Every 2 to 4 hours', 'Reheat rapidly to 165F within 2 hours or discard'],
            ['3-Compartment Sink Sanitizer (Quat / Chlorine)', 'Quat 200-400 ppm or Chlorine 50-100 ppm', 'Every sink fill & mid-shift', 'Verify with chemical test strips; refresh murky water immediately'],
            ['FIFO Date Labeling (Prep & Dairy)', 'Prep date + 7-day max discard date (at 41F)', 'Every prep batch', 'Rotate older containers front-left; discard unlabeled or expired containers'],
          ],
        },
      },
      {
        heading: 'Blind Cash Drawer Drops and POS Variance Control',
        paragraphs: [
          'Cash leakage happens fastest when closers can see the expected POS cash total before counting the till. Configure your POS for blind closeouts: the closing shift lead counts actual bills and coins by denomination, logs the count on the shift sheet, drops excess cash into the safe envelope leaving an exact fixed opening bank (such as $200 or $300), and only THEN prints the POS Z-report.',
          'Any variance over $5 triggers a brief written explanation on the shift log (wrong tender button, paid-out petty cash receipt, or miscounted roll) reviewed by the manager the next morning.',
        ],
        bullets: [
          'Require a manager PIN for all voids, post-payment refunds, and discounts above 15% so unauthorized freebies show up on daily exception reports.',
          'Verify opening bank count at the start of Shift 1 before ringing the first customer, so morning and evening accountability never blur.',
          'Photograph the signed closing checklist and safe-drop slip into the manager group chat at lockup for remote multi-unit visibility.',
        ],
      },
      {
        heading: 'Splitting Opening, Mid-Shift Handoff, and Closing Into Station Lists',
        paragraphs: [
          'A single 90-item master checklist overwhelms new hires and gets rubber-stamped with checkmarks at 9:58 PM. Split duties into three tight, laminated single-page cards per station (Bar/Front, Kitchen/Prep, Shift Lead): Opening (15 items), Mid-Shift Handoff (8 items focusing on restocking, ice, sanitizer, and bathroom check), and Closing (18 items signed off by the shift lead before anyone clocks out).',
        ],
      },
    ],
    faqs: [
      {
        question: 'How long should a restaurant keep daily temperature and cleaning logs?',
        answer:
          'Keep daily cold-holding, hot-holding, sanitizer, and pest-control logs organized in monthly binders (or cloud folders) for at least 12 months. Many local county health inspectors review the prior 30 to 90 days during routine grading.',
      },
      {
        question: 'What is the single best mid-shift SOP to stop evening closing delays?',
        answer:
          'A mandatory 10-minute Shift-Change Handoff audit: outgoing morning staff must restock cups, dairy, ice, and pre-bussed dishes AND clear trash before clocking out, verified by the incoming shift lead.',
      },
      {
        question: 'Should espresso dial-in recipes be part of the opening SOP?',
        answer:
          'Yes. Recording morning dose weight (e.g., 18.5g), yield weight (37g), and extraction time (27 to 30 seconds) on the opening bar card keeps drink taste identical across every barista on payroll.',
      },
    ],
  },
  {
    slug: 'osha-1910-small-business-workplace-safety-audit-guide',
    title: 'OSHA 1910 Workplace Safety & Incident Logging Guide for Small Businesses',
    h1: 'OSHA 1910 Workplace Safety Guide for Small Clinics, Gyms, and Hospitality Teams',
    description:
      'Practical breakdown of OSHA 29 CFR 1910 rules that hit small businesses hardest: HazCom SDS binders, Bloodborne Pathogens 1910.1030, Form 300 logs, and severe-injury reporting.',
    category: 'OSHA & Safety',
    readTime: '6 min read',
    updatedAt: '2026-12-28',
    intro:
      'Many small business owners assume OSHA only inspects construction sites and factories. In reality, routine inspections and employee safety complaints hit medical spas, dental clinics, fitness studios, auto shops, and commercial kitchens every week, and a single missing chemical Safety Data Sheet binder or improper sharps log can trigger thousands of dollars in avoidable citations.',
    targetLinks: [
      { label: 'MedSpa & Aesthetic Clinic SOP Kit', href: '/medspa-aesthetic-clinic-sop-handbook-template' },
      { label: 'Gym & Fitness Studio SOP Kit', href: '/gym-fitness-studio-sop-handbook-template' },
      { label: 'Dental Practice SOP Kit', href: '/dental-practice-sop-handbook-template' },
    ],
    sections: [
      {
        heading: 'The Four OSHA 29 CFR 1910 Standards That Hit Service SMBs Most Often',
        paragraphs: [
          'Regardless of industry, four concrete OSHA General Industry requirements account for the vast majority of citations issued to non-manufacturing small businesses.',
        ],
        table: {
          headers: ['OSHA Standard', 'Who It Applies To', 'What Inspectors Ask to See First'],
          rows: [
            ['Hazard Communication (29 CFR 1910.1200)', 'Nearly every workplace using cleaning chemicals, disinfectants, bleach, degreasers, or lab reagents', 'Written HazCom plan, current SDS binder accessible to all shifts, properly labeled secondary spray bottles'],
            ['Bloodborne Pathogens (29 CFR 1910.1030)', 'MedSpas, dental clinics, tattoo/piercing studios, urgent care, staff handling sharps or bodily fluids', 'Written Exposure Control Plan (reviewed annually), puncture-resistant sharps containers, Hep-B vaccine offer records'],
            ['Exit Routes & Fire Safety (29 CFR 1910.36-37)', 'All commercial retail, restaurant, gym, and clinic spaces', 'Unblocked exit corridors (never stack boxes in front of back exit doors), illuminated exit signs, inspected fire extinguishers'],
            ['Recordkeeping & Reporting (29 CFR 1904)', 'All employers for severe events; 11+ employees (non-exempt NAICS) for annual Form 300 logs', 'OSHA 300 Log, Form 300A posted Feb 1 to Apr 30, Form 301 incident reports'],
          ],
        },
      },
      {
        heading: 'Mandatory Severe-Injury Reporting Deadlines (Applies to EVERY Employer)',
        paragraphs: [
          'Even if your business has fewer than 10 employees or sits in a partially exempt low-hazard retail NAICS code for routine Form 300 logging, federal law (29 CFR 1904.39) requires ALL employers of any size to report severe work-related incidents directly to OSHA within strict statutory windows:',
        ],
        bullets: [
          'Within 8 hours: any work-related employee fatality.',
          'Within 24 hours: any work-related inpatient hospitalization of one or more employees, any amputation, or any loss of an eye.',
          'Keep a laminated Emergency & Incident Reporting SOP posted inside the manager office with local emergency numbers, OSHA reporting hotline (1-800-321-6742), and your workers-compensation carrier claim number.',
        ],
      },
      {
        heading: 'Monthly 15-Minute Safety Walkthrough That Prevents Citations',
        paragraphs: [
          'Do not wait for an injury to check your safety gear. Schedule a recurring 15-minute monthly walkthrough by the clinic or store manager checking six physical items: fire extinguisher pressure gauge in green + annual tag current, eyewash station flushed and unobstructed, first-aid kit stocked with non-expired supplies, every spray bottle labeled with chemical name and hazard warning, sharps containers swapped before reaching 3/4 full, and zero extension cords daisy-chained across wet floors.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can we keep our OSHA Safety Data Sheets (SDS) digitally instead of in a paper binder?',
        answer:
          'Yes, provided every employee on every shift has immediate, unobstructed access to the digital SDS files during working hours with zero login barriers and a backup plan if Wi-Fi or power goes down. Many small shops keep a simple physical yellow SDS binder on the wall as zero-fail insurance.',
      },
      {
        question: 'Does a small gym or coffee shop with 6 employees need to maintain an OSHA 300 Log?',
        answer:
          'Employers with 10 or fewer employees throughout the entire prior calendar year are generally exempt from keeping routine OSHA 300/300A logs unless specifically directed by OSHA/BLS, though they MUST still maintain HazCom/safety compliance and report fatalities (8 hrs) or hospitalizations/amputations (24 hrs).',
      },
      {
        question: 'How often must a Bloodborne Pathogens Exposure Control Plan be updated in a medspa or dental clinic?',
        answer:
          'Under 29 CFR 1910.1030(c)(1)(iv), the Exposure Control Plan must be reviewed and updated at least annually (and whenever tasks or safer needle devices change), along with documented annual staff training.',
      },
    ],
  },
  {
    slug: 'how-to-write-sops-employees-actually-follow',
    title: 'How to Write Standard Operating Procedures (SOPs) Staff Actually Follow',
    h1: 'Why 80-Page SOP Binders Collect Dust (And How to Build 1-Page Playbooks Teams Follow)',
    description:
      'Stop repeating the same training corrections every month. Use the Trigger-Owner-Steps-Gate SOP framework to turn tribal knowledge into trainable 30-day onboarding systems.',
    category: 'SOP Design',
    readTime: '5 min read',
    updatedAt: '2026-12-28',
    intro:
      'Nearly every small business owner eventually spends a weekend writing a 60-page operations manual, saves it in Google Drive, announces it in a staff meeting, and realizes three weeks later that nobody has opened it once. The reason is rarely laziness. Dense essay paragraphs are unusable in the middle of a busy shift.',
    targetLinks: [
      { label: 'Airbnb & Short-Term Rental SOP Kit', href: '/airbnb-short-term-rental-sop-handbook-template' },
      { label: 'Restaurant & Hospitality SOP Kit', href: '/restaurant-hospitality-sop-handbook-template' },
      { label: 'Browse All Industry SOP Kits', href: '/#industries' },
    ],
    sections: [
      {
        heading: 'The Four-Part SOP Format Built for Real Shifts',
        paragraphs: [
          'Replace long paragraphs with a strict four-block structure that any Day-3 hire can execute without texting the owner at 8 PM:',
        ],
        table: {
          headers: ['SOP Block', 'What It Answers', 'Concrete Example (STR Turnover / Clinic)'],
          rows: [
            ['1. Trigger', 'Exactly WHEN does this procedure start?', 'Guest checks out at 11:00 AM OR cleaning alert fires in PMS'],
            ['2. Owner & Timebox', 'WHO executes it and how long should it take?', 'Turnover Lead; 90-minute standard window'],
            ['3. Numbered Action Steps', 'WHAT exact sequence (max 10 to 15 action verbs)?', 'Strip linens first, inspect for damage photos, sanitize bath, restock 4 towels + coffee kit, test smart lock battery'],
            ['4. Verification Gate', 'HOW do we prove it was done right?', 'Upload 6 room-ready photos + thermostat 70F screenshot before marking unit Ready'],
          ],
        },
      },
      {
        heading: 'Start With the Top 20% of Procedures That Cause 80% of Mistakes',
        paragraphs: [
          'Do not try to document every rare edge case before launching your manual. Audit the last 30 days of Slack messages, texts, and customer complaints and write your first 10 SOPs strictly around recurring friction: opening/closing, customer refund/escalation thresholds, inventory reordering par levels, onboarding new hires, and emergency equipment downtime.',
        ],
        bullets: [
          'Give front-line staff explicit dollar empowerment thresholds (for example, "Any team member may comp up to $25 to fix a service error immediately without waiting for a manager").',
          'Put one laminated QR code or 1-page printed card right next to the machine or workstation where the task occurs.',
          'Have your strongest existing employee test-drive each new SOP verbatim; wherever they pause or ask a question, tighten that exact step.',
        ],
      },
      {
        heading: 'Turning Your SOP Kit Into a 14-Day New-Hire Sign-Off Track',
        paragraphs: [
          'The fastest test of operational maturity is onboarding. Pair your core SOPs with a two-week Training Sign-Off Matrix listing each skill, trainer initials, and date demonstrated independently. Once a new hire passes every gate, quality stops depending on whether the founder is physically standing in the building.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Should SOPs live in Microsoft Word, Google Docs, or a wiki like Notion?',
        answer:
          'Keep your master editable library in Word (.docx) or Google Docs so formatting stays clean for printing laminated station checklists and employee-handbook PDFs, and link the same files inside your team Drive or Notion workspace.',
      },
      {
        question: 'How often should a small business audit and update its SOP manual?',
        answer:
          'Run a brief 45-minute quarterly review with your lead manager or senior staff member to prune obsolete software steps, update supplier contacts, and incorporate any lessons from recent customer issues.',
      },
      {
        question: 'How long should an individual operational SOP be?',
        answer:
          'Aim for 1 to 2 pages maximum per task. If a procedure stretches past 25 steps, break it into two separate linked SOPs (for example, separating POS Closeout from Kitchen Deep-Clean).',
      },
    ],
  },
];

export function getOpsGuideBySlug(slug: string): OpsGuide | undefined {
  return OPS_GUIDES.find((g) => g.slug === slug);
}
