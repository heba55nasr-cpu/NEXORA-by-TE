/* NEXORA LANGUAGE ACADEMY — seven additional language courses */
(function(){
  if (typeof DATA === 'undefined' || !Array.isArray(DATA.courses) || !Array.isArray(DATA.lessons) || !Array.isArray(DATA.questions)) return;
  const modules = [
    {ar:"الوحدة الأولى: البداية والنطق",en:"Unit 1: Foundations and pronunciation"},
    {ar:"الوحدة الثانية: بناء الجمل",en:"Unit 2: Building sentences"},
    {ar:"الوحدة الثالثة: مواقف الحياة اليومية",en:"Unit 3: Everyday situations"},
    {ar:"الوحدة الرابعة: الفهم والتواصل",en:"Unit 4: Comprehension and communication"}
  ];
  const curriculum = [
    ["التعرّف على اللغة وأصواتها","Meet the language and its sounds","تعرّف إلى انتشار اللغة ومجالات استخدامها، واستمع إلى أصواتها الأساسية وتدرّب على تمييزها قبل البدء في الكلام.","Explore where the language is used and practise identifying its core sounds before speaking."],
    ["الحروف ونظام الكتابة","Letters and writing system","تعرّف إلى الحروف أو نظام الكتابة، واتجاه الكتابة، وأشكال الحروف في أول الكلمة ووسطها وآخرها إن وُجدت.","Learn the alphabet or writing system, writing direction, and how letter forms may change within a word."],
    ["النطق ومخارج الأصوات","Pronunciation and sound patterns","تدرّب على الأصوات الصعبة ومقاطع الكلمات ومكان النبر، وسجّل صوتك لمقارنة النطق بالنموذج.","Practise challenging sounds, syllables, and stress; record yourself and compare your pronunciation."],
    ["التحيات والتعارف","Greetings and introductions","تعلّم التحية الرسمية وغير الرسمية، وكيف تبدأ محادثة قصيرة وتنهيها بطريقة طبيعية.","Learn formal and informal greetings and how to start and end a short conversation naturally."],
    ["تقديم نفسك","Introducing yourself","تدرّب على ذكر اسمك وبلدك ودراستك واهتماماتك، ثم كوّن فقرة قصيرة عن نفسك.","Practise saying your name, country, studies, and interests, then build a short self-introduction."],
    ["الضمائر والأسماء","Pronouns and nouns","افهم الضمائر الشخصية وكيف تتغير صيغة الاسم أو أداة التعريف حسب قواعد اللغة.","Understand personal pronouns and how nouns or articles work in this language."],
    ["الأفعال الأساسية","Essential verbs","تعلّم مجموعة من الأفعال الشائعة واستخدمها في جمل بسيطة عن نفسك والآخرين.","Learn common verbs and use them in simple sentences about yourself and other people."],
    ["ترتيب الجملة","Sentence structure","تدرّب على ترتيب الفاعل والفعل والمفعول أو الترتيب المعتمد في اللغة، مع أمثلة مثبتة.","Practise the language's usual sentence order with clear affirmative examples."],
    ["الزمن الحاضر والعادات","Present tense and habits","عبّر عن الروتين والعادات وما تفعله عادةً، ولاحظ تصريف الفعل مع الضمائر.","Talk about routines and habits, noticing how verbs change with different subjects."],
    ["الأرقام والوقت والتاريخ","Numbers, time, and dates","تعلّم الأرقام الأساسية وأيام الأسبوع والشهور، واسأل عن الساعة والموعد.","Learn numbers, weekdays, and months, and practise asking about time and appointments."],
    ["أدوات التعريف والتذكير والتأنيث","Articles and grammatical gender","تعرّف إلى أدوات التعريف والتنكير وقواعد النوع والعدد حيث تنطبق، مع أمثلة من الحياة اليومية.","Study articles and gender or number agreement where relevant, using everyday examples."],
    ["الصفات والوصف","Adjectives and descriptions","صف الأشخاص والأماكن والأشياء، وتدرّب على توافق الصفة مع الاسم عند الحاجة.","Describe people, places, and objects, practising adjective agreement where required."],
    ["تكوين الأسئلة","Asking questions","استخدم أدوات الاستفهام لتسأل عن الأشخاص والأماكن والأسباب والاختيارات.","Use question words to ask about people, places, reasons, and choices."],
    ["النفي والإجابات القصيرة","Negation and short answers","حوّل الجمل إلى النفي، وتدرّب على إجابات نعم ولا والإجابات القصيرة الطبيعية.","Turn statements into negatives and practise natural yes/no and short answers."],
    ["الطعام والطلب في مطعم","Food and ordering at a restaurant","تعلّم أسماء أطعمة ومشروبات وعبارات الطلب والاستفسار عن السعر أو المكونات.","Learn food and drink vocabulary and phrases for ordering and asking about prices or ingredients."],
    ["الاتجاهات والمواصلات","Directions and transportation","اسأل عن الطريق وافهم الاتجاهات الأساسية، وتعلّم مفردات المواصلات والتنقل.","Ask for directions, understand basic route instructions, and learn transport vocabulary."],
    ["التسوق والشراء","Shopping and buying things","تدرّب على السؤال عن المقاس واللون والسعر والكمية، والتعامل مع البائع بأدب.","Practise asking about size, colour, price, and quantity while speaking politely to a shop assistant."],
    ["الحياة اليومية والروتين","Daily life and routines","صف يومك من الصباح إلى المساء، واستخدم كلمات التكرار والتوقيت لربط الأحداث.","Describe your day from morning to evening using frequency and time expressions."],
    ["الاستماع وفهم المحادثات","Listening and understanding conversations","استخدم استراتيجية الاستماع للفكرة العامة ثم التفاصيل، واستخرج الكلمات المفتاحية من حوار قصير.","Listen first for the main idea, then details, and identify key words in a short conversation."],
    ["مشروع المحادثة والتقييم الذاتي","Speaking project and self-assessment","أنجز محادثة قصيرة تجمع التعارف والسؤال عن الوقت وطلب شيء ووصف يومك، ثم راجع نقاط القوة وما يحتاج تدريبًا.","Complete a short conversation combining introductions, asking the time, making a request, and describing your day; then review your progress."]
  ];
  const languages = [
    {id:"spanish",ta:"اللغة الإسبانية",te:"Spanish Language",ga:"ابدأ الإسبانية من الصفر وتواصل بثقة",ge:"Start Spanish from zero and communicate with confidence",da:"مسار تأسيسي عملي في الإسبانية يشمل النطق والقراءة والمفردات والقواعد والمحادثة ومواقف الحياة اليومية.",de:"A practical beginner path through Spanish pronunciation, reading, vocabulary, grammar, conversation, and everyday situations.",ic:"🇪🇸",ac:"#f97316",im:"https://images.unsplash.com/photo-1539037116277-4db20889f2d4?auto=format&fit=crop&w=1000&q=85",v:[["Hola","مرحبًا"],["Gracias","شكرًا"],["Por favor","من فضلك"],["Adiós","وداعًا"],["Sí","نعم"],["No","لا"],["Agua","ماء"],["Libro","كتاب"],["Amigo","صديق"],["Buenos días","صباح الخير"],["¿Cómo estás?","كيف حالك؟"],["Me llamo…","اسمي…"],["No entiendo","لا أفهم"],["¿Dónde está la estación?","أين المحطة؟"],["Quisiera…","أودّ…"]]},
    {id:"german",ta:"اللغة الألمانية",te:"German Language",ga:"ابنِ أساسًا قويًا في الألمانية",ge:"Build a strong foundation in German",da:"تعلّم الألمانية تدريجيًا من الأصوات والحروف إلى الجمل والمواقف اليومية، مع تدريب على أدوات التعريف وتصريف الأفعال.",de:"Learn German step by step, from sounds and letters to sentences and everyday situations, including articles and verb forms.",ic:"🇩🇪",ac:"#facc15",im:"https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=1000&q=85",v:[["Hallo","مرحبًا"],["Danke","شكرًا"],["Bitte","من فضلك"],["Tschüss","وداعًا"],["Ja","نعم"],["Nein","لا"],["Wasser","ماء"],["Buch","كتاب"],["Freund","صديق"],["Guten Morgen","صباح الخير"],["Wie geht es dir?","كيف حالك؟"],["Ich heiße…","اسمي…"],["Ich verstehe nicht","لا أفهم"],["Wo ist der Bahnhof?","أين محطة القطار؟"],["Ich hätte gern…","أودّ…"]]},
    {id:"french",ta:"اللغة الفرنسية",te:"French Language",ga:"تعلّم الفرنسية للنطق والمحادثة",ge:"Learn French for pronunciation and conversation",da:"مسار للمبتدئين في الفرنسية يركّز على النطق والروابط الصوتية والمفردات والقواعد والتواصل في المواقف اليومية.",de:"A beginner French path focused on pronunciation, sound linking, vocabulary, grammar, and communication in everyday situations.",ic:"🇫🇷",ac:"#60a5fa",im:"https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1000&q=85",v:[["Bonjour","مرحبًا / صباح الخير"],["Merci","شكرًا"],["S’il vous plaît","من فضلك"],["Au revoir","وداعًا"],["Oui","نعم"],["Non","لا"],["Eau","ماء"],["Livre","كتاب"],["Ami","صديق"],["Bon matin","صباح الخير"],["Comment ça va ?","كيف حالك؟"],["Je m’appelle…","اسمي…"],["Je ne comprends pas","لا أفهم"],["Où est la gare ?","أين محطة القطار؟"],["Je voudrais…","أودّ…"]]},
    {id:"italian",ta:"اللغة الإيطالية",te:"Italian Language",ga:"اكتشف الإيطالية خطوة بخطوة",ge:"Discover Italian step by step",da:"ابدأ الإيطالية من الصفر: الحروف والنطق والتحيات والتعريف بالنفس والأفعال الأساسية ومحادثات الطعام والسفر والتسوق.",de:"Start Italian from zero: letters, pronunciation, greetings, introductions, essential verbs, and conversations for food, travel, and shopping.",ic:"🇮🇹",ac:"#34d399",im:"https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1000&q=85",v:[["Ciao","مرحبًا"],["Grazie","شكرًا"],["Per favore","من فضلك"],["Arrivederci","وداعًا"],["Sì","نعم"],["No","لا"],["Acqua","ماء"],["Libro","كتاب"],["Amico","صديق"],["Buongiorno","صباح الخير"],["Come stai?","كيف حالك؟"],["Mi chiamo…","اسمي…"],["Non capisco","لا أفهم"],["Dov’è la stazione?","أين المحطة؟"],["Vorrei…","أودّ…"]]},
    {id:"russian",ta:"اللغة الروسية",te:"Russian Language",ga:"ابدأ الروسية وتعلّم السيريلية",ge:"Start Russian and learn Cyrillic",da:"مسار تأسيسي في الروسية يبدأ بالأبجدية السيريلية والأصوات، ثم التحيات والضمائر والأفعال والتعبير عن الاحتياجات اليومية.",de:"A Russian foundation course beginning with the Cyrillic alphabet and sounds, then greetings, pronouns, verbs, and everyday needs.",ic:"🇷🇺",ac:"#93c5fd",im:"https://images.unsplash.com/photo-1513326738677-b964603b136d?auto=format&fit=crop&w=1000&q=85",v:[["Здравствуйте","مرحبًا (رسمي)"],["Спасибо","شكرًا"],["Пожалуйста","من فضلك / العفو"],["До свидания","وداعًا"],["Да","نعم"],["Нет","لا"],["Вода","ماء"],["Книга","كتاب"],["Друг","صديق"],["Доброе утро","صباح الخير"],["Как дела?","كيف حالك؟"],["Меня зовут…","اسمي…"],["Я не понимаю","لا أفهم"],["Где вокзал?","أين محطة القطار؟"],["Я бы хотел(а)…","أودّ…"]]},
    {id:"turkish",ta:"اللغة التركية",te:"Turkish Language",ga:"تعلّم التركية للمحادثات اليومية",ge:"Learn Turkish for everyday conversations",da:"تعلّم التركية من الحروف ذات العلامات الخاصة إلى الانسجام الصوتي وترتيب الجملة واللواحق والتعبيرات المستخدمة يوميًا.",de:"Learn Turkish from its special characters to vowel harmony, sentence order, suffixes, and expressions used every day.",ic:"🇹🇷",ac:"#fb7185",im:"https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=1000&q=85",v:[["Merhaba","مرحبًا"],["Teşekkür ederim","شكرًا"],["Lütfen","من فضلك"],["Hoşça kal","وداعًا"],["Evet","نعم"],["Hayır","لا"],["Su","ماء"],["Kitap","كتاب"],["Arkadaş","صديق"],["Günaydın","صباح الخير"],["Nasılsın?","كيف حالك؟"],["Benim adım…","اسمي…"],["Anlamıyorum","لا أفهم"],["İstasyon nerede?","أين المحطة؟"],["… istiyorum","أريد…"]]},
    {id:"portuguese",ta:"اللغة البرتغالية",te:"Portuguese Language",ga:"تعلّم البرتغالية من الأساسيات إلى الحوار",ge:"Learn Portuguese from basics to conversation",da:"مسار مبتدئ في البرتغالية مع الانتباه لاختلاف النطق بين البرتغالية الأوروبية والبرازيلية، وبناء المفردات والجمل والمحادثة.",de:"A beginner Portuguese path that notes European and Brazilian pronunciation differences while building vocabulary, sentences, and conversation.",ic:"🇵🇹",ac:"#2dd4bf",im:"https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=1000&q=85",v:[["Olá","مرحبًا"],["Obrigado / Obrigada","شكرًا"],["Por favor","من فضلك"],["Adeus","وداعًا"],["Sim","نعم"],["Não","لا"],["Água","ماء"],["Livro","كتاب"],["Amigo / Amiga","صديق / صديقة"],["Bom dia","صباح الخير"],["Como está?","كيف حالك؟"],["Chamo-me…","اسمي…"],["Não entendo","لا أفهم"],["Onde fica a estação?","أين المحطة؟"],["Eu gostaria de…","أودّ…"]]}
  ];
  languages.forEach((c)=>{
    if(DATA.courses.some(x=>x.id===c.id)) return;
    DATA.courses.push({id:c.id,ta:c.ta,te:c.te,ga:c.ga,ge:c.ge,da:c.da,de:c.de,la:"مبتدئ ← متوسط",le:"Beginner → Intermediate",ac:c.ac,ic:c.ic,im:c.im});
    curriculum.forEach((item,i)=>{
      const unit=Math.floor(i/5);
      DATA.lessons.push({id:c.id+"-"+String(i+1).padStart(2,"0"),c:c.id,o:i+1,ma:modules[unit].ar,me:modules[unit].en,ta:item[0],te:item[1],ba:item[2],be:item[3],d:"15–20 دقيقة / 15–20 min",v:"",s:0});
    });
    c.v.forEach((entry,i)=>{
      const alternatives=[c.v[(i+1)%c.v.length][1],c.v[(i+4)%c.v.length][1],c.v[(i+8)%c.v.length][1]];
      const engAlternatives=[c.v[(i+1)%c.v.length][0],c.v[(i+4)%c.v.length][0],c.v[(i+8)%c.v.length][0]];
      DATA.questions.push({c:c.id,qa:"ما معنى التعبير «"+entry[0]+"»؟",qe:'What does "'+entry[0]+'" mean?',oa:[entry[1],...alternatives],oe:[entry[1],...alternatives],k:0});
    });
  });

  // Italian is the first fully authored course: 20 progressive lessons and a 15-question final quiz.
  const itLessons = [
    ["الأبجدية الإيطالية والحروف","The Italian alphabet","تتكوّن الأبجدية الإيطالية الأساسية من 21 حرفًا. تعرّف إلى أسماء الحروف، والحروف الإضافية المستخدمة في الكلمات الأجنبية، وكيف تهجّي اسمك.","Learn the 21 core Italian letters, the extra letters found in loanwords, and how to spell your name."],
    ["الأرقام من صفر إلى مئة","Numbers from zero to one hundred","تعلّم الأرقام من zero إلى cento، ولاحظ تركيب الأعداد مثل ventidue وtrentacinque. تدرب على قول عمرك ورقم هاتفك.","Learn numbers from zero to cento and practise combinations such as ventidue and trentacinque, plus your age and phone number."],
    ["أصوات الإيطالية والنطق","Italian sounds and pronunciation","تدرّب على نطق c وch وg وgh وgli وgn، والفرق بين الحروف المضعّفة. اقرأ كلمات مثل casa وchiave وfamiglia بوضوح.","Practise c/ch, g/gh, gli, gn and double consonants; read casa, chiave and famiglia clearly."],
    ["التحيات والتعبيرات المهذبة","Greetings and polite expressions","استخدم buongiorno وbuonasera وciao، وتعلّم متى تختار التعبير الرسمي، مع per favore وgrazie وprego.","Use buongiorno, buonasera and ciao appropriately, with polite expressions such as per favore, grazie and prego."],
    ["التعارف وتقديم النفس","Meeting people and introducing yourself","كوّن حوارًا بسيطًا: Mi chiamo…، Sono egiziana، Piacere. تعلّم السؤال عن الاسم والبلد واللغة.","Build a short dialogue with Mi chiamo…, Sono egiziana and Piacere; ask about names, countries and languages."],
    ["أدوات التعريف والجنس والعدد","Articles, gender and number","افهم il وlo وla وl’ وi وgli وle، وكيف يتغير الاسم من المفرد إلى الجمع مع أمثلة سهلة.","Understand il, lo, la, l’, i, gli and le, and how Italian nouns change from singular to plural."],
    ["الضمائر وفعل essere","Pronouns and the verb essere","تعلّم io وtu وlui/lei وnoi وvoi وloro، وصرف essere: sono, sei, è, siamo, siete, sono.","Learn subject pronouns and conjugate essere: sono, sei, è, siamo, siete, sono."],
    ["فعل avere والأشياء التي نملكها","Avere and what we have","استخدم avere للتعبير عن الملكية والعمر: Ho un libro، Ho vent’anni. تدرب على النفي والسؤال.","Use avere for possession and age: Ho un libro, Ho vent’anni; practise questions and negatives."],
    ["الأفعال المنتظمة في الحاضر","Regular present-tense verbs","تعرّف إلى نهايات أفعال -are و-ere و-ire، وصرف parlare وprendere وdormire في جمل يومية.","Learn -are, -ere and -ire endings and conjugate parlare, prendere and dormire in everyday sentences."],
    ["ترتيب الجملة والنفي والسؤال","Word order, negatives and questions","ابنِ جملة إيطالية بسيطة، واستخدم non للنفي، وأدوات السؤال chi وche cosa وdove وquando وperché.","Build simple Italian sentences, use non for negatives, and ask with chi, che cosa, dove, quando and perché."],
    ["أيام الأسبوع والوقت والتاريخ","Weekdays, time and dates","تعلّم أيام الأسبوع والشهور، واسأل Che ore sono? وA che ora…? وحدد موعدًا وتاريخًا.","Learn weekdays and months, ask the time, and arrange an appointment or date."],
    ["العائلة والصفات والوصف","Family, adjectives and descriptions","صف أفراد العائلة والمظهر والشخصية، وانتبه إلى توافق الصفات مع الاسم في النوع والعدد.","Describe family, appearance and personality, observing adjective agreement in gender and number."],
    ["الطعام والمقهى والمطعم","Food, cafés and restaurants","تعلّم أسماء الوجبات والمشروبات، واطلب بأدب: Vorrei un caffè، Il conto, per favore.","Learn meal and drink vocabulary and order politely with Vorrei un caffè and Il conto, per favore."],
    ["المنزل والأماكن والاتجاهات","Home, places and directions","صف الغرف والأثاث، واسأل عن مكان شيء باستخدام dov’è، وافهم يمينًا ويسارًا وأمام وخلف.","Describe rooms and furniture, ask where things are with dov’è, and understand basic directions."],
    ["التسوق والألوان والأسعار","Shopping, colours and prices","اسأل Quanto costa? وQuanto costano? وتعلّم الألوان والمقاسات وعبارات الشراء والمساومة المهذبة.","Ask prices, learn colours and sizes, and practise useful shopping phrases."],
    ["الروتين اليومي والأفعال الانعكاسية","Daily routine and reflexive verbs","صف يومك باستخدام mi sveglio وmi alzo وmi preparo، مع كلمات التكرار مثل sempre وspesso وmai.","Describe your routine with reflexive verbs and frequency words such as sempre, spesso and mai."],
    ["الماضي القريب passato prossimo","The passato prossimo","عبّر عن أحداث انتهت باستخدام avere أو essere مع اسم المفعول: Ho studiato، Sono andata. تعرّف إلى المطابقة الأساسية.","Talk about completed events using avere or essere with past participles; learn basic agreement."],
    ["المستقبل والخطط والآراء","Future plans and opinions","تحدث عن خططك باستخدام المستقبل القريب andare a + infinitive، وعبّر عن رأيك باستخدام penso che وsecondo me.","Talk about plans with andare a + infinitive and express opinions with penso che and secondo me."],
    ["المحادثات العملية وحل المواقف","Practical conversations and problem solving","تدرّب على حوار في الفندق ومحطة القطار، وطلب المساعدة، وشرح مشكلة، وطلب إعادة الكلام ببطء.","Practise hotel and station dialogues, asking for help, explaining a problem and requesting repetition."],
    ["بناء فقرة ومحادثة متكاملة","Writing a paragraph and a complete conversation","اكتب فقرة مترابطة عن نفسك ويومك وخططك، ثم قدّم محادثة تجمع الماضي والحاضر والمستقبل وأسئلة المتابعة.","Write a connected paragraph about yourself, your day and plans, then hold a conversation using past, present and future."]
  ];
  const itCourse = DATA.courses.find(x=>x.id==="italian");
  if(itCourse){
    itCourse.ga="من الحروف والنطق إلى المحادثة والكتابة بثقة";
    itCourse.ge="From the alphabet and pronunciation to confident conversation and writing";
    itCourse.da="كورس إيطالي متدرج من الصفر: الأبجدية والأرقام والنطق، ثم القواعد والمفردات والمحادثات، وصولًا إلى الماضي والمستقبل وكتابة فقرات متكاملة.";
    itCourse.de="A progressive Italian course from zero: alphabet, numbers and pronunciation, followed by grammar, vocabulary, conversations, past and future tenses, and connected writing.";
    DATA.lessons=DATA.lessons.filter(x=>!(x.c==="italian"));
    const italianVideoByLesson = {
      1:"ONyQ6qvsWuI",
      2:"GLm9u57WoLg",
      3:"UF1nqgmXwew",
      4:"pCpR8wo5YVQ",
      13:"9sydoCM-zBE",
      16:"KYH9wNrMK5M",
      17:"sOuSnbXJ4eM"
    };
    itLessons.forEach((x,i)=>{
      const n=i+1, video=italianVideoByLesson[n];
      DATA.lessons.push({id:"italian-"+String(n).padStart(2,"0"),c:"italian",o:n,ma:modules[Math.floor(i/5)].ar,me:modules[Math.floor(i/5)].en,ta:x[0],te:x[1],ba:x[2],be:x[3],d:"20–30 دقيقة / 20–30 min",...(video?{v:video}:{}) ,s:0});
    });
  }
  const itQuiz = [
    ["كم عدد الحروف الأساسية في الأبجدية الإيطالية؟","How many core letters are in the Italian alphabet?",["21","26","28","30"],0],
    ["ما معنى buongiorno؟","What does buongiorno mean?",["صباح الخير","مساء الخير","إلى اللقاء","شكرًا"],0],
    ["أي كلمة تعني «شكرًا»؟","Which word means “thank you”?",["Grazie","Prego","Scusa","Ciao"],0],
    ["ما الضمير الذي يعني «أنا»؟","Which pronoun means “I”?",["io","tu","noi","loro"],0],
    ["ما التصريف الصحيح لـ essere مع io؟","What is the correct form of essere with io?",["sono","sei","è","siamo"],0],
    ["أي أداة تعريف تناسب غالبًا كلمة ragazza؟","Which article usually goes with ragazza?",["la","il","lo","gli"],0],
    ["ما معنى venti؟","What does venti mean?",["عشرون","اثنا عشر","ثلاثون","مئة"],0],
    ["أي عبارة تعني «لا أفهم»؟","Which phrase means “I do not understand”?",["Non capisco","Mi chiamo","Come stai?","A presto"],0],
    ["أي نهاية ترتبط غالبًا بالفعل المنتظم parlare مع io؟","Which ending does regular parlare take with io?",["-o","-i","-a","-iamo"],0],
    ["ما أداة النفي الأساسية؟","What is the basic negation word?",["non","che","dove","con"],0],
    ["كيف تسأل «كم الساعة؟»؟","How do you ask “What time is it”?",["Che ore sono?","Quanto costa?","Come ti chiami?","Dove vai?"],0],
    ["ما معنى famiglia؟","What does famiglia mean?",["عائلة","مدينة","مدرسة","محطة"],0],
    ["أي عبارة مناسبة لطلب شيء بأدب؟","Which phrase politely expresses what you would like?",["Vorrei…","Non so","Arrivederci","Ieri"],0],
    ["أي جملة تعبّر عن حدث ماضٍ؟","Which sentence describes a completed past event?",["Ho studiato ieri","Studio adesso","Studierò domani","Studio ogni giorno"],0],
    ["ما معنى secondo me؟","What does secondo me mean?",["في رأيي","من فضلك","بعد قليل","على اليمين"],0]
  ];
  DATA.questions=DATA.questions.filter(x=>x.c!=="italian");
  const itOptionEnglish = {"21":"21","26":"26","28":"28","30":"30","صباح الخير":"Good morning","مساء الخير":"Good evening","إلى اللقاء":"Goodbye","شكرًا":"Thank you","Grazie":"Grazie","Prego":"You're welcome","Scusa":"Excuse me","Ciao":"Hello / bye","io":"I","tu":"you (singular)","noi":"we","loro":"they","sono":"am","sei":"are","è":"is","siamo":"are (we)","la":"the (feminine)","il":"the (masculine)","lo":"the (masculine, special form)","gli":"the (masculine plural)","عشرون":"twenty","اثنا عشر":"twelve","ثلاثون":"thirty","مئة":"one hundred","Non capisco":"I do not understand","Mi chiamo":"My name is","Come stai?":"How are you?","A presto":"See you soon","-o":"-o","-i":"-i","-a":"-a","-iamo":"-iamo","non":"not","che":"what / that","dove":"where","con":"with","Che ore sono?":"What time is it?","Quanto costa?":"How much does it cost?","Come ti chiami?":"What is your name?","Dove vai?":"Where are you going?","عائلة":"family","مدينة":"city","مدرسة":"school","محطة":"station","Vorrei…":"I would like…","Non so":"I don't know","Arrivederci":"Goodbye","Ieri":"Yesterday","Ho studiato ieri":"I studied yesterday","Studio adesso":"I am studying now","Studierò domani":"I will study tomorrow","Studio ogni giorno":"I study every day","في رأيي":"in my opinion","من فضلك":"please","بعد قليل":"soon","على اليمين":"on the right"};
  itQuiz.forEach(q=>DATA.questions.push({c:"italian",qa:q[0],qe:q[1],oa:q[2],oe:q[2].map(x=>itOptionEnglish[x]||x),k:q[3]}));

  window.NEXORA_LANGUAGE_ACADEMY={courseIds:languages.map(x=>x.id),addedAt:"2026-12-22"};
  if (typeof render === "function" && document.getElementById("siteShell")?.style.display !== "none") render();
})();