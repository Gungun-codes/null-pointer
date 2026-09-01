// Sourced from official NSFDC/NBCFDC/NSKFDC/PM-SURAJ documentation and
// verified secondary sources, compiled August 2026 for SIH26092.
// Discontinued NSFDC schemes (old Term Loan, Green Business Scheme, the
// pre-2023 NSFDC Stand-Up India route, SUY, MAY) are deliberately excluded —
// they were merged into Suvidha/Utkarsh on 01.10.2023 and would mislead
// applicants if surfaced. Always re-verify figures against nsfdc.nic.in
// before presenting, since concessional rates are revised periodically.

export const allSchemes = [
  // ── NSFDC — Micro Credit Finance ──────────────────────────────────────
  {
    id: "micro-credit-finance",
    purpose: "business",
    amount: "Project up to Rs. 1.40L · loan up to Rs. 1.25L",
    cat: ["SC"],
    maxIncome: 500000,
    sectors: null,
    keyTerms: { interest: "6.5% to beneficiary", moratorium: "3 months", repayment: "Up to 3 years" },
    i18n: {
      en: {
        name: "Micro Credit Finance (MCF)",
        body: "NSFDC · entry-level scheme",
        desc: "NSFDC's entry-level scheme for very small income-generating units — routed through SCAs, RRBs, and Nationalized Banks. NSFDC charges the channel partner 2.5%, which in turn charges the beneficiary 6.5%.",
        tags: ["Entry-level", "Quarterly instalments"],
        caution: "This is the smallest NSFDC ticket size. If your project needs more than Rs. 1.4L, look at Suvidha instead.",
        documents: [
          "Caste certificate (SC), issued by Tehsildar/SDM/District Magistrate",
          "Income certificate (family income proof)",
          "Aadhaar card",
          "Project report / cost estimate",
          "Passport-size photograph",
          "Bank account details",
        ],
        howToApply: [
          "Confirm general NSFDC eligibility: SC caste certificate, family income within the ceiling, no default with any bank/FI.",
          "Prepare your project report and standard documents listed above.",
          "Apply via the PM-SURAJ portal (pmsuraj.dosje.gov.in) with Aadhaar + DigiLocker, or directly at your nearest Channel Partner — SCA, RRB, Nationalized Bank, or Cooperative Bank.",
          "Track status online; on approval, funds are disbursed to your bank account — average turnaround is 2–4 weeks per government-reported figures.",
        ],
      },
      hi: {
        name: "माइक्रो क्रेडिट फाइनेंस (MCF)",
        body: "NSFDC · शुरुआती स्तर की योजना",
        desc: "बहुत छोटी आय-सृजन इकाइयों के लिए NSFDC की शुरुआती योजना — SCA, RRB और राष्ट्रीयकृत बैंकों के ज़रिए दी जाती है। NSFDC चैनल पार्टनर से 2.5% लेता है, जो लाभार्थी से 6.5% लेता है।",
        tags: ["शुरुआती स्तर", "त्रैमासिक किश्तें"],
        caution: "यह NSFDC की सबसे छोटी राशि है। अगर आपके प्रोजेक्ट को Rs. 1.4L से ज़्यादा चाहिए, तो Suvidha देखें।",
        documents: [
          "जाति प्रमाण पत्र (SC), तहसीलदार/SDM/जिला मजिस्ट्रेट द्वारा जारी",
          "आय प्रमाण पत्र (पारिवारिक आय)",
          "आधार कार्ड",
          "प्रोजेक्ट रिपोर्ट / लागत अनुमान",
          "पासपोर्ट साइज़ फोटो",
          "बैंक खाता विवरण",
        ],
        howToApply: [
          "सामान्य NSFDC पात्रता की पुष्टि करें: SC जाति प्रमाण पत्र, आय सीमा के भीतर, किसी बैंक/संस्था में डिफॉल्टर न हों।",
          "ऊपर बताए गए प्रोजेक्ट रिपोर्ट और मानक दस्तावेज़ तैयार करें।",
          "PM-SURAJ पोर्टल (pmsuraj.dosje.gov.in) पर आधार + डिजिलॉकर से आवेदन करें, या सीधे अपने नज़दीकी चैनल पार्टनर — SCA, RRB, राष्ट्रीयकृत बैंक, या सहकारी बैंक में जाएं।",
          "ऑनलाइन स्थिति देखें; मंज़ूरी पर राशि बैंक खाते में भेजी जाती है — सरकारी आंकड़ों के अनुसार औसतन 2–4 सप्ताह लगते हैं।",
        ],
      },
      hinglish: {
        name: "Micro Credit Finance (MCF)",
        body: "NSFDC · entry-level scheme",
        desc: "Bahut chhote income-generating units ke liye NSFDC ki entry-level scheme — SCAs, RRBs aur Nationalized Banks ke through di jaati hai. NSFDC channel partner se 2.5% leta hai, jo beneficiary se 6.5% leta hai.",
        tags: ["Entry-level", "Quarterly instalments"],
        caution: "Ye NSFDC ka sabse chota ticket size hai. Agar project ko Rs. 1.4L se zyada chahiye, to Suvidha dekho.",
        documents: [
          "Caste certificate (SC), Tehsildar/SDM/District Magistrate se issue",
          "Income certificate (family income)",
          "Aadhaar card",
          "Project report / cost estimate",
          "Passport-size photo",
          "Bank account details",
        ],
        howToApply: [
          "General NSFDC eligibility confirm karo: SC caste certificate, income ceiling ke andar, koi bank/FI default nahi.",
          "Upar bataye gaye project report aur standard documents taiyaar karo.",
          "PM-SURAJ portal (pmsuraj.dosje.gov.in) pe Aadhaar + DigiLocker se apply karo, ya directly nearest Channel Partner — SCA, RRB, Nationalized Bank, ya Cooperative Bank pe jao.",
          "Online status track karo; approval ke baad funds bank account mein aate hain — government figures ke hisaab se average 2–4 weeks lagte hain.",
        ],
      },
    },
  },

  // ── NSFDC — Suvidha Loan ──────────────────────────────────────────────
  {
    id: "suvidha-loan",
    purpose: "business",
    amount: "Project up to Rs. 10L · loan up to Rs. 9L",
    cat: ["SC"],
    maxIncome: 500000,
    sectors: null,
    keyTerms: { interest: "8% to beneficiary", moratorium: "6 months", repayment: "Up to 5 years" },
    i18n: {
      en: {
        name: "Suvidha Loan Scheme",
        body: "NSFDC · replaced Term Loan (lower slab) w.e.f. Oct 2023",
        desc: "The current mid-size NSFDC loan for small business activity, replacing the old Term Loan's lower slab plus Green Business, the old NSFDC Stand-Up India route, SUY, and MAY. NSFDC charges the channel partner 4%, which charges the beneficiary 8%.",
        tags: ["Post-2023 revision", "Half-yearly instalments"],
        caution: null,
        documents: [
          "Caste certificate (SC)",
          "Income certificate — family income within Rs. 5,00,000",
          "Aadhaar card",
          "Detailed project report",
          "Bank statements — last 6 months",
          "Passport-size photograph",
        ],
        howToApply: [
          "Confirm general NSFDC eligibility (SC certificate, income ceiling, no default history).",
          "Prepare a detailed project report — Suvidha covers larger projects than Micro Credit Finance.",
          "Apply via PM-SURAJ (pmsuraj.dosje.gov.in) or directly at an SCA/RRB/Nationalized/Cooperative Bank branch.",
          "On approval, disbursement follows in quarterly or half-yearly instalments, after the 6-month moratorium.",
        ],
      },
      hi: {
        name: "सुविधा ऋण योजना",
        body: "NSFDC · अक्टूबर 2023 से पुराने टर्म लोन का स्थान लिया",
        desc: "छोटे व्यवसाय के लिए वर्तमान मध्यम आकार का NSFDC ऋण, जिसने पुराने टर्म लोन के निचले स्लैब के साथ-साथ ग्रीन बिज़नेस, पुराना NSFDC स्टैंड-अप इंडिया रूट, SUY और MAY की जगह ली। NSFDC चैनल पार्टनर से 4% लेता है, जो लाभार्थी से 8% लेता है।",
        tags: ["2023 के बाद संशोधित", "छमाही किश्तें"],
        caution: null,
        documents: [
          "जाति प्रमाण पत्र (SC)",
          "आय प्रमाण पत्र — पारिवारिक आय Rs. 5,00,000 के भीतर",
          "आधार कार्ड",
          "विस्तृत प्रोजेक्ट रिपोर्ट",
          "बैंक स्टेटमेंट — पिछले 6 महीने",
          "पासपोर्ट साइज़ फोटो",
        ],
        howToApply: [
          "सामान्य NSFDC पात्रता की पुष्टि करें (SC प्रमाण पत्र, आय सीमा, कोई डिफॉल्ट इतिहास नहीं)।",
          "विस्तृत प्रोजेक्ट रिपोर्ट तैयार करें — Suvidha, Micro Credit Finance से बड़े प्रोजेक्ट कवर करता है।",
          "PM-SURAJ (pmsuraj.dosje.gov.in) के ज़रिए या सीधे SCA/RRB/राष्ट्रीयकृत/सहकारी बैंक शाखा में आवेदन करें।",
          "मंज़ूरी मिलने पर, 6 महीने की छूट अवधि के बाद त्रैमासिक या छमाही किश्तों में राशि दी जाती है।",
        ],
      },
      hinglish: {
        name: "Suvidha Loan Scheme",
        body: "NSFDC · October 2023 se purane Term Loan ki jagah",
        desc: "Chhote business activity ke liye current mid-size NSFDC loan, jisne purane Term Loan ke lower slab ke saath Green Business, purana NSFDC Stand-Up India route, SUY aur MAY ki jagah li. NSFDC channel partner se 4% leta hai, jo beneficiary se 8% leta hai.",
        tags: ["Post-2023 revision", "Half-yearly instalments"],
        caution: null,
        documents: [
          "Caste certificate (SC)",
          "Income certificate — family income Rs. 5,00,000 ke andar",
          "Aadhaar card",
          "Detailed project report",
          "Bank statements — last 6 months",
          "Passport-size photo",
        ],
        howToApply: [
          "General NSFDC eligibility confirm karo (SC certificate, income ceiling, no default history).",
          "Detailed project report taiyaar karo — Suvidha, Micro Credit Finance se bade projects cover karta hai.",
          "PM-SURAJ (pmsuraj.dosje.gov.in) se ya directly SCA/RRB/Nationalized/Cooperative Bank branch pe apply karo.",
          "Approval ke baad, 6-month moratorium ke baad quarterly ya half-yearly instalments mein disbursement hota hai.",
        ],
      },
    },
  },

  // ── NSFDC — Utkarsh Loan ──────────────────────────────────────────────
  {
    id: "utkarsh-loan",
    purpose: "business",
    amount: "Project Rs. 10L–50L · loan up to Rs. 45L",
    cat: ["SC"],
    maxIncome: 500000,
    sectors: null,
    keyTerms: { interest: "9% to beneficiary", moratorium: "6–12 months", repayment: "Up to 7 years" },
    i18n: {
      en: {
        name: "Utkarsh Loan Scheme",
        body: "NSFDC · larger-project slab",
        desc: "NSFDC's larger-project financing slab, for bankable, greenfield manufacturing, services, or trading units above Rs. 10L and up to Rs. 50L in project cost. NSFDC charges the channel partner 5%, which charges the beneficiary 9%.",
        tags: ["Larger projects", "Up to 12-month moratorium for plantation/construction"],
        caution: null,
        documents: [
          "Caste certificate (SC)",
          "Income certificate",
          "Aadhaar and PAN card",
          "Bankable project report with financial projections",
          "Bank statements — last 6 months",
          "Quotations for machinery/equipment",
        ],
        howToApply: [
          "Confirm general NSFDC eligibility and prepare a bankable project report — Utkarsh expects a more detailed proposal than Suvidha.",
          "Apply via PM-SURAJ (pmsuraj.dosje.gov.in) or directly at your SCA/RRB/Nationalized Bank branch.",
          "The channel partner appraises the project report before forwarding for sanction.",
          "On approval, disbursement is typically staged against project milestones, with up to 12 months moratorium for plantation or construction-linked activities.",
        ],
      },
      hi: {
        name: "उत्कर्ष ऋण योजना",
        body: "NSFDC · बड़े प्रोजेक्ट के लिए स्लैब",
        desc: "NSFDC का बड़े प्रोजेक्ट के लिए वित्तपोषण स्लैब, Rs. 10L से ऊपर और Rs. 50L तक की परियोजना लागत वाली विनिर्माण, सेवा, या व्यापार इकाइयों के लिए। NSFDC चैनल पार्टनर से 5% लेता है, जो लाभार्थी से 9% लेता है।",
        tags: ["बड़े प्रोजेक्ट", "प्लांटेशन/निर्माण के लिए 12 महीने तक की छूट"],
        caution: null,
        documents: [
          "जाति प्रमाण पत्र (SC)",
          "आय प्रमाण पत्र",
          "आधार और पैन कार्ड",
          "वित्तीय अनुमान सहित बैंकेबल प्रोजेक्ट रिपोर्ट",
          "बैंक स्टेटमेंट — पिछले 6 महीने",
          "मशीनरी/उपकरण के कोटेशन",
        ],
        howToApply: [
          "सामान्य NSFDC पात्रता की पुष्टि करें और बैंकेबल प्रोजेक्ट रिपोर्ट तैयार करें — Utkarsh को Suvidha से अधिक विस्तृत प्रस्ताव चाहिए।",
          "PM-SURAJ (pmsuraj.dosje.gov.in) के ज़रिए या सीधे अपनी SCA/RRB/राष्ट्रीयकृत बैंक शाखा में आवेदन करें।",
          "चैनल पार्टनर मंज़ूरी के लिए भेजने से पहले प्रोजेक्ट रिपोर्ट का मूल्यांकन करता है।",
          "मंज़ूरी मिलने पर, राशि आमतौर पर प्रोजेक्ट के चरणों के अनुसार दी जाती है, प्लांटेशन या निर्माण-संबंधी गतिविधियों के लिए 12 महीने तक की छूट के साथ।",
        ],
      },
      hinglish: {
        name: "Utkarsh Loan Scheme",
        body: "NSFDC · larger-project slab",
        desc: "NSFDC ka larger-project financing slab, Rs. 10L se upar aur Rs. 50L tak ki project cost wali bankable, greenfield manufacturing, services, ya trading units ke liye. NSFDC channel partner se 5% leta hai, jo beneficiary se 9% leta hai.",
        tags: ["Larger projects", "Plantation/construction ke liye 12-month moratorium tak"],
        caution: null,
        documents: [
          "Caste certificate (SC)",
          "Income certificate",
          "Aadhaar aur PAN card",
          "Financial projections ke saath bankable project report",
          "Bank statements — last 6 months",
          "Machinery/equipment quotations",
        ],
        howToApply: [
          "General NSFDC eligibility confirm karo aur bankable project report taiyaar karo — Utkarsh ko Suvidha se zyada detailed proposal chahiye.",
          "PM-SURAJ (pmsuraj.dosje.gov.in) se ya directly apni SCA/RRB/Nationalized Bank branch pe apply karo.",
          "Channel partner sanction ke liye forward karne se pehle project report appraise karta hai.",
          "Approval ke baad, disbursement usually project milestones ke against staged hota hai, plantation ya construction-linked activities ke liye 12 months tak moratorium ke saath.",
        ],
      },
    },
  },

  // ── NSFDC — Udyam Nidhi Yojana ────────────────────────────────────────
  {
    id: "udyam-nidhi",
    purpose: "business",
    amount: "Project up to Rs. 5L · up to 90% of cost",
    cat: ["SC"],
    maxIncome: 500000,
    sectors: null,
    keyTerms: { interest: "Up to 12% to beneficiary", moratorium: "Included in tenure", repayment: "Up to 6 years" },
    i18n: {
      en: {
        name: "Udyam Nidhi Yojana (UDY)",
        body: "NSFDC · routed via Cooperative Banks/Societies",
        desc: "An NSFDC scheme routed specifically through Cooperative Banks and Cooperative Societies rather than SCAs/RRBs. BPL beneficiaries additionally get a subsidy of Rs. 10,000 or 50% of unit cost, whichever is less.",
        tags: ["Via Cooperative Banks", "BPL subsidy available"],
        caution: "Only available through Cooperative Banks/Societies — check whether one operates in your area before choosing this over Suvidha.",
        documents: [
          "Caste certificate (SC)",
          "Income certificate",
          "BPL certificate (if applicable, for the additional subsidy)",
          "Aadhaar card",
          "Project cost estimate",
          "Cooperative Bank/Society account details",
        ],
        howToApply: [
          "Confirm general NSFDC eligibility and check that a Cooperative Bank or Society serves your area.",
          "Prepare your project cost estimate and standard documents.",
          "Apply through your local Cooperative Bank/Society, or via PM-SURAJ (pmsuraj.dosje.gov.in) selecting the Cooperative channel where available.",
          "On approval, quarterly or half-yearly instalments are disbursed within the 6-year tenure, inclusive of moratorium.",
        ],
      },
      hi: {
        name: "उद्यम निधि योजना (UDY)",
        body: "NSFDC · सहकारी बैंकों/समितियों के ज़रिए",
        desc: "एक NSFDC योजना जो खासतौर पर SCA/RRB के बजाय सहकारी बैंकों और सहकारी समितियों के ज़रिए दी जाती है। BPL लाभार्थियों को अतिरिक्त रूप से Rs. 10,000 या यूनिट लागत का 50%, जो भी कम हो, सब्सिडी मिलती है।",
        tags: ["सहकारी बैंकों के ज़रिए", "BPL सब्सिडी उपलब्ध"],
        caution: "यह केवल सहकारी बैंकों/समितियों के ज़रिए उपलब्ध है — Suvidha चुनने से पहले जांच लें कि आपके क्षेत्र में कोई काम करती है या नहीं।",
        documents: [
          "जाति प्रमाण पत्र (SC)",
          "आय प्रमाण पत्र",
          "BPL प्रमाण पत्र (यदि लागू हो, अतिरिक्त सब्सिडी के लिए)",
          "आधार कार्ड",
          "प्रोजेक्ट लागत अनुमान",
          "सहकारी बैंक/समिति खाता विवरण",
        ],
        howToApply: [
          "सामान्य NSFDC पात्रता की पुष्टि करें और जांचें कि आपके क्षेत्र में कोई सहकारी बैंक/समिति सेवा देती है।",
          "अपना प्रोजेक्ट लागत अनुमान और मानक दस्तावेज़ तैयार करें।",
          "अपने स्थानीय सहकारी बैंक/समिति के ज़रिए, या PM-SURAJ (pmsuraj.dosje.gov.in) पर सहकारी चैनल चुनकर आवेदन करें।",
          "मंज़ूरी मिलने पर, 6 साल की अवधि के भीतर, छूट अवधि सहित, त्रैमासिक या छमाही किश्तें दी जाती हैं।",
        ],
      },
      hinglish: {
        name: "Udyam Nidhi Yojana (UDY)",
        body: "NSFDC · Cooperative Banks/Societies ke through",
        desc: "Ek NSFDC scheme jo specially SCA/RRB ke bajaye Cooperative Banks aur Cooperative Societies ke through di jaati hai. BPL beneficiaries ko additionally Rs. 10,000 ya unit cost ka 50%, jo bhi kam ho, subsidy milti hai.",
        tags: ["Cooperative Banks ke through", "BPL subsidy available"],
        caution: "Ye sirf Cooperative Banks/Societies ke through available hai — Suvidha choose karne se pehle check karo ki aapke area mein koi operate karti hai.",
        documents: [
          "Caste certificate (SC)",
          "Income certificate",
          "BPL certificate (agar applicable ho, extra subsidy ke liye)",
          "Aadhaar card",
          "Project cost estimate",
          "Cooperative Bank/Society account details",
        ],
        howToApply: [
          "General NSFDC eligibility confirm karo aur check karo ki aapke area mein Cooperative Bank/Society serve karti hai.",
          "Apna project cost estimate aur standard documents taiyaar karo.",
          "Apne local Cooperative Bank/Society ke through, ya PM-SURAJ (pmsuraj.dosje.gov.in) pe Cooperative channel select karke apply karo.",
          "Approval ke baad, 6-saal ki tenure ke andar, moratorium included, quarterly ya half-yearly instalments disburse hote hain.",
        ],
      },
    },
  },

  // ── NSFDC — Mahila Samriddhi Yojana ───────────────────────────────────
  {
    id: "mahila-samriddhi",
    purpose: "business",
    amount: "Project up to Rs. 1.40L",
    cat: ["Woman"],
    maxIncome: 300000,
    sectors: null,
    keyTerms: { interest: "~4% to beneficiary", moratorium: "6 months", repayment: "Up to 3.5 years" },
    i18n: {
      en: {
        name: "Mahila Samriddhi Yojana (MSY)",
        body: "NSFDC · women-exclusive, aligned to Micro Credit slab",
        desc: "NSFDC's flagship exclusive scheme for women — open to women from low-income families across SC/ST/OBC categories, not SC-only. Ages 18–55, with a separate, lower income ceiling of Rs. 3,00,000 than the general Rs. 5,00,000 NSFDC norm.",
        tags: ["Women-only", "SC/ST/OBC eligible"],
        caution: "A good repayment record on an MSY loan improves eligibility for subsequent, larger NSFDC loans.",
        documents: [
          "Caste certificate (SC/ST/OBC as applicable)",
          "Age proof (18–55 years)",
          "Income certificate — family income under Rs. 3,00,000",
          "Aadhaar card",
          "Simple business proposal",
          "Bank passbook copy",
        ],
        howToApply: [
          "Confirm the MSY-specific income ceiling (Rs. 3L, lower than the general NSFDC norm) and age range (18–55).",
          "Prepare a simple business proposal — no formal detailed project report needed at this ticket size.",
          "Apply via PM-SURAJ (pmsuraj.dosje.gov.in) or your nearest SCA/RRB branch.",
          "On approval, funds are disbursed in quarterly instalments over up to 3.5 years, including a 6-month moratorium.",
        ],
      },
      hi: {
        name: "महिला समृद्धि योजना (MSY)",
        body: "NSFDC · केवल महिलाओं के लिए, माइक्रो क्रेडिट स्लैब के बराबर",
        desc: "महिलाओं के लिए NSFDC की प्रमुख विशेष योजना — SC/ST/OBC श्रेणियों की कम आय वाली महिलाओं के लिए खुली है, सिर्फ SC के लिए नहीं। आयु 18–55, सामान्य Rs. 5,00,000 NSFDC मानदंड से अलग, कम Rs. 3,00,000 की आय सीमा के साथ।",
        tags: ["केवल महिलाओं के लिए", "SC/ST/OBC पात्र"],
        caution: "MSY ऋण पर अच्छा चुकौती रिकॉर्ड बाद के बड़े NSFDC ऋणों के लिए पात्रता बेहतर करता है।",
        documents: [
          "जाति प्रमाण पत्र (SC/ST/OBC, जैसा लागू हो)",
          "आयु प्रमाण (18–55 वर्ष)",
          "आय प्रमाण पत्र — पारिवारिक आय Rs. 3,00,000 से कम",
          "आधार कार्ड",
          "सरल व्यवसाय प्रस्ताव",
          "बैंक पासबुक की प्रति",
        ],
        howToApply: [
          "MSY-विशिष्ट आय सीमा (Rs. 3L, सामान्य NSFDC मानदंड से कम) और आयु सीमा (18–55) की पुष्टि करें।",
          "एक सरल व्यवसाय प्रस्ताव तैयार करें — इस राशि के लिए औपचारिक विस्तृत प्रोजेक्ट रिपोर्ट की ज़रूरत नहीं।",
          "PM-SURAJ (pmsuraj.dosje.gov.in) या अपनी नज़दीकी SCA/RRB शाखा के ज़रिए आवेदन करें।",
          "मंज़ूरी मिलने पर, 3.5 साल तक, 6 महीने की छूट सहित, त्रैमासिक किश्तों में राशि दी जाती है।",
        ],
      },
      hinglish: {
        name: "Mahila Samriddhi Yojana (MSY)",
        body: "NSFDC · sirf women ke liye, Micro Credit slab ke barabar",
        desc: "Women ke liye NSFDC ki flagship exclusive scheme — SC/ST/OBC categories ki low-income women ke liye open hai, sirf SC ke liye nahi. Age 18–55, general Rs. 5,00,000 NSFDC norm se alag, kam Rs. 3,00,000 ki income ceiling ke saath.",
        tags: ["Sirf women ke liye", "SC/ST/OBC eligible"],
        caution: "MSY loan pe accha repayment record baad ke bade NSFDC loans ke liye eligibility better karta hai.",
        documents: [
          "Caste certificate (SC/ST/OBC, jo applicable ho)",
          "Age proof (18–55 saal)",
          "Income certificate — family income Rs. 3,00,000 se kam",
          "Aadhaar card",
          "Simple business proposal",
          "Bank passbook copy",
        ],
        howToApply: [
          "MSY-specific income ceiling (Rs. 3L, general NSFDC norm se kam) aur age range (18–55) confirm karo.",
          "Simple business proposal taiyaar karo — is amount ke liye formal detailed project report nahi chahiye.",
          "PM-SURAJ (pmsuraj.dosje.gov.in) ya apni nearest SCA/RRB branch se apply karo.",
          "Approval ke baad, 3.5 saal tak, 6-month moratorium included, quarterly instalments mein funds aate hain.",
        ],
      },
    },
  },

  // ── NSFDC — Educational Loan Scheme (education purpose) ───────────────
  {
    id: "educational-loan",
    purpose: "education",
    amount: "India: up to Rs. 20L · Abroad: up to Rs. 30L",
    cat: ["SC"],
    maxIncome: null,
    sectors: null,
    keyTerms: { interest: "Standard rate, 0.5% rebate for women", moratorium: "6 months post-course", repayment: "10–15 years" },
    i18n: {
      en: {
        name: "Educational Loan Scheme (ELS)",
        body: "NSFDC · full-time professional/technical courses",
        desc: "Covers up to 90% of course fee (capped at Rs. 20L in India / Rs. 30L abroad) for SC students admitted to recognized full-time professional or technical courses — Engineering, Medicine, Law, Management, CA/CS/ICWA, and more.",
        tags: ["India or abroad", "0.5% women's rebate"],
        caution: "Repayment period is 10 years for loans up to Rs. 7.5L, and 15 years for loans above that — moratorium starts 6 months after course completion or securing employment, whichever comes first.",
        documents: [
          "Caste certificate (SC)",
          "Admission letter from a recognized institution",
          "Course fee structure",
          "Aadhaar card",
          "Co-applicant/guardian details (if a minor)",
          "Passport-size photograph",
        ],
        howToApply: [
          "Confirm your course is on NSFDC's recognized list (most professional/technical degrees qualify).",
          "Gather your admission letter and course fee structure.",
          "Apply via PM-SURAJ (pmsuraj.dosje.gov.in) or your nearest SCA/RRB branch, with Aadhaar and DigiLocker-linked documents.",
          "On approval, disbursement typically follows the institution's fee schedule directly; repayment begins 6 months after course completion or employment.",
        ],
      },
      hi: {
        name: "शैक्षिक ऋण योजना (ELS)",
        body: "NSFDC · पूर्णकालिक व्यावसायिक/तकनीकी पाठ्यक्रम",
        desc: "मान्यता प्राप्त पूर्णकालिक व्यावसायिक या तकनीकी पाठ्यक्रमों (इंजीनियरिंग, मेडिसिन, लॉ, मैनेजमेंट, CA/CS/ICWA आदि) में प्रवेश पाने वाले SC छात्रों के लिए पाठ्यक्रम शुल्क का 90% तक (भारत में Rs. 20L / विदेश में Rs. 30L की सीमा) कवर करता है।",
        tags: ["भारत या विदेश", "महिलाओं को 0.5% छूट"],
        caution: "Rs. 7.5L तक के ऋण के लिए चुकौती अवधि 10 साल है, और उससे अधिक के लिए 15 साल — छूट अवधि पाठ्यक्रम पूरा होने या नौकरी मिलने के 6 महीने बाद शुरू होती है, जो भी पहले हो।",
        documents: [
          "जाति प्रमाण पत्र (SC)",
          "मान्यता प्राप्त संस्थान से प्रवेश पत्र",
          "पाठ्यक्रम शुल्क संरचना",
          "आधार कार्ड",
          "सह-आवेदक/अभिभावक विवरण (यदि नाबालिग हों)",
          "पासपोर्ट साइज़ फोटो",
        ],
        howToApply: [
          "पुष्टि करें कि आपका पाठ्यक्रम NSFDC की मान्यता प्राप्त सूची में है (अधिकतर व्यावसायिक/तकनीकी डिग्रियां योग्य हैं)।",
          "अपना प्रवेश पत्र और पाठ्यक्रम शुल्क संरचना इकट्ठा करें।",
          "PM-SURAJ (pmsuraj.dosje.gov.in) या अपनी नज़दीकी SCA/RRB शाखा में आधार और डिजिलॉकर से जुड़े दस्तावेज़ों के साथ आवेदन करें।",
          "मंज़ूरी मिलने पर, राशि आमतौर पर संस्थान के शुल्क कार्यक्रम के अनुसार सीधे दी जाती है; चुकौती पाठ्यक्रम पूरा होने या नौकरी मिलने के 6 महीने बाद शुरू होती है।",
        ],
      },
      hinglish: {
        name: "Educational Loan Scheme (ELS)",
        body: "NSFDC · full-time professional/technical courses",
        desc: "Recognized full-time professional ya technical courses (Engineering, Medicine, Law, Management, CA/CS/ICWA, aur more) mein admission paane wale SC students ke liye course fee ka 90% tak (India mein Rs. 20L / abroad mein Rs. 30L ki limit) cover karta hai.",
        tags: ["India ya abroad", "Women ke liye 0.5% rebate"],
        caution: "Rs. 7.5L tak ke loans ke liye repayment period 10 saal hai, aur usse zyada ke liye 15 saal — moratorium course complete hone ya job milne ke 6 mahine baad start hota hai, jo bhi pehle ho.",
        documents: [
          "Caste certificate (SC)",
          "Recognized institution se admission letter",
          "Course fee structure",
          "Aadhaar card",
          "Co-applicant/guardian details (agar minor ho)",
          "Passport-size photo",
        ],
        howToApply: [
          "Confirm karo ki aapka course NSFDC ki recognized list mein hai (zyadatar professional/technical degrees qualify karti hain).",
          "Apna admission letter aur course fee structure gather karo.",
          "PM-SURAJ (pmsuraj.dosje.gov.in) ya apni nearest SCA/RRB branch pe Aadhaar aur DigiLocker-linked documents ke saath apply karo.",
          "Approval ke baad, disbursement usually institution ke fee schedule ke hisaab se directly hota hai; repayment course complete hone ya job milne ke 6 mahine baad shuru hoti hai.",
        ],
      },
    },
  },

  // ── Stand-Up India (SIDBI/banks — not NSFDC) ──────────────────────────
  {
    id: "stand-up-india",
    purpose: "business",
    amount: "Rs. 10L – 1Cr composite loan · up to 75% of project cost",
    cat: ["SC", "ST", "Woman"],
    maxIncome: null,
    stageOnly: "first-time",
    sectors: null,
    keyTerms: { interest: "Bank's standard rate", moratorium: "Bank-determined", repayment: "As per composite loan terms" },
    i18n: {
      en: {
        name: "Stand-Up India",
        body: "SIDBI · scheduled commercial banks (not routed via NSFDC)",
        desc: "A composite loan (term loan + working capital) for a first-time, greenfield business in manufacturing, services, trading, or agri-allied sectors — up to 75% of project cost. Runs independently of NSFDC, through scheduled commercial banks directly.",
        tags: ["Greenfield only", "Composite loan"],
        caution: "If applying as a company or partnership rather than an individual, the SC/ST/woman applicant must hold at least 51% shareholding or controlling stake. No income cap, but the bank checks your default history instead.",
        documents: [
          "Caste certificate (SC/ST) or proof of woman entrepreneur status",
          "Aadhaar and PAN card",
          "Business registration / incorporation proof",
          "Detailed project report",
          "Address proof of business premises",
          "Proof of 51%+ ownership (for non-individual enterprises)",
        ],
        howToApply: [
          "Register on the Stand-Up India portal (standupmitra.in) with your business idea — this is a separate portal from PM-SURAJ.",
          "Select a nearby bank branch — the portal auto-suggests options.",
          "Submit your project report and documents online or at the branch.",
          "Attend a handholding session if scheduled, then the bank processes and disburses the composite loan.",
        ],
      },
      hi: {
        name: "स्टैंड-अप इंडिया",
        body: "सिडबी · अनुसूचित वाणिज्यिक बैंक (NSFDC के ज़रिए नहीं)",
        desc: "विनिर्माण, सेवा, व्यापार, या कृषि-संबद्ध क्षेत्रों में पहली बार शुरू किए जा रहे नए व्यवसाय के लिए संयुक्त ऋण (टर्म लोन + कार्यशील पूंजी) — प्रोजेक्ट लागत का 75% तक। यह NSFDC से स्वतंत्र रूप से, सीधे अनुसूचित वाणिज्यिक बैंकों के ज़रिए चलता है।",
        tags: ["केवल नया व्यवसाय", "संयुक्त ऋण"],
        caution: "यदि व्यक्तिगत रूप से नहीं बल्कि कंपनी या साझेदारी के रूप में आवेदन कर रहे हैं, तो SC/ST/महिला आवेदक के पास कम से कम 51% शेयरधारण या नियंत्रण होना चाहिए। कोई आय सीमा नहीं, लेकिन बैंक आपका डिफॉल्ट इतिहास जांचता है।",
        documents: [
          "जाति प्रमाण पत्र (SC/ST) या महिला उद्यमी होने का प्रमाण",
          "आधार और पैन कार्ड",
          "व्यवसाय पंजीकरण / निगमन प्रमाण",
          "विस्तृत प्रोजेक्ट रिपोर्ट",
          "व्यवसाय परिसर का पता प्रमाण",
          "51%+ स्वामित्व का प्रमाण (गैर-व्यक्तिगत उद्यमों के लिए)",
        ],
        howToApply: [
          "Stand-Up India पोर्टल (standupmitra.in) पर अपने व्यवसाय के विचार के साथ पंजीकरण करें — यह PM-SURAJ से अलग पोर्टल है।",
          "नज़दीकी बैंक शाखा चुनें — पोर्टल विकल्प खुद सुझाता है।",
          "प्रोजेक्ट रिपोर्ट और दस्तावेज़ ऑनलाइन या शाखा में जमा करें।",
          "यदि हैंडहोल्डिंग सत्र निर्धारित हो तो उसमें भाग लें, फिर बैंक संयुक्त ऋण को स्वीकृत और वितरित करता है।",
        ],
      },
      hinglish: {
        name: "Stand-Up India",
        body: "SIDBI · scheduled commercial banks (NSFDC ke through nahi)",
        desc: "Manufacturing, services, trading, ya agri-allied sectors mein first-time, greenfield business ke liye composite loan (term loan + working capital) — project cost ka 75% tak. Ye NSFDC se independently, directly scheduled commercial banks ke through chalta hai.",
        tags: ["Sirf greenfield", "Composite loan"],
        caution: "Agar individually nahi balki company ya partnership ke roop mein apply kar rahe ho, to SC/ST/woman applicant ke paas kam se kam 51% shareholding ya controlling stake hona chahiye. Koi income cap nahi, lekin bank aapka default history check karta hai.",
        documents: [
          "Caste certificate (SC/ST) ya woman entrepreneur proof",
          "Aadhaar aur PAN card",
          "Business registration / incorporation proof",
          "Detailed project report",
          "Business address proof",
          "51%+ ownership proof (non-individual enterprises ke liye)",
        ],
        howToApply: [
          "Stand-Up India portal (standupmitra.in) pe apne business idea ke saath register karo — ye PM-SURAJ se alag portal hai.",
          "Nearby bank branch select karo — portal khud suggest karta hai.",
          "Project report aur documents online ya branch mein submit karo.",
          "Handholding session ho to attend karo, phir bank composite loan process aur disburse karta hai.",
        ],
      },
    },
  },

  // ── PM SVANidhi ─────────────────────────────────────────────────────
  {
    id: "pm-svanidhi",
    purpose: "business",
    amount: "Tranche 1: Rs. 10,000 → Tranche 2: Rs. 20,000 → Tranche 3: Rs. 50,000",
    cat: ["Vendor"],
    maxIncome: null,
    sectors: null,
    keyTerms: { interest: "Collateral-free", moratorium: "None", repayment: "7% interest subsidy on timely repayment" },
    i18n: {
      en: {
        name: "PM SVANidhi",
        body: "Ministry of Housing & Urban Affairs",
        desc: "A collateral-free, tiered micro-loan for street vendors active on or before 24 March 2020 (or later notified cohorts), disbursed in three increasing tranches — Rs. 10,000, then Rs. 20,000, then Rs. 50,000 — with a 7% interest subsidy on timely repayment.",
        tags: ["Collateral-free", "Interest subsidy"],
        caution: "Requires a Certificate of Vending or Letter of Recommendation from your Urban Local Body (ULB). If you're a more recent vendor, check whether your cohort has been notified yet.",
        documents: [
          "Certificate of Vending / Letter of Recommendation from ULB",
          "Aadhaar card",
          "Voter ID or other address proof",
          "Bank account details",
        ],
        howToApply: [
          "Apply via the PM SVANidhi portal (pmsvanidhi.mohua.gov.in) or the PM SVANidhi mobile app.",
          "If you don't have a Certificate of Vending, you can apply for one in the same flow.",
          "Choose a lending institution (bank / NBFC / MFI) from the list shown.",
          "On approval, the first tranche (Rs. 10,000) is disbursed — repay on time to unlock the next, larger tranche.",
        ],
      },
      hi: {
        name: "पीएम स्वनिधि",
        body: "आवास एवं शहरी कार्य मंत्रालय",
        desc: "24 मार्च 2020 को या उससे पहले सक्रिय स्ट्रीट वेंडरों (या बाद में अधिसूचित समूहों) के लिए बिना गारंटी वाला माइक्रो-लोन, तीन बढ़ती किश्तों में दिया जाता है — Rs. 10,000, फिर Rs. 20,000, फिर Rs. 50,000 — समय पर चुकौती करने पर 7% ब्याज सब्सिडी के साथ।",
        tags: ["बिना गारंटी", "ब्याज सब्सिडी"],
        caution: "आपके शहरी स्थानीय निकाय (ULB) से वेंडिंग प्रमाण पत्र या सिफारिश पत्र चाहिए। यदि आप हाल के वेंडर हैं, तो जांच लें कि आपका समूह अधिसूचित हुआ है या नहीं।",
        documents: [
          "ULB से वेंडिंग प्रमाण पत्र / सिफारिश पत्र",
          "आधार कार्ड",
          "वोटर आईडी या अन्य पता प्रमाण",
          "बैंक खाता विवरण",
        ],
        howToApply: [
          "PM SVANidhi पोर्टल (pmsvanidhi.mohua.gov.in) या PM SVANidhi मोबाइल ऐप के ज़रिए आवेदन करें।",
          "यदि आपके पास वेंडिंग प्रमाण पत्र नहीं है, तो आप उसी प्रक्रिया में इसके लिए आवेदन कर सकते हैं।",
          "दिखाई गई सूची में से एक ऋणदाता संस्था (बैंक / NBFC / MFI) चुनें।",
          "मंज़ूरी मिलने पर पहली किश्त (₹10,000) दी जाती है — समय पर चुकौती करने पर अगली, बड़ी किश्त मिलती है।",
        ],
      },
      hinglish: {
        name: "PM SVANidhi",
        body: "Ministry of Housing & Urban Affairs",
        desc: "24 March 2020 ko ya usse pehle active street vendors (ya baad mein notified cohorts) ke liye collateral-free micro-loan, teen badhti hui tranches mein diya jaata hai — Rs. 10,000, phir Rs. 20,000, phir Rs. 50,000 — time pe repayment karne pe 7% interest subsidy ke saath.",
        tags: ["Collateral-free", "Interest subsidy"],
        caution: "Apne Urban Local Body (ULB) se Certificate of Vending ya Letter of Recommendation chahiye. Agar recent vendor ho, to check karo ki aapka cohort notify hua hai ya nahi.",
        documents: [
          "ULB se Certificate of Vending / Letter of Recommendation",
          "Aadhaar card",
          "Voter ID ya doosra address proof",
          "Bank account details",
        ],
        howToApply: [
          "PM SVANidhi portal (pmsvanidhi.mohua.gov.in) ya PM SVANidhi mobile app se apply karo.",
          "Agar Certificate of Vending nahi hai, to usi flow mein uske liye bhi apply kar sakte ho.",
          "List mein se ek lending institution (bank / NBFC / MFI) choose karo.",
          "Approval ke baad pehli tranche (Rs. 10,000) milti hai — time pe repay karo to agli, badi tranche unlock hoti hai.",
        ],
      },
    },
  },

  // ── MSME SC/ST Special Entrepreneurship Support (State) ───────────────
  {
    id: "msme-sc-st-support",
    purpose: "business",
    amount: "Varies by state — capital + interest subsidy",
    cat: ["SC", "ST"],
    maxIncome: null,
    sectors: null,
    keyTerms: { interest: "State-determined", moratorium: "State-determined", repayment: "Time-bound, varies by state" },
    i18n: {
      en: {
        name: "MSME SC/ST Special Entrepreneurship Support",
        body: "State MSME Department (varies by state)",
        desc: "A state-administered capital investment and interest subsidy for SC/ST-owned MSMEs holding at least 51% ownership, in manufacturing or service sectors, typically applied for within one year of commercial production.",
        tags: ["State-administered", "51%+ ownership"],
        caution: "Terms vary by state — confirm current subsidy amounts and the application window with your specific State MSME Department.",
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
        body: "राज्य MSME विभाग (राज्य के अनुसार भिन्न)",
        desc: "कम से कम 51% स्वामित्व वाले, विनिर्माण या सेवा क्षेत्र के SC/ST-स्वामित्व वाले MSME के लिए राज्य-प्रशासित पूंजी निवेश और ब्याज सब्सिडी, आमतौर पर वाणिज्यिक उत्पादन शुरू होने के एक साल के भीतर आवेदन किया जाता है।",
        tags: ["राज्य द्वारा संचालित", "51%+ स्वामित्व"],
        caution: "शर्तें राज्य के अनुसार भिन्न होती हैं — वर्तमान सब्सिडी राशि और आवेदन अवधि की पुष्टि अपने राज्य MSME विभाग से करें।",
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
        body: "State MSME Department (state ke hisaab se alag)",
        desc: "Kam se kam 51% ownership rakhne wale, manufacturing ya service sector ke SC/ST-owned MSMEs ke liye state-administered capital investment aur interest subsidy, usually commercial production shuru hone ke ek saal ke andar apply kiya jaata hai.",
        tags: ["State-administered", "51%+ ownership"],
        caution: "Terms state ke hisaab se alag hote hain — current subsidy amounts aur application window apne State MSME Department se confirm karo.",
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
    fallback: "This is the closest scheme available given your profile — check the caution note for exact fit.",
    matchedBecause: (reasons) => `Matched because it's ${reasons.join(", ")}.`,
  },
  hi: {
    openTo: (label) => `${label} आवेदकों के लिए खुला है`,
    incomeOk: (income, max) =>
      `आपकी बताई गई आय (₹${income.toLocaleString("en-IN")}) इसकी ₹${max.toLocaleString("en-IN")} सीमा के भीतर है`,
    noIncomeCap: "इसकी कोई आय सीमा नहीं है",
    stageMatch: (stage) => `आपके व्यवसाय की अवस्था (${stage}) से मेल खाता है`,
    sectorMatch: (sector) => `खासतौर पर ${sector} व्यवसायों का समर्थन करता है`,
    fallback: "आपकी प्रोफ़ाइल के अनुसार यह सबसे नज़दीकी योजना है — सटीक जानकारी के लिए सावधानी नोट देखें।",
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
    fallback: "Aapki profile ke hisaab se ye sabse closest scheme hai — exact fit ke liye caution note dekho.",
    matchedBecause: (reasons) => `Match hua kyunki ye ${reasons.join(", ")}.`,
  },
};

// Human-readable copy explaining *why* a scheme was matched, referencing
// the exact profile fields the user filled in — in the active language.
export function whyMatch(scheme, profile, lang = "en") {
  const { category, income, stage, sector } = profile;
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

  if (reasons.length === 0) {
    return tpl.fallback;
  }

  return tpl.matchedBecause(reasons);
}

export function matchSchemes({ purpose, category, income, stage, sector }) {
  // Purpose is the first, hardest gate — Business and Education draw from
  // entirely disjoint scheme sets (only ELS is education-purpose today).
  let matches = allSchemes.filter((s) => (purpose ? s.purpose === purpose : true));

  matches = matches.filter((s) => (category ? s.cat.includes(category) : true));

  matches = matches.filter((s) => (s.maxIncome ? income <= s.maxIncome : true));

  if (stage) {
    matches = matches.filter((s) => (s.stageOnly ? s.stageOnly === stage : true));
  }

  // Sector-specific schemes only surface if the sector matches; sector-agnostic
  // schemes (sectors: null) always pass through. None of the current sourced
  // schemes are sector-gated, so this is a no-op today but kept for when
  // sector-specific schemes are added to the catalogue.
  if (sector) {
    matches = matches.filter((s) => (s.sectors ? s.sectors.includes(sector) : true));
  }

  if (matches.length === 0) {
    const fallbackId = purpose === "education" ? "educational-loan" : "stand-up-india";
    matches = [allSchemes.find((s) => s.id === fallbackId)];
  }

  return matches;
}