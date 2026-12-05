import { BranchId, BranchMetadata, DayPlan } from '../types/fln';

export const BRANCH_METADATA: Record<BranchId, BranchMetadata> = {
  grade1_2: {
    id: 'grade1_2',
    title: 'Grades 1–2 Action Plan',
    subtitle: 'Foundational Literacy & Numeracy (Classes I & II)',
    teluguTitle: 'తరగతులు 1–2 : 75 రోజుల కార్యాచరణ ప్రణాళిక',
    classesLabel: 'Classes I & II',
    timingsSummary: '12:55 PM – 03:30 PM (140 Instructional Mins)',
    totalMins: 140,
    pdfUrl: '/assets/aistudio/DOC-20261202-WA0034_ff0e5d80.pdf',
    pdfFileName: 'AP_G-FLN_2.0_Grades_1-2_75_Days_Action_Plan.pdf',
    timetableSlots: [
      { slot: '12:55 – 01:30 PM', subject: 'English (Part 1: Oral & Letter/Word Intro)', duration: '35 mins' },
      { slot: '01:30 – 01:35 PM', subject: 'Water Bell (మంచినీటి విరామం)', duration: '05 mins', isBreak: true },
      { slot: '01:35 – 01:50 PM', subject: 'English (Part 2: Writing & Game)', duration: '15 mins' },
      { slot: '01:50 – 02:10 PM', subject: 'Mathematics (Part 1: Concrete TLM & Concept)', duration: '20 mins' },
      { slot: '02:10 – 02:20 PM', subject: 'Short Break (స్వల్ప విరామం)', duration: '10 mins', isBreak: true },
      { slot: '02:20 – 02:45 PM', subject: 'Mathematics (Part 2: TaRL Deck & Slate Practice)', duration: '25 mins' },
      { slot: '02:45 – 03:30 PM', subject: 'Telugu (తెలుగు : అక్షర, పద, వాక్య సాధన)', duration: '45 mins' },
    ],
    kpis: [
      {
        grade: 'Grade 1 (1వ తరగతి)',
        telugu: 'Read 2–3 letter words with Matras; Write 2–3 letter words independently.',
        english: 'Read 2–3 letter words; Practice simple textbook sentences in daily conversation; Write 2–3 letter words.',
        math: 'Perform simple numeric addition and subtraction with 1-digit numbers using concrete TLM & symbols.',
      },
      {
        grade: 'Grade 2 (2వ తరగతి)',
        telugu: 'Read simple sentences in Telugu with 2–3 letter words at 10 WCPM from textbook; Write 2–3 letter words.',
        english: 'Read short paragraphs with 2–3 letter words at 10 WCPM from textbook; Write short sentences with 2–3 letter words.',
        math: 'Perform addition and subtraction with 1-digit and 2-digit numbers and compare quantities up to 99.',
      },
    ],
  },
  grade3_5: {
    id: 'grade3_5',
    title: 'Grades 3–5 Action Plan',
    subtitle: 'Accelerated FLN & Survey Practice Papers (Classes III to V)',
    teluguTitle: 'తరగతులు 3–5 : 75 రోజుల కార్యాచరణ & అభ్యాస పత్రాలు',
    classesLabel: 'Classes III, IV & V',
    timingsSummary: '01:35 PM – 03:30 PM (105 Instructional Mins)',
    totalMins: 105,
    pdfUrl: '/assets/aistudio/DOC-20261202-WA0035_e7d16038.pdf',
    pdfFileName: 'AP_G-FLN_2.0_Grades_3-5_75_Days_Action_Plan.pdf',
    timetableSlots: [
      { slot: '01:35 – 02:10 PM', subject: 'English (Picture Talk, Phonics/Blends, Story Fluency & EC01–EC09)', duration: '35 mins' },
      { slot: '02:10 – 02:20 PM', subject: 'Short Break (స్వల్ప విరామం)', duration: '10 mins', isBreak: true },
      { slot: '02:20 – 02:50 PM', subject: 'Mathematics (Numbers to 9,999, 4 Operations, Fractions, Measurement & 1LO1–1LO7)', duration: '30 mins' },
      { slot: '02:50 – 03:30 PM', subject: 'Telugu (తెలుగు : చిత్ర సంభాషణ, గుణింతాలు, సంయుక్తాక్షరాలు, కథా పఠనం)', duration: '40 mins' },
    ],
    kpis: [
      {
        grade: 'Grade 3 (3వ తరగతి)',
        telugu: 'Read 5-letter words & short paragraphs at 40 WCPM with comprehension; Write simple 1-line sentences.',
        english: 'Read 5-letter words & short paragraphs @ 40 WCPM; Read aloud with expression; Write simple words and 1-line sentence.',
        math: 'Read/write numbers up to 999, 3-digit place value, 2–3 digit addition & subtraction, tables 2–5.',
      },
      {
        grade: 'Grade 4 (4వ తరగతి)',
        telugu: 'Read stories (5–7 letter compound words) at 50 WCPM; Understand explicit & inferential meaning.',
        english: 'Read stories with 5–7 letter words @ 50 WCPM; Understand explicit & inferential meaning; Write 1–2 line sentences.',
        math: 'Read/write numbers up to 9,999, 3–4 digit operations, multiplication & division word problems, fractions (1/2, 1/4, 3/4).',
      },
      {
        grade: 'Grade 5 (5వ తరగతి)',
        telugu: 'Read grade-level text at 50+ WCPM with 90% comprehension; Summarize paragraphs and write structured sentences.',
        english: 'Read grade-level text @ 50 WCPM with 90% comprehension; Summarize paragraphs & main ideas; Write connected sentences.',
        math: 'Master numbers up to 9,999, all 4 operations, clock time & metric measurement (cm, liters), fractions, and data displays.',
      },
    ],
  },
};

interface RawGrade12Entry {
  day: number;
  date: string;
  weekday: string;
  isGamification: boolean;
  enTopic: string;
  enWords: string;
  enGame: string;
  mathTopic: string;
  mathGame: string;
  mathRange: string;
  teTopic: string;
  teWords: string;
  teGame: string;
}

const RAW_GRADE_1_2: RawGrade12Entry[] = [
  { day: 1, date: '01-12-2026', weekday: 'Tuesday', isGamification: false, enTopic: 'Letters A, B, C', enWords: 'Ant, Bag, Cap', enGame: '3-Basket Letter Sorting Game', mathTopic: 'Counting Objects & TLM (1–5 / 1–10)', mathGame: 'Pebble & Bead Touch-Count', mathRange: 'Write 1–5', teTopic: 'అక్షరాలు: ప, డ, వ', teWords: 'పనస, పలక, డబ్బా, డప్పు, వంకాయ, పడవ, వడ, వల', teGame: 'అక్షర కార్డుల జత' },
  { day: 2, date: '02-12-2026', weekday: 'Wednesday', isGamification: true, enTopic: 'Gamification: Letters A, B, C', enWords: 'Ant, Bag, Cap', enGame: 'Picture Bingo, Letter-Word Race, Letter Jump & Build & Win', mathTopic: 'Number Comparison Jar Poster Intro (0–5)', mathGame: 'Jar Poster Dot Comparison (0–5)', mathRange: 'Compare 0–5', teTopic: 'పునశ్చరణ: వ, న', teWords: 'వల, నంది, పడవ, వడ', teGame: 'అక్షర రైలు – స్టేషన్ మార్పు' },
  { day: 3, date: '03-12-2026', weekday: 'Thursday', isGamification: false, enTopic: 'Letters D, E, F (Part 1)', enWords: 'Dog, Egg, Fox', enGame: '3-Basket Letter & Picture Sort (D, E, F)', mathTopic: 'Picture Counting & Concrete TLM (1–5 / 1–10)', mathGame: 'Stick & Seed Grouping', mathRange: 'Write 1–5', teTopic: 'అక్షరాలు: ప, డ, వ సాధన', teWords: 'పనస, డబ్బా, వంకాయ, పడవ, వడ, వల', teGame: 'చిత్రం - అక్షరం జతపరచుట' },
  { day: 4, date: '04-12-2026', weekday: 'Friday', isGamification: false, enTopic: 'Letters D, E, F (Part 2)', enWords: 'Dog, Egg, Fox', enGame: 'Flashcard Relay D, E, F', mathTopic: 'Counting Concrete Objects & Matching Numeral Cards', mathGame: 'Count & Clap Circle', mathRange: 'Write 1–10', teTopic: 'ప, డ, వ పద నిర్మాణం', teWords: 'పడవ, వడ, వల, పలక', teGame: 'పదాల పెట్టె ఆట' },
  { day: 5, date: '05-12-2026', weekday: 'Saturday', isGamification: false, enTopic: 'Letters G, H, I (Part 1)', enWords: 'Goat, House, Ice', enGame: 'Letter Sorting Baskets G, H, I', mathTopic: 'Object Counting & Number Card Match (1–10)', mathGame: 'Finger & Bead Match', mathRange: 'Write 1–10', teTopic: 'అక్షరాలు: న, స పరిచయం', teWords: 'నగ, నంది, నక్క, సంచి, సపోట', teGame: 'అక్షర వేట (Letter Hunt)' },
  { day: 6, date: '07-12-2026', weekday: 'Monday', isGamification: false, enTopic: 'Letters G, H, I (Part 2)', enWords: 'Goat, House, Ice', enGame: 'Letter Jump Game on Floor Circles', mathTopic: 'Counting & Drawing Dots (1–10)', mathGame: 'Dot Card Flash', mathRange: 'Write 1–10', teTopic: 'న, స పదాల పఠనం & లేఖనం', teWords: 'నగ, నంది, నక్క, సంచి, సపోట, వనజ', teGame: 'చిత్ర కార్డుల పరుగు' },
  { day: 7, date: '08-12-2026', weekday: 'Tuesday', isGamification: true, enTopic: 'Gamification: Letters A to I', enWords: 'Ant, Bag, Cap, Dog, Egg, Fox, Goat, House, Ice', enGame: 'Picture Hunt Bingo, Word Card Match, Letter Hop & Toss', mathTopic: 'Number Comparison Deck 1 Intro (1–10)', mathGame: 'డాట్స్ పోలిక (Which Card Has More Dots?)', mathRange: 'Compare 1–10', teTopic: 'పునశ్చరణ: ప, డ, వ, న, స', teWords: 'పడవ, నగ, సంచి, వల, డబ్బా', teGame: 'చిత్ర వేట – జెండా చేరుకో' },
  { day: 8, date: '10-12-2026', weekday: 'Thursday', isGamification: false, enTopic: 'Letters J, K, L (Part 1)', enWords: 'Jug, Key, Lion', enGame: 'Ball Toss into Letter Baskets J, K, L', mathTopic: 'Action Counting (Clap/Jump 1–15) & Floor Grouping', mathGame: 'Clap, Jump & Group Objects', mathRange: 'Write 1–15', teTopic: 'న, స పదాల విస్తరణ', teWords: 'నగ, నంది, సంచి, సపోట, నటన, సమత', teGame: 'అక్షర వలయం ఆట' },
  { day: 9, date: '11-12-2026', weekday: 'Friday', isGamification: false, enTopic: 'Letters J, K, L (Part 2)', enWords: 'Jug, Key, Lion', enGame: 'Letter Matching Cards Relay', mathTopic: 'Action Counting & Object Grouping (1–15)', mathGame: 'Circle Grouping Challenge', mathRange: 'Write 1–15', teTopic: 'అక్షరాలు: గ, ం (సున్నా)', teWords: 'గంప, గంట, గంగాళం, గద, నగ', teGame: 'అక్షర మార్గం ఆట (Letter Path Game)' },
  { day: 10, date: '14-12-2026', weekday: 'Monday', isGamification: false, enTopic: 'Letters M, N, O (Part 1)', enWords: 'Mug, Nest, Owl', enGame: 'Letter Train Game (M, N, O)', mathTopic: 'Action Counting & Grouping in Fives/Tens', mathGame: 'Bundle & Count Race', mathRange: 'Write 1–20', teTopic: 'గ, ం (సున్నా) పదాల సాధన', teWords: 'గంప, గంట, గంగాళం, సగం, వంగ', teGame: 'అక్షర మార్గం ఆట' },
  { day: 11, date: '15-12-2026', weekday: 'Tuesday', isGamification: false, enTopic: 'Letters M, N, O (Part 2)', enWords: 'Mug, Nest, Owl', enGame: 'Sound & Picture Train M, N, O', mathTopic: 'Grouping Objects & Number Writing (1–20)', mathGame: 'Stone Ring Grouping', mathRange: 'Write 1–20', teTopic: 'గ, ం పద నిర్మాణం & వాక్యాలు', teWords: 'గంప, గంట, పడవ, వంద, నంద', teGame: 'సున్నా పదాల రైలు' },
  { day: 12, date: '16-12-2026', weekday: 'Wednesday', isGamification: false, enTopic: 'Letters P, Q, R (Part 1)', enWords: 'Pot, Queen, Rat', enGame: 'Letter Sorting Race (P, Q, R)', mathTopic: 'Action Counting & Object Grouping Review', mathGame: 'Touch & Count Sprint', mathRange: 'Write 1–20', teTopic: 'అక్షరాలు: ఉ, త పరిచయం', teWords: 'ఉడత, ఉంగరం, తల, తలుపు, తడక', teGame: 'కప్పుల వర్గీకరణ ఆట (Cup Sorting)' },
  { day: 13, date: '17-12-2026', weekday: 'Thursday', isGamification: true, enTopic: 'Gamification: Letters A to O', enWords: 'Ant to Owl (A–O Review)', enGame: 'Picture-Sound Bingo, Match & Read Race, Letter Walk & Fish', mathTopic: 'Number Comparison Deck 1 Practice (1–15)', mathGame: 'Deck 1 Dot Card Duel (1–15)', mathRange: 'Compare 1–15', teTopic: 'పద నిర్మాణం పునశ్చరణ', teWords: 'ఉడత, తలుపు, గంట, గంప, సంచి', teGame: 'అక్షర బంతి పాస్ (Letter Ball Pass)' },
  { day: 14, date: '18-12-2026', weekday: 'Friday', isGamification: false, enTopic: 'Letters P, Q, R (Part 2)', enWords: 'Pot, Queen, Rat', enGame: 'Floor Letter Walk P, Q, R', mathTopic: 'Picture Hunt Counting & Touch-Count Race', mathGame: 'Classroom Object Hunt (1–30)', mathRange: 'Write 1–30', teTopic: 'ఉ, త పదాల పఠనం & లేఖనం', teWords: 'ఉడత, ఉంగరం, తల, తలుపు, ఉలవ, తగరం', teGame: 'పదాల బుట్ట ఆట' },
  { day: 15, date: '19-12-2026', weekday: 'Saturday', isGamification: false, enTopic: 'Letters S, T, U (Part 1)', enWords: 'Sun, Teeth, Uniform', enGame: 'Letter Fishing Game (S, T, U)', mathTopic: 'Before, After & Between Numbers (1–20)', mathGame: 'Number Line Jumping & Find My Place', mathRange: 'Write 1–30', teTopic: 'ఉ, త సరళ వాక్యాల సాధన', teWords: 'ఉడత ఉరికింది, తలుపు తీయు, తల దువ్వు', teGame: 'వాక్య కార్డుల జత' },
  { day: 16, date: '21-12-2026', weekday: 'Monday', isGamification: false, enTopic: 'Letters S, T, U (Part 2)', enWords: 'Sun, Teeth, Uniform', enGame: 'Letter Balloon Pop Game', mathTopic: 'Before, After & Between Numbers with Flash Cards', mathGame: 'Neighbor Number Relay', mathRange: 'Write 1–30', teTopic: 'అక్షరాలు: బ, ల పరిచయం', teWords: 'తబల, బడి, బంతి, లడ్డు, తలగడ', teGame: 'బంతి విసురు – అక్షరం చెప్పు' },
  { day: 17, date: '22-12-2026', weekday: 'Tuesday', isGamification: false, enTopic: 'Letters V, W, X (Part 1)', enWords: 'Van, Well, X-ray', enGame: 'Letter Circle Game (V, W, X)', mathTopic: 'Number Ladder & "Who Am I?" (Before/After/Between)', mathGame: 'Who Am I? Number Riddle', mathRange: 'Write 1–40', teTopic: 'బ, ల పదాల పఠనం & లేఖనం', teWords: 'తబల, బడి, బంతి, లడ్డు, బలపం, వలయం', teGame: 'అక్షర వృత్తం ఆట' },
  { day: 18, date: '23-12-2026', weekday: 'Wednesday', isGamification: true, enTopic: 'Gamification: Letters A to X', enWords: 'Ant to X-ray (A–X Review)', enGame: 'Letter Corner Bingo, Word Puzzle Race, Path Walk & Word Builder', mathTopic: 'Number Comparison Deck 2 Intro (1–20)', mathGame: 'Deck 2 Numeral & Quantity Match (1–20)', mathRange: 'Compare 1–20', teTopic: 'గుణింతాల పునశ్చరణ: వ, స', teWords: 'వంకాయ, సంచి, వల, సబ్బు', teGame: 'గుణింతాల మెట్లు (Guninthala Steps)' },
  { day: 19, date: '28-12-2026', weekday: 'Monday', isGamification: false, enTopic: 'Letters V, W, X (Part 2)', enWords: 'Van, Well, X-ray', enGame: 'Letter Path Walk V, W, X', mathTopic: 'Number Ladder & Missing Box Fill (1–40)', mathGame: 'Floor Ladder Climb', mathRange: 'Write 1–40', teTopic: 'బ, ల పద నిర్మాణం & పునశ్చరణ', teWords: 'తబల, బడి, బంతి, లడ్డు, తలగడ, బలం', teGame: 'పదాల నిచ్చెన' },
  { day: 20, date: '29-12-2026', weekday: 'Tuesday', isGamification: false, enTopic: 'Letters Y, Z', enWords: 'Yarn, Zoo', enGame: 'Letter Basket Pick (Y, Z & Alphabet Completion)', mathTopic: 'Number Train, Slate Box Fill & Number Basket', mathGame: 'Human Number Train (1–50)', mathRange: 'Write 1–50', teTopic: 'అక్షరాలు: అ, ర, క పరిచయం', teWords: 'అరక, అరటి, కడవ, రంపం, కలం', teGame: 'అక్షర బుట్ట ఆట' },
  { day: 21, date: '30-12-2026', weekday: 'Wednesday', isGamification: false, enTopic: 'Alphabet Revision: A to F', enWords: 'Apple, Banana, Carrot, Duck, Eagle, Fan', enGame: 'Letter Hop Game (A–F)', mathTopic: 'Number Train & Missing Numbers in Sequence (1–50)', mathGame: 'Number Basket Pick', mathRange: 'Write 1–50', teTopic: 'అ, ర, క పదాల పఠనం & లేఖనం', teWords: 'అరక, అరటి, కడవ, రంపం, కమలం, రథం', teGame: 'చిత్రం చూసి పదం వ్రాయుట' },
  { day: 22, date: '31-12-2026', weekday: 'Thursday', isGamification: false, enTopic: 'Alphabet Revision: G to L', enWords: 'Gate, Honey, Ink, Jeep, Kite, Lock', enGame: 'Letter Relay Race (G–L)', mathTopic: 'Sequential Number Writing & Grid Completion (1–50)', mathGame: 'Slate Grid Sprint', mathRange: 'Write 1–50', teTopic: 'అ, ర, క వాక్య నిర్మాణం', teWords: 'అరటి పండు, కడవలో నీరు, అరక దున్ను', teGame: 'పదాల రైలు' },
  { day: 23, date: '02-01-2027', weekday: 'Saturday', isGamification: true, enTopic: 'Gamification: Full Alphabet A to Z', enWords: 'Apple to Zebra (A–Z Mastery)', enGame: 'Picture Relay, Match & Read Cards, Hop to the Word, Write-Read Score', mathTopic: 'Number Comparison Deck 2 Practice (1–20)', mathGame: 'Deck 2 Rapid Fire Comparison', mathRange: 'Compare 1–20', teTopic: 'గుణింత పదాలు పునశ్చరణ: ప, న', teWords: 'పనస, నక్క, పలక, నంది', teGame: 'బుట్టలో పదం – వెళ్లి జతచేయి' },
  { day: 24, date: '07-01-2027', weekday: 'Thursday', isGamification: false, enTopic: 'Alphabet Revision: M to R', enWords: 'Monkey, Net, Orange, Pencil, Quill, Rabbit', enGame: 'Letter Corner Game (M–R)', mathTopic: 'Small to Big (Ascending Order) with Picture & Number Cards', mathGame: 'Small-to-Big Staircase', mathRange: 'Order 1–50', teTopic: 'అక్షరాలు: ఊ, య పరిచయం', teWords: 'ఊయల, ఊడ, యంత్రం, ఊట, యనం, వలయం', teGame: 'ఊయల అక్షర ఆట' },
  { day: 25, date: '08-01-2027', weekday: 'Friday', isGamification: false, enTopic: 'Alphabet Revision: S to Z', enWords: 'Soap, Tomato, Umbrella, Vase, Window, Xylophone, Yoga, Zebra', enGame: 'Letter Ring Toss (S–Z)', mathTopic: 'Ascending Order Arrangement (Small to Big)', mathGame: 'Card Line-Up Race', mathRange: 'Write 1–50', teTopic: 'ఊ, య పదాల పఠనం & లేఖనం', teWords: 'ఊయల, ఊడ, యంత్రం, ఊరగాయ, భయం', teGame: 'అక్షర జత ఆట' },
  { day: 26, date: '18-01-2027', weekday: 'Monday', isGamification: false, enTopic: 'Number Spellings: ONE, TWO (Part 1)', enWords: 'O-N-E (One), T-W-O (Two)', enGame: 'Spelling Tap Game', mathTopic: 'Ascending Order with 2-Digit Numbers', mathGame: 'Ascending Hopscotch', mathRange: 'Write 1–60', teTopic: 'ఊ, య వాక్య పఠనం', teWords: 'ఊయల ఊగుదాం, మర్రి ఊడ, వలయం గీయు', teGame: 'పదాల మాల' },
  { day: 27, date: '19-01-2027', weekday: 'Tuesday', isGamification: false, enTopic: 'Number Spellings: ONE, TWO (Part 2)', enWords: 'ONE, TWO, 1 apple, 2 balls', enGame: 'Word Building Letter Tiles', mathTopic: 'Number Line Walk & Number Strip Ascending Order', mathGame: 'Floor Number Line Walk (1–60)', mathRange: 'Write 1–60', teTopic: 'అక్షరాలు: మ, చ పరిచయం', teWords: 'మంచం, మంట, చదరం, మరక, చలనం, కమలం, మనం', teGame: 'చదరంలో అక్షరం' },
  { day: 28, date: '20-01-2027', weekday: 'Wednesday', isGamification: false, enTopic: 'Number Spellings: THREE, FOUR (Part 1)', enWords: 'T-H-R-E-E (Three), F-O-U-R (Four)', enGame: 'Spelling Puzzle Game', mathTopic: 'Number Strip Ascending Order Practice', mathGame: 'Strip Sort Challenge', mathRange: 'Write 1–60', teTopic: 'మ, చ పదాల పఠనం & లేఖనం', teWords: 'మంచం, మంట, చదరం, కమలం, చందనం', teGame: 'అక్షర తాళం ఆట' },
  { day: 29, date: '21-01-2027', weekday: 'Thursday', isGamification: true, enTopic: 'Gamification: Number Spellings ONE to FOUR', enWords: 'ONE, TWO, THREE, FOUR', enGame: 'Number-Spelling Bingo, Spelling Builder Race, Number Jump, Spell & Score', mathTopic: 'Number Comparison Deck 1 & 2 Review', mathGame: 'Which Has More Dots? Championship', mathRange: 'Deck 1 & 2 Review', teTopic: 'ఒత్తుల గుర్తింపు పునశ్చరణ: డ, స', teWords: 'డప్పు, సపోట, డబ్బా, సంచి', teGame: 'ఒత్తుల వంతెన (Otthula Bridge)' },
  { day: 30, date: '22-01-2027', weekday: 'Friday', isGamification: false, enTopic: 'Number Spellings: THREE, FOUR (Part 2)', enWords: 'THREE, FOUR, 3 cats, 4 dogs', enGame: 'Number Line Spelling Race', mathTopic: 'Big to Small (Descending Order 20 to 1)', mathGame: 'Countdown Rocket Walk (20→1)', mathRange: 'Write 1–70', teTopic: 'మ, చ సరళ వాక్యాల నిర్మాణం', teWords: 'కమలం వికసించింది, మంచం మీద పరుపు', teGame: 'వాక్య నిర్మాణ ఆట' },
  { day: 31, date: '23-01-2027', weekday: 'Saturday', isGamification: false, enTopic: 'Number Spellings: FIVE, SIX (Part 1)', enWords: 'F-I-V-E (Five), S-I-X (Six)', enGame: 'Spelling Circle Game', mathTopic: 'Big to Small (Descending Order) Card Sorting', mathGame: 'Descending Step Slide', mathRange: 'Write 1–70', teTopic: 'అక్షరాలు: ఆ, ట పరిచయం', teWords: 'ఆవు, ఆకు, టమాట, టపాకాయ, ఆట, పంట, ఊట, టపటప', teGame: 'అక్షర బింగో (Akshara Bingo)' },
  { day: 32, date: '27-01-2027', weekday: 'Wednesday', isGamification: false, enTopic: 'Number Spellings: FIVE, SIX (Part 2)', enWords: 'ONE to SIX Revision', enGame: 'Spelling Revision Hunt (1–6)', mathTopic: 'Number Ladder (Ascending) & Number Slide (Descending)', mathGame: 'Snakes & Ladders Ascending/Descending', mathRange: 'Write 1–80', teTopic: 'ఆ, ట పదాల పఠనం & లేఖనం', teWords: 'ఆవు, ఆకు, టమాట, ఆట, పంట, తోట', teGame: 'అక్షర బింగో' },
  { day: 33, date: '28-01-2027', weekday: 'Thursday', isGamification: false, enTopic: 'Number Spellings: SEVEN, EIGHT (Part 1)', enWords: 'S-E-V-E-N (Seven), E-I-G-H-T (Eight)', enGame: 'Number-Spelling Ladder', mathTopic: 'Comparison Symbols Intro (>, <, =)', mathGame: 'Greater/Smaller Picture Balance', mathRange: 'Write 1–80', teTopic: 'ఆ, ట వాక్యాల సాధన', teWords: 'ఆవు పాలు తెల్లన, తోటలో టమాట పంట', teGame: 'చిత్ర వాక్య జత' },
  { day: 34, date: '29-01-2027', weekday: 'Friday', isGamification: true, enTopic: 'Gamification: Number Spellings ONE to EIGHT', enWords: 'ONE, TWO, THREE, FOUR, FIVE, SIX, SEVEN, EIGHT', enGame: 'Counting Picture Bingo, Spelling Puzzle Race, Circle Toss, Write & Match', mathTopic: 'Number Line Poster Intro (0–100)', mathGame: '0–100 Number Line Explorer', mathRange: 'Locate 0–100', teTopic: 'ద్విత్వాక్షర పదాలు పునశ్చరణ: వ, న', teWords: 'పడవ, నంది, అన్నం, కన్ను', teGame: 'రెండు అడుగులు – ఒక పదం' },
  { day: 35, date: '30-01-2027', weekday: 'Saturday', isGamification: false, enTopic: 'Number Spellings: SEVEN, EIGHT (Part 2)', enWords: 'SEVEN, EIGHT', enGame: 'Spelling Balloon Pick', mathTopic: 'Crocodile Mouth Story for Comparison (>, <, =)', mathGame: 'Hungry Crocodile Mouth (> < =)', mathRange: 'Write 1–100', teTopic: 'అక్షరాలు: జ, ద పరిచయం', teWords: 'జడ, దండ, జనం, జలం, జత, దయ', teGame: 'అక్షర దండ ఆట' },
  { day: 36, date: '01-02-2027', weekday: 'Monday', isGamification: false, enTopic: 'Number Spellings: NINE, TEN (Part 1)', enWords: 'N-I-N-E (Nine), T-E-N (Ten)', enGame: 'Number Card Path (1–10)', mathTopic: 'Equal Groups & Comparison Symbols (=, >, <)', mathGame: 'Twin Card Match (=)', mathRange: 'Compare 1–100', teTopic: 'జ, ద పదాల పఠనం & లేఖనం', teWords: 'జడ, దండ, జనం, జలం, జత, దవడ', teGame: 'పదాల జత ఆట' },
  { day: 37, date: '02-02-2027', weekday: 'Tuesday', isGamification: false, enTopic: 'Number Spellings: NINE, TEN (Part 2)', enWords: 'ONE to TEN Complete Review', enGame: 'Spelling Basket Toss (1–10)', mathTopic: 'Number Race & Number Line Jump (>, <, =)', mathGame: 'Symbol Signboard Jump', mathRange: 'Compare 1–100', teTopic: 'జ, ద వాక్యాల నిర్మాణం', teWords: 'పూల దండ, పాప జడ, నిర్మల జలం', teGame: 'వాక్య పరుగు' },
  { day: 38, date: '03-02-2027', weekday: 'Wednesday', isGamification: false, enTopic: 'Number Spellings: ELEVEN, TWELVE (Part 1)', enWords: 'E-L-E-V-E-N (Eleven), T-W-E-L-V-E (Twelve)', enGame: 'Spelling Tower Cup Game', mathTopic: '2-Digit Number Comparisons on Number Line', mathGame: 'Number Line Tug-of-War', mathRange: 'Compare 1–99', teTopic: 'అక్షరాలు: ఇ, ఈ పరిచయం', teWords: 'ఇటుక, ఈల, ఇసుక, ఈగ, ఇక, ఈత, ఇచట, ఈదడం', teGame: 'ఇ-ఈ ధ్వని గుర్తింపు ఆట' },
  { day: 39, date: '04-02-2027', weekday: 'Thursday', isGamification: true, enTopic: 'Gamification: Number Spellings ONE to TWELVE', enWords: 'ONE to TWELVE (1–12)', enGame: 'Number-Spelling Trail, Build the Spelling, Path Walk & Challenge Board', mathTopic: 'Number Line: Jumps of 10 & Steps of 1', mathGame: '10-Jump Frog & 1-Step Ant on Number Line', mathRange: '10s & 1s Jumps', teTopic: 'సంయుక్తాక్షరాలు పునశ్చరణ: ప, స', teWords: 'పలక, సంచి, పుస్తకం, పెన్సిల్', teGame: 'సంయుక్తాక్షర సొరంగం (Tunnel Game)' },
  { day: 40, date: '05-02-2027', weekday: 'Friday', isGamification: false, enTopic: 'Number Spellings: ELEVEN, TWELVE (Part 2)', enWords: 'ELEVEN, TWELVE (1–12 Trail)', enGame: 'All-Numbers Spelling Trail (1–12)', mathTopic: 'Greater–Smaller Baskets & Equation Challenge', mathGame: 'Greater/Smaller Sorting Baskets', mathRange: 'Compare 1–99', teTopic: 'ఇ, ఈ పదాల పఠనం & లేఖనం', teWords: 'ఇటుక, ఈల, ఇసుక, ఈగ, ఈత, ఇల్లు', teGame: 'అక్షర బుట్ట' },
  { day: 41, date: '06-02-2027', weekday: 'Saturday', isGamification: false, enTopic: 'Number Spellings: THIRTEEN, FOURTEEN (Part 1)', enWords: 'T-H-I-R-T-E-E-N (13), F-O-U-R-T-E-E-N (14)', enGame: 'Spelling Ladder (11–14)', mathTopic: 'Greater–Smaller Baskets & Symbol Placement', mathGame: 'Card Duel (> < =)', mathRange: 'Compare 1–99', teTopic: 'ఇ, ఈ వాక్య పఠనం', teWords: 'ఇటుకతో ఇల్లు, ఈల వేయు, నదిలో ఈత', teGame: 'వాక్య జత' },
  { day: 42, date: '11-02-2027', weekday: 'Thursday', isGamification: false, enTopic: 'Number Spellings: THIRTEEN, FOURTEEN (Part 2)', enWords: 'THIRTEEN, FOURTEEN', enGame: 'Number-Spelling Ball Roll', mathTopic: 'Bundling Activity (10 Sticks = 1 Ten) & Place Value Mat', mathGame: 'Matchstick Bundling (Tens & Ones)', mathRange: 'Tens & Ones (10–40)', teTopic: 'అక్షరాలు: ఎ, ఏ, ఐ పరిచయం', teWords: 'ఎలుక, ఏనుగు, ఐదు, ఎద్దు, ఎలుగుబంటు, ఏరు', teGame: 'అచ్చుల చక్రం ఆట' },
  { day: 43, date: '12-02-2027', weekday: 'Friday', isGamification: false, enTopic: 'Number Spellings: FIFTEEN, SIXTEEN (Part 1)', enWords: 'F-I-F-T-E-E-N (15), S-I-X-T-E-E-N (16)', enGame: 'Number Spell Hop (11–16)', mathTopic: 'Place Value Mat: Counting Bundles of Ten & Loose Ones', mathGame: 'Tens & Ones Mat Placement', mathRange: 'Tens & Ones (10–60)', teTopic: 'ఎ, ఏ, ఐ పదాల పఠనం & లేఖనం', teWords: 'ఎలుక, ఏనుగు, ఐదు, ఎద్దు, ఏరు, ఐక్యత', teGame: 'చిత్రం - పదం జత' },
  { day: 44, date: '15-02-2027', weekday: 'Monday', isGamification: false, enTopic: 'Number Spellings: FIFTEEN, SIXTEEN (Part 2)', enWords: 'FIFTEEN, SIXTEEN', enGame: 'Spell & Sort Challenge', mathTopic: 'Bundling Straws/Beads into Tens and Ones', mathGame: 'Bundle Race to 50', mathRange: 'Tens & Ones (10–70)', teTopic: 'ఎ, ఏ, ఐ వాక్యాల సాధన', teWords: 'పెద్ద ఏనుగు, ఐదు వేళ్ళు, ఎలుక పరుగు', teGame: 'వాక్య కార్డుల ఆట' },
  { day: 45, date: '16-02-2027', weekday: 'Tuesday', isGamification: false, enTopic: 'Number Spellings: SEVENTEEN, EIGHTEEN (Part 1)', enWords: 'S-E-V-E-N-T-E-E-N (17), E-I-G-H-T-E-E-N (18)', enGame: 'Number Line Spelling Walk', mathTopic: 'Flash Cards: "How Many Tens? How Many Ones?" & Base-10 Blocks', mathGame: 'Base-10 Block Builder', mathRange: 'Expanded Form (10–99)', teTopic: 'అక్షరాలు: ఒ, ఓ, ఔ పరిచయం', teWords: 'ఒర, ఓడ, ఔషధం, ఒక, ఔర, ఒంటె', teGame: 'ఓడ ప్రయాణం అక్షర ఆట' },
  { day: 46, date: '17-02-2027', weekday: 'Wednesday', isGamification: false, enTopic: 'Number Spellings: SEVENTEEN, EIGHTEEN (Part 2)', enWords: 'SEVENTEEN, EIGHTEEN', enGame: 'Spelling Card Spin', mathTopic: 'Base-10 Blocks & Expanded Form (e.g., 58 = 50 + 8)', mathGame: 'Expand the Number Relay', mathRange: 'Expanded Form (10–99)', teTopic: 'ఒ, ఓ, ఔ పదాల పఠనం & లేఖనం', teWords: 'ఒర, ఓడ, ఔషధం, ఒకటి, ఓపిక, ఔచిత్యం', teGame: 'అచ్చుల జత' },
  { day: 47, date: '18-02-2027', weekday: 'Thursday', isGamification: false, enTopic: 'Number Spellings: NINETEEN, TWENTY (Part 1)', enWords: 'N-I-N-E-T-E-E-N (19), T-W-E-N-T-Y (20)', enGame: 'Spell & Step to 20', mathTopic: 'Number Breaking Activity (Expanded Form 11–99) & Matching Cards', mathGame: 'Break & Match Puzzle (46 ↔ 40 + 6)', mathRange: 'Expanded Form (11–99)', teTopic: 'ఒ, ఓ, ఔ వాక్య నిర్మాణం & అచ్చుల సమీక్ష', teWords: 'సముద్రంలో ఓడ, మంచి ఔషధం, అ నుండి ఔ వరకు', teGame: 'అచ్చుల రైలు' },
  { day: 48, date: '19-02-2027', weekday: 'Friday', isGamification: false, enTopic: 'Number Spellings: NINETEEN, TWENTY (Part 2)', enWords: 'NINETEEN, TWENTY (11–20 Review)', enGame: 'Spelling Trail Race (11–20)', mathTopic: 'Number Breaking & Place Value Card Match', mathGame: 'Place Value Dominoes', mathRange: 'Expanded Form (11–99)', teTopic: 'అక్షరాలు: ఋ, ఖ, ఘ, ఛ, ఝ పరిచయం', teWords: 'ఋషి, ఖర్జూరం, ఘటం, ఛత్రం, ఝషం', teGame: 'మహాప్రాణాక్షర కార్డుల ఆట' },
  { day: 49, date: '20-02-2027', weekday: 'Saturday', isGamification: false, enTopic: 'Number Spellings Revision: ONE to TWENTY', enWords: 'ONE (1) to TWENTY (20)', enGame: '20-Step Spelling Championship', mathTopic: 'Expanded Form to Standard Numeral Conversion (70 + 4 = 74)', mathGame: 'Snap the Number', mathRange: '11–99 Place Value', teTopic: 'ఋ, ఖ, ఘ, ఛ, ఝ పదాల పఠనం', teWords: 'ఋషి, ఖర్జూరం, ఘటం, ఛత్రం, ఝషం, మేఘం', teGame: 'పదాల అన్వేషణ' },
  { day: 50, date: '22-02-2027', weekday: 'Monday', isGamification: true, enTopic: 'Gamification: Number Spellings ONE to TWENTY', enWords: 'ONE to TWENTY Mastery', enGame: 'Spelling Match Bingo, Spelling Ladder, Number-Spelling Hop & Spell & Win', mathTopic: 'Number Comparison Deck 3 (Number Line Based 1–40)', mathGame: 'Deck 3 Number Line Comparison (1–40)', mathRange: 'Compare 1–40', teTopic: 'పద నిర్మాణం పునశ్చరణ: డ, వ', teWords: 'డబ్బా, వల, పడవ, వడ', teGame: 'పద పజిల్ పరుగు (Word Puzzle Run)' },
  { day: 51, date: '23-02-2027', weekday: 'Tuesday', isGamification: false, enTopic: 'Body Parts Vocabulary (Part 1)', enWords: 'eye, ear, lip, nose', enGame: 'Show & Say Body Parts Game', mathTopic: 'Tens & Ones to Number using Place Value Blocks', mathGame: 'Block Tower Count', mathRange: 'Place Value 10–99', teTopic: 'ఋ, ఖ, ఘ, ఛ, ఝ లేఖన సాధన', teWords: 'ఋషి, ఖర్జూరం, ఘటం, ఛత్రం, ఝషం', teGame: 'అక్షర లేఖన పోటీ' },
  { day: 52, date: '24-02-2027', weekday: 'Wednesday', isGamification: false, enTopic: 'Body Parts & Simple Sentences (Part 2)', enWords: 'eye, ear, lip, nose — "This is my eye."', enGame: 'Body Part Simon Says', mathTopic: 'Build My Number Game & Number Puzzle Cards', mathGame: 'Build My Number with Tens/Ones Cards', mathRange: 'Place Value 10–99', teTopic: 'అక్షరాలు: ఠ, ఢ, ణ, థ, ధ పరిచయం', teWords: 'కంఠం, ఢంకా, పథం, ధనం, కథ, గణగణ', teGame: 'గణగణ గంటల అక్షర ఆట' },
  { day: 53, date: '25-02-2027', weekday: 'Thursday', isGamification: false, enTopic: 'Body Parts Sentences (Part 3)', enWords: 'head, hand, leg — "This is my hand."', enGame: 'Sentence Puzzle Strip Match', mathTopic: 'Place Value Puzzle Cards & Slate Practice', mathGame: 'Mystery 2-Digit Number', mathRange: 'Place Value 10–99', teTopic: 'ఠ, ఢ, ణ, థ, ధ పదాల పఠనం & లేఖనం', teWords: 'కంఠం, ఢంకా, పథం, ధనం, కథ, వీణ, రథం', teGame: 'చిత్ర పద జత' },
  { day: 54, date: '26-02-2027', weekday: 'Friday', isGamification: true, enTopic: 'Gamification: Body Parts', enWords: 'eye, ear, lip, nose, head, hand, leg', enGame: 'Body Parts Bingo, Word-Sentence Match, Simon Says, Draw & Write', mathTopic: 'Number Comparison Deck 4 (1–70)', mathGame: 'Deck 4 Number Line & Numeral Duel (1–70)', mathRange: 'Compare 1–70', teTopic: 'చిత్రం–పదం పునశ్చరణ: న, ప', teWords: 'నగ, పనస, నక్క, పలక', teGame: 'చిత్ర బండి (Picture Cart)' },
  { day: 55, date: '27-02-2027', weekday: 'Saturday', isGamification: false, enTopic: 'Family Words (Part 1)', enWords: 'mother, father, baby — "My mother."', enGame: 'Family Puppet Finger Talk', mathTopic: 'Build My Number & Before-After-Between (1–99)', mathGame: 'Number Flash Round', mathRange: '1–99 Review', teTopic: 'అక్షరాలు: ఫ, శ, హ, భ, ష, ళ, క్ష పరిచయం', teWords: 'కలశం, మేషం, తాళం, ఫలం, శరం, క్షణం, హలం, భయం', teGame: 'వర్ణమాల సంపూర్ణ చక్రం' },
  { day: 56, date: '02-03-2027', weekday: 'Tuesday', isGamification: false, enTopic: 'Family Words & Sentences (Part 2)', enWords: 'mother, father, baby — "Baby is cute."', enGame: 'Family Role-Play Circle', mathTopic: 'Number Flash Round & Neighbor Numbers (1–99)', mathGame: 'Fastest Neighbor Finder', mathRange: '1–99 Review', teTopic: 'ఫ, శ, హ, భ, ష, ళ, క్ష పదాల సాధన', teWords: 'కలశం, మేషం, తాళం, ఫలం, హలం, అక్షరం', teGame: 'అక్షర మాల పూర్తి చేయుట' },
  { day: 57, date: '04-03-2027', weekday: 'Thursday', isGamification: true, enTopic: 'Gamification: Family Words', enWords: 'mother, father, baby, sister, brother', enGame: 'Family Bingo, Word-Sentence Match, Role-Play & Draw-Write', mathTopic: 'Number Line Review (Jumps & Steps Deck 3 & 4)', mathGame: 'Deck 3 & 4 Number Line Relay', mathRange: '1–99 Number Line', teTopic: 'పద పఠన వేగం పునశ్చరణ: స, డ', teWords: 'సపోట, డప్పు, సంచి, డబ్బా', teGame: 'పదాల ట్రాఫిక్ సిగ్నల్ (Word Traffic Signal)' },
  { day: 58, date: '05-03-2027', weekday: 'Friday', isGamification: false, enTopic: 'Action Words (Part 1)', enWords: 'run, sit, clap — "I run.", "I clap."', enGame: 'Action Freeze Game', mathTopic: 'Ascending-Descending & Place Value Super Challenge', mathGame: 'Number Super Challenge', mathRange: '1–99 Mastery', teTopic: 'గుణింతాలు: దీర్ఘం (ా) పరిచయం', teWords: 'వాన, కాకి, పాము, తాత, మామ, బాట', teGame: 'దీర్ఘం పదాల వేట' },
  { day: 59, date: '08-03-2027', weekday: 'Monday', isGamification: false, enTopic: 'Action Words (Part 2)', enWords: 'run, sit, clap — "Sit down.", "Clap hands."', enGame: 'Action Flashcard Sprint', mathTopic: 'Place Value Tens & Ones Integrated Challenge', mathGame: 'Tens & Ones Bingo', mathRange: '1–99 Mastery', teTopic: 'దీర్ఘం (ా) పదాలు & వాక్యాలు', teWords: 'వాన వచ్చింది, కాకి ఎగిరింది, తాత బజారుకు వెళ్ళాడు', teGame: 'వాక్య పఠన ఆట' },
  { day: 60, date: '09-03-2027', weekday: 'Tuesday', isGamification: false, enTopic: 'Action Words: eat & Revision (Part 3)', enWords: 'eat, run, sit, clap — "I eat an apple."', enGame: 'Action Charades', mathTopic: 'Place Value Blocks & Before-After-Between Race', mathGame: 'Integrated Number Race', mathRange: '1–99 Mastery', teTopic: 'గుడి (ి) మరియు గుడి దీర్ఘం (ీ) పరిచయం', teWords: 'చిలక, చీమ, గిలక, కిటికీ, సీసా, నీడ, చీర, కీర్తి', teGame: 'చిలకల్లారా రైమ్ & కార్డుల ఆట' },
  { day: 61, date: '11-03-2027', weekday: 'Thursday', isGamification: false, enTopic: 'Action Words Sentence Writing', enWords: 'run, sit, clap, eat, jump', enGame: 'Act & Write Relay', mathTopic: 'Integrated Number Sense Assessment & Slate Challenge', mathGame: 'Number Master Quiz', mathRange: '1–99 Mastery', teTopic: 'గుడి (ి), గుడి దీర్ఘం (ీ) వాక్య సాధన', teWords: 'సీత కిరీటం పెట్టుకుంది, చిలక జామకాయ కొరికింది', teGame: 'గుడి-గుడిదీర్ఘం వర్గీకరణ' },
  { day: 62, date: '12-03-2027', weekday: 'Friday', isGamification: true, enTopic: 'Gamification: Action Words', enWords: 'run, sit, clap, eat', enGame: 'Action Bingo, Word Match, Charades, Write & Act', mathTopic: 'Approximate Addition – Deck 5 Intro', mathGame: 'Deck 5 Dot & Numeral Estimation', mathRange: '1-Digit Addition', teTopic: 'సరళ వాక్య నిర్మాణం పునశ్చరణ: వ, న', teWords: 'వడ, నంది, వల, నగ', teGame: 'వాక్య రైలు – సరైన క్రమం' },
  { day: 63, date: '15-03-2027', weekday: 'Monday', isGamification: false, enTopic: 'Colour Words (Part 1)', enWords: 'red, blue, pink, grey', enGame: 'Classroom Colour Hunt', mathTopic: 'Addition by Counting Pictures, Real Objects & Number Line', mathGame: 'Stone & Bottle-Cap Addition', mathRange: 'Sums up to 10', teTopic: 'గుడి (ి), గుడి దీర్ఘం (ీ) పునశ్చరణ', teWords: 'కిటికీ, సీసా, గిలక, చీమ, నీడ', teGame: 'పదాల జతపరచుట' },
  { day: 64, date: '16-03-2027', weekday: 'Tuesday', isGamification: true, enTopic: 'Gamification: Colour Words', enWords: 'red, blue, pink, grey, green, yellow', enGame: 'Colour Hunt Bingo, Colour Word Match, Hunt & Hop, Write & Score', mathTopic: 'Approximate Addition – Deck 5 Practice (Make-10 Strategy)', mathGame: 'Make-10 Frame Addition (8+5 = 8+2+3 = 13)', mathRange: 'Sums up to 18', teTopic: 'చిత్రం చూసి వాక్యం పునశ్చరణ: ప, స', teWords: 'పనస, సపోట, పలక, సంచి', teGame: 'చిత్రం మూలలు (Picture Corners)' },
  { day: 65, date: '17-03-2027', weekday: 'Wednesday', isGamification: false, enTopic: 'Colour Words & Phrases (Part 2)', enWords: '"Red pen.", "Blue bag.", "Pink flower."', enGame: 'Colour Sorting Race', mathTopic: 'Addition on Number Line & Concrete Objects', mathGame: 'Number Line Forward Hop (+)', mathRange: 'Sums up to 18', teTopic: 'కొమ్ము (ు), కొమ్ము దీర్ఘం (ూ), ఋత్వం (ృ) పరిచయం', teWords: 'పులుపు, పూలు, కృషి, కుండ, కూర, గృహం, ముకుటము, దూరం', teGame: 'పూల బుట్ట గుణింత ఆట' },
  { day: 66, date: '18-03-2027', weekday: 'Thursday', isGamification: false, enTopic: 'School Items Vocabulary (Part 1)', enWords: 'pen, bag — "My pen.", "Blue bag."', enGame: 'What is in the School Bag? Game', mathTopic: 'Flash Cards Quick Add, Picture Addition & Domino Addition', mathGame: 'Domino Dot Addition', mathRange: '1-Digit Addition', teTopic: 'కొమ్ము (ు), కొమ్ము దీర్ఘం (ూ), ఋత్వం (ృ) సాధన', teWords: 'కుండలో నీరు, తోటలో పూలు, రైతు కృషి, అందమైన గృహం', teGame: 'గుణింత కార్డుల జత' },
  { day: 67, date: '19-03-2027', weekday: 'Friday', isGamification: false, enTopic: 'School Items Vocabulary (Part 2)', enWords: 'book, bell — "Big book.", "Bell rings."', enGame: 'Ring the Bell Word Relay', mathTopic: 'Domino Addition & Vertical Addition with Block Towers', mathGame: 'Block Tower Combine (+)', mathRange: 'Vertical Addition', teTopic: 'ఎత్వం (ె), ఏత్వం (ే), ఐత్వం (ై) పరిచయం', teWords: 'గెల, మేక, పైరు, నెల, చెట్టు, చేప, తేలు, పైసా, రైలు', teGame: 'రైలు పెట్టెల గుణింత ఆట' },
  { day: 68, date: '20-03-2027', weekday: 'Saturday', isGamification: false, enTopic: 'School Items Sentences (Part 3)', enWords: 'pen, bag, book, bell — "This is my book."', enGame: 'School Table Labelling Game', mathTopic: 'Vertical Addition on Slates (1-Digit & Simple 2-Digit)', mathGame: 'Slate Sum Showdown', mathRange: 'Vertical Addition', teTopic: 'ఎత్వం (ె), ఏత్వం (ే), ఐత్వం (ై) వాక్య సాధన', teWords: 'చెట్టు పైన పిట్ట, చెరువులో చేప, పచ్చని పైరు, రైలు బండి', teGame: 'వాక్య పఠన పోటీ' },
  { day: 69, date: '23-03-2027', weekday: 'Tuesday', isGamification: true, enTopic: 'Gamification: School Items', enWords: 'pen, bag, book, bell, slate, pencil', enGame: 'Items Hunt Bingo, Sentence Match, Hunt & Hop, Write & Score', mathTopic: 'Find & Move Intro (Level 1 – Yellow Side, All Numbers Board 0–99)', mathGame: 'All Numbers Board (0–99) Find & Move', mathRange: '0–99 Board Add/Sub', teTopic: 'చిత్ర క్రమం – చిన్న కథ పునశ్చరణ: డ, న', teWords: 'డబ్బా, నక్క, అడవిలో నక్క కథ', teGame: 'కథా ట్రాక్ (Story Track)' },
  { day: 70, date: '24-03-2027', weekday: 'Wednesday', isGamification: false, enTopic: 'School Items Revision', enWords: 'pen, bag, book, bell', enGame: 'Classroom Treasure Hunt', mathTopic: 'Flash Add, Finger Addition & Pass the Sum', mathGame: 'Pass the Sum Circle', mathRange: 'Addition Fluency', teTopic: 'ఎత్వం (ె), ఏత్వం (ే), ఐత్వం (ై) పునశ్చరణ', teWords: 'కెరటం, మేడ, దైవం, తేనె, మైదానం', teGame: 'పదాల అంత్యాక్షరి' },
  { day: 71, date: '25-03-2027', weekday: 'Thursday', isGamification: false, enTopic: 'Toys Vocabulary (Part 1)', enWords: 'ball, doll, kite — "Red ball.", "Fly kite."', enGame: 'Toy Corner Show & Tell', mathTopic: 'Subtraction: Picture to Equation (3–1, 7–3, 15–7)', mathGame: 'Picture to Sum Race (Take Away)', mathRange: 'Subtraction 1–15', teTopic: 'ఒత్వం (ొ), ఓత్వం (ో), ఔత్వం (ౌ) పరిచయం', teWords: 'గొడుగు, కోతి, బౌలి, దొర, తోట, కోడి, గౌను, నౌక', teGame: 'కోతిబావ పాఠం & అభినయం' },
  { day: 72, date: '27-03-2027', weekday: 'Saturday', isGamification: false, enTopic: 'Toys Vocabulary & Phrases (Part 2)', enWords: 'ball, doll, kite — "My doll.", "Big kite."', enGame: 'Kite Tail Word Builder', mathTopic: 'Subtraction Matching Cards & Board Pictures', mathGame: 'Take-Away Pebble Game', mathRange: 'Subtraction 1–18', teTopic: 'ఒత్వం (ొ), ఓత్వం (ో), ఔత్వం (ౌ) వాక్య సాధన', teWords: 'వానలో గొడుగు, చెట్టుపై కోతి, సముద్రంలో నౌక, పాప గౌను', teGame: 'గుణింత చక్రం' },
  { day: 73, date: '29-03-2027', weekday: 'Monday', isGamification: false, enTopic: 'Toys Vocabulary: car (Part 3)', enWords: 'car, ball, doll, kite — "Car go.", "Red car."', enGame: 'Toy Car Word Track', mathTopic: 'Subtraction: Picture Challenge, Cross & Count', mathGame: 'Cross & Count Remaining', mathRange: 'Subtraction 1–20', teTopic: 'ఒత్వం (ొ), ఓత్వం (ో), ఔత్వం (ౌ) పునశ్చరణ', teWords: 'పౌరుడు, గౌరవం, కోట, సొరకాయ, దొండకాయ', teGame: 'పదాల వేట' },
  { day: 74, date: '30-03-2027', weekday: 'Tuesday', isGamification: false, enTopic: 'Toys & Core Vocabulary Revision', enWords: 'ball, doll, kite, car, body parts, colours, school items', enGame: 'Picture Basket Challenge', mathTopic: 'Subtraction: Circle & Cross, "Erase and Tell"', mathGame: 'Chalk Dots Erase & Tell', mathRange: 'Add & Sub Review', teTopic: 'ద్విత్వాక్షరాలు: క్క, చ్చ, జ్జ పరిచయం', teWords: 'బుజ్జాయి, అక్క, నిచ్చెన, మజ్జిగ, చెక్క, పచ్చడి', teGame: 'ద్విత్వాక్షర జత ఆట' },
  { day: 75, date: '31-03-2027', weekday: 'Wednesday', isGamification: false, enTopic: 'Grand 75-Day Culmination & Endline Readiness', enWords: 'A–Z, 1–20 Spellings, Body, Family, Actions, Colours, School, Toys', enGame: 'Grand FLN Showcase & Picture Basket Championship', mathTopic: 'Addition & Subtraction Mastery + Endline Survey Readiness', mathGame: 'All-Deck Grand Finale & Erase-and-Tell', mathRange: 'Full 1–100 & Add/Sub', teTopic: 'ద్విత్వాక్షరాలు & 75 రోజుల సమగ్ర పునశ్చరణ', teWords: 'కాకర, తామర, జామ, వంకాయ, బుజ్జాయి, అప్పులు, కందిపప్పు, రుబ్బురోలు, అబ్బాయి', teGame: 'విజయోత్సవ పఠన పండుగ (Reading Celebration)' },
];

function getMonthLabel(dateStr: string): string {
  const parts = dateStr.split('-');
  const month = parts[1];
  if (month === '12') return 'December 2026';
  if (month === '01') return 'January 2027';
  if (month === '02') return 'February 2027';
  return 'March 2027';
}

export const GRADE_1_2_DAYS: DayPlan[] = RAW_GRADE_1_2.map((entry) => {
  const monthLabel = getMonthLabel(entry.date);
  return {
    day: entry.day,
    date: entry.date,
    weekday: entry.weekday,
    monthLabel,
    isGamificationOrSurveyDay: entry.isGamification,
    badgeLabel: entry.isGamification ? 'Gamification & TaRL Deck Day' : 'Core Instructional & TLM Day',
    english: {
      topic: entry.enTopic,
      timing: '12:55 – 01:30 PM & 01:35 – 01:50 PM',
      durationMins: 50,
      activityName: entry.enGame,
      stream: `Recognize target letters/pictures orally and trace large letters/words from [${entry.enWords}] using sand-tray or slate with teacher guidance.`,
      mountain: `Match flashcards to pictures, read words aloud from [${entry.enWords}], and copy 3–4 target words neatly in four-rule notebook.`,
      sky: `Independently read and write [${entry.enWords}], frame simple oral/written phrases or short textbook sentences, and assist peers during ${entry.enGame}.`,
      tlm: ['Alphabet & Picture Flashcards', 'Jaadui Pitara Kit', '3 Sorting Baskets', 'Four-Rule Slate / Notebook'],
      practiceItems: {
        stream: [
          `Trace & say aloud: ${entry.enWords.split(',')[0]?.trim() || entry.enWords}`,
          `Circle the matching letter/word for today's picture cue (${entry.enTopic})`,
          `Oral repetition & sound action with teacher`,
        ],
        mountain: [
          `Match each picture to its correct word: ${entry.enWords}`,
          `Fill in the missing letter to complete the words from ${entry.enTopic}`,
          `Read aloud & copy 3 words neatly on four-rule lines`,
        ],
        sky: [
          `Write all target words from memory: ${entry.enWords}`,
          `Read and complete the short sentence using today's words`,
          `Peer-check partner's slate during ${entry.enGame}`,
        ],
      },
    },
    math: {
      topic: `${entry.mathTopic} (${entry.mathRange})`,
      timing: '01:50 – 02:10 PM & 02:20 – 02:45 PM',
      durationMins: 45,
      activityName: entry.mathGame,
      stream: `Use concrete objects (pebbles, seeds, sticks, beads) and Jar Poster (0–20) to touch-and-count; trace numerals (${entry.mathRange}) on slate.`,
      mountain: `Participate in ${entry.mathGame}, match quantity cards with numeral cards, and solve guided slate exercises for ${entry.mathTopic}.`,
      sky: `Complete ${entry.mathTopic} independently using Number Line Poster (0–100) / All Numbers Board (0–99) and solve challenge cards (${entry.mathRange}).`,
      tlm: ['Jar Poster (0–20)', 'Number Comparison Decks 1–5', 'Number Line Poster (0–100)', 'Pebbles, Seeds & Matchstick Bundles'],
      practiceItems: {
        stream: [
          `Count the drawn objects/dots and write the number (${entry.mathRange})`,
          `Match concrete pebble groups to numeral cards`,
          `Trace the number sequence on the grid`,
        ],
        mountain: [
          `Complete the activity steps for ${entry.mathTopic}`,
          `Fill in the missing numbers / symbols in the boxes (${entry.mathRange})`,
          `Play ${entry.mathGame} in pairs and record 4 results on slate`,
        ],
        sky: [
          `Solve 5 rapid challenge items on ${entry.mathTopic} without concrete prompts`,
          `Verify answers on the 0–100 Number Line Poster`,
          `Create 2 number puzzles for your table group`,
        ],
      },
    },
    telugu: {
      topic: entry.teTopic,
      timing: '02:45 – 03:30 PM',
      durationMins: 45,
      activityName: entry.teGame,
      stream: `చిత్రాలను చూసి మాట్లాడుట, శబ్దాన్ని గుర్తించుట మరియు ఇసుకలో/పలకపై అక్షరాలను దిద్దుట (${entry.teTopic}).`,
      mountain: `అక్షర కార్డులతో పదాలను చదువుట (${entry.teWords}) మరియు పలకపై/నోట్‌బుక్‌లో అందంగా వ్రాయుట.`,
      sky: `స్వతంత్రంగా పదాలను మరియు సరళ వాక్యాలను ధారాళంగా చదువుట, జ్ఞాపకశక్తితో వ్రాయుట (${entry.teWords}).`,
      tlm: ['తెలుగు అక్షర & చిత్ర కార్డులు', 'జాదుయీ పిటారా కిట్', 'అక్షర గ్రిడ్ చార్ట్', 'పలక మరియు బలపం'],
      practiceItems: {
        stream: [
          `అక్షరాలను దిద్దండి మరియు గట్టిగా చదవండి: ${entry.teTopic}`,
          `పదాలలో నేటి అక్షరాన్ని గుర్తించి సున్నా చుట్టండి: ${entry.teWords}`,
          `చిత్రాన్ని చూసి మొదటి శబ్దాన్ని చెప్పండి`,
        ],
        mountain: [
          `అక్షరాలను కలిపి పదాలను చదవండి మరియు వ్రాయండి: ${entry.teWords}`,
          `చిత్రానికి సరైన పదాన్ని జతపరచండి (${entry.teGame})`,
          `గళ్ళలోని అక్షరాలతో 4 కొత్త పదాలు తయారు చేయండి`,
        ],
        sky: [
          `క్రింది పదాలతో చిన్న వాక్యాలు చదవండి మరియు వ్రాయండి: ${entry.teWords}`,
          `ఉక్తలేఖనం (Dictation): 5 పదాలను చూడకుండా వ్రాయండి`,
          `పాఠ్యపుస్తక పేజీలో నేటి అక్షర పదాలను వెతికి చదవండి`,
        ],
      },
    },
    teacherNotes: {
      pedagogicalObjective: `Ensure 100% of Grade 1–2 children transition from concrete TLM manipulation to independent reading & numeral fluency on Day ${entry.day} (${entry.enTopic} | ${entry.mathTopic} | ${entry.teTopic}).`,
      classroomHook: `Begin after the 12:55 PM bell with a 3-minute mystery bag reveal using real objects/pictures for ${entry.enWords} and ${entry.teWords}.`,
      remediationTip: `For Stream (ప్రవాహం) learners struggling with symbol recall, pair tactile tracing on slate with rhythmic choral chanting during ${entry.enGame} and ${entry.teGame}.`,
      tlmChecklist: [
        `English Flashcards (${entry.enWords})`,
        `Math TLM: ${entry.isGamification ? 'TaRL Number Comparison Deck & Number Line Poster' : 'Pebbles, Matchstick Bundles & Jar Poster'}`,
        `Telugu Print-Rich Cards (${entry.teWords})`,
      ],
      parentHomeTask: `Ask the child to point out 3 household objects matching today's sounds (${entry.enTopic} / ${entry.teTopic}) and count ${entry.mathRange} items at home.`,
      latestContextExample: `Connect today's lesson to Andhra Pradesh school life: use mid-day meal items (egg, chikki, banana), local village market fruits, and school garden plants for counting and vocabulary.`,
    },
  };
});

interface RawGrade35Entry {
  day: number;
  date: string;
  weekday: string;
  isSurveyPaperDay: boolean;
  surveyPaperTitle?: string;
  enTheme: string;
  enPhonicsOrStory: string;
  enGame: string;
  mathTopic: string;
  mathFocus: string;
  teTheme: string;
  teFocus: string;
}

const RAW_GRADE_3_5: RawGrade35Entry[] = [
  { day: 1, date: '01-12-2026', weekday: 'Tuesday', isSurveyPaperDay: false, enTheme: 'Picture Talk – "What Do You See?"', enPhonicsOrStory: 'Letters A, B, C & Word Reading (apple, ball, cat)', enGame: 'Letter Hunt in Classroom', mathTopic: 'Number Recognition & Place Value (1–99 / 1–999)', mathFocus: 'Counting, reading & comparing 2-digit and 3-digit numbers using Base-10 blocks', teTheme: 'చిత్ర సంభాషణ – పాఠశాల పరిసరాలు', teFocus: 'వర్ణమాల పునశ్చరణ (అ–ఱ) మరియు సరళ పదాల పఠనం' },
  { day: 2, date: '02-12-2026', weekday: 'Wednesday', isSurveyPaperDay: true, surveyPaperTitle: 'FLN Practice Paper 1 – Part A (Items 1–10)', enTheme: 'FLN Survey Practice Paper (EC01–EC09)', enPhonicsOrStory: 'EC01 Oral Comprehension ("The plant is being watered"), EC02 Initial Sounds (Ball..Apple), EC03 Syllables (ba, da, ma), EC07 Story: Raju & Little Bird', enGame: 'Timed 1-Minute Oral Reading Fluency (WCPM) Check', mathTopic: 'FLN Survey Practice Paper (1LO1–1LO7)', mathFocus: 'Numbers up to 9,999, Smallest Number Table, Add/Sub (238+654), Multiplication Word Problems (4 trees × 6 mangoes), Clock & Scale cm, Fractions (1/2, 1/4, 3/4) & Pulihora Data Table', teTheme: 'తెలుగు అభ్యాస పత్రం – 1 (EC01–EC09)', teFocus: 'చిత్ర గుర్తింపు, అక్షర-శబ్ద జత, 60 సెకన్లలో పేరా పఠనం & అర్థగ్రహణ ప్రశ్నలు' },
  { day: 3, date: '03-12-2026', weekday: 'Thursday', isSurveyPaperDay: false, enTheme: 'Picture Talk – "Market"', enPhonicsOrStory: 'Letters D, E, F & Word Families (-at, -an)', enGame: 'Jump on the Letter (A to F)', mathTopic: 'Place Value: Hundreds, Tens, Ones (Up to 999)', mathFocus: 'Expanded form and number comparison using Abacus & Place Value strips', teTheme: 'చిత్ర సంభాషణ – సంత / మార్కెట్', teFocus: 'రెండు, మూడు అక్షరాల సరళ పదాలు (పడవ, పనస, కమలం) పఠనం & లేఖనం' },
  { day: 4, date: '04-12-2026', weekday: 'Friday', isSurveyPaperDay: false, enTheme: 'Picture Talk – "Zoo"', enPhonicsOrStory: 'Letters G–J & Word Family Reading (at, an → cat, man, bat, pan)', enGame: 'Sound Hop (A to J)', mathTopic: 'Comparing & Ordering Numbers up to 9,999', mathFocus: 'Ascending & descending order of 3-digit and 4-digit numbers', teTheme: 'చిత్ర సంభాషణ – జంతు ప్రదర్శనశాల', teFocus: 'దీర్ఘం (ా), గుడి (ి), గుడి దీర్ఘం (ీ) గుణింత పదాల సాధన' },
  { day: 5, date: '05-12-2026', weekday: 'Saturday', isSurveyPaperDay: false, enTheme: 'Talk on "Kitchen" (pan, pot)', enPhonicsOrStory: 'Letters K, L, M, N & Word Families (-ap, -ag: cap, tap, bag, tag)', enGame: 'Letter Basket Toss (A to N)', mathTopic: '2-Digit & 3-Digit Addition (Without & With Regrouping)', mathFocus: 'Column addition using matchstick bundles & currency notes', teTheme: 'చిత్ర సంభాషణ – వంటగది వస్తువులు', teFocus: 'కొమ్ము (ు), కొమ్ము దీర్ఘం (ూ), ఋత్వం (ృ) గుణింత పదాల నిర్మాణం' },
  { day: 6, date: '07-12-2026', weekday: 'Monday', isSurveyPaperDay: false, enTheme: 'Picture Talk – "Playground"', enPhonicsOrStory: 'Letters O–R & Word Families (-am, -ad: ram, mad, sad, jam)', enGame: 'Letter Relay Race (A to R)', mathTopic: 'Addition Word Problems (Read Twice Protocol)', mathFocus: 'Solving real-life addition problems (apples, pencils, boys & girls in school)', teTheme: 'చిత్ర సంభాషణ – ఆటస్థలం', teFocus: 'ఎత్వం (ె), ఏత్వం (ే), ఐత్వం (ై) గుణింత పదాలు & చిన్న వాక్యాలు' },
  { day: 7, date: '08-12-2026', weekday: 'Tuesday', isSurveyPaperDay: true, surveyPaperTitle: 'FLN Practice Paper 1 – Part B (Items 11–25)', enTheme: 'FLN Survey Practice Paper (EC01–EC09)', enPhonicsOrStory: 'EC01 Picture Match, EC04 Grade-3 Decoding (cat..window), EC07 Story: Meena Goes to School, EC08 Story: Lion & Rat, EC09 Picture Writing (School Playground)', enGame: 'Peer Fluency Partner Check (40–50 WCPM)', mathTopic: 'FLN Survey Practice Paper (1LO1–1LO7)', mathFocus: '4-Digit Number Reading, Borrowing Subtractions (587–439), Division Sharing Problems, Liters Capacity & Skip Counting (+2, +10, +200)', teTheme: 'తెలుగు అభ్యాస పత్రం – 2 (EC01–EC09)', teFocus: 'ధారాళంగా కథా పఠనం, అర్థగ్రహణ ప్రశ్నలు మరియు చిత్రం ఆధారంగా 3 వాక్యాల రచన' },
  { day: 8, date: '10-12-2026', weekday: 'Thursday', isSurveyPaperDay: false, enTheme: 'Talk on "Garden" (plants & flowers)', enPhonicsOrStory: 'Letters S–V & Word Family Revision (-at, -an, -ap, -ad)', enGame: 'Spin the Letter Wheel (A to V)', mathTopic: '2-Digit & 3-Digit Subtraction (Without & With Borrowing)', mathFocus: 'Regrouping tens and hundreds in vertical subtraction', teTheme: 'చిత్ర సంభాషణ – పూలతోట', teFocus: 'ఒత్వం (ొ), ఓత్వం (ో), ఔత్వం (ౌ) గుణింత పదాలు (గొడుగు, కోతి, నౌక)' },
  { day: 9, date: '11-12-2026', weekday: 'Friday', isSurveyPaperDay: false, enTheme: 'Talk on "School Bag"', enPhonicsOrStory: 'Letters W–Z & -it, -ig Words (sit, pig, wig, big, hit)', enGame: 'Alphabet Train (A to Z – 8-Word Train)', mathTopic: 'Subtraction Word Problems', mathFocus: 'Identifying "left / remaining" keywords in mango and ball word problems', teTheme: 'చిత్ర సంభాషణ – నా పుస్తకాల సంచి', teFocus: 'సున్నా (ం), విసర్గ (ః) తో కూడిన గుణింత పదాల సమగ్ర సాధన' },
  { day: 10, date: '14-12-2026', weekday: 'Monday', isSurveyPaperDay: false, enTheme: 'Picture Talk – "Zoo Animals"', enPhonicsOrStory: 'Full A–Z Revision & Word Families (-ot, -og: pot, hot, dog, log)', enGame: 'A–Z Bingo & Sound Match', mathTopic: 'Mixed Addition & Subtraction Fluency', mathFocus: 'Checking subtraction answers using inverse addition', teTheme: 'చిత్ర సంభాషణ – అడవి జంతువులు', teFocus: 'క నుండి ఱ వరకు అన్ని గుణింతాల పట్టిక మరియు పద నిర్మాణం' },
  { day: 11, date: '15-12-2026', weekday: 'Tuesday', isSurveyPaperDay: false, enTheme: 'Talk on "Classroom"', enPhonicsOrStory: 'Short "a" Vowel Sound (cat, mat, bag, black, clap, flag, crab, stamp)', enGame: 'Word Fishing Game (Short "a")', mathTopic: 'Multiplication as Repeated Addition (Tables 2 to 5)', mathFocus: 'Grouping objects in equal sets (e.g., 5 bicycles × 2 wheels = 10)', teTheme: 'చిత్ర సంభాషణ – మా తరగతి గది', teFocus: 'ద్విత్వాక్షర పదాలు (క్క, గ్గ, చ్చ, జ్జ – అక్క, మొగ్గ, నిచ్చెన, మజ్జిగ)' },
  { day: 12, date: '16-12-2026', weekday: 'Wednesday', isSurveyPaperDay: false, enTheme: 'Talk on "Park"', enPhonicsOrStory: 'Short "e" Vowel Sound (pen, ten, men, bench, smell, shell)', enGame: 'Word Hopscotch (Short "e")', mathTopic: 'Multiplication Tables 6 to 9 & Single-Digit Multipliers', mathFocus: 'Array dot models and 2-digit × 1-digit multiplication', teTheme: 'చిత్ర సంభాషణ – పార్కులో ఆటలు', teFocus: 'ద్విత్వాక్షర పదాలు (ట్ట, డ్డ, త్త, ద్ద – చెట్టు, గడ్డి, ఉత్తరం, ఎద్దు)' },
  { day: 13, date: '17-12-2026', weekday: 'Thursday', isSurveyPaperDay: true, surveyPaperTitle: 'FLN Practice Paper 1 – Part C (Items 26–50)', enTheme: 'FLN Survey Practice Paper (EC01–EC09)', enPhonicsOrStory: 'EC02 Phonological Awareness, EC03 Blends & Digraphs (wh, ch, sh, th, ee, oo), EC07 & EC08 Thirsty Crow Comprehension', enGame: '1-Minute Timed Decoding Sprint', mathTopic: 'FLN Survey Practice Paper (1LO1–1LO7)', mathFocus: 'Multiplication Word Problems (Villages & Wells, Sweets Packets, Chapatis), Clock Time Reading & Fraction Shading', teTheme: 'తెలుగు అభ్యాస పత్రం – 3 (EC01–EC09)', teFocus: 'ద్విత్వాక్షర పదాల పఠనం, కథా సారాంశం మరియు స్వీయ వాక్య రచన' },
  { day: 14, date: '18-12-2026', weekday: 'Friday', isSurveyPaperDay: false, enTheme: 'Talk on "Kitchen Shelf"', enPhonicsOrStory: 'Short "i" Vowel Sound (pin, tin, sit, milk, silk, gift, string, picnic)', enGame: 'Pick the Letter Pictures (Short "i")', mathTopic: 'Multiplication Word Problems in Daily Context', mathFocus: 'Solving multi-step multiplication stories (trees & mangoes, boxes & marbles)', teTheme: 'చిత్ర సంభాషణ – వంటింటి అరలు', teFocus: 'ద్విత్వాక్షర పదాలు (ప్ప, బ్బ, మ్మ, య్య – అప్పడం, డబ్బా, అమ్మ, ఉయ్యాల)' },
  { day: 15, date: '19-12-2026', weekday: 'Saturday', isSurveyPaperDay: false, enTheme: 'Picture Talk – "Market Day"', enPhonicsOrStory: 'Short "o" Vowel Sound (top, mop, dog, frog, clock, problem, strong)', enGame: 'Word Ball Toss (Short "o")', mathTopic: 'Division as Equal Sharing & Grouping', mathFocus: 'Sharing marbles, sweets, and pencils equally among children', teTheme: 'చిత్ర సంభాషణ – వారపు సంత', teFocus: 'ద్విత్వాక్షర పదాలు (ల్ల, వ్వ, స్స – పిల్లి, పువ్వు, బస్సు) మరియు వాక్య రచన' },
  { day: 16, date: '21-12-2026', weekday: 'Monday', isSurveyPaperDay: false, enTheme: 'Talk on "Kids Playing" (running, jumping, eating)', enPhonicsOrStory: 'Short "u" Vowel Sound (cup, sun, bus, jump, drum, truck)', enGame: 'Under the Cup Word Game (Short "u")', mathTopic: 'Division using Multiplication Facts (2-Digit ÷ 1-Digit)', mathFocus: 'Connecting 6 × 4 = 24 with 24 ÷ 4 = 6', teTheme: 'చిత్ర సంభాషణ – పిల్లల ఆటలు', teFocus: 'సంయుక్తాక్షర పదాలు పరిచయం (పుస్తకం, పెన్సిల్, రక్తం, చక్రం)' },
  { day: 17, date: '22-12-2026', weekday: 'Tuesday', isSurveyPaperDay: false, enTheme: 'Picture Talk – "Fruit Market"', enPhonicsOrStory: 'All 5 Vowels Review (a, e, i, o, u – 15 mixed vowel words)', enGame: 'Vowel Sorting Bowls (a, e, i, o, u)', mathTopic: 'Division Word Problems (1LO3 Competency)', mathFocus: 'Distributing items into equal boxes/packets and writing division statements', teTheme: 'చిత్ర సంభాషణ – పండ్ల దుకాణం', teFocus: 'సంయుక్తాక్షర పదాలు (గ్రామం, ప్రయాణం, సూర్యుడు, చంద్రుడు) పఠనం' },
  { day: 18, date: '23-12-2026', weekday: 'Wednesday', isSurveyPaperDay: true, surveyPaperTitle: 'FLN Practice Paper 2 – Part A (Items 1–15)', enTheme: 'FLN Survey Practice Paper 2 (EC01–EC09)', enPhonicsOrStory: 'EC01 "The farmer is planting a sapling", EC02 Initial Sounds Table 2 (Tree, Book, Milk, Lamp, Cow, Ring, Nest, Frog, Chair, Kite)', enGame: 'Oral Fluency & Comprehension Check', mathTopic: 'FLN Survey Practice Paper 2 (1LO1–1LO7)', mathFocus: 'Numbers to 9,999, Addition/Subtraction/Multiplication/Division Mix & Measurement', teTheme: 'తెలుగు అభ్యాస పత్రం – 4 (EC01–EC09)', teFocus: 'సంయుక్తాక్షర పదాల గుర్తింపు, అపరిచిత పేరా పఠనం & ప్రశ్నలు' },
  { day: 19, date: '28-12-2026', weekday: 'Monday', isSurveyPaperDay: false, enTheme: 'Talk on "Clothes"', enPhonicsOrStory: 'Initial Blends Introduction (blow, clap, flag, black, clip)', enGame: 'Blend Pathway Floor Game', mathTopic: 'Measurement: Reading Clock Time (Hours & Half-Hours)', mathFocus: '1LO4 Competency: Look at the clock face and tell/write the exact time', teTheme: 'చిత్ర సంభాషణ – దుస్తులు & పండుగలు', teFocus: 'సంశ్లేషాక్షర పదాలు (రాష్ట్రం, జ్యోతి, స్వాతంత్ర్యం) మరియు కథా పఠనం' },
  { day: 20, date: '29-12-2026', weekday: 'Tuesday', isSurveyPaperDay: false, enTheme: 'Picture Talk – "Santha (Village Fair)"', enPhonicsOrStory: 'L-Blends & R-Blends (blow, clap, flag, crow, fly, tree, frog, drum)', enGame: 'Find the Blend Word Card', mathTopic: 'Measurement: Length in Centimeters (cm) & Meters (m)', mathFocus: '1LO4 Competency: Measuring pencils, erasers, and books using a ruler scale', teTheme: 'చిత్ర సంభాషణ – గ్రామ సంత', teFocus: 'చిన్న కథలను స్వరభేదంతో చదువుట మరియు కఠిన పదాల అర్థాలు' },
  { day: 21, date: '30-12-2026', weekday: 'Wednesday', isSurveyPaperDay: false, enTheme: 'Talk on "Actions"', enPhonicsOrStory: 'Ending Blends (-nd, -nt, -mp: sand, tent, jump, hand, plant, lamp)', enGame: 'Ending Blend Match-Up', mathTopic: 'Measurement: Capacity in Liters (L) & Weight in kg/g', mathFocus: '1LO4 Word Problems: Cans of milk/water in liters (5L + 5L = 10L)', teTheme: 'చిత్ర సంభాషణ – రోజువారీ పనులు (క్రియలు)', teFocus: 'క్రియా పదాలు మరియు భూత, వర్తమాన, భవిష్యత్ కాల వాక్యాల నిర్మాణం' },
  { day: 22, date: '31-12-2026', weekday: 'Thursday', isSurveyPaperDay: false, enTheme: 'Talk on "Picnic"', enPhonicsOrStory: 'Word Families & Blend Consolidation (10–15 words)', enGame: 'Word Family House Game', mathTopic: 'Fractions: Half (1/2), One-Fourth (1/4), Three-Fourths (3/4)', mathFocus: '1LO5 Competency: Shading parts of a whole shape and collections up to 12 objects', teTheme: 'చిత్ర సంభాషణ – విహారయాత్ర', teFocus: 'చిత్రం ఆధారంగా 4–5 సొంత వాక్యాలు వ్రాయుట' },
  { day: 23, date: '02-01-2027', weekday: 'Saturday', isSurveyPaperDay: true, surveyPaperTitle: 'FLN Practice Paper 2 – Part B (Items 16–35)', enTheme: 'FLN Survey Practice Paper 2 (EC01–EC09)', enPhonicsOrStory: 'EC01 "The farmer is planting a sapling" (Set 2), EC03–EC08 Reading Fluency & Comprehension Passages', enGame: 'Fluency Partner Timer (50 WCPM Goal)', mathTopic: 'FLN Survey Practice Paper 2 (1LO1–1LO7)', mathFocus: 'Fractions shading (1/2, 1/4, 3/4), Number Patterns & Data Handling Charts', teTheme: 'తెలుగు అభ్యాస పత్రం – 5 (EC01–EC09)', teFocus: '60 సెకన్లలో 45–50 పదాల పఠన వేగం (WCPM) మరియు అర్థగ్రహణ' },
  { day: 24, date: '07-01-2027', weekday: 'Thursday', isSurveyPaperDay: false, enTheme: 'Picture Talk – "Library"', enPhonicsOrStory: 'Word Families Review (pin, sit, pig, lip, book, look, cook)', enGame: 'Word Family Jump', mathTopic: 'Number Patterns & Skip Counting (1LO6 Competency)', mathFocus: 'Skip counting forward and backward by 2s, 5s, 10s, 100s, and 200s', teTheme: 'చిత్ర సంభాషణ – గ్రంథాలయం', teFocus: 'గ్రంథాలయ పుస్తకాలలోని నీతి కథల పఠనం మరియు సారాంశం చెప్పుట' },
  { day: 25, date: '08-01-2027', weekday: 'Friday', isSurveyPaperDay: false, enTheme: 'Picture Talk – "Big Poster Revision"', enPhonicsOrStory: 'A–Z + All Vowels & Blends (Write 5 words per vowel)', enGame: 'Mega Phonics Bingo', mathTopic: 'Data Handling: Tally Marks, Pictographs & Bar Tables (1LO7)', mathFocus: 'Reading favourite food tables (Pulihora, Idli, Dosa) and answering most/least questions', teTheme: 'చిత్ర సంభాషణ – సమగ్ర చిత్ర పటం', teFocus: 'అక్షరాలు, గుణింతాలు, ఒత్తుల సమగ్ర పునశ్చరణ మరియు ఉక్తలేఖనం' },
  { day: 26, date: '18-01-2027', weekday: 'Monday', isSurveyPaperDay: false, enTheme: 'Story Reading – "Malli in the Valley" (Part 1)', enPhonicsOrStory: '"Once there lived a boy named Malli with his mother near a valley. The valley was surrounded by beautiful hills and trees."', enGame: 'Echo & Choral Story Reading', mathTopic: '4-Digit Numbers & Place Value Review (1,000 to 9,999)', mathFocus: 'Number names, expanded form, and comparing 4-digit numbers', teTheme: 'కథా పఠనం – ప్రకృతి మరియు లోయ గ్రామ కథ (భాగం 1)', teFocus: 'కథలోని మొదటి పేరాను సరైన విరామ చిహ్నాలతో చదువుట' },
  { day: 27, date: '19-01-2027', weekday: 'Tuesday', isSurveyPaperDay: false, enTheme: 'Story Reading – "Malli in the Valley" (Part 2)', enPhonicsOrStory: 'Vocabulary & Sentence Expansion from Malli Story (valley, surrounded, beautiful, hills)', enGame: 'Story Sentence Strip Ordering', mathTopic: '3-Digit & 4-Digit Addition with Regrouping', mathFocus: 'Solving multi-digit additions and verifying with estimation', teTheme: 'కథా పఠనం – లోయ గ్రామ కథ (భాగం 2)', teFocus: 'కథలోని కఠిన పదాల అర్థాలు మరియు సొంత వాక్యాలలో ప్రయోగం' },
  { day: 28, date: '20-01-2027', weekday: 'Wednesday', isSurveyPaperDay: false, enTheme: 'Story Reading – "Malli in the Valley" (Part 3)', enPhonicsOrStory: 'Reading Comprehension (Explicit & Inferential Questions on Malli Story)', enGame: 'Comprehension Quiz Bowl', mathTopic: '3-Digit & 4-Digit Subtraction Across Zeros', mathFocus: 'Mastering borrowing across zero (e.g., 800 – 346, 2005 – 748)', teTheme: 'కథా పఠనం – లోయ గ్రామ కథ (భాగం 3)', teFocus: 'కథా అర్థగ్రహణ ప్రశ్నలకు పూర్తి వాక్యాలలో సమాధానాలు వ్రాయుట' },
  { day: 29, date: '21-01-2027', weekday: 'Thursday', isSurveyPaperDay: true, surveyPaperTitle: 'FLN Practice Paper 2 – Part C (Items 36–50)', enTheme: 'FLN Survey Practice Paper 2 (EC01–EC09)', enPhonicsOrStory: 'EC01 "The farmer is planting a sapling" (Set 3), EC02 Initial Sounds Table 2, EC07–EC09 Story & Picture Writing', enGame: 'WCPM Oral Reading Assessment', mathTopic: 'FLN Survey Practice Paper 2 Completion (1LO1–1LO7)', mathFocus: 'Full 9-question numeracy diagnostic review across all 50 items', teTheme: 'తెలుగు అభ్యాస పత్రం – 6 (EC01–EC09)', teFocus: 'అభ్యాస పత్రం-2 లోని అన్ని పఠన మరియు లేఖన అంశాల మూల్యాంకనం' },
  { day: 30, date: '22-01-2027', weekday: 'Friday', isSurveyPaperDay: false, enTheme: 'Story Reading – "Tenali Ramakrishna" (Part 1)', enPhonicsOrStory: '"Tenali Ramakrishna was very famous for his wit and sense of humour. He was a court poet in the kingdom of Sri Krishnadevaraya."', enGame: 'Character Expression Reading', mathTopic: 'Multiplication Practice: 2-Digit × 1-Digit & 3-Digit × 1-Digit', mathFocus: 'Standard multiplication algorithm and area-model breakdown', teTheme: 'కథా పఠనం – తెనాలి రామకృష్ణుని సమయస్ఫూర్తి (భాగం 1)', teFocus: 'వికటకవి తెనాలి రామకృష్ణ కథను భావయుక్తంగా చదువుట' },
  { day: 31, date: '23-01-2027', weekday: 'Saturday', isSurveyPaperDay: false, enTheme: 'Story Reading – "Tenali Ramakrishna" (Part 2)', enPhonicsOrStory: 'Vocabulary & Dialogue Reading (famous, wit, sense of humour, court poet)', enGame: 'Role-Play in the Royal Court', mathTopic: 'Division Practice: 2-Digit ÷ 1-Digit & 3-Digit ÷ 1-Digit', mathFocus: 'Long division steps with zero remainder', teTheme: 'కథా పఠనం – తెనాలి రామకృష్ణుని కథ (భాగం 2)', teFocus: 'కథలోని పాత్రల సంభాషణలను నాటకీయంగా చదువుట' },
  { day: 32, date: '27-01-2027', weekday: 'Wednesday', isSurveyPaperDay: false, enTheme: 'Story Reading – "Tenali Ramakrishna" (Part 3)', enPhonicsOrStory: 'Story Summarization & Main Idea Identification (Grade 4–5 KPI)', enGame: '3-Sentence Story Summary Relay', mathTopic: 'Mixed Multiplication & Division Word Problems', mathFocus: 'Choosing between × and ÷ in real-life village and school problems', teTheme: 'కథా పఠనం – తెనాలి రామకృష్ణుని కథ (భాగం 3)', teFocus: 'కథ యొక్క నీతిని మరియు సారాంశాన్ని 4 వాక్యాలలో వ్రాయుట' },
  { day: 33, date: '28-01-2027', weekday: 'Thursday', isSurveyPaperDay: false, enTheme: 'Story Reading – "Raju’s Small Hotel" (Part 1)', enPhonicsOrStory: '"Once there lived a man named Raju. He owned a small hotel. Everyone who visited his hotel liked the food as it was very tasty."', enGame: 'Menu Card & Story Reading', mathTopic: 'Money & Bill Word Problems (Addition & Multiplication)', mathFocus: 'Calculating food bill totals at Raju’s hotel using ₹ notes', teTheme: 'కథా పఠనం – రాజు హోటల్ కథ (భాగం 1)', teFocus: 'కథను ధారాళంగా చదివి ముఖ్య వివరాలను గుర్తించుట' },
  { day: 34, date: '29-01-2027', weekday: 'Friday', isSurveyPaperDay: true, surveyPaperTitle: 'FLN Practice Paper 3 – Part A (Items 1–15)', enTheme: 'FLN Survey Practice Paper 3 (EC01–EC09)', enPhonicsOrStory: 'EC01 "Hen is laying eggs", EC02 Phonological Awareness Set 3, EC04 Decoding & EC07 Passage Fluency', enGame: 'Fluency Benchmark Check', mathTopic: 'FLN Survey Practice Paper 3 (1LO1–1LO7)', mathFocus: 'Numbers to 9,999, 4 Operations, Clock & Ruler Measurement', teTheme: 'తెలుగు అభ్యాస పత్రం – 7 (EC01–EC09)', teFocus: 'అభ్యాస పత్రం-3 మొదటి భాగం పఠన మరియు లేఖన సాధన' },
  { day: 35, date: '30-01-2027', weekday: 'Saturday', isSurveyPaperDay: false, enTheme: 'Story Reading – "Raju’s Small Hotel" (Part 2)', enPhonicsOrStory: 'Reading with Expression & Answering "Why/How" Questions', enGame: 'Hot-Seat Interview with Raju', mathTopic: 'Measurement: Time Intervals & Calendar Reading', mathFocus: 'Reading hours/minutes on clock and calculating school period durations', teTheme: 'కథా పఠనం – రాజు హోటల్ కథ (భాగం 2)', teFocus: 'కారణాలను విశ్లేషిస్తూ ప్రశ్నలకు సమాధానాలు వ్రాయుట' },
  { day: 36, date: '01-02-2027', weekday: 'Monday', isSurveyPaperDay: false, enTheme: 'Story Reading – "Raju’s Small Hotel" (Part 3)', enPhonicsOrStory: 'Guided Paragraph Writing on "My Favourite Food / Hotel Visit"', enGame: 'Sentence Chain Builder', mathTopic: 'Measurement: Centimeters, Meters & Liters Word Problems', mathFocus: 'Converting and adding lengths (cm) and liquid capacities (liters)', teTheme: 'కథా పఠనం – రాజు హోటల్ కథ (భాగం 3)', teFocus: 'ఆహార అలవాట్లు మరియు శుభ్రతపై 5 వాక్యాల పేరా రచన' },
  { day: 37, date: '02-02-2027', weekday: 'Tuesday', isSurveyPaperDay: false, enTheme: 'Story Reading – "The Farmer and His Wife" (Part 1)', enPhonicsOrStory: '"Once there lived a farmer and his wife. They had a new born baby. They loved the baby very much."', enGame: 'Story Phrase Flash & Read', mathTopic: 'Fractions in Collections (1/2, 1/4, 3/4 of 8 or 12 Objects)', mathFocus: 'Dividing 12 seeds or 8 pencils into halves and quarters', teTheme: 'కథా పఠనం – రైతు కుటుంబ కథ (భాగం 1)', teFocus: 'పంచతంత్ర కథను స్పష్టమైన ఉచ్చారణతో చదువుట' },
  { day: 38, date: '03-02-2027', weekday: 'Wednesday', isSurveyPaperDay: false, enTheme: 'Story Reading – "The Farmer and His Wife" (Part 2)', enPhonicsOrStory: 'Action Verbs & Past Tense Forms in Stories (lived, had, loved, went, saw)', enGame: 'Verb Detective Hunt', mathTopic: 'Number Patterns & Rule Discovery (1LO6)', mathFocus: 'Finding the hidden rule in growing and shrinking number sequences', teTheme: 'కథా పఠనం – రైతు కుటుంబ కథ (భాగం 2)', teFocus: 'కథలోని క్రియా పదాలను మరియు విశేషణాలను గుర్తించుట' },
  { day: 39, date: '04-02-2027', weekday: 'Thursday', isSurveyPaperDay: true, surveyPaperTitle: 'FLN Practice Paper 3 – Part B (Items 16–35)', enTheme: 'FLN Survey Practice Paper 3 (EC01–EC09)', enPhonicsOrStory: 'EC01 "Hen is laying eggs" (Set 2), EC03 Syllable & Blend Matrix, EC06 Sentence-Picture Match', enGame: 'Timed Partner Reading', mathTopic: 'FLN Survey Practice Paper 3 (1LO1–1LO7)', mathFocus: 'Word problems on addition, subtraction, multiplication, division & data tables', teTheme: 'తెలుగు అభ్యాస పత్రం – 8 (EC01–EC09)', teFocus: 'అభ్యాస పత్రం-3 రెండవ భాగం సాధన మరియు దోష నివారణ' },
  { day: 40, date: '05-02-2027', weekday: 'Friday', isSurveyPaperDay: false, enTheme: 'Story Reading – "The Farmer and His Wife" (Part 3)', enPhonicsOrStory: 'Retelling the Story in Own Words & Answering Moral Questions', enGame: 'Story Circle Retell', mathTopic: 'Data Handling: Reading & Creating Pictographs (1LO7)', mathFocus: 'Answering "how many more" and "total" questions from school data tables', teTheme: 'కథా పఠనం – రైతు కుటుంబ కథ (భాగం 3)', teFocus: 'కథను సొంత మాటలలో తిరిగి చెప్పుట మరియు వ్రాయుట' },
  { day: 41, date: '06-02-2027', weekday: 'Saturday', isSurveyPaperDay: false, enTheme: 'Story Reading – "The Farmer and the Rabbit" (Part 1)', enPhonicsOrStory: '"One day, a farmer was sowing seeds in his field, and saw a rabbit hopping near the bushes."', enGame: 'Fluency Echo Relay', mathTopic: '4-Digit Number Operations: Mixed Add & Sub Challenge', mathFocus: 'Solving 3-digit and 4-digit problems with speed and accuracy', teTheme: 'కథా పఠనం – రైతు మరియు కుందేలు కథ (భాగం 1)', teFocus: 'పొలం పనులు మరియు జంతువుల కథా పఠనం' },
  { day: 42, date: '11-02-2027', weekday: 'Thursday', isSurveyPaperDay: false, enTheme: 'Story Reading – "The Farmer and the Rabbit" (Part 2)', enPhonicsOrStory: 'Vocabulary Building (sowing, seeds, field, bushes, hopping) & Sentence Framing', enGame: 'Word-to-Sentence Race', mathTopic: 'Multiplication & Division Fact Families', mathFocus: 'Building 4 related equations from 3 numbers (e.g., 7, 4, 28)', teTheme: 'కథా పఠనం – రైతు మరియు కుందేలు కథ (భాగం 2)', teFocus: 'వ్యవసాయ పదజాలం మరియు వాక్య నిర్మాణ సాధన' },
  { day: 43, date: '12-02-2027', weekday: 'Friday', isSurveyPaperDay: false, enTheme: 'Story Reading – "The Farmer and the Rabbit" (Part 3)', enPhonicsOrStory: 'Reading Comprehension & Creative Story Ending Writing', enGame: 'Finish the Story Game', mathTopic: 'Multi-Step Word Problems (All 4 Operations)', mathFocus: 'Breaking a word problem into Given → Operation → Solution', teTheme: 'కథా పఠనం – రైతు మరియు కుందేలు కథ (భాగం 3)', teFocus: 'కథకు కొనసాగింపుగా 3 సొంత వాక్యాలు వ్రాయుట' },
  { day: 44, date: '15-02-2027', weekday: 'Monday', isSurveyPaperDay: false, enTheme: 'Story Reading – "Two Big Trees and the Tiger" (Part 1)', enPhonicsOrStory: '"There were two big trees in a forest. One day, a tiger sat under a tree and looked around the forest."', enGame: 'Forest Story Theatre', mathTopic: 'Geometry & Measurement Integration (Shapes, Perimeter & cm)', mathFocus: 'Measuring sides of textbook and slate in centimeters', teTheme: 'కథా పఠనం – అడవిలో రెండు పెద్ద చెట్లు & పులి (భాగం 1)', teFocus: 'అడవి మరియు పర్యావరణ కథను ఆసక్తిగా చదువుట' },
  { day: 45, date: '16-02-2027', weekday: 'Tuesday', isSurveyPaperDay: false, enTheme: 'Story Reading – "Two Big Trees and the Tiger" (Part 2)', enPhonicsOrStory: 'Prepositions in Context (in, under, near, on, between) & Fluency Practice', enGame: 'Where is the Tiger? Preposition Game', mathTopic: 'Fractions & Measurement Review (1LO4 & 1LO5)', mathFocus: 'Comparing 1/2, 1/4, 3/4 and solving liter/cm problems', teTheme: 'కథా పఠనం – రెండు పెద్ద చెట్లు & పులి (భాగం 2)', teFocus: 'విభక్తి ప్రత్యయాలు మరియు స్థాన వాచక పదాల ప్రయోగం' },
  { day: 46, date: '17-02-2027', weekday: 'Wednesday', isSurveyPaperDay: false, enTheme: 'Story Reading – "Two Big Trees and the Tiger" (Part 3)', enPhonicsOrStory: 'Paragraph Comprehension & Main Idea Summary', enGame: 'Paragraph Puzzle Match', mathTopic: 'Patterns & Data Handling Mastery (1LO6 & 1LO7)', mathFocus: 'Completing number series and interpreting bar/table displays', teTheme: 'కథా పఠనం – రెండు పెద్ద చెట్లు & పులి (భాగం 3)', teFocus: 'చెట్ల ఆవశ్యకతపై 5 వాక్యాల లఘు వ్యాసం రచన' },
  { day: 47, date: '18-02-2027', weekday: 'Thursday', isSurveyPaperDay: false, enTheme: 'Picture Talk – "Garden & Plant Parts"', enPhonicsOrStory: 'Name 3 plants, describe plant parts, speak 4–5 lines on uses of plants; Blend words (plant, leaf, stem, flower, fruit)', enGame: 'Plant Part Labelling Relay', mathTopic: 'Comprehensive Number Sense (1 to 9,999)', mathFocus: 'Place value, smallest/greatest numbers in tables, and number comparisons', teTheme: 'చిత్ర సంభాషణ – తోట మరియు మొక్కల భాగాలు', teFocus: 'మొక్కల భాగాలు (వేరు, కాండం, ఆకు, పువ్వు, కాయ) మరియు ఉపయోగాల రచన' },
  { day: 48, date: '19-02-2027', weekday: 'Friday', isSurveyPaperDay: false, enTheme: 'Picture Talk – "Uses of Plants" (Part 2)', enPhonicsOrStory: 'Read 10–15 plant & blend words; Write short paragraph on "Why We Need Trees"', enGame: 'Green Garden Word Bingo', mathTopic: 'Addition & Subtraction Speed Drills (2, 3, and 4 Digits)', mathFocus: 'Timed slate calculations with peer verification', teTheme: 'మొక్కల పెంపకం – పర్యావరణ పరిరక్షణ', teFocus: 'వృక్షో రక్షతి రక్షితః అంశంపై పదజాలం మరియు వాక్య రచన' },
  { day: 49, date: '20-02-2027', weekday: 'Saturday', isSurveyPaperDay: false, enTheme: 'Picture Talk – "School Garden" (Part 3)', enPhonicsOrStory: 'Sentence & Paragraph Composition from Visual Cues (EC09 Competency)', enGame: 'Observe & Write 3 Sentences', mathTopic: 'Multiplication & Division Speed Drills', mathFocus: 'Solving 6 multiplication and 6 division word problems accurately', teTheme: 'పాఠశాల తోట – చిత్ర వర్ణన', teFocus: 'చిత్రాన్ని పరిశీలించి స్వతంత్రంగా 5 వాక్యాలు వ్రాయుట' },
  { day: 50, date: '22-02-2027', weekday: 'Monday', isSurveyPaperDay: true, surveyPaperTitle: 'FLN Practice Paper 3 – Part C (Items 36–50)', enTheme: 'FLN Survey Practice Paper 3 Completion (EC01–EC09)', enPhonicsOrStory: 'EC01 "Hen is laying eggs" (Set 3), Full EC02–EC09 Oral Reading Fluency & Writing Rubric', enGame: '50-WCPM Star Reader Challenge', mathTopic: 'FLN Survey Practice Paper 3 Completion (1LO1–1LO7)', mathFocus: 'Full numeracy check across 1LO1 to 1LO7', teTheme: 'తెలుగు అభ్యాస పత్రం – 9 (EC01–EC09)', teFocus: 'అభ్యాస పత్రం-3 పూర్తి సమీక్ష మరియు విద్యార్థుల పురోగతి నమోదు' },
  { day: 51, date: '23-02-2027', weekday: 'Tuesday', isSurveyPaperDay: false, enTheme: 'Talk on "Water Sources" (river, tap, bucket, well)', enPhonicsOrStory: 'Describe uses of water & speak 4–5 lines on saving water; Vowels + Blends review (10–15 words)', enGame: 'Save Water Word Drop', mathTopic: 'Capacity & Liquid Measurement Problems (Liters & Milliliters)', mathFocus: 'Calculating water used in buckets, pots, and water tanks', teTheme: 'సంభాషణ – నీటి వనరులు (నది, చెరువు, బావి, కుళాయి)', teFocus: 'నీటి ఉపయోగాలు మరియు నీటి పొదుపుపై పఠనం & లేఖనం' },
  { day: 52, date: '24-02-2027', weekday: 'Wednesday', isSurveyPaperDay: false, enTheme: 'Talk on "Saving Water" (Part 2)', enPhonicsOrStory: 'Read 15 water & environment words; Frame sentences on "Every Drop Counts"', enGame: 'Water Source Matching Relay', mathTopic: '4-Operation Word Problems with Water & Agriculture Themes', mathFocus: 'Solving real-world problems on village wells and water cans', teTheme: 'నీటి పొదుపు – ప్రతి బొట్టు విలువైనదే', teFocus: 'నీటి సంరక్షణ నినాదాలు మరియు పేరాగ్రాఫ్ రచన' },
  { day: 53, date: '25-02-2027', weekday: 'Thursday', isSurveyPaperDay: false, enTheme: 'Talk on "Water Cycle & Clean Water" (Part 3)', enPhonicsOrStory: 'Paragraph Reading & Writing 4–5 sentences on uses of water', enGame: 'Sentence River Flow', mathTopic: 'Fractions & Data Displays Review', mathFocus: 'Representing water containers filled to 1/4, 1/2, 3/4, and full', teTheme: 'పరిశుభ్రమైన త్రాగునీరు – ఆరోగ్యం', teFocus: 'అపరిచిత పేరా చదివి ప్రశ్నలకు జవాబులు వ్రాయుట' },
  { day: 54, date: '26-02-2027', weekday: 'Friday', isSurveyPaperDay: false, enTheme: 'Talk on "Birds" (Part 1)', enPhonicsOrStory: 'Identify 3 birds (hen, crow, parrot, peacock), describe colours/sounds, speak lines on nests & migration', enGame: 'Fly to the Word Card Game', mathTopic: 'Number System & Operations Booster (Up to 9,999)', mathFocus: 'Comparing 4-digit numbers and solving borrowing subtractions', teTheme: 'సంభాషణ – పక్షులు (కోడి, కాకి, చిలక, నెమలి, పిచ్చుక)', teFocus: 'పక్షుల పేర్లు, వాటి రంగులు, గూళ్ళు మరియు ఆహారంపై వాక్య రచన' },
  { day: 55, date: '27-02-2027', weekday: 'Saturday', isSurveyPaperDay: true, surveyPaperTitle: 'FLN Practice Paper 4 – Part A (Items 1–15)', enTheme: 'FLN Survey Practice Paper 4 (EC01–EC09)', enPhonicsOrStory: 'EC01 "The sister is writing" (I & II), EC02 Initial Sounds, EC03–EC08 Fluency & Comprehension', enGame: 'Timed Reading & Comprehension Check', mathTopic: 'FLN Survey Practice Paper 4 (1LO1–1LO7)', mathFocus: '1LO1–1LO7 Practice Set 4 (Items 1–15)', teTheme: 'తెలుగు అభ్యాస పత్రం – 10 (EC01–EC09)', teFocus: 'అభ్యాస పత్రం-4 మొదటి భాగం పఠన మరియు లేఖన సాధన' },
  { day: 56, date: '02-03-2027', weekday: 'Tuesday', isSurveyPaperDay: false, enTheme: 'Talk on "Birds & Nests" (Part 2)', enPhonicsOrStory: 'Read 10–12 bird words; Write 10–15 bird names & descriptive sentences', enGame: 'Fly to the Word + Make Sentence', mathTopic: 'Multiplication & Division Booster Problems', mathFocus: 'Flocks of birds on trees: multiplication & equal grouping division', teTheme: 'పక్షుల జీవన విధానం – పఠన సాధన', teFocus: 'పక్షులపై చిన్న కథలు మరియు పద్యాల పఠనం' },
  { day: 57, date: '04-03-2027', weekday: 'Thursday', isSurveyPaperDay: false, enTheme: 'Talk on "Birds Paragraph" (Part 3)', enPhonicsOrStory: 'Paragraph Reading & Writing: "Birds have wings. They fly in the sky and build nests in trees."', enGame: 'Bird Fact Quiz & Paragraph Builder', mathTopic: 'Measurement & Clock Time Booster', mathFocus: 'Reading exact clock times and measuring wing/feather sketches in cm', teTheme: 'పక్షుల వర్ణన – స్వీయ రచన', teFocus: 'నాకు ఇష్టమైన పక్షి అంశంపై 5 వాక్యాలు వ్రాయుట' },
  { day: 58, date: '05-03-2027', weekday: 'Friday', isSurveyPaperDay: false, enTheme: 'Talk on "Healthy Food Plate" (Part 1)', enPhonicsOrStory: 'Identify fruits & vegetables, describe colours, speak lines about nutrients; Read 8–20 food words', enGame: 'Healthy vs. Junk Food Sorting Jump', mathTopic: 'Data Handling with Food Preferences (1LO7)', mathFocus: 'Analyzing school mid-day meal & favourite food tally tables', teTheme: 'సంభాషణ – పోషకాహారం (ఆరోగ్యకరమైన ఆహార పళ్ళెం)', teFocus: 'పండ్లు, కూరగాయలు, చిరుధాన్యాల పేర్లు మరియు ఆరోగ్య సూత్రాలు' },
  { day: 59, date: '08-03-2027', weekday: 'Monday', isSurveyPaperDay: true, surveyPaperTitle: 'FLN Practice Paper 4 – Part B (Items 16–35)', enTheme: 'FLN Survey Practice Paper 4 (EC01–EC09)', enPhonicsOrStory: 'EC01 "The sister is writing" (III & IV), EC02–EC09 Phonological, Decoding, Fluency & Picture Writing', enGame: 'Fluency Partner Check', mathTopic: 'FLN Survey Practice Paper 4 (1LO1–1LO7)', mathFocus: '1LO1–1LO7 Practice Set 4 (Items 16–35)', teTheme: 'తెలుగు అభ్యాస పత్రం – 11 (EC01–EC09)', teFocus: 'అభ్యాస పత్రం-4 రెండవ భాగం పఠన వేగం మరియు అర్థగ్రహణ' },
  { day: 60, date: '09-03-2027', weekday: 'Tuesday', isSurveyPaperDay: false, enTheme: 'Talk on "Healthy Food Plate" (Part 2)', enPhonicsOrStory: 'Read 12–15 food words; Create sentences on healthy eating habits', enGame: 'Healthy vs. Junk Jump & Sentence Builder', mathTopic: 'Fractions with Food Items (Chapati, Pizza, Fruit Slices)', mathFocus: 'Identifying 1/2, 1/4, and 3/4 of shared food items', teTheme: 'మంచి ఆహారం – మంచి ఆరోగ్యం (భాగం 2)', teFocus: 'ఆరోగ్యకరమైన ఆహారంపై వాక్య నిర్మాణం మరియు చర్చ' },
  { day: 61, date: '11-03-2027', weekday: 'Thursday', isSurveyPaperDay: false, enTheme: 'Talk on "Nutrients & Balanced Diet" (Part 3)', enPhonicsOrStory: 'Read 15–20 food words; Write a short paragraph on "My Healthy Meal"', enGame: 'Food Group Relay', mathTopic: 'Addition & Subtraction Word Problems (Market & Grocery)', mathFocus: 'Calculating vegetable weights and prices in rupees', teTheme: 'పాఠశాల మధ్యాహ్న భోజనం – పేరా రచన', teFocus: 'మధ్యాహ్న భోజన పథకం మరియు పోషకాహారంపై 5 వాక్యాలు వ్రాయుట' },
  { day: 62, date: '12-03-2027', weekday: 'Friday', isSurveyPaperDay: false, enTheme: 'Picture Talk – "Zoo & Wild Animals" (Part 1)', enPhonicsOrStory: 'Identify lion, tiger, elephant, deer; Describe animals & speak 4–5 sentences; Read/write 10–20 animal words', enGame: 'Safari Hunt Card Game', mathTopic: 'Number Patterns & Skip Counting Challenge (1LO6)', mathFocus: 'Forward and backward skip counting with 3-digit and 4-digit numbers', teTheme: 'చిత్ర సంభాషణ – జంతు ప్రదర్శనశాల (పులి, సింహం, ఏనుగు, జింక)', teFocus: 'వన్యప్రాణుల పేర్లు, వాటి లక్షణాలు మరియు ఆవాసాలపై పఠనం' },
  { day: 63, date: '15-03-2027', weekday: 'Monday', isSurveyPaperDay: false, enTheme: 'Picture Talk – "Zoo Safari" (Part 2)', enPhonicsOrStory: 'Read 15 animal words; Write 20 animal words & descriptive sentences', enGame: 'Safari Hunt Pick + Sentence', mathTopic: 'Multiplication & Division in Animal Groupings', mathFocus: 'Legs of 8 deer (8 × 4), sharing bananas among monkeys (36 ÷ 6)', teTheme: 'అడవి జంతువులు – సంయుక్తాక్షర & ద్విత్వాక్షర పదాలు', teFocus: 'జంతువుల కథలను ధారాళంగా చదివి ప్రశ్నలకు జవాబులు వ్రాయుట' },
  { day: 64, date: '16-03-2027', weekday: 'Tuesday', isSurveyPaperDay: false, enTheme: 'Zoo Paragraph Reading & Writing (Part 3)', enPhonicsOrStory: 'Paragraph: "Wild animals live in forests. They are strong and fast." Write 4–5 lines on a wild animal.', enGame: 'Animal Riddle & Paragraph Challenge', mathTopic: '4-Digit Place Value & Comparison Mastery', mathFocus: 'Rapid identification of smallest and largest numbers in tables', teTheme: 'వన్యప్రాణుల సంరక్షణ – స్వీయ రచన', teFocus: 'అడవి జంతువులపై 5 వాక్యాల పేరాగ్రాఫ్ రచన' },
  { day: 65, date: '17-03-2027', weekday: 'Wednesday', isSurveyPaperDay: true, surveyPaperTitle: 'FLN Practice Paper 4 – Part C (Items 36–50)', enTheme: 'FLN Survey Practice Paper 4 Completion (EC01–EC09)', enPhonicsOrStory: 'EC01 "The sister is writing" (V & VI), Full EC02–EC09 Comprehension & Writing Assessment', enGame: '50-WCPM Fluency Verification', mathTopic: 'FLN Survey Practice Paper 4 Completion (1LO1–1LO7)', mathFocus: '1LO1–1LO7 Practice Set 4 (Items 36–50)', teTheme: 'తెలుగు అభ్యాస పత్రం – 12 (EC01–EC09)', teFocus: 'అభ్యాస పత్రం-4 సమగ్ర మూల్యాంకనం' },
  { day: 66, date: '18-03-2027', weekday: 'Thursday', isSurveyPaperDay: false, enTheme: 'Talk on "Seasons" (Summer, Rainy, Winter – Part 1)', enPhonicsOrStory: 'Identify rainy/summer/winter, describe weather, speak 4–5 lines; Read 15–20 weather words', enGame: 'Season Wheel Picture & Sentence Match', mathTopic: 'Measurement: Temperature, Rainfall (Liters/mm) & Calendar Months', mathFocus: 'Connecting seasons to calendar months and liquid capacity', teTheme: 'సంభాషణ – ఋతువులు & కాలాలు (వేసవి, వర్షాకాలం, శీతాకాలం)', teFocus: 'మూడు కాలాల లక్షణాలు మరియు వాతావరణ పదజాలం' },
  { day: 67, date: '19-03-2027', weekday: 'Friday', isSurveyPaperDay: false, enTheme: 'Talk on "Seasons & Weather" (Part 2)', enPhonicsOrStory: 'Read & write 15–20 weather words (rain, cloud, umbrella, sunny, cold, sweater, rainbow)', enGame: 'Season Wheel Challenge', mathTopic: 'Data Handling: Seasonal Rainfall & Fruit Harvest Tables', mathFocus: 'Reading tables and solving comparison questions', teTheme: 'కాలాలు మరియు పంటలు – పఠన సాధన', teFocus: 'ఏ కాలంలో ఏ పంటలు పండుతాయో చదివి వ్రాయుట' },
  { day: 68, date: '20-03-2027', weekday: 'Saturday', isSurveyPaperDay: true, surveyPaperTitle: 'FLN Practice Paper 5 – Part A (Items 1–25)', enTheme: 'FLN Survey Practice Paper 5 (EC01–EC09)', enPhonicsOrStory: 'EC01 "The mother is washing clothes" (Set 1), EC02–EC09 Full Language Competency Drill', enGame: 'Endline Simulation Fluency Check', mathTopic: 'FLN Survey Practice Paper 5 (1LO1–1LO7)', mathFocus: '1LO1–1LO7 Practice Set 5 (Items 1–25)', teTheme: 'తెలుగు అభ్యాస పత్రం – 13 (EC01–EC09)', teFocus: 'అభ్యాస పత్రం-5 మొదటి భాగం సాధన' },
  { day: 69, date: '23-03-2027', weekday: 'Tuesday', isSurveyPaperDay: false, enTheme: 'Talk on "Seasons Paragraph" (Part 3)', enPhonicsOrStory: 'Speak & write 4–5 lines on "My Favourite Season" with accurate spelling and punctuation', enGame: 'Season Wheel Story Builder', mathTopic: 'Fractions & Patterns Final Booster (1LO5 & 1LO6)', mathFocus: 'Rapid revision of 1/2, 1/4, 3/4 and skip-counting rules', teTheme: 'నాకు ఇష్టమైన కాలం – స్వీయ రచన', teFocus: 'వర్షాకాలం లేదా వేసవికాలంపై 5 వాక్యాలు వ్రాయుట' },
  { day: 70, date: '24-03-2027', weekday: 'Wednesday', isSurveyPaperDay: false, enTheme: 'Talk on "Vehicles & Road Safety" (Part 1)', enPhonicsOrStory: 'Name 3 vehicles, describe uses, speak 4–5 facts about road safety; Read/write 10–20 vehicle words', enGame: 'Transport Match (Vehicle to Pathway: Road/Rail/Air/Water)', mathTopic: 'Distance, Time & Wheels Multiplication Problems', mathFocus: 'Calculating wheels on buses/autos and travel times on clock', teTheme: 'సంభాషణ – వాహనాలు మరియు రహదారి భద్రత (భాగం 1)', teFocus: 'రోడ్డు, రైలు, జల, వాయు రవాణా వాహనాల పేర్లు మరియు ఉపయోగాలు' },
  { day: 71, date: '25-03-2027', weekday: 'Thursday', isSurveyPaperDay: false, enTheme: 'Talk on "Vehicles & Transport Pathways" (Part 2)', enPhonicsOrStory: 'Read 15 words on vehicles; Write 20 words & sentences on transport and traffic rules', enGame: 'Transport Pathway Sentence Race', mathTopic: 'Multi-Digit Addition & Subtraction in Travel Distances', mathFocus: 'Adding and subtracting kilometer distances between Andhra Pradesh towns', teTheme: 'రహదారి భద్రతా నియమాలు (భాగం 2)', teFocus: 'ట్రాఫిక్ సిగ్నల్స్ మరియు ప్రయాణ భద్రతపై వాక్య నిర్మాణం' },
  { day: 72, date: '27-03-2027', weekday: 'Saturday', isSurveyPaperDay: false, enTheme: 'Talk on "Vehicles & Safety Paragraph" (Part 3)', enPhonicsOrStory: 'Write a 5-sentence paragraph on "Vehicles and Road Safety"', enGame: 'Traffic Light Reading Game', mathTopic: 'All 4 Operations Word Problem Marathon', mathFocus: 'Mixed addition, subtraction, multiplication, and division stories', teTheme: 'వాహనాలు – ప్రయాణ అనుభవం (భాగం 3)', teFocus: 'నేను చేసిన బస్సు లేదా రైలు ప్రయాణంపై పేరా రచన' },
  { day: 73, date: '29-03-2027', weekday: 'Monday', isSurveyPaperDay: true, surveyPaperTitle: 'FLN Practice Paper 5 – Part B (Items 26–50)', enTheme: 'FLN Survey Practice Paper 5 Completion (EC01–EC09)', enPhonicsOrStory: 'EC01 "The mother is washing clothes" (Set 2), Final EC02–EC09 Endline Survey Rehearsal', enGame: 'Endline 50-Mark Mock Assessment', mathTopic: 'FLN Survey Practice Paper 5 Completion (1LO1–1LO7)', mathFocus: '1LO1–1LO7 Practice Set 5 (Items 26–50) – Full Endline Readiness', teTheme: 'తెలుగు అభ్యాస పత్రం – 14 (EC01–EC09)', teFocus: 'అభ్యాస పత్రం-5 పూర్తి స్థాయి ఎండ్‌లైన్ సర్వే సన్నాహక పరీక్ష' },
  { day: 74, date: '30-03-2027', weekday: 'Tuesday', isSurveyPaperDay: false, enTheme: 'Picture Talk – "Community Helpers" (Part 1)', enPhonicsOrStory: 'Name doctor, nurse, teacher, police, farmer; Describe their work & speak 4–5 lines; Read/write 10–20 words', enGame: 'Who Am I? Community Helper Role-Play', mathTopic: 'Comprehensive Numeracy Review (1LO1 to 1LO7)', mathFocus: 'Numbers to 9,999, 4 operations, clock/scale/liters, fractions, patterns, and data', teTheme: 'చిత్ర సంభాషణ – సమాజ సేవకులు (వైద్యులు, ఉపాధ్యాయులు, రైతు, పోలీసు)', teFocus: 'వివిధ వృత్తుల వారు సమాజానికి చేసే సేవలపై పఠనం & లేఖనం' },
  { day: 75, date: '31-03-2027', weekday: 'Wednesday', isSurveyPaperDay: false, enTheme: 'Picture Talk – "Community Helpers & Grand 75-Day Culmination"', enPhonicsOrStory: 'Write 20 community helper words & a 5-line tribute paragraph; Celebrate 50+ WCPM Reading Mastery', enGame: 'Grand G-FLN 2.0 Achievement Showcase', mathTopic: 'Grand Numeracy Showcase & Endline Survey Report Card Finalization', mathFocus: 'Recording Endline Survey scores (50 Marks) & celebrating 100% FLN proficiency', teTheme: 'సమాజ సేవకులు & 75 రోజుల G-FLN 2.0 విజయోత్సవం', teFocus: 'ధారాళ పఠనం, అర్థగ్రహణ మరియు స్వతంత్ర రచనా నైపుణ్యాల ప్రదర్శన' },
];

export const GRADE_3_5_DAYS: DayPlan[] = RAW_GRADE_3_5.map((entry) => {
  const monthLabel = getMonthLabel(entry.date);
  return {
    day: entry.day,
    date: entry.date,
    weekday: entry.weekday,
    monthLabel,
    isGamificationOrSurveyDay: entry.isSurveyPaperDay,
    badgeLabel: entry.isSurveyPaperDay
      ? entry.surveyPaperTitle || 'FLN Survey Practice Paper Day'
      : 'Thematic TaRL & Story Fluency Day',
    english: {
      topic: `${entry.enTheme} — ${entry.enPhonicsOrStory}`,
      timing: '01:35 – 02:10 PM',
      durationMins: 35,
      activityName: entry.enGame,
      stream: `Group 1 (Stream): Name 3 objects/characters from the picture, identify initial sounds/blends, and read 8–10 core words & 1 simple sentence aloud.`,
      mountain: `Group 2 (Mountain): Describe features in 2–3 sentences, read 12–15 words/story lines at 40 WCPM, and answer explicit comprehension questions.`,
      sky: `Group 3 (Sky): Speak 4–5 connected lines, read full story passages at 50+ WCPM with 90% comprehension, and write 15–20 words or a 3–5 line paragraph.`,
      tlm: [
        'SCERT Picture Talk Posters',
        'Word Family & Blend Cards',
        'FLN Practice Paper Booklet (EC01–EC09)',
        '1-Minute WCPM Stopwatch',
      ],
      practiceItems: {
        stream: [
          `Oral & Sound Task: ${entry.enTheme} — identify 3 items and their initial sounds (EC02)`,
          `Decode & read aloud 8 foundational words from today's list (EC03/EC04)`,
          `Read 1 highlighted sentence and copy it neatly`,
        ],
        mountain: [
          `Read today's passage/words aloud at 40 WCPM: ${entry.enPhonicsOrStory}`,
          `Match the sentence to the correct picture and answer 2 direct questions (EC06/EC07)`,
          `Write 2 complete sentences about today's theme`,
        ],
        sky: [
          `Timed 1-minute oral reading @ 50+ WCPM with expression & inferential comprehension (EC08)`,
          `Write 15–20 thematic words and compose a 3–5 sentence paragraph on ${entry.enTheme} (EC09)`,
          `Peer-mentor a Group 1 partner during ${entry.enGame}`,
        ],
      },
    },
    math: {
      topic: entry.mathTopic,
      timing: '02:20 – 02:50 PM',
      durationMins: 30,
      activityName: entry.mathFocus,
      stream: `Group 1 (Stream): Read/write 2–3 digit numbers using place-value blocks, solve 1–2 digit operations with concrete/visual aids.`,
      mountain: `Group 2 (Mountain): Read/write numbers up to 999 / 9,999, solve 3-digit operations and standard word problems (read twice by teacher).`,
      sky: `Group 3 (Sky): Master 4-digit numbers up to 9,999, multi-step word problems across all 4 operations, fractions (1/2, 1/4, 3/4), measurement, and data tables.`,
      tlm: [
        'Base-10 Blocks & Abacus',
        'FLN Numeracy Practice Papers (1LO1–1LO7)',
        'Clock Face Model, Ruler Scale (cm) & Liter Jar',
        'Fraction Circle Cutouts (1/2, 1/4, 3/4)',
      ],
      practiceItems: {
        stream: [
          `Read the numbers aloud and circle the smallest number in each row (1LO1)`,
          `Solve 3 guided addition/subtraction problems using place-value columns`,
          `Visual measurement/fraction task with concrete TLM`,
        ],
        mountain: [
          `Focus Task: ${entry.mathFocus}`,
          `Solve 4 word problems (Teacher reads each problem twice — underline Given & Operation)`,
          `Complete today's 1LO competency check items in notebook`,
        ],
        sky: [
          `Solve 4-digit operations (up to 9,999) and multi-step multiplication/division word problems`,
          `Complete advanced measurement (clock/cm/liters), fraction shading (3/4 of 12), and data table analysis`,
          `Verify and explain the solution steps to your table group`,
        ],
      },
    },
    telugu: {
      topic: entry.teTheme,
      timing: '02:50 – 03:30 PM',
      durationMins: 40,
      activityName: entry.teFocus,
      stream: `Group 1 (Stream): చిత్రం చూసి మాట్లాడుట, సరళ మరియు గుణింత పదాలను గుర్తించి చదువుట, 5–8 పదాలను వ్రాయుట.`,
      mountain: `Group 2 (Mountain): ద్విత్వాక్షర, సంయుక్తాక్షర పదాలను మరియు చిన్న కథలను నిమిషానికి 40 పదాల వేగంతో (40 WCPM) చదివి ప్రశ్నలకు సమాధానాలు చెప్పుట.`,
      sky: `Group 3 (Sky): తరగతి స్థాయి పాఠాలను 50+ WCPM వేగంతో 90% అర్థగ్రహణతో చదువుట, పేరా సారాంశం మరియు చిత్రం ఆధారంగా 4–5 సొంత వాక్యాలు వ్రాయుట.`,
      tlm: [
        'తెలుగు చిత్ర సంభాషణ చార్టులు',
        'గుణింత & ఒత్తుల ఫ్లాష్ కార్డులు',
        'FLN తెలుగు అభ్యాస పత్రాలు (EC01–EC09)',
        'కథల పుస్తకాలు (జాదుయీ పిటారా / SCERT)',
      ],
      practiceItems: {
        stream: [
          `చిత్రాన్ని పరిశీలించి 3 వస్తువులు/అంశాల పేర్లు చెప్పండి మరియు వ్రాయండి: ${entry.teTheme}`,
          `నేటి కీలక పదాలను స్పష్టంగా చదివి జతపరచండి`,
          `ఒక సరళ వాక్యాన్ని చూసి అందంగా వ్రాయండి`,
        ],
        mountain: [
          `నేటి సాధన అంశం: ${entry.teFocus}`,
          `కథ/పేరాను 60 సెకన్లలో చదివి 2 అర్థగ్రహణ ప్రశ్నలకు జవాబులు వ్రాయండి (EC07)`,
          `నేటి అంశంపై 3 సొంత వాక్యాలు వ్రాయండి`,
        ],
        sky: [
          `కథా పేరాను స్వరభేదంతో 50+ WCPM వేగంతో చదివి అంతర్లీన అర్థ ప్రశ్నలకు సమాధానాలు వ్రాయండి (EC08)`,
          `చిత్రం/అంశం ఆధారంగా 5 వాక్యాలతో సృజనాత్మక పేరా వ్రాయండి (EC09)`,
          `పదకోశం: 10 కొత్త ద్విత్వాక్షర/సంయుక్తాక్షర పదాలను వ్రాయండి`,
        ],
      },
    },
    teacherNotes: {
      pedagogicalObjective: entry.isSurveyPaperDay
        ? `Systematically implement ${entry.surveyPaperTitle} across the week (never rush all 50 items into one 40-min slot); diagnose EC01–EC09 & 1LO1–1LO7 gaps.`
        : `Advance Group 1 → Group 2 → Group 3 proficiency through thematic Picture Talk, ${entry.enGame}, and structured numeracy on ${entry.mathTopic}.`,
      classroomHook: `Start the 01:35 PM slot by displaying the visual poster for "${entry.enTheme}" and asking Group 1 to name objects, Group 2 to describe them, and Group 3 to narrate a mini-story.`,
      remediationTip: `Follow the official SCERT "Read Twice" protocol for Math word problems and use finger-tracking + syllable chunking (ba-da-ma) for readers below 30 WCPM.`,
      tlmChecklist: [
        `English: ${entry.enTheme} Poster & Word Family/Story Cards`,
        `Math: ${entry.mathTopic} TLM & Practice Sheet`,
        `Telugu: ${entry.teTheme} చార్ట్ మరియు అభ్యాస పత్రం`,
      ],
      parentHomeTask: `Have the student read today's 5-line story aloud to a family member in both English and Telugu and solve 2 household math word problems.`,
      latestContextExample: `Use local Andhra Pradesh examples (Pulihora/Idli school preferences, Rythu Bharosa Kendram seeds, Tenali Ramakrishna wit, and Godavari/Krishna water conservation) directly aligned with SCERT practice papers.`,
    },
  };
});

export const FLN_SURVEY_RUBRIC = {
  language: [
    { part: 'Part A (Oral/Reading)', code: 'Q1', skill: 'Recognition of Picture (చిత్ర గుర్తింపు)', g12Questions: 1, g12MarksEach: 2, g12Total: 2, g35Questions: 1, g35MarksEach: 2, g35Total: 2 },
    { part: 'Part A (Oral/Reading)', code: 'Q2', skill: 'Letter Identification (అక్షర గుర్తింపు)', g12Questions: 4, g12MarksEach: 2, g12Total: 8, g35Questions: 4, g35MarksEach: 2, g35Total: 8 },
    { part: 'Part A (Oral/Reading)', code: 'Q3', skill: 'Word Reading (పద పఠనం)', g12Questions: 4, g12MarksEach: 4, g12Total: 16, g35Questions: 4, g35MarksEach: 4, g35Total: 16 },
    { part: 'Part A (Oral/Reading)', code: 'Q4', skill: 'Paragraph Reading Fluency (పేరా పఠనం)', g12Questions: 1, g12MarksEach: 6, g12Total: 6, g35Questions: 1, g35MarksEach: 6, g35Total: 6 },
    { part: 'Part A (Oral/Reading)', code: 'Q5', skill: 'Reading & Comprehension (చదివి అర్థం చేసుకొనుట)', g12Questions: 0, g12MarksEach: 0, g12Total: 0, g35Questions: 1, g35MarksEach: 6, g35Total: 6 },
    { part: 'Part B (Writing)', code: 'Q6', skill: 'Writing a Letter (అక్షర లేఖనం)', g12Questions: 1, g12MarksEach: 4, g12Total: 4, g35Questions: 1, g35MarksEach: 2, g35Total: 2 },
    { part: 'Part B (Writing)', code: 'Q7', skill: 'Writing a Word (పద లేఖనం)', g12Questions: 1, g12MarksEach: 6, g12Total: 6, g35Questions: 1, g35MarksEach: 4, g35Total: 4 },
    { part: 'Part B (Writing)', code: 'Q8', skill: 'Writing a Sentence (వాక్య లేఖనం)', g12Questions: 1, g12MarksEach: 8, g12Total: 8, g35Questions: 1, g35MarksEach: 6, g35Total: 6 },
  ],
  math: [
    { part: 'Part A (Oral)', code: 'Q1', skill: 'Number Identification (సంఖ్యల గుర్తింపు)', g12Questions: 4, g12MarksEach: 4, g12Total: 16, g35Questions: 4, g35MarksEach: 2, g35Total: 8 },
    { part: 'Part B (Written)', code: 'Q2', skill: 'Addition (కూడికలు)', g12Questions: 2, g12MarksEach: 6, g12Total: 12, g35Questions: 2, g35MarksEach: 4, g35Total: 8 },
    { part: 'Part B (Written)', code: 'Q3', skill: 'Subtraction (తీసివేతలు)', g12Questions: 2, g12MarksEach: 8, g12Total: 16, g35Questions: 2, g35MarksEach: 4, g35Total: 8 },
    { part: 'Part B (Written)', code: 'Q4', skill: 'Multiplication (గుణకారాలు)', g12Questions: 0, g12MarksEach: 0, g12Total: 0, g35Questions: 2, g35MarksEach: 6, g35Total: 12 },
    { part: 'Part B (Written)', code: 'Q5', skill: 'Division (భాగాహారాలు)', g12Questions: 0, g12MarksEach: 0, g12Total: 0, g35Questions: 2, g35MarksEach: 6, g35Total: 12 },
    { part: 'Part B (Written)', code: 'Q6', skill: 'Writing a Number (సంఖ్య లేఖనం)', g12Questions: 1, g12MarksEach: 6, g12Total: 6, g35Questions: 1, g35MarksEach: 2, g35Total: 2 },
  ],
};
