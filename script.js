(function () {
  'use strict';

  var WA_INTL = '8801819183210';
  var currentLang = localStorage.getItem('hscc_lang') || 'bn';

  var TEXT = {
    bn: {
      demoLabel: 'ডেমো ওয়েবসাইট — ক্লায়েন্ট প্রিভিউ',
      brandName: 'হেলথ সাপোর্ট কল সেন্টার',
      brandRole: '২৪/৭ জরুরি স্বাস্থ্য ও ডক্টরস কর্ণার • নারায়ণগঞ্জ',
      navServices: 'সেবাসমূহ',
      navDoctor: 'ডক্টরস কর্ণার',
      navFleet: 'অ্যাম্বুলেন্স ও কার্ড',
      navBooking: 'WhatsApp নক',
      navFaq: 'জিজ্ঞাসা',
      langSwitch: 'English',
      headerCta: 'জরুরি নক',
      pill247: '২৪/৭ ইমারজেন্সী সার্ভিস • আলীরটেক ও খানপুর, নারায়ণগঞ্জ',
      heroTitle: 'দ্রুত ও ঝামেলাবিহীন স্বাস্থ্যসেবা ও ডক্টরস কর্ণার',
      heroLead: 'অভিজ্ঞ বিশেষজ্ঞ ডাক্তার সিরিয়াল, আইসিইউ বেড, সাশ্রয়ী হাসপাতাল সহযোগিতা ও ২৪ ঘণ্টার অ্যাম্বুলেন্স — এক কল বা WhatsApp নকে।',
      priorityTitle: 'বিশেষ সুবিধা: ১ থেকে ৫-এর মধ্যে প্রায়োরিটি সিরিয়াল!',
      priorityDesc: 'সকাল ৭টায় সিরিয়াল দিয়ে যেখানে ৩০/৪০ নম্বর সিরিয়াল পাওয়া যায় — আমাদের প্রতিষ্ঠানে দুপুর ১২টা কিংবা চেম্বারে ডাক্তার বসার পরও পাবেন ১ থেকে ৫-এর মধ্যে সিরিয়াল।',
      btnWaHero: 'WhatsApp-এ নক দিন (০১৮১৯-১৮৩২১০)',
      btnCallHot: 'হটলাইন: ০৯৬৯৬-৭৭২৪২৬',
      btnDoctors: 'ডক্টরস কর্ণার দেখুন',
      heroNote: 'অতিরিক্ত হটলাইন: ০১৯১৩-৮৬২৪২৬ • মার্কেটিং অফিসার (মেহেরাব হোসেন পলাশ): ০১৮৫০-৯১২৩১১',
      svcKicker: 'আমাদের সেবাসমূহ',
      svcTitle: '৪টি প্রধান জরুরি ও চিকিৎসা সহযোগিতা',
      svcSub: 'নারায়ণগঞ্জ সদর ও ঢাকায় দ্রুত সমন্বিত স্বাস্থ্যসেবা প্রদানের নির্ভরযোগ্য মাধ্যম।',
      c1t: 'দ্রুত ও ঝামেলাবিহীন ডক্টরস কর্ণার',
      c1d: 'সকাল-দুপুর কিংবা ডাক্তার বসার পরও ঝামেলা ছাড়া ১–৫ নম্বরের মধ্যে দ্রুত বিশেষজ্ঞ ডাক্তারের সিরিয়াল সুবিধা।',
      c2t: 'দ্রুত ICU, NICU, CCU, HDU ও PICU ব্যবস্থা',
      c2d: 'সংকটাপন্ন রোগী ও নবজাতকের জন্য দ্রুততম সময়ে আইসিইউ, এনআইসিইউ, সিসিইউ বা পিআইসিইউ বেড সমন্বয়।',
      c3t: 'স্বল্প খরচে ও সহজে হাসপাতালের চিকিৎসা সহযোগিতা',
      c3d: 'সাশ্রয়ী খরচে এবং অযথা হয়রানি ছাড়া নির্ধারিত হাসপাতালে ভর্তি ও চিকিৎসা প্রক্রিয়ায় সার্বিক সহায়তা।',
      c4t: '২৪ ঘণ্টার ইমারজেন্সী অ্যাম্বুলেন্স ও গাড়ি সেবা',
      c4d: 'জরুরি রোগী পরিবহন অ্যাম্বুলেন্স এবং এয়ারপোর্ট পিক-ড্রপ ও অনুষ্ঠানের জন্য সাপোর্ট রেন্ট-এ-কার সার্ভিস।',
      docKicker: 'স্পেশালিস্ট প্যানেল',
      docHeading: 'বিশেষজ্ঞ চিকিৎসক (ডক্টরস কর্ণার)',
      docBadge: 'চর্ম, এলার্জি, যৌন (সেক্স) ও ডায়াবেটিস রোগ বিশেষজ্ঞ',
      docName: 'ডাঃ মাসরুন মোস্তফা চৌধুরী',
      docDeg: 'MBBS (BMC), DDV (BSMMU), CCD (BIRDEM)',
      docPosts: 'সহকারী অধ্যাপক, আদ-দ্বীন হাসপাতাল, ঢাকা • SMO, কবির ন্যাশনাল স্কিন সেন্টার • মেডিকেল কনসালটেন্ট, ফার্স্ট সিকিউরিটি ইসলামী ব্যাংক',
      docBmdc: 'BMDC রেজিঃ নং: এ-৭২৮৯২',
      tabSkin: 'চর্মরোগ',
      tabChild: 'শিশু চর্ম ও চুলের চিকিৎসা',
      tabSex: 'যৌন (সেক্স) রোগ',
      fleetKicker: 'অ্যাম্বুলেন্স ও সদস্য সুবিধা',
      fleetTitle: 'সাপোর্ট রেন্ট এ কার এন্ড এ্যাম্বুলেন্স সার্ভিস ও ফ্যামিলি কার্ড',
      fleetH3: 'সাপোর্ট রেন্ট এ কার এন্ড এ্যাম্বুলেন্স সার্ভিস',
      fleetDesc: 'খানপুর, নারায়ণগঞ্জ সদর — জরুরি অ্যাম্বুলেন্সের পাশাপাশি বিদেশগামী যাত্রীদের এয়ারপোর্ট নেওয়া-আনা ও বিভিন্ন অনুষ্ঠানের জন্য গাড়ি ভাড়া দেওয়া হয়।',
      cardTitle: 'ফ্যামিলি হেলথ সাপোর্ট কার্ড সুবিধা',
      cardValidity: 'মেয়াদ কাল: জানুয়ারী ২০২৩ – ডিসেম্বর ২০২৭ • পরিবারের সবাই সুবিধা নিতে পারবে',
      bookKicker: 'সরাসরি WhatsApp মেসেজ',
      bookTitle: 'অনলাইনে নক দিলেই আপনার মেসেজ সরাসরি আমাদের WhatsApp-এ পৌঁছাবে',
      bookSub: 'কোনো অপেক্ষা ছাড়া প্রয়োজনীয় সেবার ধরন বেছে তথ্য পাঠান — সাথে সাথে ০১৮১৯-১৮৩২১০ নম্বরে আপনার অনুরোধ পৌঁছে যাবে।',
      lblService: 'কোন সেবা প্রয়োজন? *',
      optDoc: 'ডক্টরস কর্ণার (১–৫ সিরিয়াল সুবিধা)',
      optIcu: 'জরুরি ICU / NICU / CCU / HDU / PICU বেড',
      optAmb: '২৪/৭ ইমারজেন্সী অ্যাম্বুলেন্স / রেন্ট-এ-কার',
      optHosp: 'স্বল্প খরচে হাসপাতাল ভর্তি ও চিকিৎসা সহযোগিতা',
      optCard: 'ফ্যামিলি হেলথ কার্ড সদস্যপদ',
      lblName: 'রোগী / যোগাযোগকারীর নাম *',
      lblPhone: 'মোবাইল নম্বর *',
      lblArea: 'এলাকা / হাসপাতাল (যদি থাকে)',
      lblMsg: 'বিস্তারিত বিবরণ',
      btnSubmitWa: 'WhatsApp-এ SMS / মেসেজ পাঠান (০১৮১৯-১৮৩২১০)',
      officeTitle: 'অফিস ও শাখা ঠিকানা',
      faqTitle: 'সাধারণ প্রশ্ন ও উত্তর',
      faq1q: '১–৫ নম্বরের মধ্যে সিরিয়াল কীভাবে পাওয়া যায়?',
      faq1a: 'অন্য জায়গায় সকাল ৭টায় সিরিয়াল দিয়েও ৩০/৪০ নম্বর সিরিয়াল পড়তে পারে, কিন্তু হেলথ সাপোর্ট কল সেন্টারের মাধ্যমে দুপুর ১২টা বা ডাক্তার বসার পর যোগাযোগ করলেও ১ থেকে ৫-এর মধ্যে অগ্রাধিকার সিরিয়াল ব্যবস্থা করে দেওয়া হয়।',
      faq2q: 'অনলাইনে ফরম পাঠালে মেসেজ কোথায় যাবে?',
      faq2a: 'ফরম পূরণ করে পাঠালেই আপনার তথ্য সরাসরি ০১৮১৯-১৮৩২১০ হোয়াটসঅ্যাপ নম্বরে SMS/মেসেজ আকারে চলে আসবে।',
      faq3q: 'কোন কোন আইসিইউ এবং অ্যাম্বুলেন্স সেবা পাওয়া যায়?',
      faq3a: 'দ্রুত ICU, NICU, CCU, HDU, PICU বেড সমন্বয় এবং খানপুর শাখা থেকে ২৪/৭ ইমারজেন্সী অ্যাম্বুলেন্স ও এয়ারপোর্ট রেন্ট-এ-কার সার্ভিস পাওয়া যায়।',
      faq4q: 'ফ্যামিলি কার্ড দিয়ে কারা সুবিধা নিতে পারবেন?',
      faq4a: 'আমাদের সদস্যপদ কার্ডটি ব্যবহার করে পরিবারের সকল সদস্য বিশেষজ্ঞ ডাক্তার, হাসপাতাল সহায়তা ও জরুরি সেবায় সুবিধা নিতে পারবেন।',
      ftrNotice: 'হেলথ সাপোর্ট কল সেন্টার — একটি সেবামূলক প্রতিষ্ঠান। ২৪/৭ জরুরি প্রয়োজনে ০৯৬৯৬-৭৭২৪২৬ বা ০১৮১৯-১৮৩২১০ নম্বরে যোগাযোগ করুন।',
      ftrCredit: 'ডিজাইন ও ডেভলপড বাই',
      stickyCall: 'হটলাইন কল',
      stickyWa: 'WhatsApp নক'
    },
    en: {
      demoLabel: 'Demo Website — Client Preview',
      brandName: 'Health Support Call Center',
      brandRole: '24/7 Emergency Services & Doctor’s Corner • Narayanganj',
      navServices: 'Services',
      navDoctor: 'Doctor’s Corner',
      navFleet: 'Ambulance & Card',
      navBooking: 'WhatsApp Desk',
      navFaq: 'FAQ',
      langSwitch: 'বাংলা',
      headerCta: 'Quick Request',
      pill247: '24/7 Emergency Services • Alirtek & Khanpur, Narayanganj',
      heroTitle: 'Fast, Hassle-Free Healthcare & Priority Doctor’s Corner',
      heroLead: 'Priority specialist serials, emergency ICU/NICU coordination, affordable hospital admission help, and 24/7 ambulance in one call or WhatsApp message.',
      priorityTitle: 'Key Advantage: Serial Between 1 and 5!',
      priorityDesc: 'While regular queues give serial 30–40 even after booking at 7 AM, our center arranges priority serials between 1 and 5 even at 12 PM or after the doctor starts clinic.',
      btnWaHero: 'Message on WhatsApp (01819-183210)',
      btnCallHot: 'Hotline: 09696-772426',
      btnDoctors: 'View Doctor’s Corner',
      heroNote: 'Extra Hotline: 01913-862426 • Marketing Officer (Mehrab Hossain Palash): 01850-912311',
      svcKicker: 'Core Services',
      svcTitle: '4 Pillars of Rapid Health Support',
      svcSub: 'Dependable coordination for urgent critical beds, doctors, hospital stays, and transport.',
      c1t: 'Fast & Hassle-Free Doctor’s Corner',
      c1d: 'Guaranteed priority serial numbers (1–5) without early-morning waiting hassle.',
      c2t: 'Rapid ICU, NICU, CCU, HDU & PICU Support',
      c2d: 'Immediate bed coordination for critical patients and newborns.',
      c3t: 'Low-Cost & Easy Hospital Treatment Assistance',
      c3d: 'Guided hospital admission and care support at reasonable costs.',
      c4t: '24/7 Emergency Ambulance & Rent-A-Car Service',
      c4d: 'Emergency patient ambulance plus HiAce airport transfers & event car rentals from Khanpur.',
      docKicker: 'Specialist Panel',
      docHeading: 'Specialist Physician (Doctor’s Corner)',
      docBadge: 'Skin, Allergy, Sexual Health & Diabetes Specialist',
      docName: 'Dr. Masrun Mostafa Chowdhury',
      docDeg: 'MBBS (BMC), DDV (BSMMU), CCD (BIRDEM)',
      docPosts: 'Assistant Professor, Ad-din Hospital Dhaka • SMO, Kabir National Skin Center • Medical Consultant, First Security Islami Bank',
      docBmdc: 'BMDC Reg No: A-72892',
      tabSkin: 'Skin Conditions',
      tabChild: 'Pediatric Skin & Hair',
      tabSex: 'Sexual Health',
      fleetKicker: 'Transport & Membership',
      fleetTitle: 'Support Rent-A-Car & Ambulance + Family Card',
      fleetH3: 'Support Rent-A-Car & Ambulance Service',
      fleetDesc: 'Khanpur, Narayanganj Sadar — 24/7 emergency ambulance along with comfortable airport pick-drop & event vehicle rentals.',
      cardTitle: 'Family Health Card Benefits',
      cardValidity: 'Validity: Jan 2023 – Dec 2027 • Usable by all family members',
      bookKicker: 'Instant WhatsApp Desk',
      bookTitle: 'Send Online Inquiry Directly to Our WhatsApp Number',
      bookSub: 'Select the service you need and submit — your message opens straight to 01819-183210 on WhatsApp.',
      lblService: 'Service Needed *',
      optDoc: 'Doctor’s Corner (Serial 1–5 Advantage)',
      optIcu: 'Urgent ICU / NICU / CCU / HDU / PICU Bed',
      optAmb: '24/7 Emergency Ambulance / Rent-A-Car',
      optHosp: 'Affordable Hospital Treatment Assistance',
      optCard: 'Family Health Card Membership',
      lblName: 'Patient / Caller Name *',
      lblPhone: 'Mobile Number *',
      lblArea: 'Area / Preferred Hospital',
      lblMsg: 'Brief Details',
      btnSubmitWa: 'Send Request to WhatsApp (01819-183210)',
      officeTitle: 'Offices & Locations',
      faqTitle: 'Frequently Asked Questions',
      faq1q: 'How does the 1–5 priority serial work?',
      faq1a: 'Instead of waiting with serial 30–40 after early morning lines, our Doctor’s Corner desk arranges priority serials between 1 and 5 even around 12 PM or clinic start time.',
      faq2q: 'Where do online booking messages go?',
      faq2a: 'Submitting the form opens WhatsApp directly with your formatted request addressed to 01819-183210.',
      faq3q: 'What critical care and transport services are covered?',
      faq3a: 'Fast ICU, NICU, CCU, HDU & PICU coordination plus 24/7 emergency ambulance and HiAce car rentals from Khanpur, Narayanganj.',
      faq4q: 'Who can use the membership card?',
      faq4a: 'All members of your family can avail priority support using one Family Health Support card.',
      ftrNotice: 'Health Support Call Center — A service-oriented institution. Contact 09696-772426 or 01819-183210 24/7.',
      ftrCredit: 'Design & Developed by',
      stickyCall: 'Call Hotline',
      stickyWa: 'WhatsApp Desk'
    }
  };

  function applyLanguage() {
    document.documentElement.lang = currentLang;
    var t = TEXT[currentLang];
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (t[k] !== undefined) el.textContent = t[k];
    });
  }

  function init() {
    var menuBtn = document.getElementById('menu-toggle');
    var mobNav = document.getElementById('mobile-nav');
    if (menuBtn && mobNav) {
      menuBtn.addEventListener('click', function () {
        var open = mobNav.hidden;
        mobNav.hidden = !open;
        menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      mobNav.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () { mobNav.hidden = true; menuBtn.setAttribute('aria-expanded', 'false'); });
      });
    }

    document.getElementById('lang-toggle')?.addEventListener('click', function () {
      currentLang = currentLang === 'bn' ? 'en' : 'bn';
      localStorage.setItem('hscc_lang', currentLang);
      applyLanguage();
    });

    // Doctor service tabs (Skin / Child & Hair / Sexual Health)
    document.querySelectorAll('.doc-tab-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var tab = btn.getAttribute('data-doc-tab');
        document.querySelectorAll('.doc-tab-btn').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        document.querySelectorAll('.doc-chips').forEach(function (box) {
          box.hidden = box.getAttribute('data-doc-panel') !== tab;
        });
      });
    });

    // Smooth scroll-reveal choreography
    var revealEls = document.querySelectorAll('[data-reveal]');
    if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.06, rootMargin: '0px 0px -24px 0px' });
      revealEls.forEach(function (el) { io.observe(el); });
    } else {
      revealEls.forEach(function (el) { el.classList.add('is-visible'); });
    }

    var form = document.getElementById('serial-form');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var err = document.getElementById('form-error');
        var info = document.getElementById('form-info');
        err.hidden = true;
        info.hidden = true;

        var svc = document.getElementById('f-service').value || '';
        var name = (document.getElementById('f-name').value || '').trim();
        var phone = (document.getElementById('f-phone').value || '').trim();
        var area = (document.getElementById('f-area').value || '').trim();
        var msgTxt = (document.getElementById('f-msg').value || '').trim();
        var isEn = currentLang === 'en';

        if (name.length < 2 || phone.replace(/\D+/g, '').length < 10) {
          err.textContent = isEn ? 'Please enter name and a valid mobile number.' : 'অনুগ্রহ করে নাম এবং সঠিক মোবাইল নম্বর দিন।';
          err.hidden = false;
          return;
        }

        var waBody = isEn
          ? 'Health Support Call Center Inquiry:\nService: ' + svc + '\nName: ' + name + '\nPhone: ' + phone + (area ? '\nArea/Hospital: ' + area : '') + (msgTxt ? '\nDetails: ' + msgTxt : '')
          : 'আসসালামু আলাইকুম, হেলথ সাপোর্ট কল সেন্টার থেকে সেবা নিতে চাই।\nসেবা: ' + svc + '\nনাম: ' + name + '\nমোবাইল: ' + phone + (area ? '\nএলাকা / হাসপাতাল: ' + area : '') + (msgTxt ? '\nবিবরণ: ' + msgTxt : '');

        var waUrl = 'https://wa.me/' + WA_INTL + '?text=' + encodeURIComponent(waBody);
        info.textContent = isEn ? 'Opening WhatsApp (01819-183210)...' : '০১৮১৯-১৮৩২১০ হোয়াটসঅ্যাপ নম্বরে SMS/মেসেজ পাঠাতে WhatsApp খোলা হচ্ছে...';
        info.hidden = false;
        window.open(waUrl, '_blank', 'noopener,noreferrer');
      });
    }

    applyLanguage();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
