export const allSchemes = [
  {
    id: "nsfdc-term-loan",
    amount: "Up to Rs. 30,00,000",
    cat: ["SC"],
    maxIncome: 300000,
    sectors: null, // null = open to any sector
    i18n: {
      en: {
        name: "NSFDC Term Loan",
        body: "National SC Finance & Development Corporation",
        desc: "A concessional term loan covering up to 90% of your project cost, with a 6-month moratorium before repayment begins. Designed specifically for SC entrepreneurs starting or expanding a venture.",
        tags: ["Concessional rate", "6-month moratorium"],
        documents: [
          "Caste certificate (SC)",
          "Aadhaar card",
          "PAN card",
          "Income certificate (family income proof)",
          "Detailed project report / business plan",
          "Bank statements — last 6 months",
          "Passport-size photographs",
        ],
        howToApply: [
          "Apply online through the NSFDC portal or through your State SC Development Corporation.",
          "Upload the required documents and your project report.",
          "The State Channelising Agency (SCA) verifies your application and forwards it to NSFDC.",
          "On approval, funds are disbursed directly to your linked bank account, usually in tranches tied to project milestones.",
        ],
      },
      hi: {
        name: "एनएसएफडीसी टर्म लोन",
        body: "राष्ट्रीय अनुसूचित जाति वित्त एवं विकास निगम",
        desc: "आपके प्रोजेक्ट लागत का 90% तक कवर करने वाला रियायती टर्म लोन, चुकौती शुरू होने से पहले 6 महीने की छूट के साथ। यह खासतौर पर SC उद्यमियों के लिए है जो नया व्यवसाय शुरू या बढ़ा रहे हैं।",
        tags: ["रियायती दर", "6 महीने की छूट"],
        documents: [
          "जाति प्रमाण पत्र (SC)",
          "आधार कार्ड",
          "पैन कार्ड",
          "आय प्रमाण पत्र (पारिवारिक आय)",
          "विस्तृत प्रोजेक्ट रिपोर्ट / व्यवसाय योजना",
          "बैंक स्टेटमेंट — पिछले 6 महीने",
          "पासपोर्ट साइज़ फोटो",
        ],
        howToApply: [
          "NSFDC पोर्टल या अपने राज्य के SC विकास निगम के ज़रिए ऑनलाइन आवेदन करें।",
          "आवश्यक दस्तावेज़ और प्रोजेक्ट रिपोर्ट अपलोड करें।",
          "राज्य चैनलाइज़िंग एजेंसी (SCA) आपके आवेदन की जांच करके इसे NSFDC को भेजती है।",
          "मंज़ूरी मिलने पर राशि सीधे आपके बैंक खाते में, आमतौर पर प्रोजेक्ट के चरणों के अनुसार किश्तों में भेजी जाती है।",
        ],
      },
      hinglish: {
        name: "NSFDC Term Loan",
        body: "National SC Finance & Development Corporation",
        desc: "Aapke project cost ka 90% tak cover karne wala concessional term loan, repayment shuru hone se pehle 6 mahine ki moratorium ke saath. Ye specially SC entrepreneurs ke liye hai jo naya business shuru ya expand kar rahe hain.",
        tags: ["Concessional rate", "6-month moratorium"],
        documents: [
          "Caste certificate (SC)",
          "Aadhaar card",
          "PAN card",
          "Income certificate (family income)",
          "Detailed project report / business plan",
          "Bank statements — last 6 months",
          "Passport-size photos",
        ],
        howToApply: [
          "NSFDC portal ya apne State SC Development Corporation ke through online apply karo.",
          "Required documents aur project report upload karo.",
          "State Channelising Agency (SCA) aapka application verify karke NSFDC ko forward karti hai.",
          "Approval ke baad, funds directly aapke bank account mein, usually project milestones ke hisaab se tranches mein aate hain.",
        ],
      },
    },
  },
  {
    id: "stand-up-india",
    amount: "Rs. 10,00,000 – 1,00,00,000",
    cat: ["SC", "ST", "Woman"],
    maxIncome: null,
    stageOnly: "first-time",
    sectors: null,
    i18n: {
      en: {
        name: "Stand-Up India",
        body: "SIDBI, scheduled commercial banks",
        desc: "A composite loan for a first-time, greenfield business — covering both term loan and working capital, up to 75% of your project cost.",
        tags: ["Greenfield only", "Composite loan"],
        documents: [
          "Caste certificate (SC/ST) or proof of woman entrepreneur status",
          "Aadhaar and PAN card",
          "Business registration / incorporation proof",
          "Detailed project report",
          "Address proof of business premises",
          "Quotations for machinery/equipment (if applicable)",
        ],
        howToApply: [
          "Register on the Stand-Up India portal (standupmitra.in) with your business idea.",
          "Select a nearby bank branch — the portal auto-suggests options.",
          "Submit your project report and documents online or at the branch.",
          "Attend a handholding session if scheduled, then the bank processes and disburses the composite loan.",
        ],
      },
      hi: {
        name: "स्टैंड-अप इंडिया",
        body: "सिडबी, अनुसूचित वाणिज्यिक बैंक",
        desc: "पहली बार शुरू किए जा रहे नए व्यवसाय के लिए संयुक्त ऋण — टर्म लोन और कार्यशील पूंजी दोनों को कवर करते हुए, प्रोजेक्ट लागत का 75% तक।",
        tags: ["केवल नया व्यवसाय", "संयुक्त ऋण"],
        documents: [
          "जाति प्रमाण पत्र (SC/ST) या महिला उद्यमी होने का प्रमाण",
          "आधार और पैन कार्ड",
          "व्यवसाय पंजीकरण / निगमन प्रमाण",
          "विस्तृत प्रोजेक्ट रिपोर्ट",
          "व्यवसाय परिसर का पता प्रमाण",
          "मशीनरी/उपकरण के कोटेशन (यदि लागू हो)",
        ],
        howToApply: [
          "Stand-Up India पोर्टल (standupmitra.in) पर अपने व्यवसाय के विचार के साथ पंजीकरण करें।",
          "नज़दीकी बैंक शाखा चुनें — पोर्टल विकल्प खुद सुझाता है।",
          "प्रोजेक्ट रिपोर्ट और दस्तावेज़ ऑनलाइन या शाखा में जमा करें।",
          "यदि हैंडहोल्डिंग सत्र निर्धारित हो तो उसमें भाग लें, फिर बैंक संयुक्त ऋण को स्वीकृत और वितरित करता है।",
        ],
      },
      hinglish: {
        name: "Stand-Up India",
        body: "SIDBI, scheduled commercial banks",
        desc: "First-time, greenfield business ke liye composite loan — term loan aur working capital dono cover karta hai, project cost ka 75% tak.",
        tags: ["Sirf greenfield", "Composite loan"],
        documents: [
          "Caste certificate (SC/ST) ya woman entrepreneur proof",
          "Aadhaar aur PAN card",
          "Business registration / incorporation proof",
          "Detailed project report",
          "Business address proof",
          "Machinery/equipment quotations (agar applicable ho)",
        ],
        howToApply: [
          "Stand-Up India portal (standupmitra.in) pe apne business idea ke saath register karo.",
          "Nearby bank branch select karo — portal khud suggest karta hai.",
          "Project report aur documents online ya branch mein submit karo.",
          "Handholding session ho to attend karo, phir bank composite loan process aur disburse karta hai.",
        ],
      },
    },
  },
  {
    id: "mahila-samriddhi",
    amount: "Up to Rs. 60,000",
    cat: ["SC", "Woman"],
    maxIncome: 300000,
    sectors: null,
    i18n: {
      en: {
        name: "Mahila Samriddhi Yojana",
        body: "NSFDC",
        desc: "A smaller, faster micro-credit line for SC women entrepreneurs, with a preferential interest rate and a 3.5-year repayment window.",
        tags: ["Women-only", "Fast disbursal"],
        documents: [
          "Caste certificate (SC)",
          "Aadhaar card",
          "Income certificate",
          "Simple business proposal (no formal DPR needed for this ticket size)",
          "Bank passbook copy",
        ],
        howToApply: [
          "Apply through your State SC Development Corporation office or its online portal.",
          "Submit the short-form business proposal along with your documents.",
          "Verification is typically faster than larger term loans given the smaller ticket size.",
          "Funds are disbursed to your bank account on approval.",
        ],
      },
      hi: {
        name: "महिला समृद्धि योजना",
        body: "एनएसएफडीसी",
        desc: "SC महिला उद्यमियों के लिए एक छोटी, तेज़ माइक्रो-क्रेडिट सुविधा, कम ब्याज दर और 3.5 साल की चुकौती अवधि के साथ।",
        tags: ["केवल महिलाओं के लिए", "तेज़ वितरण"],
        documents: [
          "जाति प्रमाण पत्र (SC)",
          "आधार कार्ड",
          "आय प्रमाण पत्र",
          "सरल व्यवसाय प्रस्ताव (इस राशि के लिए औपचारिक DPR की ज़रूरत नहीं)",
          "बैंक पासबुक की प्रति",
        ],
        howToApply: [
          "अपने राज्य के SC विकास निगम कार्यालय या इसके ऑनलाइन पोर्टल के ज़रिए आवेदन करें।",
          "अपने दस्तावेज़ों के साथ संक्षिप्त व्यवसाय प्रस्ताव जमा करें।",
          "छोटी राशि होने के कारण सत्यापन आमतौर पर बड़े टर्म लोन से तेज़ होता है।",
          "मंज़ूरी मिलने पर राशि आपके बैंक खाते में भेजी जाती है।",
        ],
      },
      hinglish: {
        name: "Mahila Samriddhi Yojana",
        body: "NSFDC",
        desc: "SC women entrepreneurs ke liye chota, fast micro-credit line, kam interest rate aur 3.5 saal ki repayment window ke saath.",
        tags: ["Sirf women ke liye", "Fast disbursal"],
        documents: [
          "Caste certificate (SC)",
          "Aadhaar card",
          "Income certificate",
          "Simple business proposal (is amount ke liye formal DPR nahi chahiye)",
          "Bank passbook copy",
        ],
        howToApply: [
          "Apne State SC Development Corporation office ya uske online portal se apply karo.",
          "Documents ke saath short business proposal submit karo.",
          "Chhota ticket size hone se verification usually badi term loans se fast hoti hai.",
          "Approval ke baad funds aapke bank account mein aate hain.",
        ],
      },
    },
  },
  {
    id: "pm-svanidhi",
    amount: "Rs. 10,000 – 50,000",
    cat: ["Vendor"],
    maxIncome: null,
    sectors: null,
    i18n: {
      en: {
        name: "PM SVANidhi",
        body: "Ministry of Housing & Urban Affairs",
        desc: "A collateral-free, tiered micro-loan for street vendors, disbursed in three increasing tranches with a 7% interest subsidy on timely repayment.",
        tags: ["Collateral-free", "Interest subsidy"],
        documents: [
          "Vendor's Certificate of Vending / Identity Card (if issued by ULB)",
          "Aadhaar card",
          "Voter ID or other address proof",
          "Bank account details",
        ],
        howToApply: [
          "Apply via the PM SVANidhi portal or the PM SVANidhi mobile app.",
          "If you don't have a Certificate of Vending, you can apply for one in the same flow.",
          "Choose a lending institution (bank / NBFC / MFI) from the list shown.",
          "On approval, the first tranche (Rs. 10,000) is disbursed — repay on time to unlock the next tranche.",
        ],
      },
      hi: {
        name: "पीएम स्वनिधि",
        body: "आवास एवं शहरी कार्य मंत्रालय",
        desc: "स्ट्रीट वेंडरों के लिए बिना गारंटी वाला माइक्रो-लोन, तीन बढ़ती किश्तों में दिया जाता है, समय पर चुकौती करने पर 7% ब्याज सब्सिडी के साथ।",
        tags: ["बिना गारंटी", "ब्याज सब्सिडी"],
        documents: [
          "वेंडिंग प्रमाण पत्र / पहचान पत्र (यदि ULB द्वारा जारी हो)",
          "आधार कार्ड",
          "वोटर आईडी या अन्य पता प्रमाण",
          "बैंक खाता विवरण",
        ],
        howToApply: [
          "PM SVANidhi पोर्टल या PM SVANidhi मोबाइल ऐप के ज़रिए आवेदन करें।",
          "यदि आपके पास वेंडिंग प्रमाण पत्र नहीं है, तो आप उसी प्रक्रिया में इसके लिए आवेदन कर सकते हैं।",
          "दिखाई गई सूची में से एक ऋणदाता संस्था (बैंक / NBFC / MFI) चुनें।",
          "मंज़ूरी मिलने पर पहली किश्त (₹10,000) दी जाती है — समय पर चुकौती करने पर अगली किश्त मिलती है।",
        ],
      },
      hinglish: {
        name: "PM SVANidhi",
        body: "Ministry of Housing & Urban Affairs",
        desc: "Street vendors ke liye collateral-free micro-loan, teen badhti hui tranches mein diya jaata hai, time pe repayment karne pe 7% interest subsidy ke saath.",
        tags: ["Collateral-free", "Interest subsidy"],
        documents: [
          "Vendor's Certificate of Vending / ID card (agar ULB ne issue kiya ho)",
          "Aadhaar card",
          "Voter ID ya doosra address proof",
          "Bank account details",
        ],
        howToApply: [
          "PM SVANidhi portal ya PM SVANidhi mobile app se apply karo.",
          "Agar Certificate of Vending nahi hai, to usi flow mein uske liye bhi apply kar sakte ho.",
          "List mein se ek lending institution (bank / NBFC / MFI) choose karo.",
          "Approval ke baad pehli tranche (Rs. 10,000) milti hai — time pe repay karo to agli tranche unlock hoti hai.",
        ],
      },
    },
  },
  {
    id: "msme-sc-st-support",
    amount: "Varies by state",
    cat: ["SC", "ST"],
    maxIncome: null,
    sectors: null,
    i18n: {
      en: {
        name: "MSME SC/ST Entrepreneurship Support",
        body: "State MSME Department",
        desc: "A capital investment and interest subsidy for SC/ST-owned MSMEs holding at least 51% ownership, available within one year of commercial production.",
        tags: ["State-administered", "51%+ ownership"],
        documents: [
          "Caste certificate (SC/ST)",
          "Udyam (MSME) registration certificate",
          "Proof of 51%+ ownership (partnership deed / shareholding pattern)",
          "Proof of commercial production start date",
          "Project cost documentation",
        ],
        howToApply: [
          "Register your business on the Udyam portal if you haven't already.",
          "Apply through your State MSME Department's SC/ST entrepreneur support cell.",
          "Submit ownership and production-start proof for verification.",
          "Subsidy is credited after the department's inspection/verification is complete.",
        ],
      },
      hi: {
        name: "एमएसएमई SC/ST उद्यमिता सहायता",
        body: "राज्य MSME विभाग",
        desc: "कम से कम 51% स्वामित्व वाले SC/ST-स्वामित्व वाले MSME के लिए पूंजी निवेश और ब्याज सब्सिडी, वाणिज्यिक उत्पादन शुरू होने के एक साल के भीतर उपलब्ध।",
        tags: ["राज्य द्वारा संचालित", "51%+ स्वामित्व"],
        documents: [
          "जाति प्रमाण पत्र (SC/ST)",
          "उद्यम (MSME) पंजीकरण प्रमाण पत्र",
          "51%+ स्वामित्व का प्रमाण (साझेदारी विलेख / शेयरधारण पैटर्न)",
          "वाणिज्यिक उत्पादन शुरू होने की तारीख का प्रमाण",
          "प्रोजेक्ट लागत दस्तावेज़",
        ],
        howToApply: [
          "यदि अभी तक नहीं किया है, तो उद्यम पोर्टल पर अपना व्यवसाय पंजीकृत करें।",
          "अपने राज्य MSME विभाग के SC/ST उद्यमी सहायता प्रकोष्ठ के ज़रिए आवेदन करें।",
          "सत्यापन के लिए स्वामित्व और उत्पादन-शुरुआत का प्रमाण जमा करें।",
          "विभाग की जांच/सत्यापन पूरा होने के बाद सब्सिडी जमा की जाती है।",
        ],
      },
      hinglish: {
        name: "MSME SC/ST Entrepreneurship Support",
        body: "State MSME Department",
        desc: "Kam se kam 51% ownership rakhne wale SC/ST-owned MSMEs ke liye capital investment aur interest subsidy, commercial production shuru hone ke ek saal ke andar available.",
        tags: ["State-administered", "51%+ ownership"],
        documents: [
          "Caste certificate (SC/ST)",
          "Udyam (MSME) registration certificate",
          "51%+ ownership proof (partnership deed / shareholding pattern)",
          "Commercial production start date proof",
          "Project cost documentation",
        ],
        howToApply: [
          "Agar abhi tak nahi kiya, to Udyam portal pe apna business register karo.",
          "Apne State MSME Department ke SC/ST entrepreneur support cell se apply karo.",
          "Verification ke liye ownership aur production-start proof submit karo.",
          "Department ki inspection/verification complete hone ke baad subsidy credit hoti hai.",
        ],
      },
    },
  },
  {
    id: "digital-msme-ecommerce",
    amount: "Up to Rs. 2,00,000 (reimbursement)",
    cat: ["SC", "ST", "Woman", "Vendor"],
    maxIncome: null,
    sectors: ["E-commerce", "D2C"],
    i18n: {
      en: {
        name: "Digital MSME — Ecommerce Onboarding Support",
        body: "Ministry of MSME",
        desc: "Reimburses onboarding, cataloguing, and initial listing fees for registered MSMEs selling through approved ecommerce marketplaces — aimed at sellers moving from offline to online.",
        tags: ["Marketplace onboarding", "Reimbursement-based"],
        documents: [
          "Udyam (MSME) registration certificate",
          "GST registration (if applicable)",
          "Marketplace seller account confirmation",
          "Invoices for onboarding/cataloguing fees paid",
          "Bank account details",
        ],
        howToApply: [
          "Register your business on the Udyam portal.",
          "Onboard onto a recognised ecommerce marketplace and retain fee invoices.",
          "Submit a reimbursement claim through the Digital MSME scheme portal with proof of spend.",
          "Verified claims are reimbursed directly to your registered bank account.",
        ],
      },
      hi: {
        name: "डिजिटल MSME — ई-कॉमर्स ऑनबोर्डिंग सहायता",
        body: "एमएसएमई मंत्रालय",
        desc: "मान्यता प्राप्त ई-कॉमर्स मार्केटप्लेस पर बेचने वाले पंजीकृत MSME के लिए ऑनबोर्डिंग, कैटलॉगिंग और शुरुआती लिस्टिंग शुल्क की प्रतिपूर्ति — ऑफलाइन से ऑनलाइन जाने वाले विक्रेताओं के लिए।",
        tags: ["मार्केटप्लेस ऑनबोर्डिंग", "प्रतिपूर्ति आधारित"],
        documents: [
          "उद्यम (MSME) पंजीकरण प्रमाण पत्र",
          "GST पंजीकरण (यदि लागू हो)",
          "मार्केटप्लेस सेलर अकाउंट की पुष्टि",
          "ऑनबोर्डिंग/कैटलॉगिंग शुल्क के चालान",
          "बैंक खाता विवरण",
        ],
        howToApply: [
          "उद्यम पोर्टल पर अपना व्यवसाय पंजीकृत करें।",
          "किसी मान्यता प्राप्त ई-कॉमर्स मार्केटप्लेस पर ऑनबोर्ड करें और शुल्क चालान संभाल कर रखें।",
          "खर्च के प्रमाण के साथ डिजिटल MSME योजना पोर्टल के ज़रिए प्रतिपूर्ति दावा जमा करें।",
          "सत्यापित दावे सीधे आपके पंजीकृत बैंक खाते में प्रतिपूर्ति किए जाते हैं।",
        ],
      },
      hinglish: {
        name: "Digital MSME — Ecommerce Onboarding Support",
        body: "Ministry of MSME",
        desc: "Recognised ecommerce marketplaces pe bechne wale registered MSMEs ke liye onboarding, cataloguing aur initial listing fees ki reimbursement — offline se online move ho rahe sellers ke liye.",
        tags: ["Marketplace onboarding", "Reimbursement-based"],
        documents: [
          "Udyam (MSME) registration certificate",
          "GST registration (agar applicable ho)",
          "Marketplace seller account confirmation",
          "Onboarding/cataloguing fees ke invoices",
          "Bank account details",
        ],
        howToApply: [
          "Udyam portal pe apna business register karo.",
          "Kisi recognised ecommerce marketplace pe onboard ho jao aur fee invoices sambhalo.",
          "Spend ke proof ke saath Digital MSME scheme portal se reimbursement claim submit karo.",
          "Verified claims directly aapke registered bank account mein reimburse hote hain.",
        ],
      },
    },
  },
];

// Returns a scheme's copy for the requested language, falling back to
// English for any language not yet translated.
export function getSchemeText(scheme, lang) {
  return scheme.i18n[lang] || scheme.i18n.en;
}

const CATEGORY_LABELS = {
  en: { SC: "Scheduled Caste", ST: "Scheduled Tribe", Woman: "woman entrepreneur", Vendor: "street vendor" },
  hi: { SC: "अनुसूचित जाति", ST: "अनुसूचित जनजाति", Woman: "महिला उद्यमी", Vendor: "स्ट्रीट वेंडर" },
  hinglish: { SC: "Scheduled Caste", ST: "Scheduled Tribe", Woman: "woman entrepreneur", Vendor: "street vendor" },
};

const WHY_TEMPLATES = {
  en: {
    openTo: (label) => `open to ${label} applicants`,
    incomeOk: (income, max) =>
      `your stated income (Rs. ${income.toLocaleString("en-IN")}) is within its Rs. ${max.toLocaleString(
        "en-IN"
      )} ceiling`,
    noIncomeCap: "has no income ceiling",
    stageMatch: (stage) => `matches your business stage (${stage})`,
    sectorMatch: (sector) => `specifically supports ${sector} businesses`,
    registeredMatch: "your business is already registered, which this scheme requires",
    fallback: "This is the closest general-purpose scheme available given your profile.",
    matchedBecause: (reasons) => `Matched because it's ${reasons.join(", ")}.`,
  },
  hi: {
    openTo: (label) => `${label} आवेदकों के लिए खुला है`,
    incomeOk: (income, max) =>
      `आपकी बताई गई आय (₹${income.toLocaleString("en-IN")}) इसकी ₹${max.toLocaleString("en-IN")} सीमा के भीतर है`,
    noIncomeCap: "इसकी कोई आय सीमा नहीं है",
    stageMatch: (stage) => `आपके व्यवसाय की अवस्था (${stage}) से मेल खाता है`,
    sectorMatch: (sector) => `खासतौर पर ${sector} व्यवसायों का समर्थन करता है`,
    registeredMatch: "आपका व्यवसाय पहले से पंजीकृत है, जो इस योजना के लिए ज़रूरी है",
    fallback: "आपकी प्रोफ़ाइल के अनुसार यह सबसे नज़दीकी सामान्य-उद्देश्य योजना है।",
    matchedBecause: (reasons) => `मिलान हुआ क्योंकि यह ${reasons.join(", ")}।`,
  },
  hinglish: {
    openTo: (label) => `${label} applicants ke liye open hai`,
    incomeOk: (income, max) =>
      `aapki stated income (Rs. ${income.toLocaleString("en-IN")}) iski Rs. ${max.toLocaleString(
        "en-IN"
      )} ceiling ke andar hai`,
    noIncomeCap: "iski koi income ceiling nahi hai",
    stageMatch: (stage) => `aapke business stage (${stage}) se match karta hai`,
    sectorMatch: (sector) => `specifically ${sector} businesses ko support karta hai`,
    registeredMatch: "aapka business already registered hai, jo is scheme ke liye zaroori hai",
    fallback: "Aapki profile ke hisaab se ye sabse closest general-purpose scheme hai.",
    matchedBecause: (reasons) => `Match hua kyunki ye ${reasons.join(", ")}.`,
  },
};

// Human-readable copy explaining *why* a scheme was matched, referencing
// the exact profile fields the user filled in — in the active language.
export function whyMatch(scheme, profile, lang = "en") {
  const { category, income, stage, sector, registered } = profile;
  const tpl = WHY_TEMPLATES[lang] || WHY_TEMPLATES.en;
  const catLabels = CATEGORY_LABELS[lang] || CATEGORY_LABELS.en;
  const reasons = [];

  if (scheme.cat.includes(category)) {
    reasons.push(tpl.openTo(catLabels[category] || category));
  }

  if (scheme.maxIncome) {
    reasons.push(tpl.incomeOk(income, scheme.maxIncome));
  } else {
    reasons.push(tpl.noIncomeCap);
  }

  if (scheme.stageOnly) {
    reasons.push(tpl.stageMatch(stage));
  }

  if (scheme.sectors && sector) {
    reasons.push(tpl.sectorMatch(sector));
  }

  if (registered === "Yes" && scheme.id === "digital-msme-ecommerce") {
    reasons.push(tpl.registeredMatch);
  }

  if (reasons.length === 0) {
    return tpl.fallback;
  }

  return tpl.matchedBecause(reasons);
}

export function matchSchemes({ category, income, stage, sector }) {
  let matches = allSchemes.filter((s) => (category ? s.cat.includes(category) : true));

  matches = matches.filter((s) => (s.maxIncome ? income <= s.maxIncome : true));

  if (stage) {
    matches = matches.filter((s) => (s.stageOnly ? s.stageOnly === stage : true));
  }

  // Sector-specific schemes only surface if the sector matches; sector-agnostic
  // schemes (sectors: null) always pass through.
  if (sector) {
    matches = matches.filter((s) => (s.sectors ? s.sectors.includes(sector) : true));
  }

  if (matches.length === 0) {
    matches = [allSchemes.find((s) => s.id === "stand-up-india")];
  }

  return matches;
}