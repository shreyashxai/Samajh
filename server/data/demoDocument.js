const DEMO_DOCUMENTS = {
  en: {
    _id: 'demo-loan-en',
    title: 'Shop Microloan Agreement (Demo)',
    docType: 'loan',
    language: 'en',
    isDemo: true,
    extractedText:
      'Clause 1: Principal Loan Amount Rs 50,000. Tenure 12 months. Monthly EMI Rs 5,000. Total repayment Rs 60,000. Clause 2: Interest rate 24% per annum reducing. Clause 3: Late payment penalty 3% per month on overdue EMI plus Rs 500 bounce charge. Clause 4: Borrower pledges shop inventory and household gold as collateral; lender may seize after 2 missed EMIs.',
    summary:
      'This is a ₹50,000 shop loan paper. You will pay ₹5,000 every month for 12 months, which means you will return ₹60,000 in total.',
    keyFacts: {
      amount: '₹50,000',
      interestRate: '24% per year',
      tenure: '12 months',
      emi: '₹5,000 / month',
      penalty: '3% per month + ₹500 fee',
      collateral: 'Shop stock & gold',
    },
    sections: [
      {
        title: 'Loan & Monthly Payment (Clause 1 & 2)',
        plainText:
          'You are getting ₹50,000. You must pay ₹5,000 every month for 12 months. In total you will pay back ₹60,000, which includes ₹10,000 in interest.',
        clauseRef: 'Clause 1-2',
        riskLevel: 'normal',
        riskReason: 'Interest rate and monthly payment are clearly stated.',
      },
      {
        title: 'Late Payment Penalty (Clause 3)',
        plainText:
          'Careful: if you miss even one payment date, you will be charged 3% extra every month on the unpaid amount plus a ₹500 bounce fee.',
        clauseRef: 'Clause 3',
        riskLevel: 'red_flag',
        riskReason: '3% monthly penalty plus ₹500 fee is very high.',
      },
      {
        title: 'Collateral & Seizure (Clause 4)',
        plainText:
          'Careful: if you miss 2 monthly payments in a row, the lender can take your shop stock or household gold.',
        clauseRef: 'Clause 4',
        riskLevel: 'red_flag',
        riskReason: 'Shop stock and gold can be seized after 2 missed EMIs.',
      },
    ],
    redFlags: [
      {
        clauseRef: 'Clause 3',
        message: 'Careful: late payment adds a 3% monthly penalty plus a ₹500 bounce fee.',
      },
      {
        clauseRef: 'Clause 4',
        message: 'Careful: missing 2 EMIs lets the lender seize your shop stock and gold.',
      },
    ],
    cannedAnswers: [
      {
        keywords: ['total', 'pay', 'repay', 'how much', 'return'],
        answer:
          'According to Clause 1, on a ₹50,000 loan you will pay ₹60,000 in total over 12 months. That includes ₹10,000 in interest.',
        clauseRef: 'Clause 1',
      },
      {
        keywords: ['emi', 'miss', 'late', 'penalty', 'fine'],
        answer:
          'According to Clause 3, missing an EMI adds a 3% monthly penalty and a ₹500 fee. Under Clause 4, missing 2 EMIs lets the lender seize your shop stock or gold.',
        clauseRef: 'Clause 3-4',
      },
      {
        keywords: ['land', 'gold', 'shop', 'collateral', 'seize'],
        answer:
          'Clause 4 does not mention land, but it pledges your shop inventory and household gold as collateral.',
        clauseRef: 'Clause 4',
      },
    ],
    fallbackAnswer:
      'This is not written in your paper. Please ask a trusted person or a legal-aid center before signing.',
  },
  hi: {
    _id: 'demo-loan-hi',
    title: 'दुकान माइक्रोलोन समझौता (डेमो)',
    docType: 'loan',
    language: 'hi',
    isDemo: true,
    extractedText:
      'Clause 1: Principal Loan Amount Rs 50,000. Tenure 12 months. Monthly EMI Rs 5,000. Total repayment Rs 60,000. Clause 2: Interest rate 24% per annum reducing. Clause 3: Late payment penalty 3% per month on overdue EMI plus Rs 500 bounce charge. Clause 4: Borrower pledges shop inventory and household gold as collateral; lender may seize after 2 missed EMIs.',
    summary:
      'यह 50,000 रुपये के दुकान कर्ज का कागज़ है। आपको 12 महीने तक हर महीने 5,000 रुपये किस्त देनी होगी, यानी कुल 60,000 रुपये वापस करने होंगे।',
    keyFacts: {
      amount: '₹50,000',
      interestRate: '24% सालाना',
      tenure: '12 महीने',
      emi: '₹5,000 / महीना',
      penalty: '3% हर महीने + ₹500 चार्ज',
      collateral: 'दुकान का सामान और सोना',
    },
    sections: [
      {
        title: 'कर्ज और किस्त (Clause 1 & 2)',
        plainText:
          'आपको 50,000 रुपये मिल रहे हैं। 12 महीने तक हर महीने 5,000 रुपये की किस्त देनी होगी। कुल मिलाकर आप 60,000 रुपये लौटाएंगे, यानी 10,000 रुपये ब्याज।',
        clauseRef: 'Clause 1-2',
        riskLevel: 'normal',
        riskReason: 'ब्याज और किस्त साफ लिखी है।',
      },
      {
        title: 'देरी होने पर जुर्माना (Clause 3)',
        plainText:
          'सावधान: अगर एक भी किस्त देर से दी, तो बकाया रकम पर 3% हर महीने जुर्माना लगेगा और 500 रुपये अलग से बाउंस चार्ज कटेगा।',
        clauseRef: 'Clause 3',
        riskLevel: 'red_flag',
        riskReason: '3% मासिक जुर्माना और ₹500 चार्ज बहुत ज़्यादा है।',
      },
      {
        title: 'गिरवी और ज़ब्ती (Clause 4)',
        plainText:
          'सावधान: अगर लगातार 2 किस्तें छूट गईं, तो कर्ज देने वाला आपकी दुकान का सामान या घर का सोना ले सकता है।',
        clauseRef: 'Clause 4',
        riskLevel: 'red_flag',
        riskReason: '2 किस्त चूकने पर सामान और सोना ज़ब्त हो सकता है।',
      },
    ],
    redFlags: [
      {
        clauseRef: 'Clause 3',
        message: 'सावधान: किस्त देर होने पर 3% हर महीने जुर्माना और 500 रुपये चार्ज लगेगा।',
      },
      {
        clauseRef: 'Clause 4',
        message: 'सावधान: 2 किस्त छूटने पर दुकान का सामान और सोना ज़ब्त किया जा सकता है।',
      },
    ],
    cannedAnswers: [
      {
        keywords: ['कुल', 'total', 'कितना', 'वापस', 'pay', 'repay'],
        answer:
          'Clause 1 के अनुसार, 50,000 रुपये के कर्ज पर आपको 12 महीने में कुल 60,000 रुपये वापस करने होंगे। इसमें 10,000 रुपये ब्याज शामिल है।',
        clauseRef: 'Clause 1',
      },
      {
        keywords: ['किस्त', 'emi', 'miss', 'छूट', 'late', 'देर', 'जुर्माना', 'penalty'],
        answer:
          'Clause 3 के अनुसार, एक किस्त छूटने पर 3% हर महीने जुर्माना और 500 रुपये चार्ज लगेगा। Clause 4 के अनुसार, 2 किस्त छूटने पर दुकान का सामान या सोना ज़ब्त हो सकता है।',
        clauseRef: 'Clause 3-4',
      },
      {
        keywords: ['जमीन', 'land', 'सोना', 'gold', 'सामान', 'collateral', 'गिरवी'],
        answer:
          'Clause 4 में जमीन का नाम नहीं है, लेकिन आपकी दुकान का सामान और घर का सोना गिरवी रखा गया है।',
        clauseRef: 'Clause 4',
      },
    ],
    fallbackAnswer:
      'यह बात आपके कागज़ में साफ नहीं लिखी है। कृपया दस्तखत करने से पहले किसी भरोसेमंद व्यक्ति या कानूनी मदद केंद्र से पूछ लें।',
  },
  mr: {
    _id: 'demo-loan-mr',
    title: 'दुकान मायक्रोलोन करार (डेमो)',
    docType: 'loan',
    language: 'mr',
    isDemo: true,
    extractedText:
      'Clause 1: Principal Loan Amount Rs 50,000. Tenure 12 months. Monthly EMI Rs 5,000. Total repayment Rs 60,000. Clause 2: Interest rate 24% per annum reducing. Clause 3: Late payment penalty 3% per month on overdue EMI plus Rs 500 bounce charge. Clause 4: Borrower pledges shop inventory and household gold as collateral; lender may seize after 2 missed EMIs.',
    summary:
      'हा 50,000 रुपयांच्या दुकान कर्जाचा कागद आहे. तुम्हाला 12 महिने दरमहा 5,000 रुपये हप्ता भरावा लागेल, म्हणजे एकूण 60,000 रुपये परत करावे लागतील.',
    keyFacts: {
      amount: '₹50,000',
      interestRate: '24% वार्षिक',
      tenure: '12 महिने',
      emi: '₹5,000 / महिना',
      penalty: '3% दरमहा + ₹500 चार्ज',
      collateral: 'दुकानातील माल आणि सोने',
    },
    sections: [
      {
        title: 'कर्ज आणि हप्ता (Clause 1 & 2)',
        plainText:
          'तुम्हाला 50,000 रुपये मिळत आहेत. 12 महिने दरमहा 5,000 रुपये हप्ता भरावा लागेल. एकूण 60,000 रुपये परत करायचे आहेत, म्हणजे 10,000 रुपये व्याज.',
        clauseRef: 'Clause 1-2',
        riskLevel: 'normal',
        riskReason: 'व्याज आणि हप्ता स्पष्ट लिहिलेला आहे.',
      },
      {
        title: 'उशीर झाल्यास दंड (Clause 3)',
        plainText:
          'सावधान: एकही हप्ता उशिरा भरला तर थकीत रकमेवर दरमहा 3% दंड आणि 500 रुपये वेगळा चार्ज लागेल.',
        clauseRef: 'Clause 3',
        riskLevel: 'red_flag',
        riskReason: 'दरमहा 3% दंड आणि ₹500 चार्ज खूप जास्त आहे.',
      },
      {
        title: 'गहाण आणि जप्ती (Clause 4)',
        plainText:
          'सावधान: सलग 2 हप्ते चुकले तर कर्ज देणारी संस्था तुमच्या दुकानातील माल किंवा घरातील सोने जप्त करू शकते.',
        clauseRef: 'Clause 4',
        riskLevel: 'red_flag',
        riskReason: '2 हप्ते चुकल्यास माल आणि सोने जप्त होऊ शकते.',
      },
    ],
    redFlags: [
      {
        clauseRef: 'Clause 3',
        message: 'सावधान: हप्ता उशिरा भरल्यास दरमहा 3% दंड आणि 500 रुपये चार्ज लागेल.',
      },
      {
        clauseRef: 'Clause 4',
        message: 'सावधान: 2 हप्ते चुकल्यास दुकानातील माल आणि सोने जप्त होऊ शकते.',
      },
    ],
    cannedAnswers: [
      {
        keywords: ['एकूण', 'total', 'किती', 'परत', 'pay'],
        answer:
          'Clause 1 नुसार, 50,000 रुपयांच्या कर्जावर तुम्हाला 12 महिन्यांत एकूण 60,000 रुपये परत करावे लागतील.',
        clauseRef: 'Clause 1',
      },
      {
        keywords: ['हप्ता', 'emi', 'चुकला', 'late', 'दंड', 'penalty'],
        answer:
          'Clause 3 नुसार, हप्ता चुकल्यास दरमहा 3% दंड आणि 500 रुपये चार्ज लागेल. Clause 4 नुसार, 2 हप्ते चुकल्यास माल किंवा सोने जप्त होऊ शकते.',
        clauseRef: 'Clause 3-4',
      },
    ],
    fallbackAnswer:
      'ही माहिती तुमच्या कागदात लिहिलेली नाही. सही करण्यापूर्वी कृपया विश्वासू व्यक्तीला किंवा कायदेशीर मदत केंद्राला विचारा.',
  },
  ta: {
    _id: 'demo-loan-ta',
    title: 'கடை குறுங்கடன் ஒப்பந்தம் (டெமோ)',
    docType: 'loan',
    language: 'ta',
    isDemo: true,
    extractedText:
      'Clause 1: Principal Loan Amount Rs 50,000. Tenure 12 months. Monthly EMI Rs 5,000. Total repayment Rs 60,000. Clause 2: Interest rate 24% per annum reducing. Clause 3: Late payment penalty 3% per month on overdue EMI plus Rs 500 bounce charge. Clause 4: Borrower pledges shop inventory and household gold as collateral; lender may seize after 2 missed EMIs.',
    summary:
      'இது 50,000 ரூபாய் கடை கடனுக்கான பத்திரம். 12 மாதங்களுக்கு மாதம் 5,000 ரூபாய் தவணை கட்ட வேண்டும். மொத்தம் 60,000 ரூபாய் திருப்பி செலுத்த வேண்டும்.',
    keyFacts: {
      amount: '₹50,000',
      interestRate: '24% ஆண்டு வட்டி',
      tenure: '12 மாதங்கள்',
      emi: '₹5,000 / மாதம்',
      penalty: 'மாதம் 3% + ₹500 கட்டணம்',
      collateral: 'கடை பொருட்கள் மற்றும் தங்கம்',
    },
    sections: [
      {
        title: 'கடன் மற்றும் தவணை (Clause 1 & 2)',
        plainText:
          'உங்களுக்கு 50,000 ரூபாய் கிடைக்கிறது. 12 மாதங்களுக்கு மாதம் 5,000 ரூபாய் கட்ட வேண்டும். மொத்தம் 60,000 ரூபாய் திருப்பி கட்ட வேண்டும்.',
        clauseRef: 'Clause 1-2',
        riskLevel: 'normal',
        riskReason: 'வட்டி மற்றும் தவணை தெளிவாக உள்ளது.',
      },
      {
        title: 'தாமத அபராதம் (Clause 3)',
        plainText:
          'கவனம்: தவணை தாமதமானால் மாதம் 3% அபராதமும் 500 ரூபாய் கூடுதல் கட்டணமும் வசூலிக்கப்படும்.',
        clauseRef: 'Clause 3',
        riskLevel: 'red_flag',
        riskReason: 'மாதம் 3% அபராதம் மிக அதிகம்.',
      },
      {
        title: 'அடமானம் மற்றும் பறிமுதல் (Clause 4)',
        plainText:
          'கவனம்: தொடர்ந்து 2 தவணைகள் கட்டாவிட்டால் கடை பொருட்கள் அல்லது வீட்டுத் தங்கத்தை எடுத்துக் கொள்ளலாம்.',
        clauseRef: 'Clause 4',
        riskLevel: 'red_flag',
        riskReason: '2 தவணை தவறினால் பொருட்கள் பறிமுதல் செய்யப்படலாம்.',
      },
    ],
    redFlags: [
      {
        clauseRef: 'Clause 3',
        message: 'கவனம்: தவணை தாமதமானால் மாதம் 3% அபராதம் மற்றும் 500 ரூபாய் கட்டணம்.',
      },
      {
        clauseRef: 'Clause 4',
        message: 'கவனம்: 2 தவணை தவறினால் கடை பொருட்கள் மற்றும் தங்கம் பறிமுதல் செய்யப்படலாம்.',
      },
    ],
    cannedAnswers: [
      {
        keywords: ['மொத்தம்', 'total', 'எவ்வளவு', 'pay'],
        answer:
          'Clause 1 படி, 50,000 ரூபாய் கடனுக்கு 12 மாதங்களில் மொத்தம் 60,000 ரூபாய் திருப்பி செலுத்த வேண்டும்.',
        clauseRef: 'Clause 1',
      },
      {
        keywords: ['தவணை', 'emi', 'அபராதம்', 'penalty', 'late'],
        answer:
          'Clause 3 படி, தவணை தாமதமானால் மாதம் 3% அபராதம் மற்றும் 500 ரூபாய் கட்டணம். Clause 4 படி, 2 தவணை தவறினால் பொருட்கள் பறிமுதல் செய்யப்படலாம்.',
        clauseRef: 'Clause 3-4',
      },
    ],
    fallbackAnswer:
      'இது உங்கள் பத்திரத்தில் எழுதப்படவில்லை. கையெழுத்திடும் முன் நம்பிக்கையான நபரிடம் கேளுங்கள்.',
  },
};

function getDemoDocument(language = 'hi') {
  return DEMO_DOCUMENTS[language] || DEMO_DOCUMENTS.hi;
}

function getDemoAnswer(question = '', language = 'hi') {
  const doc = getDemoDocument(language);
  const q = question.toLowerCase();
  const match = doc.cannedAnswers.find((item) =>
    item.keywords.some((kw) => q.includes(kw.toLowerCase()))
  );
  if (match) {
    return { answer: match.answer, clauseRef: match.clauseRef, grounded: true };
  }
  return { answer: doc.fallbackAnswer, clauseRef: 'Not in document', grounded: false };
}

module.exports = { getDemoDocument, getDemoAnswer };
