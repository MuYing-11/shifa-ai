// Langue de l'interface : français ou arabe. Le français reste la source ; ce fichier traduit les textes affichés.
// Ne sont PAS traduits : les consignes d'ordonnance, les fiches relues et les messages médicaux envoyés par le serveur
// (ils attendent une relecture médicale en arabe), ni l'espace médecin.
(function(){
const CLE='shifa_langue';
let langue='fr';
try{ langue=localStorage.getItem(CLE)==='ar'?'ar':'fr'; }catch(e){ /* navigation privée */ }
const medecin=location.pathname.startsWith('/medecin');
const AR={
// accueil, connexion, comptes
'Votre carnet de diabète qui vous rappelle, vous écoute et prépare le contrôle.':'دفتر السكري الذي يذكّرك، يستمع إليك ويحضّر موعد المراقبة.',
'Pour le patient, son proche et son médecin. En français et en tunisien.':'للمريض، لقريبه ولطبيبه. بالفرنسية، بالعربية وبالدارجة التونسية.',
'Données fictives pour le hackathon HackNHeal 2026. Shifa AI ne pose pas de diagnostic et ne donne aucune dose.':'بيانات وهمية خاصة بهاكاثون HackNHeal 2026. Shifa AI لا يشخّص ولا يحدّد أي جرعة.',
'Données fictives (hackathon). Ne saisissez aucune vraie donnée de santé.':'بيانات وهمية (هاكاثون). لا تُدخل أي بيانات صحية حقيقية.',
'Je suis patient':'أنا مريض','Me connecter ou créer mon compte':'الدخول أو إنشاء حسابي',
'Je suis un proche':'أنا قريب','Suivre la journée de mon proche avec son code':'متابعة يوم قريبي بواسطة رمزه',
'Je suis médecin':'أنا طبيب','Espace médecin : mes patients et leurs rapports':'فضاء الطبيب: مرضاي وتقاريرهم',
"Installer l'application":'تثبيت التطبيق','Installer':'تثبيت','Installer Shifa AI':'تثبيت Shifa AI',
"Installez Shifa AI sur ce téléphone : il s'ouvrira comme une application, avec son icône.":'ثبّت Shifa AI على هذا الهاتف: سيُفتح كتطبيق، بأيقونته.',
"Shifa AI s'ouvrira ensuite comme une application, avec son icône.":'بعدها سيُفتح Shifa AI كتطبيق، بأيقونته.',
"Dans Chrome : ouvrez le menu ⋮, puis « Installer l'application » ou « Ajouter à l'écran d'accueil ».":'في Chrome: افتح القائمة ⋮ ثم «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».',
"Dans Chrome, ouvrez le menu ⋮ en haut à droite, puis « Installer l'application » ou « Ajouter à l'écran d'accueil ».":'في Chrome، افتح القائمة ⋮ في الأعلى، ثم «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».',
"Dans Safari, touchez le bouton Partager, puis « Sur l'écran d'accueil ».":'في Safari، اضغط على زر المشاركة ثم «إضافة إلى الشاشة الرئيسية».',
"Sur iPhone : touchez le bouton Partager de Safari, puis « Sur l'écran d'accueil ».":'على iPhone: اضغط على زر المشاركة في Safari ثم «إضافة إلى الشاشة الرئيسية».',
'Patient':'مريض','Médecin':'طبيب','Bon retour':'مرحبا بعودتك','Entrez votre numéro et votre code secret.':'أدخل رقم هاتفك ورمزك السري.',
'Numéro de téléphone':'رقم الهاتف','Code secret (6 chiffres)':'الرمز السري (6 أرقام)','Me connecter':'دخول',
'Pas encore de compte ? Créer mon compte':'ليس لديك حساب؟ أنشئ حسابي','Créer mon compte':'إنشاء حسابي',
'Quelques informations, et votre carnet est prêt.':'بعض المعلومات، ويصبح دفترك جاهزا.','Prénom':'الاسم',
'Année de naissance':'سنة الميلاد','Choisissez un code secret de 6 chiffres':'اختر رمزا سريا من 6 أرقام','Retapez le code secret':'أعد كتابة الرمز السري',
"J'ai déjà un compte : me connecter":'لديّ حساب: دخول','Le compte de mon proche':'حساب قريبي','Créer son compte':'إنشاء حسابه',
'Pour un patient sans smartphone. Faites-le ensemble : vous saisirez ensuite à sa place, depuis votre téléphone.':'لمريض ليس لديه هاتف ذكي. قوما بذلك معا: بعدها ستُدخل البيانات مكانه من هاتفك.',
'Votre prénom (vous, le proche)':'اسمك (أنت، القريب)','Son prénom (le patient)':'اسمه (المريض)','Son année de naissance':'سنة ميلاده',
'Son numéro de téléphone (même à touches)':'رقم هاتفه (حتى لو كان هاتفا عاديا)','Choisissez ensemble un code secret de 6 chiffres':'اختارا معا رمزا سريا من 6 أرقام',
"Mon proche est d'accord pour que je saisisse ses mesures et ses papiers":'قريبي موافق على أن أُدخل قياساته وأوراقه',
"J'ai déjà un code de proche":'لديّ رمز قريب','Vérifiez les champs et réessayez.':'تحقق من الخانات وحاول مجددا.',"Vérifiez l'année de naissance.":'تحقق من سنة الميلاد.',
'Votre code de proche :':'رمز القريب الخاص بك:','Ouvrir son espace':'فتح فضائه',
// journée
'Bonjour':'مرحبا','Ma journée':'يومي','Sa journée':'يومه','Carnet':'الدفتر','Mon carnet':'دفتري','Mon plan':'خطتي','Proches':'الأقارب','Mes proches':'أقاربي',
'Mon médecin':'طبيبي','Mon profil':'ملفي',"Aujourd'hui":'اليوم','Ce jour-là':'ذلك اليوم','Tout est fait':'تمّ كل شيء','rien de prévu':'لا شيء مبرمج',
'fait':'تمّ','en retard':'متأخر','à venir':'قادم','Fait':'تمّ','Pris':'أُخذ','Pas encore':'ليس بعد','Pas encore confirmé':'لم يُؤكَّد بعد',
"C'est pris":'أخذته',"Je confirme : c'est pris":'أؤكد: أخذته','Mesurer maintenant':'القياس الآن','Saisir sa mesure':'إدخال قياسه',
'Je ne me sens pas bien':'لا أشعر أنني بخير','Parler':'تكلّم','Parler à Shifa AI':'تكلّم مع Shifa AI','Poser une question':'طرح سؤال',
"Rien de prévu aujourd'hui.":'لا شيء مبرمج اليوم.',"Aucun rappel ce jour-là. Votre plan se remplit dans l'onglet « Mon plan ».":'لا تذكير في ذلك اليوم. تُملأ خطتك في تبويب «خطتي».',
'Se déconnecter':'خروج','Actualiser':'تحديث','Fermer':'إغلاق','Compris':'فهمت',"J'ai compris":'فهمت','Terminé':'انتهى','Modifier':'تعديل','Ajouter':'إضافة','Enregistrer':'حفظ',
'Oui':'نعم','Non':'لا','Je ne sais pas':'لا أعرف','Ne sait pas':'لا يعرف','Autre':'أخرى','Réessayez.':'حاول مجددا.','Réessayez dans un instant.':'حاول بعد قليل.',
'Contrôle':'المراقبة','Prochain contrôle':'المراقبة القادمة','Jour du contrôle':'يوم المراقبة','pas de contrôle prévu':'لا مراقبة مبرمجة',
'Avant votre contrôle':'قبل مراقبتك','Avant son contrôle':'قبل مراقبته','Envoyer mes réponses':'إرسال أجوبتي','Envoyer ses réponses':'إرسال أجوبته',
'Merci, vos réponses seront montrées à votre médecin.':'شكرا، ستُعرض أجوبتك على طبيبك.','Merci, ses réponses seront montrées à son médecin.':'شكرا، ستُعرض أجوبته على طبيبه.',
// moments
'À jeun':'على الريق','À jeun, au réveil':'على الريق، عند الاستيقاظ','Avant le déjeuner':'قبل الغداء','2 h après le déjeuner':'ساعتان بعد الغداء',
'Avant le dîner':'قبل العشاء','2 h après le dîner':'ساعتان بعد العشاء','Coucher':'عند النوم','Nuit':'الليل','Matin':'الصباح','Midi':'الظهر','Soir':'المساء',
'Av. déj.':'قبل الغداء','Ap. déj.':'بعد الغداء','Av. dîner':'قبل العشاء','Ap. dîner':'بعد العشاء','Avant repas':'قبل الأكل','Après repas':'بعد الأكل','Autre moment':'وقت آخر',
// mesure
'Quelle mesure ?':'أي قياس؟',"Choisissez le moment, puis photographiez l'écran du lecteur.":'اختر الوقت، ثم صوّر شاشة جهاز القياس.',
'Photographier mon lecteur':'تصوير جهاز القياس','Photographier son lecteur':'تصوير جهاز قياسه','Son lecteur de glycémie':'جهاز قياس السكر الخاص به',
'Je lis votre lecteur…':'أقرأ جهازك…','Je lis son lecteur…':'أقرأ جهازه…','Le lecteur affiche':'الجهاز يُظهر',"C'est juste":'صحيح','Valeur':'القيمة',
'Taper la valeur':'كتابة القيمة','Ajouter un médicament à la main':'إضافة دواء يدويا','Ajouter un médicament':'إضافة دواء','Nom du médicament':'اسم الدواء',"Dose et consigne, comme sur l'ordonnance":'الجرعة والتعليمات كما في الوصفة','À quelle heure ?':'في أي ساعة؟','Ou une autre heure :':'أو ساعة أخرى:',"Recopiez exactement ce que le médecin a écrit sur l'ordonnance. Shifa AI ne calcule et ne change aucune dose.":'انقل بالضبط ما كتبه الطبيب في الوصفة. Shifa AI لا يحسب ولا يغيّر أي جرعة.','Médicament ajouté':'تمّت إضافة الدواء','Retirer':'حذف','Annuler':'إلغاء',"Je n'arrive pas à lire l'écran. Tapez la valeur affichée :":'لا أستطيع قراءة الشاشة. اكتب القيمة الظاهرة:','Tapez la valeur affichée par le lecteur :':'اكتب القيمة التي يُظهرها الجهاز:',
"Je n'arrive pas à lire cette photo.":'لا أستطيع قراءة هذه الصورة.','Mesure enregistrée':'تمّ حفظ القياس',
"La valeur n'a pas été enregistrée. Vérifiez-la et recommencez.":'لم تُحفظ القيمة. تحقق منها وأعد المحاولة.',
'Date et heure de la mesure':'تاريخ وساعة القياس',"Date et heure de la mesure (corrigez si ce n'était pas maintenant) :":'تاريخ وساعة القياس (صحّح إن لم يكن الآن):',
"Heure lue sur l'écran du lecteur :":'الساعة المقروءة على شاشة الجهاز:','Noté avec votre prochaine mesure (touchez pour retirer) :':'يُسجَّل مع قياسك القادم (اضغط للحذف):',
'Saisi par un proche':'أدخله قريب',
// carnet
'Vos mesures, telles que votre médecin les verra.':'قياساتك، كما سيراها طبيبك.','Les 14 derniers jours':'آخر 14 يوما',
'En rouge : sous 0,70 g/L. Les valeurs sont en g/L.':'بالأحمر: أقل من 0,70 غ/ل. القيم بالغرام في اللتر.',
'Pas encore de mesure. Votre première photo du lecteur apparaîtra ici.':'لا قياس بعد. ستظهر هنا أول صورة لجهازك.',
'La feuille du médecin':'ورقة الطبيب','Photographier la feuille du médecin':'تصوير ورقة الطبيب','Je lis votre feuille…':'أقرأ ورقتك…','Je lis la feuille…':'أقرأ الورقة…',
'Cochez celles qui sont justes, en comparant avec la photo.':'ضع علامة على الصحيحة، بالمقارنة مع الصورة.','La photo, pour comparer':'الصورة، للمقارنة',
'Ajouter au carnet':'إضافة إلى الدفتر','Ajouter à son carnet':'إضافة إلى دفتره','Déjà dans le carnet':'موجود في الدفتر','Voir mon carnet':'عرض دفتري','À vérifier':'للتحقق',
// plan
'Ce que votre médecin a prescrit.':'ما وصفه طبيبك.','Photographier mon ordonnance':'تصوير وصفتي الطبية','Son ordonnance':'وصفته الطبية',
'Je lis votre ordonnance…':'أقرأ وصفتك…',"Je lis l'ordonnance…":'أقرأ الوصفة…','Ordonnance lue':'تمّت قراءة الوصفة',"Date lue sur l'ordonnance":'التاريخ المقروء على الوصفة',
'Pas de date notée':'لا تاريخ مسجّل','Nom non reconnu':'اسم غير معروف','Enregistrer dans mon plan':'حفظ في خطتي','Enregistrer dans son plan':'حفظ في خطته',
"Le plan n'a pas été enregistré":'لم تُحفظ الخطة','Voir mon plan':'عرض خطتي',
"Votre plan n'est pas encore saisi. Remplissez-le avec votre médecin, votre pharmacien ou un proche, à partir de l'ordonnance.":'خطتك لم تُدخل بعد. املأها مع طبيبك أو صيدليّك أو أحد أقاربك، انطلاقا من الوصفة.',
"Son plan n'est pas encore saisi : commencez par photographier son ordonnance.":'خطته لم تُدخل بعد: ابدأ بتصوير وصفته.',
// proches et médecin
"Un proche peut être prévenu si une prise n'est pas confirmée ou si votre sucre est bas.":'يمكن تنبيه قريب إذا لم تُؤكَّد جرعة أو إذا كان سكرك منخفضا.',
'Ajouter un proche':'إضافة قريب','Prénom du proche':'اسم القريب','Créer son code':'إنشاء رمزه','Le code de votre proche':'رمز قريبك',
"Votre proche l'entre sur la page « Espace aidant ».":'يُدخله قريبك في صفحة «فضاء القريب».','Peut voir vos rappels et vos alertes':'يمكنه رؤية تذكيراتك وتنبيهاتك',
"Retirer l'accès":'سحب الإذن','Accès retiré':'تمّ سحب الإذن','Créer le compte de mon proche':'إنشاء حساب قريبي',
"Donnez un code à votre médecin : il pourra lire votre rapport pendant 30 jours, sur l'espace médecin.":'أعطِ رمزا لطبيبك: سيتمكن من قراءة تقريرك لمدة 30 يوما في فضاء الطبيب.',
'Créer un code pour mon médecin':'إنشاء رمز لطبيبي','Code pour votre médecin':'رمز لطبيبك','Peut lire votre rapport':'يمكنه قراءة تقريرك',
// profil
'Affichage (automatique : grand à partir de 65 ans)':'العرض (تلقائي: كبير ابتداء من 65 سنة)','Automatique':'تلقائي','Grand affichage':'عرض كبير','Standard':'عادي',
'Je vis seul(e)':'أعيش وحدي','Ramadan':'رمضان','Enregistrer mon profil':'حفظ ملفي','Profil enregistré.':'تمّ حفظ الملف.',
// notifications
'Activer les notifications':'تفعيل الإشعارات',"Recevez vos rappels à l'heure, même quand l'application est fermée.":'استقبل تذكيراتك في وقتها، حتى والتطبيق مغلق.',
'Notifications activées sur ce téléphone.':'الإشعارات مفعّلة على هذا الهاتف.',"Les notifications n'ont pas pu être activées.":'تعذّر تفعيل الإشعارات.',
'Les notifications sont bloquées pour Shifa AI. Pour les recevoir, autorisez-les dans les réglages du site, dans Chrome.':'الإشعارات محجوبة عن Shifa AI. لاستقبالها، اسمح بها في إعدادات الموقع في Chrome.',
// voix et questions
'Dites ce qui se passe':'قل ما الذي يحدث','Appuyez, parlez en tunisien ou en français, puis appuyez encore.':'اضغط، تكلّم بالدارجة التونسية أو بالفرنسية، ثم اضغط مجددا.',
'Commencer à parler':'ابدأ الكلام','Je vous écoute… Appuyez pour arrêter.':'أستمع إليك… اضغط للتوقف.','Arrêter':'توقف','Je réfléchis…':'أفكّر…',
"Je n'ai pas bien entendu.":'لم أسمع جيدا.',"Voici ce que j'ai compris":'هذا ما فهمته',
"Shifa AI n'a pas accès au micro. Autorisez-le dans le navigateur.":'Shifa AI لا يستطيع استعمال الميكروفون. اسمح به في المتصفح.',
"Le micro n'est pas disponible ici : ouvrez Shifa AI à l'adresse 127.0.0.1 ou en https.":'الميكروفون غير متاح هنا: افتح Shifa AI على العنوان 127.0.0.1 أو عبر https.',
'Quand vous ne vous sentiez pas bien':'عندما لم تكن بخير','Envoyer au médecin':'إرسال إلى الطبيب','Envoyer la question au médecin':'إرسال السؤال إلى الطبيب',
'Question':'سؤال','Votre question':'سؤالك','Réponse':'الجواب','Demander':'اسأل','Question envoyée':'تمّ إرسال السؤال','Question envoyée ✓':'تمّ إرسال السؤال ✓',
"La question n'a pas été envoyée":'لم يُرسل السؤال','Question invalide.':'سؤال غير صالح.','Une question au médecin':'سؤال للطبيب','Une question pour son médecin':'سؤال لطبيبه',
'Ajouter ma question au rapport du médecin':'إضافة سؤالي إلى تقرير الطبيب','Ajoutée au rapport ✓':'أُضيف إلى التقرير ✓',
'Shifa AI répond seulement avec des fiches relues par un médecin. Il ne donne jamais de dose.':'Shifa AI يجيب فقط ببطاقات راجعها طبيب. لا يعطي أي جرعة أبدا.',
"Fiche choisie par mots-clés : l'IA n'a pas répondu.":'بطاقة مختارة بالكلمات المفتاحية: الذكاء الاصطناعي لم يُجب.',
'Votre question sera montrée à votre médecin au prochain contrôle.':'سيُعرض سؤالك على طبيبك في المراقبة القادمة.',
'Ex. : je peux jeûner pendant le Ramadan ?':'مثال: هل أستطيع الصيام في رمضان؟',"Ex. : faut-il changer l'heure du comprimé du soir ?":'مثال: هل يجب تغيير ساعة حبة المساء؟',
'Merci pour vos mesures de ces derniers jours. Chacune aide votre médecin.':'شكرا على قياساتك في الأيام الأخيرة. كل قياس يساعد طبيبك.',
// espace proche
'Espace proche':'فضاء القريب','Suivez la journée de votre proche et, sans smartphone, saisissez à sa place.':'تابع يوم قريبك، وإن لم يكن لديه هاتف ذكي، أدخل البيانات مكانه.',
'Code':'الرمز','Code du patient':'رمز المريض','Code à 10 caractères':'رمز من 10 حروف','Code invalide.':'رمز غير صالح.',"Entrez le code qu'il a créé dans son application.":'أدخل الرمز الذي أنشأه في تطبيقه.',
'Se souvenir de ce code sur ce téléphone':'تذكّر هذا الرمز على هذا الهاتف','Oublier ce code sur ce téléphone':'نسيان هذا الرمز على هذا الهاتف',
'Ce code est invalide ou a été retiré. Demandez un nouveau code à votre proche.':'هذا الرمز غير صالح أو تمّ سحبه. اطلب رمزا جديدا من قريبك.',
'Ce patient est introuvable.':'لم يُعثر على هذا المريض.','Sa journée, mise à jour à chaque ouverture.':'يومه، يُحدَّث عند كل فتح.','Revenir à sa journée':'العودة إلى يومه',
'Rien à signaler':'لا شيء يُذكر','Rien à signaler pour le moment.':'لا شيء يُذكر حاليا.','Notification':'إشعار',
"Posez-lui ces questions, au téléphone si besoin, et notez ses réponses. Le médecin verra qu'elles ont été notées par vous.":'اطرح عليه هذه الأسئلة، بالهاتف إن لزم، وسجّل أجوبته. سيرى الطبيب أنك أنت من سجّلها.',
'Le médecin la verra au prochain contrôle, avec la mention « posée par le proche ».':'سيراه الطبيب في المراقبة القادمة، مع ملاحظة «طرحه القريب».',
};
const REGLES=[
[/^Bonjour, (.+)$/,'مرحبا، $1'],[/^Prochain contrôle : (.+)$/,'المراقبة القادمة: $1'],[/^Prochain : (.+)$/,'القادم: $1'],
[/^(\d+) à confirmer$/,'$1 في انتظار التأكيد'],[/^sur (\d+) aujourd'hui$/,'من $1 اليوم'],[/^sur (\d+) ce jour-là$/,'من $1 ذلك اليوم'],
[/^Pour le contrôle du (.+)$/,'لمراقبة يوم $1'],[/^(\d+) mesures sur (\d+)$/,'$1 قياسات من $2'],
[/^Les (\d+) jours avant, Shifa AI vous rappelle 5 mesures par jour\.$/,'خلال $1 أيام قبلها، يذكّرك Shifa AI بـ 5 قياسات في اليوم.'],
[/^(.+) : accès jusqu'au (.+)$/,'$1: الإذن حتى $2'],[/^Code pour (.+)$/,'رمز لـ $1'],[/^Saisir pour (.+)$/,'الإدخال لـ $1'],
[/^Le compte de (.+) est prêt$/,'حساب $1 جاهز'],[/^Le lecteur affiche (.+)$/,'الجهاز يُظهر $1'],[/^Enregistrer « (.+) »$/,'حفظ «$1»'],
[/^(\d+) mesures ajoutées au carnet$/,'أُضيفت $1 قياسات إلى الدفتر'],[/^En français : (.+)$/,'بالفرنسية: $1'],[/^Fiche relue par : (.+)$/,'بطاقة راجعها: $1'],
[/^Votre question pour le médecin : « (.+) »$/,'سؤالك للطبيب: «$1»'],[/^(.+) ne se sentait pas bien$/,'$1 لم يكن بخير'],
[/^Soyez prévenu sur ce téléphone si (.+) ne confirme pas une prise ou si son sucre est bas\.$/,'ستُنبَّه على هذا الهاتف إذا لم يؤكد $1 جرعة أو إذا كان سكره منخفضا.'],
[/^Mesure pour votre contrôle \(jour (\d+) sur (\d+)\) : (.+)\.$/,(m,a,b,c)=>'قياس لمراقبتك (اليوم '+a+' من '+b+'): '+({'à jeun, au réveil':'على الريق، عند الاستيقاظ','avant le déjeuner':'قبل الغداء','2 h après le déjeuner':'ساعتان بعد الغداء','avant le dîner':'قبل العشاء','2 h après le dîner':'ساعتان بعد العشاء'}[c]||c)+'.'],
[/^Écrit sur la feuille : (.+)$/,'مكتوب على الورقة: $1'],[/^À vérifier : (.+)$/,'للتحقق: $1'],
];
function traduire(s){
  const t=s.trim(); if(!t) return null;
  let r=AR[t];
  if(r===undefined){ for(const [re,rem] of REGLES){ if(re.test(t)){ r=t.replace(re,rem); break; } } }
  return r===undefined ? null : s.replace(t, ()=>r);
}
const faits=new WeakMap();
function noeud(n){
  if(faits.get(n)===n.nodeValue) return;
  const r=traduire(n.nodeValue); if(r!==null) n.nodeValue=r;
  faits.set(n, n.nodeValue);
}
function parcourir(racine){
  if(racine.nodeType===3){ noeud(racine); return; }
  if(racine.nodeType!==1 || racine.tagName==='SCRIPT' || racine.tagName==='STYLE') return;
  const w=document.createTreeWalker(racine, NodeFilter.SHOW_TEXT); let n; while((n=w.nextNode())) noeud(n);
  const els=[racine, ...racine.querySelectorAll('[placeholder],[aria-label]')];
  for(const e of els){ for(const a of ['placeholder','aria-label']){ const v=e.getAttribute && e.getAttribute(a); if(v){ const r=traduire(v); if(r!==null) e.setAttribute(a, r); } } }
}
function boutonLangue(){
  if(medecin) return;
  const b=document.createElement('button'); b.type='button'; b.className='b-langue';
  b.textContent=langue==='ar'?'Français':'العربية'; b.lang=langue==='ar'?'fr':'ar';
  b.setAttribute('aria-label', langue==='ar'?'Passer en français':'التحويل إلى العربية');
  b.onclick=()=>{ try{ localStorage.setItem(CLE, langue==='ar'?'fr':'ar'); }catch(e){ /* rien */ } location.reload(); };
  document.body.append(b);
}
if(langue==='ar' && !medecin){
  document.documentElement.lang='ar'; document.documentElement.dir='rtl';
  window.dateFr=function(iso, opts){ return new Date(iso+'T12:00:00').toLocaleDateString('ar-TN', opts); };
  parcourir(document.body);
  new MutationObserver((ms)=>{ for(const m of ms){ if(m.type==='characterData') noeud(m.target); else m.addedNodes.forEach(parcourir); } })
    .observe(document.body, {childList:true, subtree:true, characterData:true});
}
boutonLangue();
})();
