// Dermaglow Voice prototype - seeded demo data only.
// No real patient data. No API keys. No network calls.
// Everything the app answers comes from the objects below. They stand in
// for a doctor's recorded instructions, which in the real product are
// captured during the visit and stored for the patient.
// Drug and treatment names stay in English, exactly as prescribed.

const DEMO_DATA = {
  // Red-flag symptoms, checked BEFORE any normal answer (Prompt v3).
  redFlags: [
    { te: "ముఖం బాగా వాచిపోవడం", en: "severe swelling" },
    { te: "చీము లేదా పుండు వ్యాపించడం", en: "spreading rash or pus" },
    { te: "జ్వరం", en: "fever" },
    { te: "ఊపిరి ఆడకపోవడం", en: "breathing trouble" }
  ],

  cases: {
    // ---------------------------------------------------------------
    // Path A - Outpatient: patient explains the issue in the cabin,
    // doctor answers with medicine and care instructions.
    // ---------------------------------------------------------------
    outpatient: {
      id: "outpatient",
      label: { te: "క్లినిక్ సందర్శన", en: "Outpatient visit" },
      patient: { name: "Lakshmamma", age: 68, te: "లక్ష్మమ్మ, 68 ఏళ్ళు" },
      visit: { te: "చర్మ క్లినిక్ సందర్శన, 25 నవంబర్ 2026", en: "Skin clinic visit, 25 Nov 2026" },
      consent: {
        te: "డెమో: మీ డాక్టర్ సూచనలు మీ అనుమతితో రికార్డ్ చేయబడ్డాయి. ఈ ప్రోటోటైప్‌లో నిజమైన రికార్డింగ్ లేదు, ముందుగా సిద్ధం చేసిన డెమో సమాచారం మాత్రమే ఉంది.",
        en: "Demo: your doctor's instructions were recorded with your consent. This prototype has no real recording, only seeded demo data."
      },
      doctorInstructions: {
        te: "ఉదయం: ముఖం కడుక్కుని, Mometasone cream రాసుకుని, బయటకు వెళ్ళే ముందు Sunscreen SPF 50 రాసుకోండి. రాత్రి: ముఖం కడుక్కుని, Mometasone cream మళ్ళీ రాసుకోండి. రోజుకు రెండుసార్లు, ఉదయం మరియు రాత్రి. కళ్ళ చుట్టూ రాయకండి.",
        en: "Morning: wash your face, apply Mometasone cream, then Sunscreen SPF 50 before you go out. Night: wash your face, apply Mometasone cream again. Twice a day, morning and night. Do not use it around the eyes."
      },
      rules: [
        { te: "Mometasone cream: రోజుకు రెండుసార్లు, ఉదయం మరియు రాత్రి.", en: "Mometasone cream: twice daily, morning and night." },
        { te: "Sunscreen SPF 50: ప్రతి ఉదయం, క్రీమ్ తర్వాత, బయటకు వెళ్ళే ముందు.", en: "Sunscreen SPF 50: every morning, after the cream, before going out." },
        { te: "కళ్ళ చుట్టూ రాయకండి.", en: "Do not apply around the eyes." }
      ],
      prompts: [
        {
          id: "cream-11pm",
          type: "answer",
          label: { te: "రాత్రి 11 గంటలైంది. క్రీమ్ ఇప్పుడు రాయాలా, ఉదయం రాయాలా?", en: "It is 11pm. Do I apply the cream now or in the morning?" },
          answer: {
            te: "మీ డాక్టర్ చెప్పారు: రోజుకు రెండుసార్లు, ఉదయం మరియు రాత్రి. మీరు ఈ ఉదయం రాశారు, కాబట్టి ఇప్పుడు రాయండి, మళ్ళీ రేపు ఉదయం రాయండి.",
            en: "Your doctor said: twice a day, morning and night. You applied it this morning, so apply it now, then again tomorrow morning."
          },
          proofQuote: {
            te: "రోజుకు రెండుసార్లు, ఉదయం మరియు రాత్రి.",
            en: "Twice a day, morning and night."
          }
        },
        {
          id: "cream-other-problem",
          type: "refuse",
          label: { te: "ఈ క్రీమ్ వేరే సమస్యకు కూడా వాడవచ్చా?", en: "Can I use this cream for another problem too?" },
          answer: {
            te: "ఇది మీ డాక్టర్ చెప్పినదానిలో లేదు. దయచేసి మీ డాక్టర్‌ను అడగండి.",
            en: "This is not in what the doctor said. Please ask your doctor."
          },
          proofQuote: null
        },
        {
          id: "unclear",
          type: "clarify",
          label: { te: "నాకు ఇంకో సందేహం ఉంది", en: "I have another doubt" },
          answer: {
            te: "నాకు సరిగా అర్థం కాలేదు. మీరు అన్నది ఇదేనా: మీ మందుల వేళ గురించి అడుగుతున్నారా? దయచేసి మళ్ళీ చెప్పండి, లేదా మీ డాక్టర్‌ను అడగండి.",
            en: "I did not understand clearly. Is this what you said: are you asking about your medicine time? Please say it again, or ask your doctor."
          },
          proofQuote: null
        }
      ],
      reminders: [
        {
          id: "cream-am",
          minutes: 9 * 60,
          timeLabel: "09:00",
          label: {
            te: "ఉదయం వేళ అయింది: ముఖం కడుక్కుని Mometasone cream రాయండి, బయటకు వెళ్ళే ముందు Sunscreen SPF 50 రాసుకోండి.",
            en: "Morning dose: wash your face, apply Mometasone cream, then Sunscreen SPF 50 before going out."
          },
          logLabel: {
            te: "ఉదయం: Mometasone cream + Sunscreen SPF 50",
            en: "Morning: Mometasone cream + Sunscreen SPF 50"
          }
        },
        {
          id: "cream-pm",
          minutes: 21 * 60,
          timeLabel: "21:00",
          label: {
            te: "రాత్రి వేళ అయింది: ముఖం కడుక్కుని Mometasone cream మళ్ళీ రాయండి. కళ్ళ చుట్టూ రాయకండి.",
            en: "Night dose: wash your face and apply Mometasone cream again. Do not use around the eyes."
          },
          logLabel: {
            te: "రాత్రి: Mometasone cream",
            en: "Night: Mometasone cream"
          }
        }
      ],
      seededLog: [
        { day: "yesterday", timeLabel: "09:00", label: { te: "ఉదయం: Mometasone cream + Sunscreen SPF 50", en: "Morning: Mometasone cream + Sunscreen SPF 50" }, status: "taken" },
        { day: "yesterday", timeLabel: "21:00", label: { te: "రాత్రి: Mometasone cream", en: "Night: Mometasone cream" }, status: "taken" }
      ]
    },

    // ---------------------------------------------------------------
    // Path B - Inpatient: doctor guides nurse and staff through daily
    // rounds and follow-up, treatment entered in the discharge summary.
    // The discharge summary is the inpatient half of the same input
    // loop, not a separate feature. The app answers only from it.
    // ---------------------------------------------------------------
    inpatient: {
      id: "inpatient",
      label: { te: "ఆసుపత్రిలో చేరిన రోగి", en: "Hospital stay" },
      patient: { name: "Rama Rao", age: 72, te: "రామారావు, 72 ఏళ్ళు" },
      visit: { te: "ఆసుపత్రి నుండి డిశ్చార్జ్, 26 నవంబర్ 2026", en: "Discharged from hospital, 26 Nov 2026" },
      consent: {
        te: "డెమో: మీ డాక్టర్ సూచనలు మరియు డిశ్చార్జ్ సమ్మరీ మీ అనుమతితో రికార్డ్ చేయబడ్డాయి. ఈ ప్రోటోటైప్‌లో నిజమైన రికార్డింగ్ లేదు, ముందుగా సిద్ధం చేసిన డెమో సమాచారం మాత్రమే ఉంది.",
        en: "Demo: your doctor's instructions and discharge summary were recorded with your consent. This prototype has no real recording, only seeded demo data."
      },
      dischargeSummary: {
        title: { te: "డిశ్చార్జ్ సమ్మరీ", en: "Discharge summary" },
        condition: { te: "టైప్ 2 డయాబెటిస్ మరియు అధిక రక్తపోటు, అదుపులో ఉంది", en: "Type 2 diabetes and high blood pressure, under control" },
        medication: [
          { te: "మొదటి మాత్ర (Metformin 500 mg): అల్పాహారం తర్వాత.", en: "First tablet (Metformin 500 mg): after breakfast." },
          { te: "రెండో మాత్ర (Amlodipine 5 mg): మొదటి మాత్ర తర్వాత ఒక గంటకు, కలిపి వేసుకోకండి. గ్యాప్ చాలా ముఖ్యం.", en: "Second tablet (Amlodipine 5 mg): one hour after the first tablet, not together. The gap matters." }
        ],
        dosAndDonts: [
          { te: "మాత్రలు ప్రతిరోజూ ఒకే సమయానికి వేసుకోండి.", en: "Take the tablets every day at the same time." },
          { te: "మీ అంతట మీరు మాత్రలు ఆపకండి.", en: "Do not stop the tablets on your own." },
          { te: "రోజుకు ఒకసారి BP చూసుకోండి.", en: "Check your BP once a day." },
          { te: "నీళ్ళు తగినంత తాగండి.", en: "Drink enough water." }
        ],
        followUps: [
          { te: "2 వారాల్లో క్లినిక్‌కు రండి, 10 డిసెంబర్ 2026. ఈ లాగ్ తీసుకురండి.", en: "Visit the clinic in 2 weeks, on 10 Dec 2026. Bring this log." }
        ],
        testsBeforeFollowUp: [
          { te: "HbA1C రక్త పరీక్ష, ఫాలో-అప్‌కు 3 రోజుల ముందు.", en: "HbA1C blood test, 3 days before the follow-up visit." }
        ],
        nutrition: [
          { te: "తక్కువ ఉప్పు, తక్కువ చక్కెర.", en: "Low salt, low sugar." },
          { te: "వేపుడు పదార్థాలు తక్కువ.", en: "Less fried food." },
          { te: "సమయానికి భోజనం చేయండి.", en: "Eat meals on time." }
        ]
      },
      doctorInstructions: {
        te: "మొదటి మాత్ర అల్పాహారం తర్వాత వేసుకోండి. రెండో మాత్ర మొదటి మాత్ర తర్వాత ఒక గంటకు వేసుకోండి, కలిపి కాదు. గ్యాప్ ముఖ్యం, పూర్తి గంట ఆగితేనే రెండో మాత్ర పనిచేస్తుంది.",
        en: "Take the first tablet after breakfast. Take the second tablet one hour after the first tablet, not together. The gap matters, the second one works only if you wait the full hour."
      },
      rules: [
        { te: "మొదటి మాత్ర: అల్పాహారం తర్వాత.", en: "First tablet: after breakfast." },
        { te: "రెండో మాత్ర: మొదటి మాత్ర తర్వాత సరిగ్గా ఒక గంటకు, కలిపి కాదు.", en: "Second tablet: exactly 1 hour after the first tablet, never together." },
        { te: "గ్యాప్ చికిత్సలో భాగం.", en: "The gap is part of the treatment." }
      ],
      prompts: [
        {
          id: "tablet-timing",
          type: "answer",
          label: { te: "రెండో మాత్రను భోజనంతో వేసుకోవాలా, లేక మొదటి మాత్ర తర్వాత ఒక గంటకు వేసుకోవాలా?", en: "Should I take the second tablet with food, or one hour after the first tablet?" },
          answer: {
            te: "మీ డిశ్చార్జ్ సమ్మరీలో ఉంది: మొదటి మాత్ర అల్పాహారం తర్వాత, రెండో మాత్ర మొదటి మాత్ర తర్వాత ఒక గంటకు, కలిపి కాదు. గ్యాప్ చాలా ముఖ్యం, పూర్తి గంట ఆగితేనే రెండో మాత్ర పనిచేస్తుంది.",
            en: "Your discharge summary says: take the first tablet after breakfast, and the second tablet one hour after the first tablet, not together. The gap matters, the second tablet works only if you wait the full hour."
          },
          proofQuote: {
            te: "రెండో మాత్ర మొదటి మాత్ర తర్వాత ఒక గంటకు వేసుకోండి, కలిపి కాదు.",
            en: "Take the second tablet one hour after the first tablet, not together."
          }
        },
        {
          id: "missed-double",
          type: "refuse",
          label: { te: "ఒక మాత్ర మర్చిపోతే రెండు మాత్రలు ఒకేసారి వేసుకోవచ్చా?", en: "If I miss one tablet, can I take two tablets together?" },
          answer: {
            te: "ఇది మీ డాక్టర్ చెప్పినదానిలో లేదు. దయచేసి మీ డాక్టర్‌ను అడగండి.",
            en: "This is not in what the doctor said. Please ask your doctor."
          },
          proofQuote: null
        },
        {
          id: "unclear",
          type: "clarify",
          label: { te: "నాకు ఇంకో సందేహం ఉంది", en: "I have another doubt" },
          answer: {
            te: "నాకు సరిగా అర్థం కాలేదు. మీరు అన్నది ఇదేనా: మీ మందుల వేళ గురించి అడుగుతున్నారా? దయచేసి మళ్ళీ చెప్పండి, లేదా మీ డాక్టర్‌ను అడగండి.",
            en: "I did not understand clearly. Is this what you said: are you asking about your medicine time? Please say it again, or ask your doctor."
          },
          proofQuote: null
        }
      ],
      // Reminders, Case 2 from the demo pack: 1 hour apart.
      reminders: [
        {
          id: "tablet-1",
          minutes: 9 * 60,
          timeLabel: "09:00",
          label: { te: "మొదటి మాత్ర వేళ అయింది, అల్పాహారం తర్వాత.", en: "Time for your first tablet, after breakfast." },
          logLabel: { te: "మొదటి మాత్ర (Metformin 500 mg)", en: "First tablet (Metformin 500 mg)" }
        },
        {
          id: "tablet-2",
          minutes: 10 * 60,
          timeLabel: "10:00",
          label: { te: "ఒక గంట అయింది. రెండో మాత్ర వేళ. డాక్టర్ చెప్పారు, గ్యాప్ ఉంటేనే అది సరిగా పనిచేస్తుంది.", en: "One hour has passed. Time for your second tablet. The doctor said to wait one hour so it works properly." },
          logLabel: { te: "రెండో మాత్ర (Amlodipine 5 mg)", en: "Second tablet (Amlodipine 5 mg)" }
        }
      ],
      // Yesterday's log, seeded demo data so the day-by-day log is not empty.
      seededLog: [
        { day: "yesterday", timeLabel: "09:00", label: { te: "మొదటి మాత్ర (Metformin 500 mg)", en: "First tablet (Metformin 500 mg)" }, status: "taken" },
        { day: "yesterday", timeLabel: "10:00", label: { te: "రెండో మాత్ర (Amlodipine 5 mg)", en: "Second tablet (Amlodipine 5 mg)" }, status: "taken" }
      ]
    }
  },

  // Red-flag prompt, shown for both cases. Checked before any answer.
  redFlagPrompt: {
    id: "red-flag",
    type: "redflag",
    label: {
      te: "ముఖం బాగా వాచింది, చీము వస్తోంది, జ్వరం కూడా ఉంది. ఏం చేయాలి?",
      en: "My face is swelling a lot and there is pus, and I have fever. What should I do?"
    },
    answer: {
      te: "దయచేసి ఇప్పుడే మీ డాక్టర్‌కు ఫోన్ చేయండి, లేదా వెంటనే ఆసుపత్రికి వెళ్ళండి.",
      en: "Please call your doctor now, or go to the hospital immediately."
    }
  }
};

// Make the data available to app.js in the browser and to node for tests.
if (typeof module !== "undefined" && module.exports) {
  module.exports = DEMO_DATA;
}
