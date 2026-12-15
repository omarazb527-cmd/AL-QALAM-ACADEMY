/* js/smart-board.js — AL QALAM ACADEMY (Auto-Firebase Connected) */
(function (global) {
  'use strict';

  var W = 1280, H = 720;
  var LETTERS = [
    ['أ','ألف','أَسَد 🦁'],['ب','باء','بَطَّة 🦆'],['ت','تاء','تُفَّاحَة 🍎'],['ث','ثاء','ثَعْلَب 🦊'],
    ['ج','جيم','جَمَل 🐪'],['ح','حاء','حِصَان 🐴'],['خ','خاء','خَرُوف 🐑'],['د','دال','دَجَاجَة 🐔'],
    ['ذ','ذال','ذُرَة 🌽'],['ر','راء','رُمَّان 🔴'],['ز','زاي','زَرَافَة 🦒'],['س','سين','سَمَكَة 🐟'],
    ['ش','شين','شَمْس ☀️'],['ص','صاد','صَارُوخ 🚀'],['ض','ضاد','ضِفْدَع 🐸'],['ط','طاء','طَائِرَة ✈️'],
    ['ظ','ظاء','ظَرْف ✉️'],['ع','عين','عِنَب 🍇'],['غ','غين','غَيْمَة ☁️'],['ف','فاء','فِيل 🐘'],
    ['ق','قاف','قَمَر 🌙'],['ك','كاف','كِتَاب 📖'],['ل','لام','لَيْمُون 🍋'],['م','ميم','مَوْز 🍌'],
    ['ن','نون','نَحْلَة 🐝'],['ه','هاء','هِلَال 🌙'],['و','واو','وَرْدَة 🌹'],['ي','ياء','يَد ✋']
  ];

  var READING_LEVELS = {
    1: {
      label: 'المستوى 1 — بسيط جداً',
      desc: 'جمل قصيرة جداً بحروف وكلمات تأسيسية واضحة',
      items: [
        { title: 'قراءة وكتابة', text: 'قَرَأَ أَحْمَدُ كِتَابَهُ.' },
        { title: 'قلم ودرس', text: 'كَتَبَ عُمَرُ دَرْسَهُ بِقَلَمٍ.' },
        { title: 'المسجد', text: 'ذَهَبَ زَيْدٌ إِلَى الْمَسْجِدِ.' },
        { title: 'شكر النعمة', text: 'شَرِبَ الطِّفْلُ مَاءً عَذْبًا.' },
        { title: 'الصلاة', text: 'سَجَدَ الْمُسْلِمُ لِلَّهِ.' },
        { title: 'الصدق', text: 'صَدَقَ الصَّادِقُ فَفَازَ.' },
        { title: 'المدرسة', text: 'ذَهَبَتْ سَلْمَى إِلَى الْمَدْرَسَةِ.' },
        { title: 'التفاحة', text: 'أَكَلَ سَعِيدٌ تُفَّاحَةً حَمْرَاءَ.' },
        { title: 'الكرسي', text: 'جَلَسَ الْوَلَدُ عَلَى الْكُرْسِيِّ.' },
        { title: 'النافذة', text: 'فَتَحَتْ أُمِّي النَّافِذَةَ.' },
        { title: 'الرسم', text: 'رَسَمَ خَالِدٌ شَجَرَةً كَبِيرَةً.' },
        { title: 'الشمس', text: 'الشَّمْسُ مُشْرِقَةٌ فِي السَّمَاءِ.' },
        { title: 'الحديقة', text: 'يَلْعَبُ الْأَطْفَالُ فِي الْحَدِيقَةِ.' },
        { title: 'حب الأم', text: 'تُحِبُّ لَيْلَى أُمَّهَا.' },
        { title: 'الأذان', text: 'سَمِعَ بِلَالٌ الْأَذَانَ.' },
        { title: 'الحقيبة', text: 'حَمَلَ أَبِي حَقِيبَةً ثَقِيلَةً.' },
        { title: 'القمر', text: 'الْقَمَرُ جَمِيلٌ فِي اللَّيْلِ.' },
        { title: 'الوضوء', text: 'غَسَلَ يُوسُفُ يَدَيْهِ.' },
        { title: 'الحليب', text: 'شَرِبَتْ فَاطِمَةُ حَلِيبًا.' },
        { title: 'المزرعة', text: 'أَطْعَمَ الْفَلَّاحُ الْبَقَرَةَ.' }
      ]
    },
    2: {
      label: 'المستوى 2 — متوسط التدرج',
      desc: 'جملتان مع السكون والمدود والشدة والتنوين',
      items: [
        { title: 'صلاة الفجر', text: 'يَسْتَيْقِظُ الْمُسْلِمُ مُبَكِّرًا كُلَّ يَوْمٍ، وَيَتَوَضَّأُ لِصَلَاةِ الْفَجْرِ بِنَشَاطٍ.' },
        { title: 'أول ما نزل (سورة العلق: 1-2)', text: '﴿اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ ۝ خَلَقَ الْإِنْسَانَ مِنْ عَلَقٍ﴾' },
        { title: 'أهمية القلم', text: 'الْقَلَمُ أَدَاةُ الْعِلْمِ وَالْكَتَابَةِ، بِهِ نَحْفَظُ الدُّرُوسَ وَنَتَعَلَّمُ الْخَيْرَ.' },
        { title: 'تلاوة القرآن', text: 'تُحِبُّ مَرْيَمُ قِرَاءَةَ الْقُرْآنِ الْكَرِيمِ، وَتُرَاجِعُ سُورَةَ الْفَاتِحَةِ بِإِتْقَانٍ.' },
        { title: 'بر الوالدين', text: 'بِرُّ الْوَالِدَيْنِ وَطَاعَتُهُمَا سَبَبٌ لِرِضَا اللَّهِ وَبَرَكَةِ الْعُمُرِ.' },
        { title: 'الطالب المجتهد', text: 'يُحِبُّ الطَّالِبُ الْمُجْتَهِدُ مُعَلِّمَهُ، وَيُنْصِتُ إِلَيْهِ بِاهْتِمَامٍ.' },
        { title: 'يوم دراسي', text: 'فِي الصَّبَاحِ نَذْهَبُ إِلَى الْمَدْرَسَةِ، وَفِي الْمَسَاءِ نُرَاجِعُ دُرُوسَنَا.' },
        { title: 'الحديقة', text: 'الْحَدِيقَةُ مَلِيئَةٌ بِالْأَزْهَارِ الْمُلَوَّنَةِ وَالْفَرَاشَاتِ الْجَمِيلَةِ.' },
        { title: 'اليسر بعد العسر (سورة الشرح: 6)', text: '﴿إِنَّ مَعَ الْعُسْرِ يُسْرًا﴾' },
        { title: 'النظافة', text: 'النَّظَافَةُ مِنَ الْإِيمَانِ، فَنَحْرِصُ عَلَى نَظَافَةِ أَجْسَامِنَا وَبُيُوتِنَا.' },
        { title: 'حق الجار', text: 'يَتَعَاوَنُ الْجِيرَانُ فِي الْخَيْرِ، وَيَزُورُ بَعْضُهُمْ بَعْضًا.' },
        { title: 'شهر رمضان', text: 'رَمَضَانُ شَهْرُ الصِّيَامِ وَالْقُرْآنِ، يَفْرَحُ بِهِ الْمُسْلِمُونَ.' },
        { title: 'الحيوانات والطيور', text: 'الْقِطَّةُ تَجْرِي خَلْفَ الْفَأْرِ، وَالْعُصْفُورُ يُغَرِّدُ عَلَى الْغُصْنِ.' },
        { title: 'حكمة', text: 'مَنْ جَدَّ وَجَدَ، وَمَنْ زَرَعَ حَصَدَ.' },
        { title: 'مساعدة الجد', text: 'يُسَاعِدُ مُحَمَّدٌ جَدَّهُ فِي حَمْلِ الْأَغْرَاضِ، فَيَدْعُو لَهُ جَدُّهُ.' },
        { title: 'الإخلاص (سورة الإخلاص: 1-2)', text: '﴿قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ﴾' }
      ]
    },
    3: {
      label: 'المستوى 3 — متقدم',
      desc: 'فقرات مترابطة بمفردات أغنى وتراكيب متنوعة',
      items: [
        { title: 'الصدق والأمانة', text: 'إِنَّ الصِّدْقَ وَالْأَمَانَةَ مِنْ أَعْظَمِ الْأَخْلَاقِ الَّتِي دَعَا إِلَيْهَا الْإِسْلَامُ، فَالْمُؤْمِنُ الصَّادِقُ يَكْسِبُ ثِقَةَ النَّاسِ وَمَحَبَّتَهُمْ، وَيَنَالُ رِضَا رَبِّهِ فِي الدُّنْيَا وَالْآخِرَةِ.' },
        { title: 'لغة القرآن', text: 'اللُّغَةُ الْعَرَبِيَّةُ لُغَةُ الْقُرْآنِ الْكَرِيمِ، تَتَمَيَّزُ بِدِقَّةِ مَعَانِيهَا وَجَمَالِ أَسَالِيبِهَا، وَكُلَّمَا تَدَرَّبَ الطَّالِبُ عَلَى الْقِرَاءَةِ الصَّحِيحَةِ وَالتَّشْكِيلِ السَّلِيمِ ازْدَادَ فَهْمُهُ لِكِتَابِ اللَّهِ.' },
        { title: 'الدعاء بالعلم (سورة طه: 114)', text: '﴿وَقُلْ رَبِّ زِدْنِي عِلْمًا﴾. تَعَلُّمُ الْعِلْمِ النَّافِعِ رِحْلَةٌ مُسْتَمِرَّةٌ تَحْتَاجُ إِلَى الصَّبْرِ وَالْمُثَابَرَةِ وَالْعَمَلِ بِمَا نَتَعَلَّمُهُ.' },
        { title: 'آداب طالب العلم', text: 'مِنْ آدَابِ طَالِبِ الْعِلْمِ إِخْلَاصُ النِّيَّةِ لِلَّهِ، وَالْإِنْصَاتُ لِلْمُعَلِّمِ أَثْنَاءَ الشَّرْحِ، وَمُرَاجَعَةُ الدُّرُوسِ بَانْتِظَامٍ دُونَ تَأْجِيلٍ.' },
        { title: 'قيمة الوقت', text: 'الْوَقْتُ كَالسَّيْفِ إِنْ لَمْ تَقْطَعْهُ قَطَعَكَ، فَاغْتَنِمْ أَوْقَاتَكَ فِي الْعِلْمِ النَّافِعِ وَالْعَمَلِ الصَّالِحِ.' },
        { title: 'فصل الربيع', text: 'تَتَمَيَّزُ الطَّبِيعَةُ فِي فَصْلِ الرَّبِيعِ بِاعْتِدَالِ الْجَوِّ وَتَفَتُّحِ الْأَزْهَارِ، فَيَخْرُجُ النَّاسُ لِلتَّنَزُّهِ وَالتَّأَمُّلِ فِي بَدِيعِ صُنْعِ اللَّهِ.' },
        { title: 'غذاء العقل', text: 'الْقِرَاءَةُ غِذَاءُ الْعَقْلِ، وَمَنْ دَاوَمَ عَلَيْهَا اتَّسَعَتْ مَدَارِكُهُ وَتَنَوَّعَتْ ثَقَافَتُهُ.' },
        { title: 'حقوق الجار', text: 'حُقُوقُ الْجَارِ عَظِيمَةٌ فِي الْإِسْلَامِ، فَقَدْ أَوْصَى النَّبِيُّ ﷺ بِالْإِحْسَانِ إِلَيْهِ وَكَفِّ الْأَذَى عَنْهُ.' },
        { title: 'الإحسان إلى الوالدين (سورة الإسراء: 23)', text: '﴿وَبِالْوَالِدَيْنِ إِحْسَانًا﴾. فَلَا يَكْتَمِلُ إِيمَانُ الْمَرْءِ حَتَّى يَبَرَّ وَالِدَيْهِ وَيَخْفِضَ لَهُمَا جَنَاحَ الذُّلِّ مِنَ الرَّحْمَةِ.' },
        { title: 'حب الوطن', text: 'الْوَطَنُ مَكَانٌ نَنْتَمِي إِلَيْهِ وَنَدْفَعُ عَنْهُ، وَمِنْ حُبِّهِ الْمُحَافَظَةُ عَلَى نَظَافَتِهِ وَمَرَافِقِهِ.' },
        { title: 'الصبر', text: 'الصَّبْرُ مِفْتَاحُ الْفَرَجِ، وَمَنْ صَبَرَ عَلَى طَلَبِ الْعِلْمِ ظَفِرَ بِمَا يُرِيدُ.' },
        { title: 'الماء', text: 'الْمَاءُ أَصْلُ الْحَيَاةِ، فَيَجِبُ عَلَيْنَا تَرْشِيدُ اسْتِهْلَاكِهِ وَالْحِفَاظُ عَلَيْهِ مِنَ التَّلَوُّثِ.' }
      ]
    },
    4: {
      label: 'المستوى 4 — متقن',
      desc: 'نصوص ثرية بالتراكيب والتشكيل المتنوع والقدرة على التجريد',
      items: [
        { title: 'إتقان القراءة والضبط', text: 'يَتَفَاوَتُ النَّاسُ فِي اسْتِيعَابِ الْمَعَارِفِ بِحَسَبِ هِمَمِهِمْ وَإِقْبَالِهِمْ عَلَى التَّحْصِيلِ، غَيْرَ أَنَّ الْمُدَاوَمَةَ عَلَى قِرَاءَةِ النُّصُوصِ الْفَصِيحَةِ الْمَضْبُوطَةِ بِالشَّكْلِ تَصْقُلُ اللِّسَانَ، وَتُقَوِّمُ النُّطْقَ، وَتَحْفَظُ الْقَارِئَ مِنَ اللَّحْنِ فِي التِّلَاوَةِ وَالْخِطَابِ.' },
        { title: 'رفعة أهل العلم (سورة المجادلة: 11)', text: '﴿يَرْفَعِ اللَّهُ الَّذِينَ آمَنُوا مِنْكُمْ وَالَّذِينَ أُوتُوا الْعِلْمَ دَرَجَاتٍ ۚ وَاللَّهُ بِمَا تَعْمَلُونَ خَبِيرٌ﴾. فَالْإِيمَانُ الصَّادِقُ إِذَا اقْتَرَنَ بِالْعِلْمِ الرَّاسِخِ وَالْعَمَلِ الصَّالِحِ أَثْمَرَ نَفْعًا عَظِيمًا لِلْفَرْدِ وَالْمُجْتَمَعِ.' },
        { title: 'دقة مواضع الحركات', text: 'لَا تَكْتَمِلُ مَهَارَةُ الْقِرَاءَةِ الْعَرَبِيَّةِ إِلَّا بِالْقُدْرَةِ عَلَى التَّمْيِيزِ الدَّقِيقِ بَيْنَ مَوَاضِعِ الْحَرَكَاتِ فِي بِنْيَةِ الْكَلِمَةِ: حَرَكَةِ الْحَرْفِ الْأَوَّلِ، وَضَبْطِ وَسَطِ الْكَلِمَةِ وَتَضْعِيفِهِ، وَعَلَامَةِ الْإِعْرَابِ فِي آخِرِهَا؛ إِذْ بِتَغَيُّرِ الضَّبْطِ قَدْ يَتَبَدَّلُ الْمَعْنَى تَمَامًا.' },
        { title: 'القراءة من غير شكل', text: 'إِذَا أُغْفِلَ الضَّبْطُ فِي الْكِتَابَةِ الْحَدِيثَةِ اعْتَمَدَ الْقَارِئُ الْمُتَمَكِّنُ عَلَى السِّيَاقِ وَقَوَاعِدِ الصَّرْفِ وَالنَّحْوِ لِاسْتِنْبَاطِ التَّشْكِيلِ الصَّحِيحِ؛ فَقَدْ يَقْرَأُ الْمَرْءُ الْجُمْلَةَ بِغَيْرِ حَرَكَاتٍ فَيُنْزِلُ كُلَّ كَلِمَةٍ مَنْزِلَتَهَا الصَّحِيحَةَ بِسَلَاسَةٍ وَإِتْقَانٍ.' },
        { title: 'العلم النافع', text: 'لَيْسَ الْعِلْمُ مَا حُفِظَ، إِنَّمَا الْعِلْمُ مَا نَفَعَ، فَمَنْ جَمَعَ بَيْنَ الْحِفْظِ وَالْفَهْمِ وَالْعَمَلِ بَلَغَ مِنَ الْفَضْلِ غَايَتَهُ.' },
        { title: 'نهضة الأمم', text: 'تَرْقَى الْأُمَمُ بِعُلَمَائِهَا وَمُفَكِّرِيهَا، وَتَنْهَضُ بِسَوَاعِدِ أَبْنَائِهَا الَّذِينَ جَمَعُوا بَيْنَ سَلَامَةِ الْفِكْرِ وَصِدْقِ الْعَزِيمَةِ، فَلَا تَقُومُ حَضَارَةٌ عَلَى كَسَلٍ وَلَا تَدُومُ عَلَى جَهْلٍ.' },
        { title: 'الرحلة في طلب العلم', text: 'كَانَ الْعُلَمَاءُ الْأَوَائِلُ يَرْحَلُونَ مَسَافَاتٍ شَاسِعَةً فِي طَلَبِ حَدِيثٍ وَاحِدٍ، مُتَحَمِّلِينَ مَشَقَّةَ السَّفَرِ وَقِلَّةَ الزَّادِ، لِأَنَّهُمْ أَيْقَنُوا أَنَّ الْعِلْمَ أَغْلَى مَا يُبْذَلُ فِيهِ الْوَقْتُ وَالْجُهْدُ.' },
        { title: 'أثر الإعراب في المعنى', text: 'إِذَا اخْتَلَفَ الْإِعْرَابُ اخْتَلَفَ الْمَعْنَى؛ فَقَوْلُنَا: «أَكَلَ الْوَلَدُ التُّفَّاحَةَ» غَيْرُ قَوْلِنَا: «أَكَلَتِ التُّفَّاحَةُ الْوَلَدَ»، وَالْفَرْقُ بَيْنَهُمَا ضَبْطُ أَوَاخِرِ الْكَلِمَاتِ.' },
        { title: 'خشية العلماء (سورة فاطر: 28)', text: '﴿إِنَّمَا يَخْشَى اللَّهَ مِنْ عِبَادِهِ الْعُلَمَاءُ﴾. فَالْعِلْمُ الصَّحِيحُ يُورِثُ صَاحِبَهُ خُشُوعًا وَتَوَاضُعًا، وَيَزِيدُهُ قُرْبًا مِنْ رَبِّهِ.' },
        { title: 'التسامح', text: 'لِلتَّسَامُحِ أَثَرٌ عَمِيقٌ فِي صَفَاءِ الْقُلُوبِ وَتَمَاسُكِ الْمُجْتَمَعَاتِ، فَالَّذِي يَعْفُو عِنْدَ الْمَقْدِرَةِ يَكْسِبُ الْأَجْرَ وَيَطْوِي صَفْحَةَ الْخِلَافِ.' }
      ]
    }
  };

  var COLORS = ['#143B2B', '#111827', '#dc2626', '#ea580c', '#eab308', '#16a34a', '#0284c7', '#7c3aed', '#db2777', '#ffffff'];
  var TOOLS = [
    ['none', '👆', 'اختيار القلم أولاً'], ['pen', '✏️', 'قلم'], ['rb', '🌈', 'قوس قزح'], ['hl', '🖍️', 'تظليل'], ['gl', '✨', 'مضيء'],
    ['er', '🧽', 'ممحاة'], ['smart', '🔷', 'ذكي'], ['line', '╱', 'خط'], ['arrow', '➜', 'سهم'],
    ['rect', '▭', 'مستطيل'], ['circle', '◯', 'دائرة'], ['star', '★', 'نجمة'], ['text', 'أب', 'نص'],
    ['stamp', '🎨', 'ملصق'], ['laser', '🔴', 'ليزر'], ['scroll', '↕️', 'تمرير']
  ];
  var BACKGROUNDS = [
    ['white', '⬜ بيضاء'], ['lines', '☰ مسطّرة'], ['grid', '▦ مربعات'],
    ['board', '🟩 سبورة خضراء'], ['sky', '🌤️ سماء'], ['sand', '🏜️ رمل'], ['dark', '⬛ داكنة']
  ];
  var STAMPS = ['⭐','🌟','❤️','✅','❌','👍','🕌','📖','🌙','☀️','🐪','🐑','🦁','🐘','🦆','🍎','🍌','🚀','🎈','🌳','🏠'];
  var AR_CHARS = 'ا ب ت ث ج ح خ د ذ ر ز س ش ص ض ط ظ ع غ ف ق ك ل م ن ه و ي ة ى ء أ إ آ َ ُ ِ ْ ّ ً ٌ ٍ'.split(' ');

  var FB = { cache: null, isAdmin: false, isTeacher: false, teacherId: '', teacherName: '' };
  var S = {
    built: false, open: false, tool: 'none', color: '#143B2B', size: 6, bg: 'white', stamp: '⭐',
    pages: [{ bg: 'white', data: null, guide: null }], pi: 0, undo: [], redo: [], drawing: false, pts: [], startPt: null,
    routineOpen: false, stars: {}, guideText: '',
    sideMode: 'reading', boardShown: true, level: 1, itemIdx: 0, customMode: false, customText: '',
    globalPol: { start: true, middle: true, end: true }, wordOverrides: {}, selectedWord: -1,
    colorizeMarks: false, readingFontPx: 30, projectedReading: false,
    qSurahs: null, qCache: {}, qPage: 1, qFontPx: 26, qAyahs: [], qAudio: null, qReq: 0, projectedMushaf: false, mushafText: '',
    banner: '', showScore: false, sa: 0, sb: 0, showCover: false, coverPct: 0, timerEnd: 0, timerIv: null,
    sharing: false, sid: '', sess: 0, sendTimer: null
  };

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function toast(msg, type) {
    if (typeof global.showToast === 'function') global.showToast(msg, type || 'success');
    else try { console.log(msg); } catch (e) {}
  }

  // ==================== AUTOMATIC FIREBASE CONNECTION ====================
  function ensureFirebase() {
    if (FB.cache) return Promise.resolve(FB.cache);
    return Promise.all([
      import('https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js'),
      import('https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js'),
      import('https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js')
    ]).then(function (mods) {
      var app = mods[0].getApp();
      FB.cache = { app: app, auth: mods[1].getAuth(app), db: mods[2].getFirestore(app), fs: mods[2] };
      return FB.cache;
    });
  }

  function refreshStaffCtx() {
    return ensureFirebase().then(function (fb) {
      var user = fb.auth.currentUser;
      if (!user) {
        FB.isAdmin = false; FB.isTeacher = false; FB.teacherId = ''; FB.teacherName = '';
        return FB;
      }
      return user.getIdTokenResult().then(function (tok) {
        if (tok && tok.claims && tok.claims.admin === true) {
          FB.isAdmin = true; FB.isTeacher = false; FB.teacherId = ''; FB.teacherName = 'الإدارة';
          return FB;
        }
        return fb.fs.getDoc(fb.fs.doc(fb.db, 'users', user.uid)).then(function (snap) {
          var d = snap.exists() ? snap.data() : {};
          if (d && d.role === 'teacher') {
            FB.isAdmin = false; FB.isTeacher = true;
            FB.teacherId = d.teacherId || '';
            FB.teacherName = d.name || '';
          } else {
            FB.isAdmin = false; FB.isTeacher = false; FB.teacherId = ''; FB.teacherName = '';
          }
          return FB;
        });
      });
    }).catch(function () { return FB; });
  }

  function loadStudentsList() {
    var b = global.QalamBoardBridge;
    if (b && typeof b.loadStudents === 'function') return b.loadStudents();
    return refreshStaffCtx().then(function () {
      if (!FB.isAdmin && !FB.isTeacher) return [];
      return ensureFirebase().then(function (fb) {
        if (FB.isAdmin) {
          return fb.fs.getDocs(fb.fs.collection(fb.db, 'students')).then(function (sn) {
            return sn.docs.map(function (d) { return Object.assign({ id: d.id }, d.data()); });
          });
        }
        if (FB.isTeacher && FB.teacherId) {
          var q = fb.fs.query(fb.fs.collection(fb.db, 'students'), fb.fs.where('teacherId', '==', FB.teacherId));
          return fb.fs.getDocs(q).then(function (sn) {
            return sn.docs.map(function (d) { return Object.assign({ id: d.id }, d.data()); });
          });
        }
        return [];
      });
    }).catch(function () { return []; });
  }

  function sendBoardToStudent(sid, sess, img, active) {
    var b = global.QalamBoardBridge;
    if (b && typeof b.broadcast === 'function') return b.broadcast(sid, sess, img, active);
    return ensureFirebase().then(function (fb) {
      return fb.fs.setDoc(fb.fs.doc(fb.db, 'board', sid), {
        teacherId: FB.teacherId || '',
        teacherName: String(FB.teacherName || (FB.isAdmin ? 'الإدارة' : '')).slice(0, 120),
        sess: Number(sess) || Date.now(),
        img: String(img || ''),
        active: !!active,
        updatedAtMs: Date.now()
      });
    });
  }

  function hasAccess() {
    var b = global.QalamBoardBridge;
    if (b && typeof b.hasAccess === 'function' && b.hasAccess()) return true;
    if (global.LH_PLATFORM === true) return true;
    return FB.isAdmin || FB.isTeacher;
  }

  // ==================== AUDIO FEEDBACK ====================
  var AC = null;
  function beep(seq) {
    try {
      AC = AC || new (global.AudioContext || global.webkitAudioContext)();
      var t = AC.currentTime;
      seq.forEach(function (item) {
        var f = item[0], d = item[1], ty = item[2] || 'sine';
        var o = AC.createOscillator(), g = AC.createGain();
        o.type = ty; o.frequency.value = f;
        g.gain.setValueAtTime(0.18, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + d);
        o.connect(g); g.connect(AC.destination);
        o.start(t); o.stop(t + d);
        t += d * 0.9;
      });
    } catch (e) {}
  }
  function ding() { beep([[784, 0.11], [1047, 0.11], [1319, 0.22]]); }
  function buzz() { beep([[170, 0.3, 'sawtooth']]); }
  function tickSfx() { beep([[900, 0.04, 'square']]); }

  // ==================== STYLES & DOM ====================
  function injectStyles() {
    if ($('qbStyle')) return;
    var st = document.createElement('style');
    st.id = 'qbStyle';
    st.textContent =
      '#qbRoot{position:fixed;inset:0;z-index:9992;display:flex;flex-direction:column;background:#F7F4EB;color:#1E2923;font-family:Cairo,sans-serif;overflow:hidden}' +
      '#qbRoot.hidden{display:none}' +
      '#qbRoot .hidden{display:none!important}' +
      '#qbRoot button{touch-action:manipulation;cursor:pointer}' +
      '.qb-top{display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:8px 12px;background:linear-gradient(135deg,#143B2B,#0E2A1E);color:#F7F4EB;border-bottom:3px solid #C5A059}' +
      '.qb-btn{display:inline-flex;align-items:center;justify-content:center;gap:4px;min-height:36px;padding:5px 11px;border-radius:11px;border:1px solid rgba(197,160,89,.35);background:rgba(255,255,255,.12);color:#fff;font-size:12px;font-weight:700;white-space:nowrap;transition:all .15s}' +
      '.qb-btn:hover{background:rgba(255,255,255,.22)}' +
      '.qb-btn.on{background:#C5A059;color:#0E2A1E;border-color:#DFC38A}' +
      '.qb-btn.live{background:#059669;color:#fff;border-color:#6ee7b7}' +
      '.qb-bar{display:flex;align-items:center;gap:6px;padding:6px 10px;background:#fff;border-bottom:1px solid rgba(197,160,89,.3);overflow-x:auto}' +
      '.qb-tbtn{display:inline-flex;align-items:center;gap:4px;min-height:36px;padding:4px 9px;border-radius:10px;border:1px solid rgba(20,59,43,.16);background:#FCFBF7;color:#143B2B;font-size:12px;font-weight:700;white-space:nowrap}' +
      '.qb-tbtn.on{background:#143B2B;color:#F3DFAE;border-color:#143B2B}' +
      '.qb-main{flex:1;min-height:0;display:grid;grid-template-columns:minmax(0,1fr);gap:10px;padding:10px;overflow-y:auto}' +
      '@media(min-width:1024px){.qb-main.split{grid-template-columns:minmax(0,1.45fr) minmax(340px,1fr);overflow:hidden}.qb-main.split .qb-stage-col{overflow:hidden}.qb-main.split .qb-side-col{overflow-y:auto}}' +
      '.qb-stage-col{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:0}' +
      '.qb-box{position:relative;width:100%;max-width:1280px;aspect-ratio:16/9;background:#fff;border-radius:18px;border:2px solid rgba(197,160,89,.45);box-shadow:0 10px 28px rgba(20,59,43,.12);overflow:hidden}' +
      '.qb-box canvas{position:absolute;inset:0;width:100%;height:100%;display:block}' +
      '#qbCp{touch-action:none;cursor:crosshair}' +
      '.qb-side-col{background:#fff;border-radius:18px;border:1px solid rgba(197,160,89,.4);padding:12px;display:flex;flex-direction:column;gap:10px;box-shadow:0 4px 20px rgba(20,59,43,.06)}' +
      '.qb-side-col.hidden{display:none}' +
      '#qbRoot.board-off .qb-stage-col,#qbRoot.board-off #qbToolsBar,#qbRoot.board-off #qbPaletteBar,#qbRoot.board-off .qb-foot{display:none!important}' +
      '.qb-read-box{background:#FCFBF7;border:2px solid rgba(197,160,89,.45);border-radius:16px;padding:16px;line-height:2.35;text-align:right;direction:rtl;color:#143B2B;font-family:"Amiri","Cairo",serif;user-select:none}' +
      '.qb-w{display:inline;padding:2px 4px;border-radius:8px;cursor:pointer;transition:background .15s}' +
      '.qb-w:hover{background:rgba(197,160,89,.22)}' +
      '.qb-w.is-sel{background:#FDE68A;outline:2px solid #C5A059}' +
      '.qb-w.is-custom{text-decoration:underline;text-decoration-color:rgba(197,160,89,.7);text-underline-offset:6px}' +
      '.qb-chip{padding:5px 10px;border-radius:10px;border:1px solid rgba(20,59,43,.22);background:#fff;color:#143B2B;font-size:12px;font-weight:700}' +
      '.qb-chip.on{background:#143B2B;color:#fff;border-color:#143B2B}' +
      '.qb-chip.warn{background:#FEF3C7;color:#92400E;border-color:#F59E0B}' +
      '.qb-foot{display:flex;align-items:center;gap:6px;padding:7px 10px;background:#143B2B;color:#fff;overflow-x:auto;border-top:2px solid #C5A059}' +
      '.qb-curtain{position:absolute;top:0;left:0;right:0;background:repeating-linear-gradient(45deg,#143B2B,#143B2B 14px,#1B4D38 14px,#1B4D38 28px);border-bottom:4px solid #C5A059;pointer-events:none;z-index:6}' +
      '.qb-banner{position:absolute;top:10px;left:50%;transform:translateX(-50%);padding:6px 18px;border-radius:16px;background:#FBBF24;color:#143B2B;font-weight:800;font-size:clamp(14px,2.5vw,24px);box-shadow:0 8px 20px rgba(0,0,0,.22);z-index:7;cursor:pointer;max-width:90%;text-align:center}' +
      '.qb-timer{position:absolute;top:10px;left:12px;padding:4px 12px;border-radius:12px;background:rgba(14,42,30,.85);color:#F3DFAE;font-weight:800;font-size:18px;z-index:7;cursor:pointer}' +
      '.qb-score{position:absolute;bottom:10px;left:12px;right:12px;display:flex;justify-content:space-between;pointer-events:none;z-index:7}' +
      '.qb-score-card{pointer-events:auto;padding:6px 12px;border-radius:14px;color:#fff;font-weight:800;text-align:center;box-shadow:0 6px 14px rgba(0,0,0,.25)}' +
      '.qb-pop{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:7rem;pointer-events:none;z-index:8;animation:qbPop 1s ease-out forwards}' +
      '@keyframes qbPop{0%{transform:scale(.2);opacity:0}35%{transform:scale(1.15);opacity:1}100%{transform:scale(1);opacity:0}}' +
      '.qb-confetti{position:fixed;top:-40px;z-index:10010;font-size:26px;pointer-events:none;animation:qbFall 2.4s linear forwards}' +
      '@keyframes qbFall{to{transform:translateY(112vh) rotate(360deg)}}' +
      '.qb-overlay{position:fixed;inset:0;z-index:10005;background:rgba(14,42,30,.88);display:flex;align-items:center;justify-content:center;padding:16px}' +
      '.qb-overlay.hidden{display:none}' +
      '.qb-modal{background:#fff;color:#1E2923;border-radius:24px;border:2px solid #C5A059;max-width:560px;width:100%;max-height:90vh;overflow-y:auto;padding:20px;box-shadow:0 20px 50px rgba(0,0,0,.35)}' +
      '.qb-ayah{cursor:pointer;border-radius:6px;padding:0 2px}.qb-ayah:hover{background:rgba(197,160,89,.22)}.qb-ayah.on{background:rgba(197,160,89,.4)}';
    document.head.appendChild(st);
  }

  function buildDom() {
    if (S.built) return;
    S.built = true;
    injectStyles();

    var root = document.createElement('div');
    root.id = 'qbRoot';
    root.dir = 'rtl';
    root.className = 'hidden';
    root.innerHTML =
      '<div class="qb-top">' +
        '<div class="flex items-center gap-2 me-auto">' +
          '<span class="text-xl" aria-hidden="true">🪶</span>' +
          '<b class="font-calligraphy text-lg sm:text-xl text-[#F3DFAE]">سبورة القلم الذكية</b>' +
          '<span id="qbShareSt" class="text-[11px] font-bold text-emerald-300"></span>' +
        '</div>' +
        '<div id="qbStaffControls" class="hidden flex items-center gap-1.5">' +
          '<select id="qbStu" aria-label="اختر الطالب" class="text-xs font-bold rounded-xl px-2.5 py-2 text-[#143B2B] bg-[#FCFBF7] max-w-[10rem]"></select>' +
          '<button type="button" class="qb-btn" id="qbShareBtn">📡 بثّ للطالب</button>' +
        '</div>' +
        '<button type="button" class="qb-btn" id="qbRoutineBtn">☀️ روتين اليوم</button>' +
        '<button type="button" class="qb-btn on" id="qbBoardBtn" title="إظهار / إخفاء السبورة (B)" aria-pressed="true">🖥️ السبورة</button>' +
        '<button type="button" class="qb-btn on" data-side="reading">📖 القراءة والتشكيل</button>' +
        '<button type="button" class="qb-btn" data-side="mushaf">🕌 المصحف</button>' +
        '<button type="button" class="qb-btn" data-side="media">🎬 وسائط</button>' +
        '<button type="button" class="qb-btn" id="qbKeysBtn" title="اختصارات لوحة المفاتيح">⌨️</button>' +
        '<button type="button" class="qb-btn" id="qbFullBtn" title="ملء الشاشة">⛶</button>' +
        '<button type="button" class="qb-btn" id="qbCloseBtn" style="background:#dc2626;border-color:#fca5a5">✕ إغلاق</button>' +
      '</div>' +

      '<div id="qbRoutineBox" class="hidden bg-[#EDF5F1] border-b border-gold/30 px-3 py-2 flex flex-wrap items-center justify-between gap-3 text-xs">' +
        '<div class="flex flex-wrap items-center gap-3">' +
          '<span id="qbDate" class="font-bold text-forest"></span>' +
          '<span id="qbStars" class="text-base text-[#b45309]">☆☆☆☆</span>' +
          '<div class="flex items-center gap-1"><b class="text-forest">الطقس:</b><span id="qbWeather" class="flex gap-1"></span></div>' +
          '<div class="flex items-center gap-1"><b class="text-forest">شعوري:</b><span id="qbMood" class="flex gap-1"></span></div>' +
          '<div class="flex items-center gap-1"><b class="text-forest">حرف اليوم:</b><button type="button" id="qbDayLetter" class="px-2.5 py-0.5 rounded-lg bg-[#FEF3C7] font-calligraphy text-lg text-forest font-bold"></button><span id="qbDayWord"></span></div>' +
          '<div class="flex items-center gap-1"><b class="text-forest">العدد <span id="qbDayNum"></span>:</b><span id="qbDayCount" class="flex gap-0.5"></span></div>' +
        '</div>' +
        '<div class="flex items-center gap-1.5">' +
          '<input id="qbTraceIn" type="text" maxlength="30" placeholder="حرف أو كلمة للتتبع..." class="px-2.5 py-1.5 rounded-lg border border-gold/50 bg-white text-xs w-36">' +
          '<button type="button" id="qbTraceBtn" class="qb-chip on">ابدأ التتبع</button>' +
          '<button type="button" id="qbEvalBtn" class="qb-chip">قيّم كتابتي</button>' +
          '<button type="button" id="qbTraceClr" class="qb-chip">إلغاء</button>' +
          '<span id="qbTraceMsg" class="font-bold text-forest"></span>' +
        '</div>' +
      '</div>' +

      '<div class="qb-bar" id="qbToolsBar">' +
        '<div id="qbTools" class="flex items-center gap-1"></div>' +
        '<span class="h-6 w-px bg-gold/30 mx-1"></span>' +
        '<div id="qbColors" class="flex items-center gap-1"></div>' +
        '<input id="qbColorPicker" type="color" value="#143B2B" aria-label="لون مخصص" class="w-7 h-7 rounded cursor-pointer border border-gold/40">' +
        '<input id="qbSizeRange" type="range" min="2" max="36" value="6" aria-label="السماكة" class="w-20 accent-[#143B2B]">' +
        '<select id="qbBgSel" aria-label="خلفية السبورة" class="px-2 py-1.5 rounded-lg border border-gold/40 bg-[#FCFBF7] text-xs font-bold text-forest">' +
          BACKGROUNDS.map(function (b) { return '<option value="' + b[0] + '">' + b[1] + '</option>'; }).join('') +
        '</select>' +
        '<span class="h-6 w-px bg-gold/30 mx-1"></span>' +
        '<button type="button" class="qb-tbtn" id="qbUndoBtn">↩️ تراجع</button>' +
        '<button type="button" class="qb-tbtn" id="qbRedoBtn">↪️ إعادة</button>' +
        '<button type="button" class="qb-tbtn" id="qbPrevPgBtn">▶</button>' +
        '<span id="qbPgInfo" class="text-xs font-bold text-forest px-1 whitespace-nowrap">1 / 1</span>' +
        '<button type="button" class="qb-tbtn" id="qbNextPgBtn">◀</button>' +
        '<button type="button" class="qb-tbtn" id="qbNewPgBtn">➕ صفحة</button>' +
        '<button type="button" class="qb-tbtn" id="qbAddImgBtn">🖼 صورة</button>' +
        '<button type="button" class="qb-tbtn" id="qbSavePngBtn">💾 حفظ</button>' +
        '<button type="button" class="qb-tbtn" id="qbClearBtn" style="color:#b91c1c">🗑 مسح</button>' +
      '</div>' +

      '<div id="qbPaletteBar" class="hidden qb-bar bg-[#FCFBF7]"></div>' +

      '<div id="qbMain" class="qb-main split">' +
        '<div class="qb-stage-col">' +
          '<div id="qbBox" class="qb-box">' +
            '<canvas id="qbCb" width="' + W + '" height="' + H + '"></canvas>' +
            '<canvas id="qbCg" width="' + W + '" height="' + H + '"></canvas>' +
            '<canvas id="qbCd" width="' + W + '" height="' + H + '"></canvas>' +
            '<canvas id="qbCp" width="' + W + '" height="' + H + '"></canvas>' +
            '<div id="qbCurtain" class="qb-curtain hidden" style="height:0"></div>' +
            '<div id="qbBanner" class="qb-banner hidden"></div>' +
            '<div id="qbTimer" class="qb-timer hidden"></div>' +
            '<div id="qbScore" class="qb-score hidden">' +
              '<div class="qb-score-card bg-red-600/90"><div class="text-[10px]">🔴 الفريق الأحمر</div><div class="flex items-center gap-2 mt-0.5"><button type="button" data-sc="a,-1" class="px-2 rounded bg-white/20">−</button><b id="qbSa" class="text-2xl">0</b><button type="button" data-sc="a,1" class="px-2 rounded bg-white/20">+⭐</button></div></div>' +
              '<div class="qb-score-card bg-blue-600/90"><div class="text-[10px]">🔵 الفريق الأزرق</div><div class="flex items-center gap-2 mt-0.5"><button type="button" data-sc="b,-1" class="px-2 rounded bg-white/20">−</button><b id="qbSb" class="text-2xl">0</b><button type="button" data-sc="b,1" class="px-2 rounded bg-white/20">+⭐</button></div></div>' +
            '</div>' +
            '<div id="qbPop" class="qb-pop hidden"></div>' +
          '</div>' +
          '<div id="qbCoverCtrl" class="hidden mt-2 flex items-center gap-2 bg-white px-3 py-1.5 rounded-xl border border-gold/40 text-xs font-bold text-forest">' +
            '<span>🎭 سحب الستارة:</span>' +
            '<input id="qbCoverRange" type="range" min="0" max="100" value="100" class="w-40 accent-[#143B2B]">' +
            '<button type="button" id="qbCoverHideBtn" class="qb-chip">إخفاء الستارة</button>' +
          '</div>' +
        '</div>' +
        '<aside id="qbSide" class="qb-side-col"></aside>' +
      '</div>' +

      '<div class="qb-foot">' +
        '<b class="text-xs text-[#F3DFAE] whitespace-nowrap">🎮 أدوات التفاعل:</b>' +
        '<button type="button" class="qb-btn" data-game="balloons">🎈 بالونات الحروف</button>' +
        '<button type="button" class="qb-btn" data-game="wheel">🎡 عجلة الأسماء</button>' +
        '<button type="button" class="qb-btn" data-game="curtain">🎭 الستارة</button>' +
        '<button type="button" class="qb-btn" data-game="timer">⏳ مؤقت</button>' +
        '<button type="button" class="qb-btn" id="qbScoreBtn" data-game="score" aria-pressed="false">⭐ نقاط الفرق</button>' +
        '<button type="button" class="qb-btn" data-game="split">🔠 فكّك كلمة</button>' +
        '<button type="button" class="qb-btn" data-game="ok" style="background:#16a34a">✅ أحسنت</button>' +
        '<button type="button" class="qb-btn" data-game="try" style="background:#dc2626">❌ حاول</button>' +
        '<button type="button" class="qb-btn" data-game="party">🎉 احتفال</button>' +
      '</div>' +

      '<div id="qbOverlay" class="qb-overlay hidden"><div id="qbModalBody" class="qb-modal"></div></div>';

    document.body.appendChild(root);
    wireEvents();
    buildToolbarButtons();
    setTool('none');
    buildRoutine();
    paintBg();
    renderSidePanel();
    updatePageInfo();
  }

  function buildToolbarButtons() {
    $('qbTools').innerHTML = TOOLS.map(function (t) {
      return '<button type="button" class="qb-tbtn' + (t[0] === S.tool ? ' on' : '') + '" data-tool="' + t[0] + '" title="' + esc(t[2]) + '" aria-label="' + esc(t[2]) + '">' + t[1] + ' <span>' + t[2] + '</span></button>';
    }).join('');
    $('qbColors').innerHTML = COLORS.map(function (c) {
      return '<button type="button" data-col="' + c + '" aria-label="لون ' + c + '" class="w-6 h-6 rounded-full border-2 border-gray-300 shrink-0" style="background:' + c + '"></button>';
    }).join('');
  }

  function buildRoutine() {
    var now = new Date();
    try {
      $('qbDate').textContent = now.toLocaleDateString('ar-EG', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    } catch (e) {
      $('qbDate').textContent = now.toDateString();
    }
    var idx = Math.floor((now.getTime() - now.getTimezoneOffset() * 60000) / 86400000);
    var dayLetter = LETTERS[idx % LETTERS.length];
    $('qbDayLetter').textContent = dayLetter[0];
    $('qbDayWord').textContent = dayLetter[2];

    var makePick = function (elId, starKey, items) {
      var box = $(elId);
      box.innerHTML = '';
      items.forEach(function (it) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'px-1.5 py-0.5 rounded-lg bg-white border border-gold/30 text-sm';
        b.textContent = it[0];
        b.title = it[1];
        b.setAttribute('aria-label', it[1]);
        b.onclick = function () {
          Array.prototype.forEach.call(box.children, function (c) { c.classList.toggle('bg-gold', c === b); });
          awardStar(starKey);
        };
        box.appendChild(b);
      });
    };

    makePick('qbWeather', 'w', [['☀️','مشمس'],['⛅','غائم'],['🌧️','ممطر'],['💨','عاصف'],['❄️','بارد']]);
    makePick('qbMood', 'm', [['😀','سعيد'],['😌','هادئ'],['😴','نعسان'],['😢','حزين']]);

    var n = (idx % 8) + 2;
    $('qbDayNum').textContent = n.toLocaleString('ar-EG');
    var cBox = $('qbDayCount');
    cBox.innerHTML = '';
    var doneCnt = 0;
    for (var i = 0; i < n; i++) {
      (function () {
        var sb = document.createElement('button');
        sb.type = 'button';
        sb.textContent = '☆';
        sb.className = 'text-base px-0.5';
        sb.onclick = function () {
          if (sb.textContent === '⭐') return;
          sb.textContent = '⭐';
          doneCnt++;
          if (doneCnt === n) awardStar('n');
        };
        cBox.appendChild(sb);
      })();
    }

    $('qbDayLetter').onclick = function () {
      $('qbTraceIn').value = dayLetter[0];
      startTracing();
      awardStar('l');
    };
  }

  function awardStar(key) {
    if (S.stars[key]) return;
    S.stars[key] = true;
    var count = Object.keys(S.stars).length;
    var s = '';
    for (var i = 0; i < 4; i++) s += (i < count ? '⭐' : '☆');
    $('qbStars').textContent = s;
    if (count >= 4) { ding(); confetti(); showBanner('🏆 أحسنت! أتممت روتين البداية!'); }
  }

  // ==================== CANVAS ENGINE ====================
  function ctxBg() { return $('qbCb').getContext('2d'); }
  function ctxGuide() { return $('qbCg').getContext('2d'); }
  function ctxInk() { return $('qbCd').getContext('2d'); }
  function ctxPrev() { return $('qbCp').getContext('2d'); }

  function paintBg() {
    var c = ctxBg(), b = S.bg;
    c.clearRect(0, 0, W, H);
    if (b === 'board') {
      c.fillStyle = '#143B2B'; c.fillRect(0, 0, W, H);
      c.strokeStyle = '#C5A059'; c.lineWidth = 10; c.strokeRect(5, 5, W - 10, H - 10);
      if (S.color === '#143B2B' || S.color === '#111827') setColor('#ffffff');
    } else if (b === 'dark') {
      c.fillStyle = '#0f172a'; c.fillRect(0, 0, W, H);
      if (S.color === '#143B2B' || S.color === '#111827') setColor('#ffffff');
    } else if (b === 'sky') {
      var g = c.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#7dd3fc'); g.addColorStop(0.75, '#e0f2fe'); g.addColorStop(1, '#bbf7d0');
      c.fillStyle = g; c.fillRect(0, 0, W, H);
    } else if (b === 'sand') {
      c.fillStyle = '#FDF2D6'; c.fillRect(0, 0, W, H);
    } else {
      c.fillStyle = '#ffffff'; c.fillRect(0, 0, W, H);
      if (b === 'grid') {
        c.strokeStyle = '#dbeafe'; c.lineWidth = 1.2; c.beginPath();
        for (var x = 40; x < W; x += 40) { c.moveTo(x, 0); c.lineTo(x, H); }
        for (var y = 40; y < H; y += 40) { c.moveTo(0, y); c.lineTo(W, y); }
        c.stroke();
      } else if (b === 'lines') {
        c.strokeStyle = '#bfdbfe'; c.lineWidth = 1.5; c.beginPath();
        for (var ly = 90; ly < H; ly += 68) { c.moveTo(40, ly); c.lineTo(W - 40, ly); }
        c.stroke();
        c.strokeStyle = '#fca5a5'; c.lineWidth = 2; c.beginPath();
        c.moveTo(W - 86, 0); c.lineTo(W - 86, H); c.stroke();
      }
    }
    paintGuideLayer();
    touchBroadcast();
  }

  function paintGuideLayer() {
    var c = ctxGuide();
    c.clearRect(0, 0, W, H);
    var isDarkBg = (S.bg === 'board' || S.bg === 'dark');

    if (S.guideText) {
      c.save();
      var fs = 290;
      c.font = '700 ' + fs + 'px "Amiri", "Cairo", serif';
      var mw = c.measureText(S.guideText).width;
      if (mw > W * 0.85) { fs = Math.max(72, Math.floor(fs * (W * 0.85) / mw)); c.font = '700 ' + fs + 'px "Amiri", "Cairo", serif'; }
      c.textAlign = 'center'; c.textBaseline = 'middle'; c.direction = 'rtl';
      c.fillStyle = isDarkBg ? 'rgba(255,255,255,0.22)' : 'rgba(20,59,43,0.16)';
      c.fillText(S.guideText, W / 2, H / 2);
      c.restore();
      return;
    }

    if (S.projectedReading) {
      drawWrappedTextOnGuide(c, getFormattedReadingText(), {
        fontSize: Math.max(36, Math.min(64, S.readingFontPx + 14)),
        fontFamily: '"Amiri", "Cairo", serif',
        color: isDarkBg ? '#FCFBF7' : '#143B2B',
        align: 'center'
      });
      return;
    }

    if (S.projectedMushaf && S.mushafText) {
      drawWrappedTextOnGuide(c, S.mushafText, {
        fontSize: 34,
        fontFamily: '"Amiri Quran", "Amiri", serif',
        color: isDarkBg ? '#F3DFAE' : '#143B2B',
        align: 'right'
      });
    }
  }

  function drawWrappedTextOnGuide(c, text, opts) {
    c.save();
    c.direction = 'rtl'; c.textBaseline = 'middle'; c.fillStyle = opts.color;
    var size = opts.fontSize || 44, maxW = W - 120;

    function wrapWithSize(sz) {
      c.font = '700 ' + sz + 'px ' + opts.fontFamily;
      var out = [];
      String(text || '').split(/\n/).forEach(function (para) {
        var words = para.split(/\s+/).filter(Boolean), cur = '';
        words.forEach(function (w) {
          var t = cur ? cur + ' ' + w : w;
          if (c.measureText(t).width > maxW && cur) { out.push(cur); cur = w; }
          else cur = t;
        });
        if (cur) out.push(cur);
      });
      return out;
    }

    var lines = wrapWithSize(size);
    while (lines.length * (size * 1.85) > H - 90 && size > 22) { size -= 3; lines = wrapWithSize(size); }

    var lh = size * 1.85, startY = Math.max(70, (H - (lines.length - 1) * lh) / 2);
    c.textAlign = opts.align === 'right' ? 'right' : 'center';
    var xPos = opts.align === 'right' ? (W - 60) : (W / 2);
    for (var i = 0; i < lines.length; i++) c.fillText(lines[i], xPos, startY + i * lh);
    c.restore();
  }

  function pushUndo() {
    S.undo.push(ctxInk().getImageData(0, 0, W, H));
    if (S.undo.length > 20) S.undo.shift();
    S.redo = [];
  }

  function setTool(t) {
    S.tool = t;
    Array.prototype.forEach.call($('qbTools').children, function (b) { b.classList.toggle('on', b.getAttribute('data-tool') === t); });
    var pal = $('qbPaletteBar');
    if (t === 'stamp') {
      pal.classList.remove('hidden');
      pal.innerHTML = STAMPS.concat(AR_CHARS).map(function (st) {
        return '<button type="button" data-st="' + esc(st) + '" class="qb-tbtn' + (st === S.stamp ? ' on' : '') + '" style="font-size:18px;padding:2px 8px">' + esc(st) + '</button>';
      }).join('');
    } else pal.classList.add('hidden');
    var cp = $('qbCp');
    cp.style.pointerEvents = t === 'scroll' ? 'none' : 'auto';
    cp.style.cursor = t === 'none' || t === 'scroll' ? 'default' : (t === 'text' ? 'text' : (t === 'laser' ? 'none' : 'crosshair'));
    cp.setAttribute('aria-label', t === 'none' ? 'اختر أداة كتابة قبل لمس السبورة' : 'أداة السبورة: ' + t);
  }

  function setColor(col) {
    S.color = col;
    $('qbColorPicker').value = col;
    if (S.tool === 'none' || S.tool === 'er' || S.tool === 'laser' || S.tool === 'scroll') setTool('pen');
  }

  function applyStrokeStyle(c, isPreview) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.strokeStyle = c.fillStyle = S.color;
    c.lineWidth = S.size; c.globalAlpha = 1; c.shadowBlur = 0; c.globalCompositeOperation = 'source-over';
    if (S.tool === 'hl') { c.globalAlpha = 0.35; c.lineWidth = S.size * 3.5; }
    else if (S.tool === 'gl') { c.shadowColor = S.color; c.shadowBlur = 24; c.lineWidth = S.size * 1.5; }
    else if (S.tool === 'er' && !isPreview) { c.globalCompositeOperation = 'destination-out'; c.lineWidth = S.size * 4; }
  }

  function drawPathPoints(c, pts) {
    if (!pts.length) return;
    if (S.tool === 'rb') {
      for (var i = 1; i < pts.length; i++) {
        c.strokeStyle = 'hsl(' + ((i * 10) % 360) + ' 85% 50%)';
        c.beginPath(); c.moveTo(pts[i - 1][0], pts[i - 1][1]); c.lineTo(pts[i][0], pts[i][1]); c.stroke();
      }
      if (pts.length === 1) {
        c.strokeStyle = 'hsl(0 85% 50%)'; c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); c.lineTo(pts[0][0] + 0.1, pts[0][1]); c.stroke();
      }
      return;
    }
    c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
    for (var j = 1; j < pts.length; j++) c.lineTo(pts[j][0], pts[j][1]);
    if (pts.length === 1) c.lineTo(pts[0][0] + 0.1, pts[0][1]);
    c.stroke();
  }

  function drawShape(c, type, a, b) {
    var x1 = a[0], y1 = a[1], x2 = b[0], y2 = b[1];
    c.beginPath();
    if (type === 'line' || type === 'arrow') {
      c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
      if (type === 'arrow') {
        var ang = Math.atan2(y2 - y1, x2 - x1), L = 18 + S.size * 2;
        c.beginPath();
        c.moveTo(x2, y2); c.lineTo(x2 - L * Math.cos(ang - 0.5), y2 - L * Math.sin(ang - 0.5));
        c.moveTo(x2, y2); c.lineTo(x2 - L * Math.cos(ang + 0.5), y2 - L * Math.sin(ang + 0.5));
        c.stroke();
      }
    } else if (type === 'rect') c.strokeRect(x1, y1, x2 - x1, y2 - y1);
    else if (type === 'circle') { c.ellipse((x1 + x2) / 2, (y1 + y2) / 2, Math.abs(x2 - x1) / 2 || 1, Math.abs(y2 - y1) / 2 || 1, 0, 0, Math.PI * 2); c.stroke(); }
    else if (type === 'star') {
      var cx = (x1 + x2) / 2, cy = (y1 + y2) / 2, R = Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1)) / 2;
      for (var i = 0; i < 10; i++) {
        var r = (i % 2) ? R * 0.45 : R, an = -Math.PI / 2 + i * Math.PI / 5;
        c[i ? 'lineTo' : 'moveTo'](cx + r * Math.cos(an), cy + r * Math.sin(an));
      }
      c.closePath(); c.stroke();
    }
  }

  function dist(a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1]); }
  function rdp(p, e) {
    var a = p[0], b = p[p.length - 1], L = dist(a, b) || 1, m = 0, x = 0;
    for (var i = 0; i < p.length; i++) {
      var h = Math.abs((b[0] - a[0]) * (a[1] - p[i][1]) - (a[0] - p[i][0]) * (b[1] - a[1])) / L;
      if (h > m) { m = h; x = i; }
    }
    return m > e ? rdp(p.slice(0, x + 1), e).slice(0, -1).concat(rdp(p.slice(x), e)) : [a, b];
  }
  function recognizeSmartShape(pts) {
    if (pts.length < 8) return false;
    var len = 0;
    for (var i = 1; i < pts.length; i++) len += dist(pts[i], pts[i - 1]);
    if (!len) return false;
    var a = pts[0], z = pts[pts.length - 1];
    if (dist(a, z) / len > 0.93) return { kind: 'poly', pts: [a, z] };
    if (dist(a, z) > len * 0.22) return false;
    var xs = pts.map(function (q) { return q[0]; }), ys = pts.map(function (q) { return q[1]; });
    var x1 = Math.min.apply(null, xs), y1 = Math.min.apply(null, ys);
    var x2 = Math.max.apply(null, xs), y2 = Math.max.apply(null, ys);
    var e = dist([x1, y1], [x2, y2]) * 0.08, f = 0;
    for (var j = 0; j < pts.length; j++) if (dist(pts[j], a) > dist(pts[f], a)) f = j;
    var v = rdp(pts.slice(0, f + 1), e).concat(rdp(pts.slice(f), e).slice(1, -1));
    if (v.length > 3 && rdp([v[v.length - 1], v[0], v[1]], e).length === 2) v.shift();
    if (v.length === 3) return { kind: 'poly', pts: v.concat([v[0]]) };
    if (v.length === 4) return { kind: 'poly', pts: [[x1, y1], [x2, y1], [x2, y2], [x1, y2], [x1, y1]] };
    return { kind: 'ellipse', args: [(x1 + x2) / 2, (y1 + y2) / 2, (x2 - x1) / 2, (y2 - y1) / 2] };
  }

  function pointerXY(e) {
    var r = $('qbCp').getBoundingClientRect();
    return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height];
  }

  function onPointerDown(e) {
    if (S.tool === 'none' || S.tool === 'scroll' || e.isPrimary === false) return;
    e.preventDefault();
    var p = pointerXY(e), cd = ctxInk();
    try { $('qbCp').setPointerCapture(e.pointerId); } catch (err) {}

    if (S.tool === 'laser') { S.drawing = true; drawLaser(p); return; }
    if (S.tool === 'text') {
      openPromptModal('أدخل النص للكتابة على السبورة', '', function (val) {
        if (!val) return;
        pushUndo();
        cd.save(); cd.globalAlpha = 1; cd.globalCompositeOperation = 'source-over';
        cd.fillStyle = S.color; cd.textAlign = 'center'; cd.textBaseline = 'middle'; cd.direction = 'rtl';
        cd.font = '700 ' + (S.size * 4 + 26) + 'px "Amiri", "Cairo", sans-serif';
        cd.fillText(val, p[0], p[1]); cd.restore();
        touchBroadcast();
      });
      return;
    }
    if (S.tool === 'stamp') {
      pushUndo();
      cd.save(); cd.globalAlpha = 1; cd.globalCompositeOperation = 'source-over';
      cd.fillStyle = S.color; cd.textAlign = 'center'; cd.textBaseline = 'middle';
      cd.font = (S.size * 5 + 42) + 'px "Amiri Quran", "Amiri", "Cairo", sans-serif';
      cd.fillText(S.stamp, p[0], p[1]); cd.restore();
      touchBroadcast();
      return;
    }

    S.drawing = true; S.pts = [p]; S.startPt = p;
    if (S.tool === 'pen' || S.tool === 'er' || S.tool === 'rb' || S.tool === 'gl') {
      pushUndo(); applyStrokeStyle(cd, false); drawPathPoints(cd, S.pts);
    }
  }

  function onPointerMove(e) {
    if (!S.drawing || S.tool === 'none' || S.tool === 'scroll' || e.isPrimary === false) return;
    var p = pointerXY(e), cd = ctxInk(), cp = ctxPrev();
    if (S.tool === 'laser') { drawLaser(p); return; }
    if (S.tool === 'pen' || S.tool === 'er' || S.tool === 'rb' || S.tool === 'gl') {
      var prev = S.pts[S.pts.length - 1];
      S.pts.push(p); applyStrokeStyle(cd, false);
      if (S.tool === 'rb') cd.strokeStyle = 'hsl(' + ((S.pts.length * 10) % 360) + ' 85% 50%)';
      cd.beginPath(); cd.moveTo(prev[0], prev[1]); cd.lineTo(p[0], p[1]); cd.stroke();
    } else if (S.tool === 'hl' || S.tool === 'smart') {
      S.pts.push(p); cp.clearRect(0, 0, W, H); applyStrokeStyle(cp, true); drawPathPoints(cp, S.pts);
    } else {
      cp.clearRect(0, 0, W, H); applyStrokeStyle(cp, true); drawShape(cp, S.tool, S.startPt, p);
    }
  }

  function onPointerUp(e) {
    if (!S.drawing || S.tool === 'none') return;
    S.drawing = false;
    var cp = ctxPrev(), cd = ctxInk();
    cp.clearRect(0, 0, W, H);
    if (S.tool === 'laser') return;

    var p = pointerXY(e);
    if (S.tool === 'hl') { pushUndo(); applyStrokeStyle(cd, false); drawPathPoints(cd, S.pts); }
    else if (S.tool === 'smart') {
      pushUndo(); applyStrokeStyle(cd, false);
      var sh = recognizeSmartShape(S.pts);
      if (sh && sh.kind === 'ellipse') { cd.beginPath(); cd.ellipse(sh.args[0], sh.args[1], Math.max(2, sh.args[2]), Math.max(2, sh.args[3]), 0, 0, Math.PI * 2); cd.stroke(); }
      else if (sh && sh.kind === 'poly') drawPathPoints(cd, sh.pts);
      else drawPathPoints(cd, S.pts);
    } else if (['line', 'arrow', 'rect', 'circle', 'star'].indexOf(S.tool) >= 0) {
      pushUndo(); applyStrokeStyle(cd, false); drawShape(cd, S.tool, S.startPt, p);
    }
    cd.globalAlpha = 1; cd.shadowBlur = 0; cd.globalCompositeOperation = 'source-over';
    if (S.routineOpen) awardStar('d');
    touchBroadcast();
  }

  function drawLaser(p) {
    var cp = ctxPrev();
    cp.clearRect(0, 0, W, H);
    cp.save();
    cp.beginPath(); cp.fillStyle = 'rgba(220,38,38,0.92)'; cp.arc(p[0], p[1], 12, 0, Math.PI * 2); cp.fill();
    cp.beginPath(); cp.strokeStyle = 'rgba(220,38,38,0.4)'; cp.lineWidth = 6; cp.arc(p[0], p[1], 22, 0, Math.PI * 2); cp.stroke();
    cp.restore();
  }

  function undo() { if (!S.undo.length) return; S.redo.push(ctxInk().getImageData(0, 0, W, H)); ctxInk().putImageData(S.undo.pop(), 0, 0); touchBroadcast(); }
  function redo() { if (!S.redo.length) return; S.undo.push(ctxInk().getImageData(0, 0, W, H)); ctxInk().putImageData(S.redo.pop(), 0, 0); touchBroadcast(); }
  function clearPage() {
    if (!global.confirm('هل تريد مسح الرسومات في الصفحة الحالية؟')) return;
    pushUndo(); ctxInk().clearRect(0, 0, W, H); touchBroadcast();
  }
  function saveCurrentPageSnapshot() { S.pages[S.pi] = { bg: S.bg, data: $('qbCd').toDataURL('image/png'), guide: S.guideText }; }
  function loadPage(index) {
    S.pi = index; S.undo = []; S.redo = [];
    var pg = S.pages[index];
    S.bg = pg.bg || 'white'; $('qbBgSel').value = S.bg;
    S.guideText = pg.guide || ''; $('qbTraceIn').value = S.guideText;
    ctxInk().clearRect(0, 0, W, H); paintBg();
    if (pg.data) {
      var im = new Image();
      im.onload = function () { ctxInk().drawImage(im, 0, 0); touchBroadcast(); };
      im.src = pg.data;
    }
    updatePageInfo();
  }
  function updatePageInfo() { $('qbPgInfo').textContent = (S.pi + 1) + ' / ' + S.pages.length; }

  // ==================== TRACING ====================
  function startTracing() {
    var txt = $('qbTraceIn').value.trim();
    if (!txt) { $('qbTraceMsg').textContent = 'اكتب حرفاً أو كلمة أولاً'; return; }
    S.projectedReading = false; S.projectedMushaf = false; S.guideText = txt;
    paintGuideLayer();
    $('qbTraceMsg').textContent = 'اكتب فوق الشكل الباهت ثم اضغط «قيّم كتابتي»';
    touchBroadcast();
  }
  function clearTracing() { S.guideText = ''; $('qbTraceIn').value = ''; $('qbTraceMsg').textContent = ''; paintGuideLayer(); touchBroadcast(); }
  function evaluateTracing() {
    if (!S.guideText) { $('qbTraceMsg').textContent = 'ابدأ التتبع أولاً'; return; }
    var off = document.createElement('canvas'); off.width = W; off.height = H;
    var oc = off.getContext('2d'), fs = 290;
    oc.font = '700 ' + fs + 'px "Amiri", "Cairo", serif';
    var mw = oc.measureText(S.guideText).width;
    if (mw > W * 0.85) { fs = Math.max(72, Math.floor(fs * (W * 0.85) / mw)); oc.font = '700 ' + fs + 'px "Amiri", "Cairo", serif'; }
    oc.textAlign = 'center'; oc.textBaseline = 'middle'; oc.direction = 'rtl';
    oc.lineWidth = 22; oc.strokeStyle = '#000'; oc.fillStyle = '#000';
    oc.fillText(S.guideText, W / 2, H / 2); oc.strokeText(S.guideText, W / 2, H / 2);

    var A = oc.getImageData(0, 0, W, H).data, B = ctxInk().getImageData(0, 0, W, H).data;
    var targetPx = 0, coveredPx = 0, userPx = 0, insidePx = 0;
    for (var i = 3; i < A.length; i += 16) {
      var aOn = A[i] > 80, bOn = B[i] > 40;
      if (aOn) { targetPx++; if (bOn) coveredPx++; }
      if (bOn) { userPx++; if (aOn) insidePx++; }
    }
    if (!userPx || !targetPx) { $('qbTraceMsg').textContent = 'اكتب على السبورة أولاً ثم قيّم كتابتك'; return; }
    var cov = coveredPx / targetPx, prec = insidePx / userPx;
    var score = Math.min(100, Math.round((cov * 0.55 + Math.min(1, prec / 0.72) * 0.45) * 100));
    var feedback = score >= 80 ? 'ممتاز جداً! 🌟' : (score >= 55 ? 'أحسنت! واصل التدريب 👍' : 'حاول محاذاة الحرف بدقة أكثر 💪');
    $('qbTraceMsg').textContent = 'النتيجة: ' + score + '% — ' + feedback;
    if (score >= 75) { ding(); confetti(); awardStar('l'); }
  }

  // ==================== READING & TASHKEEL (4 LEVELS) ====================
  function getRawReadingText() {
    if (S.customMode) return S.customText;
    var lvl = READING_LEVELS[S.level] || READING_LEVELS[1];
    var item = lvl.items[S.itemIdx] || lvl.items[0];
    return item ? item.text : '';
  }
  function getFormattedReadingText() {
    var raw = getRawReadingText();
    return global.QalamTashkeel ? global.QalamTashkeel.applyPolicies(raw, S.globalPol, S.wordOverrides) : raw;
  }

  // تخطيط السبورة/اللوحة الجانبية: السبورة وحدها، اللوحة وحدها، أو الاثنان معاً
  function applyBoardLayout() {
    var root = $('qbRoot'), main = $('qbMain'), side = $('qbSide'); if (!root || !main || !side) return;
    var boardOn = S.boardShown !== false, sideOn = S.sideMode !== 'none';
    root.classList.toggle('board-off', !boardOn);
    main.classList.toggle('split', boardOn && sideOn);
    side.classList.toggle('hidden', !sideOn);
    var bb = $('qbBoardBtn'); if (bb) { bb.classList.toggle('on', boardOn); bb.setAttribute('aria-pressed', boardOn ? 'true' : 'false'); }
  }

  function setBoardVisible(show) {
    S.boardShown = !!show;
    if (!S.boardShown && S.sideMode === 'none') { setSideMode('reading'); return; } // لا نترك الشاشة فارغة
    applyBoardLayout();
    if (S.sideMode !== 'none') renderSidePanel();
  }

  function setSideMode(mode) {
    S.sideMode = (S.sideMode === mode && mode !== 'none') ? 'none' : mode;
    document.querySelectorAll('[data-side]').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-side') === S.sideMode); });
    if (S.sideMode === 'none' && S.boardShown === false) S.boardShown = true; // إغلاق اللوحة يُعيد السبورة
    applyBoardLayout();
    if (S.sideMode !== 'none') renderSidePanel();
  }

  function renderSidePanel() {
    var side = $('qbSide');
    if (!side || S.sideMode === 'none') return;
    if (S.sideMode === 'reading') renderReadingPanel(side);
    else if (S.sideMode === 'mushaf') renderMushafPanel(side);
    else if (S.sideMode === 'media') renderMediaPanel(side);
  }

  function renderReadingPanel(box) {
    var lvl = READING_LEVELS[S.level] || READING_LEVELS[1], rawText = getRawReadingText(), KT = global.QalamTashkeel;
    var levelBtns = [1, 2, 3, 4].map(function (n) {
      return '<button type="button" data-lvl="' + n + '" class="qb-chip' + (S.level === n ? ' on' : '') + '">المستوى ' + n + '</button>';
    }).join('');
    var itemOpts = lvl.items.map(function (it, idx) {
      return '<option value="' + idx + '"' + (!S.customMode && S.itemIdx === idx ? ' selected' : '') + '>' + esc(it.title) + '</option>';
    }).join('');
    var gp = S.globalPol, allOn = gp.start && gp.middle && gp.end, allOff = !gp.start && !gp.middle && !gp.end;

    var wordBarHtml = '';
    if (S.selectedWord >= 0 && KT) {
      var tokens = KT.parseText(rawText), selTok = null;
      for (var i = 0; i < tokens.length; i++) if (tokens[i].type === 'word' && tokens[i].index === S.selectedWord) { selTok = tokens[i]; break; }
      if (selTok) {
        var wp = S.wordOverrides[S.selectedWord] || { start: gp.start, middle: gp.middle, end: gp.end };
        var letters = KT.decomposeWord(selTok.parsed.raw);
        var lettersChips = letters.map(function (c) {
          return '<span class="px-2 py-1 rounded-lg bg-white border border-gold/40 font-calligraphy text-xl text-forest">' + esc(c.text) + '</span>';
        }).join('');
        wordBarHtml =
          '<div class="rounded-2xl bg-[#FEF9E7] border border-gold p-3 space-y-2">' +
            '<div class="flex items-center justify-between gap-2">' +
              '<span class="text-xs font-extrabold text-forest">تشكيل الكلمة المختارة: <b class="font-calligraphy text-lg">' + esc(KT.formatWord(selTok.parsed, wp)) + '</b></span>' +
              '<button type="button" id="qbWordClose" class="text-xs font-bold text-charcoal/60">✕</button>' +
            '</div>' +
            '<div class="flex flex-wrap gap-1.5">' +
              '<button type="button" data-wt="start" class="qb-chip' + (wp.start ? ' on' : '') + '">أول الكلمة</button>' +
              '<button type="button" data-wt="middle" class="qb-chip' + (wp.middle ? ' on' : '') + '">وسط الكلمة</button>' +
              '<button type="button" data-wt="end" class="qb-chip' + (wp.end ? ' on' : '') + '">آخر الكلمة</button>' +
              '<button type="button" data-wt="all" class="qb-chip">إظهار الكل</button>' +
              '<button type="button" data-wt="none" class="qb-chip">بدون تشكيل</button>' +
              '<button type="button" data-wt="reset" class="qb-chip warn">افتراضي الفقرة</button>' +
            '</div>' +
            '<div class="flex flex-wrap items-center gap-1.5 pt-1">' +
              '<span class="text-[11px] font-bold text-charcoal/70">تفكيك:</span>' + lettersChips +
              '<button type="button" id="qbWordToBoard" class="ms-auto qb-chip on">✍️ اكتبها على السبورة</button>' +
              '<button type="button" id="qbWordTrace" class="qb-chip">تتبع الكلمة</button>' +
            '</div>' +
          '</div>';
      }
    }

    var interactiveHtml = KT ? KT.renderInteractiveHtml(rawText, S.globalPol, S.wordOverrides, S.selectedWord, S.colorizeMarks) : esc(rawText);

    box.innerHTML =
      '<div class="flex items-center justify-between gap-2 border-b border-gold/25 pb-2">' +
        '<div><h4 class="font-bold text-forest text-sm">📖 التدرج في القراءة والتشكيل</h4><p class="text-[11px] text-charcoal/65">' + esc(lvl.desc) + '</p></div>' +
        '<button type="button" id="qbSideClose" class="qb-chip">✕</button>' +
      '</div>' +
      '<div class="flex flex-wrap gap-1.5">' + levelBtns + '</div>' +
      '<div class="flex gap-2 items-center">' +
        '<select id="qbReadItemSel" class="flex-1 min-w-0 px-2.5 py-2 rounded-xl border border-gold/40 bg-[#FCFBF7] text-xs font-bold text-forest">' +
          itemOpts + '<option value="custom"' + (S.customMode ? ' selected' : '') + '>✍️ فقرة مخصصة يكتبها المعلم</option>' +
        '</select>' +
        '<button type="button" id="qbFontMinus" class="qb-chip">A-</button><button type="button" id="qbFontPlus" class="qb-chip">A+</button>' +
      '</div>' +
      (S.customMode ? '<textarea id="qbCustomArea" rows="3" dir="rtl" placeholder="اكتب أو الصق فقرة مشكولة هنا..." class="w-full px-3 py-2 rounded-xl border border-gold/50 bg-[#FCFBF7] text-sm font-amiri focus:bg-white focus:border-forest outline-none">' + esc(S.customText) + '</textarea>' : '') +
      '<div class="rounded-2xl bg-[#EDF5F1] border border-forest/15 p-2.5 space-y-2">' +
        '<div class="text-[11px] font-extrabold text-forest">تحكم تشكيل الفقرة ككل (أول / وسط / آخر الكلمة):</div>' +
        '<div class="flex flex-wrap gap-1.5">' +
          '<button type="button" data-gt="start" class="qb-chip' + (gp.start ? ' on' : '') + '">أول الكلمة</button>' +
          '<button type="button" data-gt="middle" class="qb-chip' + (gp.middle ? ' on' : '') + '">وسط الكلمة</button>' +
          '<button type="button" data-gt="end" class="qb-chip' + (gp.end ? ' on' : '') + '">آخر الكلمة</button>' +
          '<button type="button" data-gt="all" class="qb-chip' + (allOn ? ' on' : '') + '">إظهار الكل</button>' +
          '<button type="button" data-gt="none" class="qb-chip' + (allOff ? ' on' : '') + '">بدون تشكيل</button>' +
          '<button type="button" id="qbColorMarksBtn" class="qb-chip' + (S.colorizeMarks ? ' on' : '') + '">🎨 تلوين الحركات</button>' +
        '</div>' +
      '</div>' +
      '<div id="qbReadBox" class="qb-read-box" style="font-size:' + S.readingFontPx + 'px">' + interactiveHtml + '</div>' +
      '<p class="text-[11px] text-charcoal/60">💡 اضغط على أي كلمة للتحكم في تشكيل أولها أو وسطها أو آخرها بشكل مستقل، أو لتفكيكها.</p>' +
      wordBarHtml +
      '<div class="flex flex-wrap gap-2 pt-1">' +
        '<button type="button" id="qbProjectReadBtn" class="flex-1 py-2 px-3 rounded-xl font-bold text-xs ' + (S.projectedReading ? 'bg-amber-500 text-white' : 'bg-[#143B2B] text-white') + '">' +
          (S.projectedReading ? '✓ مثبّت على السبورة (اضغط للإزالة)' : '📌 تثبيت الفقرة على السبورة') +
        '</button>' +
        '<button type="button" id="qbSpeakReadBtn" class="py-2 px-3 rounded-xl bg-[#C5A059] text-[#0E2A1E] font-bold text-xs">🔊 قراءة النص</button>' +
      '</div>';

    $('qbSideClose').onclick = function () { setSideMode('none'); };
    box.querySelectorAll('[data-lvl]').forEach(function (b) {
      b.onclick = function () {
        S.level = Number(b.getAttribute('data-lvl')); S.itemIdx = 0; S.customMode = false; S.wordOverrides = {}; S.selectedWord = -1;
        renderSidePanel(); if (S.projectedReading) { paintGuideLayer(); touchBroadcast(); }
      };
    });
    $('qbReadItemSel').onchange = function () {
      if (this.value === 'custom') { S.customMode = true; if (!S.customText) S.customText = 'اِقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ'; }
      else { S.customMode = false; S.itemIdx = Number(this.value) || 0; }
      S.wordOverrides = {}; S.selectedWord = -1; renderSidePanel();
      if (S.projectedReading) { paintGuideLayer(); touchBroadcast(); }
    };
    if ($('qbCustomArea')) {
      $('qbCustomArea').oninput = function () {
        S.customText = this.value; S.wordOverrides = {}; S.selectedWord = -1;
        if (KT) $('qbReadBox').innerHTML = KT.renderInteractiveHtml(S.customText, S.globalPol, S.wordOverrides, S.selectedWord, S.colorizeMarks);
        if (S.projectedReading) { paintGuideLayer(); touchBroadcast(); }
      };
    }
    $('qbFontMinus').onclick = function () { S.readingFontPx = Math.max(18, S.readingFontPx - 3); renderSidePanel(); if (S.projectedReading) { paintGuideLayer(); touchBroadcast(); } };
    $('qbFontPlus').onclick = function () { S.readingFontPx = Math.min(54, S.readingFontPx + 3); renderSidePanel(); if (S.projectedReading) { paintGuideLayer(); touchBroadcast(); } };
    box.querySelectorAll('[data-gt]').forEach(function (b) {
      b.onclick = function () {
        var k = b.getAttribute('data-gt');
        if (k === 'all') S.globalPol = { start: true, middle: true, end: true };
        else if (k === 'none') S.globalPol = { start: false, middle: false, end: false };
        else S.globalPol[k] = !S.globalPol[k];
        renderSidePanel(); if (S.projectedReading) { paintGuideLayer(); touchBroadcast(); }
      };
    });
    $('qbColorMarksBtn').onclick = function () { S.colorizeMarks = !S.colorizeMarks; renderSidePanel(); };
    $('qbReadBox').onclick = function (e) {
      var w = e.target.closest ? e.target.closest('[data-wi]') : null; if (!w) return;
      var wi = Number(w.getAttribute('data-wi')); S.selectedWord = (S.selectedWord === wi) ? -1 : wi; renderSidePanel();
    };
    if ($('qbWordClose')) $('qbWordClose').onclick = function () { S.selectedWord = -1; renderSidePanel(); };
    box.querySelectorAll('[data-wt]').forEach(function (b) {
      b.onclick = function () {
        var k = b.getAttribute('data-wt');
        if (k === 'reset') delete S.wordOverrides[S.selectedWord];
        else {
          var base = S.wordOverrides[S.selectedWord] || { start: S.globalPol.start, middle: S.globalPol.middle, end: S.globalPol.end };
          var next = { start: base.start, middle: base.middle, end: base.end };
          if (k === 'all') next = { start: true, middle: true, end: true };
          else if (k === 'none') next = { start: false, middle: false, end: false };
          else next[k] = !next[k];
          S.wordOverrides[S.selectedWord] = next;
        }
        renderSidePanel(); if (S.projectedReading) { paintGuideLayer(); touchBroadcast(); }
      };
    });
    if ($('qbWordToBoard')) {
      $('qbWordToBoard').onclick = function () {
        var tok = KT.parseText(rawText).filter(function (x) { return x.type === 'word' && x.index === S.selectedWord; })[0];
        if (tok) drawDecomposedWordOnBoard(KT.formatWord(tok.parsed, S.wordOverrides[S.selectedWord] || S.globalPol));
      };
    }
    if ($('qbWordTrace')) {
      $('qbWordTrace').onclick = function () {
        var tok = KT.parseText(rawText).filter(function (x) { return x.type === 'word' && x.index === S.selectedWord; })[0];
        if (!tok) return;
        $('qbTraceIn').value = KT.formatWord(tok.parsed, S.wordOverrides[S.selectedWord] || S.globalPol);
        startTracing();
      };
    }
    $('qbProjectReadBtn').onclick = function () {
      S.projectedReading = !S.projectedReading;
      if (S.projectedReading) { S.guideText = ''; S.projectedMushaf = false; }
      paintGuideLayer(); renderSidePanel(); touchBroadcast();
    };
    $('qbSpeakReadBtn').onclick = function () { speakArabic(rawText); };
  }

  function speakArabic(text) {
    if (!('speechSynthesis' in global)) { toast('المتصفح لا يدعم القراءة الصوتية الآلية.', 'error'); return; }
    try {
      global.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(String(text || '').replace(/[﴿﴾]/g, ''));
      u.lang = /[؀-ۿ]/.test(text) ? 'ar-SA' : 'en-US'; u.rate = 0.85;
      global.speechSynthesis.speak(u);
    } catch (e) { toast('تعذر تشغيل القراءة الصوتية.', 'error'); }
  }

  // ==================== MUSHAF ====================
  function fetchJson(url, ms) {
    var ac = new AbortController(), t = setTimeout(function () { ac.abort(); }, ms || 10000);
    return fetch(url, { signal: ac.signal }).then(function (r) {
      clearTimeout(t); if (!r.ok) throw new Error('HTTP ' + r.status); return r.json();
    }, function (err) { clearTimeout(t); throw err; });
  }
  function loadSurahs() {
    if (S.qSurahs) return Promise.resolve(S.qSurahs);
    return fetchJson('https://api.alquran.cloud/v1/surah', 9000).then(function (j) {
      if (!j || !Array.isArray(j.data)) throw new Error('bad');
      S.qSurahs = j.data; return S.qSurahs;
    }).catch(function () {
      return fetchJson('https://api.quran.com/api/v4/chapters?language=ar', 9000).then(function (j) {
        S.qSurahs = (j.chapters || []).map(function (c) { return { number: c.id, name: 'سورة ' + c.name_arabic }; });
        return S.qSurahs;
      });
    });
  }
  function loadMushafPage(p) {
    p = Math.min(604, Math.max(1, Number(p) || 1));
    if (S.qCache[p]) return Promise.resolve(S.qCache[p]);
    return fetchJson('https://api.alquran.cloud/v1/page/' + p + '/quran-uthmani', 10000).then(function (j) {
      if (!j || !j.data || !j.data.ayahs) throw new Error('bad');
      S.qCache[p] = j.data.ayahs; return S.qCache[p];
    }).catch(function () {
      return loadSurahs().then(function (surs) {
        return fetchJson('https://api.quran.com/api/v4/verses/by_page/' + p + '?words=false&fields=text_uthmani&per_page=50', 10000).then(function (j) {
          var arr = (j.verses || []).map(function (v) {
            var sp = v.verse_key.split(':').map(Number), su = surs.filter(function (x) { return x.number === sp[0]; })[0] || {};
            return { number: v.id, text: v.text_uthmani, numberInSurah: sp[1], surah: { number: sp[0], name: su.name || '' } };
          });
          S.qCache[p] = arr; return arr;
        });
      });
    });
  }
  function renderMushafPanel(box) {
    box.innerHTML =
      '<div class="flex items-center justify-between gap-2 border-b border-gold/25 pb-2"><h4 class="font-bold text-forest text-sm">🕌 المصحف الشريف (صفحة بصفحة)</h4><button type="button" id="qbSideClose" class="qb-chip">✕</button></div>' +
      '<div class="flex flex-wrap gap-1.5 items-center">' +
        '<select id="qbQSurah" class="flex-1 min-w-[8rem] px-2.5 py-2 rounded-xl border border-gold/40 bg-[#FCFBF7] text-xs font-bold text-forest"><option value="">السورة...</option></select>' +
        '<button type="button" id="qbQPrev" class="qb-chip">‹</button><input id="qbQPage" type="number" min="1" max="604" value="' + S.qPage + '" class="w-16 px-2 py-1.5 rounded-xl border border-gold/40 text-center text-xs font-bold"><button type="button" id="qbQNext" class="qb-chip">›</button>' +
        '<button type="button" id="qbQFMinus" class="qb-chip">A-</button><button type="button" id="qbQFPlus" class="qb-chip">A+</button>' +
      '</div>' +
      '<div id="qbQBody" class="rounded-2xl border-2 border-double border-gold bg-[#FFFDF6] p-4 text-center text-sm text-charcoal/60" style="max-height:48vh;overflow-y:auto">جارٍ تحميل الصفحة…</div>' +
      '<div class="flex flex-wrap gap-2"><button type="button" id="qbQProject" class="flex-1 py-2 px-3 rounded-xl font-bold text-xs ' + (S.projectedMushaf ? 'bg-amber-500 text-white' : 'bg-[#143B2B] text-white') + '">' +
        (S.projectedMushaf ? '✓ مثبّت على السبورة' : '📌 إسقاط الصفحة على السبورة') +
      '</button><button type="button" id="qbQStopAudio" class="qb-chip">⏹ إيقاف الصوت</button></div>';

    $('qbSideClose').onclick = function () { setSideMode('none'); };
    $('qbQPrev').onclick = function () { paintMushafPage(S.qPage - 1); };
    $('qbQNext').onclick = function () { paintMushafPage(S.qPage + 1); };
    $('qbQPage').onchange = function () { paintMushafPage(this.value); };
    $('qbQFMinus').onclick = function () { S.qFontPx = Math.max(18, S.qFontPx - 3); paintMushafPage(S.qPage); };
    $('qbQFPlus').onclick = function () { S.qFontPx = Math.min(44, S.qFontPx + 3); paintMushafPage(S.qPage); };
    $('qbQStopAudio').onclick = stopMushafAudio;
    $('qbQProject').onclick = function () {
      S.projectedMushaf = !S.projectedMushaf;
      if (S.projectedMushaf) { S.guideText = ''; S.projectedReading = false; }
      paintGuideLayer(); renderSidePanel(); touchBroadcast();
    };

    loadSurahs().then(function (list) {
      var sel = $('qbQSurah'); if (!sel) return;
      sel.innerHTML = '<option value="">اختر السورة</option>' + list.map(function (s) { return '<option value="' + s.number + '">' + s.number + '. ' + esc(s.name) + '</option>'; }).join('');
      sel.onchange = function () {
        if (!sel.value) return;
        fetchJson('https://api.alquran.cloud/v1/ayah/' + sel.value + ':1', 9000).then(function (j) { paintMushafPage(j.data.page); }).catch(function () {
          fetchJson('https://api.quran.com/api/v4/verses/by_key/' + sel.value + ':1', 9000).then(function (j) { paintMushafPage(j.verse.page_number); }).catch(function () { toast('تعذر فتح السورة.', 'error'); });
        });
      };
    }).catch(function () {});

    paintMushafPage(S.qPage);
  }
  function stopMushafAudio() { try { if (S.qAudio) { S.qAudio.pause(); S.qAudio = null; } } catch (e) {} }
  function paintMushafPage(p) {
    p = Math.min(604, Math.max(1, Number(p) || 1)); S.qPage = p;
    if ($('qbQPage')) $('qbQPage').value = p;
    var req = ++S.qReq, box = $('qbQBody');
    if (box) box.innerHTML = 'جارٍ تحميل الصفحة ' + p + '…';

    loadMushafPage(p).then(function (ayahs) {
      if (req !== S.qReq || !$('qbQBody')) return;
      S.qAyahs = ayahs; var html = '', plain = [];
      ayahs.forEach(function (a, k) {
        if (a.numberInSurah === 1) { html += '<div class="my-2 py-1 rounded-lg bg-[#EDF5F1] border border-gold font-calligraphy text-lg text-forest font-bold">' + esc(a.surah.name) + '</div>'; plain.push(a.surah.name); }
        html += '<span class="qb-ayah" data-ay="' + k + '">' + esc(a.text) + ' <span class="text-[#9E7C3B] text-[0.75em]">﴿' + a.numberInSurah + '﴾</span></span> ';
        plain.push(a.text + ' ﴿' + a.numberInSurah + '﴾');
      });
      S.mushafText = plain.join(' ');
      var qb = $('qbQBody');
      qb.innerHTML = '<div dir="rtl" class="font-quran text-forest leading-[2.3] text-justify" style="font-size:' + S.qFontPx + 'px">' + html + '</div>';
      qb.querySelectorAll('[data-ay]').forEach(function (el) {
        el.onclick = function () {
          var a = S.qAyahs[Number(el.getAttribute('data-ay'))]; if (!a) return;
          qb.querySelectorAll('.qb-ayah').forEach(function (x) { x.classList.remove('on'); }); el.classList.add('on');
          stopMushafAudio();
          S.qAudio = new Audio('https://cdn.islamic.network/quran/audio/128/ar.alafasy/' + a.number + '.mp3');
          S.qAudio.play().catch(function () { toast('تعذر تشغيل صوت الآية.', 'error'); });
        };
      });
      if ($('qbQSurah') && ayahs[0]) $('qbQSurah').value = ayahs[0].surah.number;
      if (S.projectedMushaf) { paintGuideLayer(); touchBroadcast(); }
    }).catch(function () {
      if (req === S.qReq && $('qbQBody')) {
        $('qbQBody').innerHTML = '<p class="text-red-600 font-bold mb-2">تعذر تحميل المصحف. تأكد من الاتصال بالإنترنت.</p><button type="button" id="qbQRetry" class="qb-chip on">إعادة المحاولة</button>';
        $('qbQRetry').onclick = function () { paintMushafPage(p); };
      }
    });
  }

  // ==================== MEDIA PANEL ====================
  function renderMediaPanel(box) {
    box.innerHTML =
      '<div class="flex items-center justify-between gap-2 border-b border-gold/25 pb-2"><h4 class="font-bold text-forest text-sm">🎬 الوسائط المتوازية (فيديو / صورة)</h4><button type="button" id="qbSideClose" class="qb-chip">✕</button></div>' +
      '<div class="space-y-2 text-xs">' +
        '<div class="flex gap-1.5"><input id="qbVidUrl" type="url" dir="ltr" placeholder="رابط YouTube أو صورة https://..." class="flex-1 px-3 py-2 rounded-xl border border-gold/40 bg-[#FCFBF7]"><button type="button" id="qbVidPlay" class="qb-chip on">تشغيل</button></div>' +
        '<div class="flex flex-wrap gap-2"><label class="qb-chip cursor-pointer">📁 فيديو من الجهاز<input id="qbLocalVid" type="file" accept="video/*" class="hidden"></label><label class="qb-chip cursor-pointer">🖼️ صورة للسبورة<input id="qbLocalImg" type="file" accept="image/*" class="hidden"></label></div>' +
        '<p id="qbMediaMsg" class="text-red-600 font-bold"></p>' +
      '</div>' +
      '<div id="qbMediaView" class="rounded-2xl overflow-hidden bg-black/5 min-h-[180px] flex items-center justify-center text-xs text-charcoal/50">اختر فيديو أو صورة لعرضها بجانب السبورة</div>';

    $('qbSideClose').onclick = function () { setSideMode('none'); };
    $('qbVidPlay').onclick = function () {
      var u = $('qbVidUrl').value.trim(); $('qbMediaMsg').textContent = '';
      var ym = u.match(/(?:youtu\.be\/|[?&]v=|shorts\/|embed\/|live\/)([\w-]{11})/);
      if (ym) { $('qbMediaView').innerHTML = '<iframe class="w-full aspect-video" src="https://www.youtube-nocookie.com/embed/' + ym[1] + '?rel=0&playsinline=1" allow="fullscreen; encrypted-media; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>'; return; }
      if (/^https:\/\/.+\.(png|jpg|jpeg|webp|gif)(\?.*)?$/i.test(u)) {
        $('qbMediaView').innerHTML = '<div class="p-2 text-center space-y-2 bg-white w-full"><img src="' + esc(u) + '" class="max-h-60 mx-auto rounded-xl"><button type="button" id="qbPushImgUrl" class="qb-chip on">📌 إدراج الصورة على السبورة</button></div>';
        $('qbPushImgUrl').onclick = function () { insertImageToCanvas(u); };
        return;
      }
      $('qbMediaMsg').textContent = 'الرجاء إدخال رابط يوتيوب صحيح أو رابط صورة مباشر يبدأ بـ https://';
    };
    $('qbLocalVid').onchange = function () {
      var f = this.files && this.files[0]; if (!f) return;
      var v = document.createElement('video'); v.controls = true; v.playsInline = true; v.className = 'w-full aspect-video bg-black';
      v.src = URL.createObjectURL(f); $('qbMediaView').innerHTML = ''; $('qbMediaView').appendChild(v);
    };
    $('qbLocalImg').onchange = function () {
      var f = this.files && this.files[0]; if (!f) return;
      var rd = new FileReader(); rd.onload = function () { insertImageToCanvas(rd.result); }; rd.readAsDataURL(f);
    };
  }

  function insertImageToCanvas(src) {
    var im = new Image();
    if (/^https?:/i.test(src)) im.crossOrigin = 'anonymous';
    im.onload = function () {
      pushUndo();
      var k = Math.min((W * 0.72) / im.width, (H * 0.72) / im.height, 1.5), dw = im.width * k, dh = im.height * k;
      ctxInk().drawImage(im, (W - dw) / 2, (H - dh) / 2, dw, dh);
      touchBroadcast(); toast('تمت إضافة الصورة إلى السبورة');
    };
    im.onerror = function () { toast('تعذر تحميل الصورة (قد يمنع مصدرها العرض المباشر).', 'error'); };
    im.src = src;
  }

  // ==================== CLASSROOM GAMES ====================
  function showBanner(text) { S.banner = text || ''; var b = $('qbBanner'); b.textContent = S.banner; b.classList.toggle('hidden', !S.banner); touchBroadcast(); }
  function showPopFeedback(ok) {
    var p = $('qbPop'); p.textContent = ok ? '✅' : '❌'; p.classList.remove('hidden'); p.style.animation = 'none'; void p.offsetWidth; p.style.animation = 'qbPop 1s ease-out forwards';
    setTimeout(function () { p.classList.add('hidden'); }, 1000);
    if (ok) { ding(); confetti(); } else buzz();
  }
  function confetti(n) {
    if (global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var em = ['🎉','⭐','🌟','✨','🎈'];
    for (var i = 0; i < (n || 32); i++) {
      var s = document.createElement('span'); s.className = 'qb-confetti'; s.textContent = em[i % em.length];
      s.style.left = (Math.random() * 94 + 2) + 'vw'; s.style.animationDelay = (Math.random() * 0.5) + 's';
      document.body.appendChild(s); (function (el) { setTimeout(function () { el.remove(); }, 3200); })(s);
    }
  }
  function openModal(html) { $('qbModalBody').innerHTML = html; $('qbOverlay').classList.remove('hidden'); }
  function closeModal() { $('qbOverlay').classList.add('hidden'); }
  function openPromptModal(title, initialVal, cb) {
    openModal(
      '<h3 class="font-bold text-forest text-base mb-2">' + esc(title) + '</h3>' +
      '<input id="qbPromptIn" type="text" value="' + esc(initialVal) + '" class="w-full px-3 py-2.5 rounded-xl border border-gold/50 bg-[#FCFBF7] text-base mb-3">' +
      '<div class="flex gap-2 justify-end"><button type="button" id="qbPromptOk" class="qb-chip on">موافق</button><button type="button" id="qbPromptCancel" class="qb-chip">إلغاء</button></div>'
    );
    var inp = $('qbPromptIn'); setTimeout(function () { inp.focus(); }, 60);
    $('qbPromptOk').onclick = function () { var v = inp.value.trim(); closeModal(); cb(v); };
    $('qbPromptCancel').onclick = closeModal;
    inp.onkeydown = function (e) { if (e.key === 'Enter') $('qbPromptOk').click(); };
  }

  function drawDecomposedWordOnBoard(word) {
    var clean = String(word || '').trim(); if (!clean) return;
    var parts = global.QalamTashkeel ? global.QalamTashkeel.decomposeWord(clean) : Array.from(clean).map(function (c) { return { text: c }; });
    if (!parts.length) return;
    pushUndo();
    var c = ctxInk(), dark = (S.bg === 'board' || S.bg === 'dark'), cols = ['#dc2626', '#2563eb', '#16a34a', '#d97706', '#7c3aed', '#db2777', '#0891b2'];
    c.save(); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
    c.textAlign = 'center'; c.textBaseline = 'middle'; c.direction = 'rtl';
    c.fillStyle = dark ? '#ffffff' : '#143B2B'; c.font = '700 132px "Amiri", "Cairo", serif';
    c.fillText(clean, W / 2, H * 0.30, W - 120);
    var step = Math.min(130, (W - 140) / parts.length), sx = W / 2 + (parts.length - 1) * step / 2;
    c.font = '700 105px "Amiri", "Cairo", serif';
    parts.forEach(function (pt, idx) { c.fillStyle = cols[idx % cols.length]; c.fillText(pt.text, sx - idx * step, H * 0.68); });
    c.restore(); touchBroadcast();
  }

  function runGame(kind) {
    if (kind === 'balloons') {
      var score = 0;
      var round = function () {
        var set = LETTERS.slice().sort(function () { return Math.random() - 0.5; }).slice(0, 6);
        var want = set[Math.floor(Math.random() * set.length)], bCols = ['#dc2626','#ea580c','#16a34a','#0284c7','#7c3aed','#db2777'];
        openModal(
          '<div class="text-center space-y-4">' +
            '<div class="flex items-center justify-between"><b class="text-forest">🎈 بالونات الحروف</b><span class="font-bold text-[#9E7C3B]">⭐ ' + score + '</span></div>' +
            '<p class="text-lg font-extrabold text-forest">أين حرف «<span class="font-calligraphy text-3xl">' + want[0] + '</span>» (' + want[1] + ')؟</p>' +
            '<div id="qbBalloons" class="flex flex-wrap justify-center gap-3">' +
              set.map(function (l, idx) { return '<button type="button" data-bi="' + idx + '" class="w-20 h-24 rounded-full text-white font-calligraphy text-4xl font-bold shadow-lg" style="background:' + bCols[idx % bCols.length] + '">' + l[0] + '</button>'; }).join('') +
            '</div>' +
            '<p id="qbBalMsg" class="font-bold text-sm min-h-[1.2rem]"></p><button type="button" id="qbBalClose" class="qb-chip">إغلاق</button>' +
          '</div>'
        );
        $('qbBalClose').onclick = closeModal;
        $('qbBalloons').querySelectorAll('[data-bi]').forEach(function (btn) {
          btn.onclick = function () {
            var item = set[Number(btn.getAttribute('data-bi'))];
            if (item === want) {
              btn.textContent = '💥'; score++; ding(); $('qbBalMsg').textContent = 'أحسنت! ' + want[2];
              if (score % 5 === 0) confetti(); setTimeout(round, 750);
            } else { buzz(); $('qbBalMsg').textContent = 'حاول مرة أخرى 💪'; }
          };
        });
      };
      round();
    } else if (kind === 'wheel') {
      var saved = '';
      try { saved = global.localStorage.getItem('qb_wheel_names') || ''; } catch (e) {}
      openModal(
        '<h3 class="font-bold text-forest text-base mb-2">🎡 عجلة اختيار الطلاب</h3><p class="text-xs text-charcoal/70 mb-2">اكتب الأسماء (كل اسم في سطر):</p>' +
        '<textarea id="qbWheelTxt" rows="5" class="w-full p-2.5 rounded-xl border border-gold/50 bg-[#FCFBF7] text-sm mb-3">' + esc(saved) + '</textarea>' +
        '<div id="qbWheelOut" class="text-center font-calligraphy text-3xl font-bold text-forest min-h-[2.5rem] mb-3">🎡</div>' +
        '<div class="flex gap-2"><button type="button" id="qbWheelGo" class="flex-1 py-2.5 rounded-xl bg-[#143B2B] text-white font-bold text-sm">🎰 اختر الآن</button><button type="button" id="qbWheelCls" class="qb-chip">إغلاق</button></div>'
      );
      $('qbWheelCls').onclick = closeModal;
      $('qbWheelGo').onclick = function () {
        var raw = $('qbWheelTxt').value;
        try { global.localStorage.setItem('qb_wheel_names', raw); } catch (e) {}
        var list = raw.split('\n').map(function (s) { return s.trim(); }).filter(Boolean); if (!list.length) return;
        var winner = list[Math.floor(Math.random() * list.length)], delay = 60;
        (function step() {
          var last = delay > 360, nm = last ? winner : list[Math.floor(Math.random() * list.length)];
          $('qbWheelOut').textContent = '🎯 ' + nm; tickSfx();
          if (last) { ding(); confetti(); showBanner('🎯 ' + winner); return; }
          delay *= 1.13; setTimeout(step, delay);
        })();
      };
    } else if (kind === 'curtain') {
      S.showCover = !S.showCover;
      $('qbCurtain').classList.toggle('hidden', !S.showCover); $('qbCoverCtrl').classList.toggle('hidden', !S.showCover);
      if (S.showCover) { S.coverPct = 100; $('qbCoverRange').value = 100; $('qbCurtain').style.height = '100%'; }
      touchBroadcast();
    } else if (kind === 'timer') {
      openModal(
        '<h3 class="font-bold text-forest text-base mb-3">⏳ مؤقت الحصة</h3>' +
        '<div class="grid grid-cols-4 gap-2 mb-3">' + [1,2,3,5,10,15,20,30].map(function (m) { return '<button type="button" data-sec="' + (m * 60) + '" class="py-2.5 rounded-xl bg-[#EDF5F1] font-bold text-forest text-sm">' + m + ' د</button>'; }).join('') + '</div>' +
        '<div class="grid grid-cols-3 gap-2 mb-4">' + [10,30,45].map(function (s) { return '<button type="button" data-sec="' + s + '" class="py-2.5 rounded-xl bg-[#FEF3C7] font-bold text-forest text-sm">' + s + ' ث</button>'; }).join('') + '</div>' +
        '<button type="button" id="qbTmCls" class="w-full qb-chip">إغلاق</button>'
      );
      $('qbTmCls').onclick = closeModal;
      $('qbModalBody').querySelectorAll('[data-sec]').forEach(function (b) {
        b.onclick = function () { S.timerEnd = Date.now() + Number(b.getAttribute('data-sec')) * 1000; closeModal(); startTimerLoop(); };
      });
    } else if (kind === 'score') {
      S.showScore = !S.showScore;
      $('qbScore').classList.toggle('hidden', !S.showScore);
      var sbn = $('qbScoreBtn'); if (sbn) { sbn.classList.toggle('on', S.showScore); sbn.setAttribute('aria-pressed', S.showScore ? 'true' : 'false'); }
      touchBroadcast();
    }
    else if (kind === 'split') { openPromptModal('اكتب كلمة لتفكيكها بالألوان على السبورة', '', drawDecomposedWordOnBoard); }
    else if (kind === 'ok') showPopFeedback(true);
    else if (kind === 'try') showPopFeedback(false);
    else if (kind === 'party') { ding(); confetti(45); }
  }

  function startTimerLoop() {
    clearInterval(S.timerIv);
    var el = $('qbTimer');
    var tick = function () {
      if (!S.timerEnd) { el.classList.add('hidden'); clearInterval(S.timerIv); return; }
      var left = Math.max(0, Math.round((S.timerEnd - Date.now()) / 1000));
      el.classList.remove('hidden');
      el.textContent = '⏱ ' + String(Math.floor(left / 60)).padStart(2, '0') + ':' + String(left % 60).padStart(2, '0');
      if (left > 0 && left <= 5) tickSfx();
      if (left === 0) {
        S.timerEnd = 0; clearInterval(S.timerIv); beep([[880, 0.2], [660, 0.2], [880, 0.25]]);
        showBanner('⏰ انتهى الوقت!'); setTimeout(function () { el.classList.add('hidden'); }, 4000);
      }
    };
    tick(); S.timerIv = setInterval(tick, 1000);
  }

  // ==================== BROADCAST TO STUDENT ====================
  function compositeBoardCanvas() {
    var out = document.createElement('canvas'); out.width = 1024; out.height = 576;
    var c = out.getContext('2d');
    c.drawImage($('qbCb'), 0, 0, out.width, out.height);
    c.drawImage($('qbCg'), 0, 0, out.width, out.height);
    c.drawImage($('qbCd'), 0, 0, out.width, out.height);
    if (S.showScore) {
      c.font = '800 38px Cairo, sans-serif'; c.textAlign = 'center';
      c.fillStyle = 'rgba(220,38,38,0.92)'; c.fillRect(16, out.height - 80, 220, 64);
      c.fillStyle = 'rgba(37,99,235,0.92)'; c.fillRect(out.width - 236, out.height - 80, 220, 64);
      c.fillStyle = '#fff'; c.fillText('🔴 ' + S.sa, 126, out.height - 34); c.fillText('🔵 ' + S.sb, out.width - 126, out.height - 34);
    }
    if (S.showCover && S.coverPct > 0) {
      var ch = out.height * S.coverPct / 100;
      c.fillStyle = '#143B2B'; c.fillRect(0, 0, out.width, ch);
      c.fillStyle = '#C5A059'; c.fillRect(0, Math.max(0, ch - 5), out.width, 5);
    }
    if (S.banner) {
      c.font = '800 40px Cairo, sans-serif'; c.textAlign = 'center';
      var bw = Math.min(out.width - 40, c.measureText(S.banner).width + 60);
      c.fillStyle = '#FBBF24'; c.fillRect((out.width - bw) / 2, 12, bw, 66);
      c.fillStyle = '#143B2B'; c.fillText(S.banner, out.width / 2, 56, bw - 30);
    }
    return out;
  }

  function touchBroadcast() {
    if (!S.sharing) return;
    clearTimeout(S.sendTimer);
    S.sendTimer = setTimeout(function () { pushBroadcast(false); }, 650);
  }

  function pushBroadcast(off) {
    if (!S.sid) return Promise.resolve();
    var img = '';
    if (!off) {
      try {
        var cv = compositeBoardCanvas();
        img = cv.toDataURL('image/jpeg', 0.62);
        if (img.length > 650000) img = cv.toDataURL('image/jpeg', 0.42);
        if (img.length > 650000) img = cv.toDataURL('image/jpeg', 0.28);
      } catch (e) {
        toast('تعذر بث الصورة (قد يوجد عنصر خارجي يمنع التصوير).', 'error');
        return Promise.resolve();
      }
      if (img.length > 690000) { toast('محتوى السبورة كبير جداً للبث المباشر.', 'error'); return Promise.resolve(); }
    }
    return sendBoardToStudent(S.sid, S.sess, img, !off).then(function () {
      $('qbShareSt').textContent = off ? '' : '● مباشر مع الطالب';
    }).catch(function (err) {
      console.warn('Board broadcast error:', err);
      toast('تعذر البث للطالب — تأكد من الصلاحيات والاتصال.', 'error');
      S.sharing = false; $('qbShareBtn').classList.remove('live');
      $('qbShareBtn').textContent = '📡 بثّ للطالب'; $('qbShareSt').textContent = '';
    });
  }

  function toggleBroadcast() {
    if (S.sharing) {
      S.sharing = false; pushBroadcast(true);
      $('qbShareBtn').classList.remove('live'); $('qbShareBtn').textContent = '📡 بثّ للطالب'; $('qbShareSt').textContent = '';
      return;
    }
    var sid = $('qbStu').value;
    if (!sid) { toast('اختر الطالب أولاً قبل بدء البث.', 'error'); return; }
    S.sid = sid; S.sess = Date.now(); S.sharing = true;
    $('qbShareBtn').classList.add('live'); $('qbShareBtn').textContent = '⏹ إيقاف البث';
    pushBroadcast(false);
  }

  function refreshStaffBar() {
    refreshStaffCtx().then(function () {
      var b = global.QalamBoardBridge;
      var staff = (b && typeof b.isStaff === 'function' && b.isStaff()) || FB.isAdmin || FB.isTeacher;
      $('qbStaffControls').classList.toggle('hidden', !staff);
      if (!staff) return;
      loadStudentsList().then(function (list) {
        var sel = $('qbStu'), prev = sel.value;
        sel.innerHTML = list.length
          ? list.map(function (st) { return '<option value="' + esc(st.id) + '">' + esc(st.name || st.email || st.id) + '</option>'; }).join('')
          : '<option value="">لا يوجد طلاب مسندون</option>';
        if (prev && list.some(function (x) { return x.id === prev; })) sel.value = prev;
      });
    });
  }

  // ==================== EVENTS & SHORTCUTS ====================
  function wireEvents() {
    $('qbCloseBtn').onclick = closeBoard;
    $('qbBoardBtn').onclick = function () { setBoardVisible(S.boardShown === false); };
    $('qbFullBtn').onclick = function () {
      if (document.fullscreenElement) document.exitFullscreen && document.exitFullscreen();
      else $('qbRoot').requestFullscreen && $('qbRoot').requestFullscreen();
    };
    $('qbKeysBtn').onclick = showShortcutsModal;
    $('qbShareBtn').onclick = toggleBroadcast;
    $('qbRoutineBtn').onclick = function () {
      S.routineOpen = !S.routineOpen;
      $('qbRoutineBox').classList.toggle('hidden', !S.routineOpen);
      this.classList.toggle('on', S.routineOpen);
    };
    document.querySelectorAll('[data-side]').forEach(function (b) { b.onclick = function () { setSideMode(b.getAttribute('data-side')); }; });
    $('qbTools').onclick = function (e) { var b = e.target.closest ? e.target.closest('[data-tool]') : null; if (b) { var tn = b.getAttribute('data-tool'); setTool(tn === S.tool && tn !== 'none' ? 'none' : tn); } };
    $('qbColors').onclick = function (e) { var b = e.target.closest ? e.target.closest('[data-col]') : null; if (b) setColor(b.getAttribute('data-col')); };
    $('qbPaletteBar').onclick = function (e) { var b = e.target.closest ? e.target.closest('[data-st]') : null; if (b) { S.stamp = b.getAttribute('data-st'); setTool('stamp'); } };
    $('qbColorPicker').oninput = function () { setColor(this.value); };
    $('qbSizeRange').oninput = function () { S.size = Number(this.value) || 6; };
    $('qbBgSel').onchange = function () { S.bg = this.value; paintBg(); };
    $('qbUndoBtn').onclick = undo; $('qbRedoBtn').onclick = redo; $('qbClearBtn').onclick = clearPage;
    $('qbPrevPgBtn').onclick = function () { if (S.pi > 0) { saveCurrentPageSnapshot(); loadPage(S.pi - 1); } };
    $('qbNextPgBtn').onclick = function () { if (S.pi < S.pages.length - 1) { saveCurrentPageSnapshot(); loadPage(S.pi + 1); } };
    $('qbNewPgBtn').onclick = function () { saveCurrentPageSnapshot(); S.pages.splice(S.pi + 1, 0, { bg: S.bg, data: null, guide: '' }); loadPage(S.pi + 1); };
    $('qbAddImgBtn').onclick = function () {
      openPromptModal('الصق رابط الصورة (https://...)', '', function (u) {
        if (!u) return;
        if (!/^https:\/\//i.test(u)) { toast('الرابط يجب أن يبدأ بـ https://', 'error'); return; }
        insertImageToCanvas(u);
      });
    };
    $('qbSavePngBtn').onclick = function () {
      try {
        var a = document.createElement('a'); a.href = compositeBoardCanvas().toDataURL('image/png');
        a.download = 'alqalam-board-' + Date.now() + '.png'; a.click();
      } catch (e) { toast('تعذر حفظ الصورة.', 'error'); }
    };
    $('qbTraceBtn').onclick = startTracing; $('qbEvalBtn').onclick = evaluateTracing; $('qbTraceClr').onclick = clearTracing;

    var cp = $('qbCp');
    cp.addEventListener('pointerdown', onPointerDown); cp.addEventListener('pointermove', onPointerMove);
    cp.addEventListener('pointerup', onPointerUp); cp.addEventListener('pointercancel', onPointerUp);
    

    $('qbBanner').onclick = function () { showBanner(''); };
    $('qbTimer').onclick = function () { S.timerEnd = 0; $('qbTimer').classList.add('hidden'); clearInterval(S.timerIv); };
    $('qbScore').onclick = function (e) {
      var b = e.target.closest ? e.target.closest('[data-sc]') : null; if (!b) return;
      var p = b.getAttribute('data-sc').split(','), k = p[0], d = Number(p[1]);
      S['s' + k] = Math.max(0, S['s' + k] + d); $('qbS' + k).textContent = S['s' + k];
      if (d > 0) { ding(); confetti(14); } touchBroadcast();
    };
    $('qbCoverRange').oninput = function () { S.coverPct = Number(this.value) || 0; $('qbCurtain').style.height = S.coverPct + '%'; touchBroadcast(); };
    $('qbCoverHideBtn').onclick = function () { runGame('curtain'); };
    document.querySelectorAll('#qbRoot [data-game]').forEach(function (b) { b.onclick = function () { runGame(b.getAttribute('data-game')); }; });
    $('qbOverlay').onclick = function (e) { if (e.target === $('qbOverlay')) closeModal(); };
    document.addEventListener('keydown', onKeyDown);
  }

  function showShortcutsModal() {
    var rows = [
      ['P','أداة القلم'],['H','أداة التظليل'],['E','الممحاة'],['L','مؤشر الليزر'],
      ['R','قلم قوس قزح'],['T','إضافة نص'],['B','إظهار / إخفاء السبورة'],['V','إلغاء اختيار الأداة (لمس آمن)'],['Ctrl + Z','تراجع'],['Ctrl + Y','إعادة'],
      ['1 / 2 / 3 / 4','التبديل بين مستويات القراءة الأربعة'],
      ['K','إظهار / إخفاء التشكيل كلياً'],['← / →','التنقل بين صفحات السبورة'],['F','ملء الشاشة'],['Esc','إغلاق']
    ];
    openModal(
      '<h3 class="font-bold text-forest text-base mb-3">⌨️ اختصارات لوحة المفاتيح للمعلم</h3>' +
      '<div class="space-y-1.5 text-xs mb-4">' +
        rows.map(function (r) { return '<div class="flex items-center justify-between py-1.5 border-b border-gold/20"><span>' + r[1] + '</span><kbd dir="ltr" class="px-2 py-0.5 rounded bg-[#EDF5F1] border border-forest/20 font-bold text-forest">' + r[0] + '</kbd></div>'; }).join('') +
      '</div><button type="button" onclick="document.getElementById(\'qbOverlay\').classList.add(\'hidden\')" class="w-full qb-chip on">حسناً</button>'
    );
  }

  function onKeyDown(e) {
    if (!S.open) return;
    if (e.key === 'Escape') { if (!$('qbOverlay').classList.contains('hidden')) closeModal(); else closeBoard(); return; }
    var tag = (document.activeElement && document.activeElement.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); e.shiftKey ? redo() : undo(); return; }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') { e.preventDefault(); redo(); return; }
    var k = e.key.toLowerCase();
    if (k === 'b') setBoardVisible(S.boardShown === false); else if (k === 'v') setTool('none'); else if (k === 'p') setTool('pen'); else if (k === 'h') setTool('hl'); else if (k === 'e') setTool('er');
    else if (k === 'l') setTool('laser'); else if (k === 'r') setTool('rb'); else if (k === 't') setTool('text');
    else if (k === 'f') $('qbFullBtn').click(); else if (k === '?') showShortcutsModal();
    else if (k === 'k' && S.sideMode === 'reading') {
      var allOn = S.globalPol.start && S.globalPol.middle && S.globalPol.end;
      S.globalPol = allOn ? { start: false, middle: false, end: false } : { start: true, middle: true, end: true };
      renderSidePanel(); if (S.projectedReading) { paintGuideLayer(); touchBroadcast(); }
    } else if (['1','2','3','4'].indexOf(k) >= 0) {
      S.level = Number(k); S.itemIdx = 0; S.customMode = false; S.wordOverrides = {}; S.selectedWord = -1;
      if (S.sideMode !== 'reading') setSideMode('reading'); else renderSidePanel();
      if (S.projectedReading) { paintGuideLayer(); touchBroadcast(); }
    } else if (e.key === 'ArrowRight') $('qbPrevPgBtn').click();
    else if (e.key === 'ArrowLeft') $('qbNextPgBtn').click();
  }

  // ==================== OPEN / CLOSE & HOOKS ====================
  function openBoard() {
    refreshStaffCtx().then(function () {
      if (!hasAccess() && typeof global.LH !== 'undefined' && typeof global.LH.locked === 'function') {
        global.LH.locked();
        return;
      }
      var oldBoard = $('board');
      if (oldBoard) oldBoard.classList.remove('open');
      buildDom();
      setTool('none');
      S.boardShown = true; applyBoardLayout();
      S.open = true;
      $('qbRoot').classList.remove('hidden');
      document.body.style.overflow = 'hidden';
      refreshStaffBar();
    });
  }

  function closeBoard() {
    S.open = false;
    stopMushafAudio();
    if (global.speechSynthesis) try { global.speechSynthesis.cancel(); } catch (e) {}
    if ($('qbRoot')) $('qbRoot').classList.add('hidden');
    document.body.style.overflow = '';
    if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(function () {});
    if (global.location.hash === '#board') global.history.replaceState(null, '', global.location.pathname + global.location.search);
  }

  function attachHooks() {
    global.openBoard = openBoard;
    if (global.WB && typeof global.WB === 'object') {
      global.WB.open = openBoard;
      global.WB.close = closeBoard;
    }
    var oldBoard = $('board');
    if (oldBoard && oldBoard.classList.contains('open')) {
      oldBoard.classList.remove('open');
      openBoard();
    }
  }

  global.QalamSmartBoard = { open: openBoard, close: closeBoard, getState: function () { return S; } };

  attachHooks();
  document.addEventListener('DOMContentLoaded', function () {
    attachHooks();
    if (global.location.hash === '#board') setTimeout(openBoard, 350);
  });
  global.addEventListener('load', attachHooks);
  global.addEventListener('hashchange', function () {
    if (global.location.hash === '#board') openBoard();
    else if (S.open) closeBoard();
  });
  setTimeout(attachHooks, 500);
})(window);
