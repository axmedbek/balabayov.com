/** An image inside a publication's body. */
export interface PublicationImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Show at natural size, centered, instead of full width (for small images). */
  centered?: boolean;
}

/** An outbound link found inside a paragraph, preserved from the original article. */
export interface PublicationLink {
  text: string;
  href: string;
}

/** A body block of a publication article. */
export type PublicationBlock =
  | { type: "paragraph"; text: string; links?: PublicationLink[] }
  | { type: "heading"; text: string; links?: PublicationLink[] }
  | { type: "image"; image: PublicationImage }
  | { type: "source"; label: string; href: string };

export interface Publication {
  slug: string;
  title: string;
  /** Date label shown on the index card, e.g. "İyun, 2019-cu il." */
  dateLabel: string;
  /** Outlet the piece appeared in, e.g. "Ünvanımız Azərbaycandır". Omit for pieces written for this site. */
  outlet?: string;
  /** Author credit, when the original article named one. */
  byline?: string;
  cover: PublicationImage;
  blocks: PublicationBlock[];
}

export const publications: Publication[] = [
  {
    slug: "efsanevi-tarimin-sedefi-dusdu",
    title: "Əfsanəvi tarımın sədəfi düşdü",
    dateLabel: "Dekabr, 2026-cı il.",
    byline: "İlqar İmamverdiyev",
    cover: {
      src: "/images/pub-1-louvre.jpg",
      alt: "Balabəy Balabəyovun Heydər Əliyevə ərmağan etdiyi sədəfli tar",
      width: 1500,
      height: 1165,
    },
    blocks: [
      {
        type: "paragraph",
        text: "İlqar İmamverdiyev — professor, sənətşünaslıq elmləri doktoru, Türk Xalq Musiqisinə Xidmət mükafatçısı",
      },
      {
        type: "paragraph",
        text: "Uzun müddətdi ki, zəng etməyə gücüm yetmirdi. Bu gün telefonumda Balabəyin telefonuma qeyd etdiyim zəngi gələndə tərəddüd etdim, qorxurdum ki, bəd xəbər verilməsin. Qorxduğum gerçək imiş sən demə. Balabəyin səsini dinləmək arzusunda olsam da, bu dəfə nəsib olmadı. Bir xanımın kədərə bələnmiş nisgilli səsi məni çaşdırdı. Səsinin titrəməsini dinləyərkən, heç xoş xəbərin olmadığını həmin an anladım. Üç gün öncə hadisənin olmasını xəbər verəndə dinləmək çox çətindir ən əziz adamımı itirmək. Fəxr etdiyim, qürurlanıb öyündüyüm dahi şəxsiyyət, insanlığın, həssalığın, zərifliyin, abır-həyalığın, əxlaqın timsalı, tayı-bərabəri olmayan Balabəy adlı əziz sənətkar övladımızın nadidə örnəyini.",
      },
      {
        type: "paragraph",
        text: "Bəli, Azərbaycan tarixində əfsanəvi əl işlərin əfsanəvi sənətkarı olan Balabəy Balabəyov adlı Dan ulduzu ömrünün 60-ıncı ilinə kimi parladı və pünhanca söndü də getdi. Müəmmalı məkana axan ulduzlardan biri də Balabəy Balabəyov oldu nə yazıq ki... Əfsanəvi əl işləri ilə yeri-göyü lərzəyə salırdı. Mənim kəşf etdiyim fantastik təfəkkür sahibi nə yerə sığırdı, nə göyə. Onun mübarək əllərində zühur edən əl işləri bir möcüzə, əsl sənət əsərləri içərisində nur idi, inci idi, dürr-gövhər idi, mücövhər idi. Qədrini sağlığında layiqincə bilmədik səd heyif. Fanatik çalışmalarıyla, səbirlə, rəvanla rekord üstünə rekord qazandırırdı mənim tanıdığım 40 il ərzində.",
      },
      {
        type: "image",
        image: {
          src: "/images/pub-1-louvre.jpg",
          alt: "Tar ustası Balabəy Balabəyovun Heydər Əliyevə ərmağan etdiyi sədəfli tar",
          width: 1500,
          height: 1165,
        },
      },
      {
        type: "paragraph",
        text: "Tar ustası Balabəy Balabəyovun Azərbaycan Respublikasının Prezidenti, Ulu öndərimiz Heydər Əliyevə ərmağan etdiyi sədəfli tar.",
      },
      {
        type: "paragraph",
        text: "Balabəy mənim özüm üçün kəşf etdiyim, qeyri-adi insanlar içərisində əlçatmaz sənətkarlıq zirvəni fəth etmiş sənət dünyasının fatehi idi. Bu müddət ərzində Balabəyin yaradıcılıq işlərini ən yaxından izləyən sənətşünas kimi. Məqalə yazmadan öncə telefonla çox suallar verirdim Türkiyədən. Aylarla bilgilərini öyrənməyə çalışırdım, məramını, məqsədini, arzusunu, amalını bilmək istəyirdim. Sədəf işləməçiliyi ilə bağlı türk, ərəb, fars, özbək sənətkarlarının əl işlərini votsapla göndərirdim ki, heyrətləndirəm. Lakin buna nail ola bilmirdim. Göndərdiyim foto görüntülərin elmi dəyərini sənətşünas alim kimi dəyərləndirib öz mütəxəssis münasibətini bildirir, heyrətamiz elmi cavablarla məni mat edirdi. Telefonla olan bu dialoqumuz zamanı Balabəyin öz peşəsinin incəliklərinə, dərin qatlarınadək bələd olmasına heyran qalırdım. Və Balabəyin fikirləri əsasında onun sənətkarlıq məziyyətlərini üzə çıxarda bilən bir neçə məqalə yazıb Türkiyədə, Qars-Qafqaz universitetində, çalışan Professor İlkin Qulusoyun imkanlarıyla, daha sonra Azərbaycan Folklor İnstitutunun “Dədə Qorqud” jurnalında professor Ramazan Qafarlının xeyir-duası ilə 26 səhifənin hamısı (istisna olaraq) yayımlandı.",
      },
      {
        type: "image",
        image: {
          src: "/images/pub-5-kitab-tar.webp",
          alt: "Prof. Dr. İlqar Cəmiloğlu və Əli İmamverdinin “Türk Dünyası'nın Kültürel Değeri, Tar” kitabının üz qabığı",
          width: 230,
          height: 363,
          centered: true,
        },
      },
      {
        type: "paragraph",
        text: "2025-ci ildə Azərbaycan Mədəniyyət Mərkəzinin, Ankara şəhər Mədəniyyət və Turizm İdarəsi ilə Türkiyə Mədəniyyət və Turizm Nazirliyinin işbirliyində Türkiyədə “Nizami Gəncəvi əsərləri miniatürlərdə” adlı rəsm müsabiqəsinin dövlət səviyyəsində keçiriləcəyi qərarlaşdırılmışdı. Balabəyin Nizami Gəncəvinin əsərləri əsasında düzəltdiyi qeyri-adi sədəfli tarı ilə iştirak edə bilməsi üçün 31 mart 2025-ci ildə “525-ci qəzet”də “Balabəyin əl işləri qalib olmağı vəd edir” adlı məqaləm yayımlandı. Nə yazıq ki, Balabəy bu müsabiqəyə dəvət edilmədi. Məqsədim Balabəyin sənətkarlıq işlərini nəinki Azərbaycanda, hətta Türk dünyasında tanıtmaq idi. Bu məramla da oğlum Əli İmamverdinin türk dilinə çevirdiyi, həmmüəllif olduğumuz “Türk dünyasının ortaq dəyər - tar” adlı kitabımızı 2024-cü ildə yazmağa başlayanda Balabəyin 58 yaşı var idi. Özünün razılığı əsasında həmin kitabımı Balabəy Balabəyovun 60 illiyinə, qaziantepli qabırğalı tar-saz, bağlama ustası Mustafa Akkayanın isə 50-cı il yubileyi münasibəti ilə hər iki qardaş ölkənin sənətkarlarına ithaf etməyimlə qürurlandım. 60 illik yubileyinə iki il qalmış öncədən məramımı bildirib dedim: “Balabəy, mənim vaxtım yoxdur. Qoy 60 illik yubileyini mən iki il öncədən (İksad yayım evi tərəfindən 2025-ci ildə nəşr olunan 525 səhifəlik elmi kitab) təbrik edim, mənəvi borcumu yerinə yetirim”.",
      },
      {
        type: "paragraph",
        text: "60 illik yubileyinə məxsusi kitab bağlamağım, Balabəyin ömür kitabının da 60-cı ilində bağlanmasının xəbərçisi idimi görəsən? Bu da bir Allahın hikməti deyilmi? Bu ağır itkidən kədərləndiyimi bildirərək deyirəm: “Balabəy, sənin ömrün yaratdığın əsərlərinlə uzunömürlüdür, zamana-məkana, dövrə sığmazdı. İcad etdiyin əfsanəvi yaradıcılıq mirasınla ana vətənimizə etdiyin müqəddəs xidmətinlə nəinki xalqımızın, hətta Türk dünyasının milli-mənəviyyat tarixində öz ömrünü ən yüksək dəyərlər səviyyəsində hələ qərinələr boyu yaşadacaqdır”.",
      },
      {
        type: "paragraph",
        text: "Məkanın cənnət olsun, Balabəy!",
      },
    ],
  },
  {
    slug: "publications-1",
    title: "Sənəti ilə ucalan insan",
    dateLabel: "İyun, 2019-cu il.",
    outlet: "Ünvanımız Azərbaycandır",
    cover: {
      src: "/images/pub-1-cover.jpg",
      alt: "\"Ünvanımız Azərbaycandır\" jurnalında dərc olunmuş məqalə",
      width: 1216,
      height: 900,
    },
    blocks: [
      {
        type: "paragraph",
        text: "Hayatımda unudulmaz anlar çox olub. Ümummilli Liderimiz Heydər Əliyevla görüşdüyüm günü isa həmişə xatırlayıram. Ona bağışladığım sədəfli tar indi Fransanın Luvr muzeyində saxlanılır. Bundan böyük xoşbəxtlik nə ola bilər ki?",
        links: [{ text: "sədəfli tar indi Fransanın Luvr muzeyində saxlanılır", href: "https://collections.louvre.fr/en/ark:/53355/cl010316615" }],
      },
      {
        type: "paragraph",
        text: "Əsrlər boyu yaradıcı insanlar tarixdə maraqlı izlər qoyub. Çünki hər bir sənətkar yaratdığı sənət əsərində yaşayır və zaman keçdikcə tarixə çevilir. Haqqında söhbət açmaq istədiyimiz Balabəy Balabəyov məhz belə sanatkarlarımızdandır.",
      },
      {
        type: "paragraph",
        text: "Onun yaratdığı ecazkar sənət nümunələri öz gözəlliyi, zərifliyi və takrarsızlığı ilə seçilir. Maraq və heyrət doğuran bu qızıl əllərin sahibi hayatda özü çox sada, təvazökar insan olsa da onun sənətkarlğının böyüklüyü qarşısında söz demeyə belə çətinlik çəkirsən. Böyük səbr və ustalıqla düzəltdiyi naxışlı fiqurlar, sədəfli bəzədiyi dahi şəxsiyyətlərin portretləri, milli sənətlərimizi əks etdirən rəsm əsərləri, musiqi alətləri üzərində qiymətli daş-qaşlardan yaratdıgı ayrı-ayrı süjetlər sanki insanı sehirləyir. Gözlərini bir an da olsun belə bu incə naxışlardan, bəzəkli ornamentlərdən ayıra bilmirsən. Düşün ki, \"İnsan ali möcüzələr yaradır\" deyənlar doğurdan da fikirlərində yanılmayıblar.",
      },
      {
        type: "paragraph",
        text: "Balabəy Balabəyov 1966-ci ildə Bakının Balaxanı qəsəbəsində sənatkar ailəsində dünyaya göz açıb. Atası Mirzəbəy müəllim qəsəbədəki 204 sayli orta məktabdə əmək təlimini tədris etməklə bərabər həm də dülgərliklə məşğul olaraq, öz halal əməyi ilə ailəsini dolandırıb. Hələ uşaq yaşlarından zəhmətə alışan Balabəy sənətin sirrlərini, incəliklərini məhz atasından öyrənib. Lakin incəsənətə olan marağı onu başqa bir sahəyə yönəldir.",
      },
      {
        type: "paragraph",
        text: "O, 1984-cü ildən etibarən musiqi alətlərinin hazırlanması, təmiri və onların bədii tərtibatı ilə məşğul olur. Nə az nə çox düz 35 ildən artıqdır ki, böyük zəhmət va səbr tələb edən bu sənətdə təcrübə toplayan Balabəy usta öz sənətinin vurğunudur.",
      },
      {
        type: "paragraph",
        text: "Ağacdan hazırladığı musiqi alətlərinin texniki tələblərinə bələd olması, onlar zovqlə, qiymətli metal, daş-qaşlarla və sədəfə tuta bilmə bacarıgı onu həmkarlarından fərqləndirən əsas cəhətdir. O, talehini bu sənətə bağladığı üçün həyatda özünü xoşbəxt hesab edir. \"Atam da usta olub, sədəf düzməyi isə özüm öyrənmişəm. Yaratdığım musiqi alətləri Almaniya, Türkiyə, Danimarka, İsveçrə, İran, Hindistan və başqa ölkələrə gedib çıxıb.\" Balabəy ustanın heç bir rassamlıq tahsilinin olmamasına baxmayaraq, qızıl, gümüş kimi metallar, ağ və gara brilliant, yaqut kimi qiymətli təbii daşlar və müxtəlif rəngli sədəflə işləyərək, ağac materiallarının fakturasında müxtəlif süjetli kompozisiyalar yaradır.",
      },
      {
        type: "paragraph",
        text: "Təsvir olunan süjetlərdə əsas yükü öz üzərində dastan sədəf, usta üçün tək bir bəzək ünsürü deyil. Ən maraqlı cəhət ondadır ki, usta, onun rəng çalarlarından boyakar rəssam kimi yararlanıb, mürəkkəb rəng keçidləri ilə ağac üzərində peşəkar səviyyədə mənzərələr, insan və heyvan sürətləri yaradıb. Usta Balabəyin dediyinə görə ayrı-ayrı ölkələrdən gətirilən sədəflərin hər birinin özünəməxsus rəngi var. Əsasən İspaniya, Çin, Hindistan kimi təbii xammal mərkəzlərindən gətirilən sədəfin qırmızı, sarı, çəhrayı, yaşıl, mavi, bənövşəyi, gəhvəyi, ağ və qara tonlarda olması, mürəkkəb və lirik süjetli təsvirlərin yaradılmasında ahəngdarlığa imkan yaradır.",
      },
      {
        type: "paragraph",
        text: "Onu da qeyd edək ki, Balabəy usta musiqi alatlərinin bədii tərtibatında Azərbaycanda qədimdən məlum olan o dövrün ustalarının müraciət etdikləri çoxsaylı texniki üsullarla bərabər xatəmkarliq üslubundan da geniş istifadə edir. Bu sənətin ən çətin və maraqlı sahələrindən biri əşyanın üzərində qiymətli metallarla yazı yazmaq və rəsm çəkməkdir. Xatəmkarlıq üsulu bir növ memarlıqdakı xırda rəngli daşlar va keramika ile bəzək yaradıcılığını təşkil edən mozaika texnikasını xatırladır.",
      },
      {
        type: "paragraph",
        text: "Azarbaycanda əsrlər boyu yaradılan musiqi alatlərində tətbiq edilən bu texnologiya alətlərin estetik baxımdan, daha görkəmli olmasında, eyni zamanda məşhur musiqiçilərə məxsus olan alətlərin seçilməsində heç də az əhəmiyyət daşımayıb.",
      },
      {
        type: "paragraph",
        text: "Azarbaycanın qədim sənəti olan xatəmkarlıq üsulu müasir zamanda da öz əhəmiyyətini itirməyərək, ayrı-ayrı bölgələrin xalq sənətkarları tərəfindən tətbiq olunur.",
      },
      {
        type: "image",
        image: {
          src: "/images/pub-1-louvre.jpg",
          alt: "Nəşrdən şəkil",
          width: 1500,
          height: 1165,
        },
      },
      { type: "source", label: "Louvre \"Instrument de musique (Târ)\"", href: "https://collections.louvre.fr/en/ark:/53355/cl010316615" },
      {
        type: "paragraph",
        text: "Xatəmkarlığın bədii-texniki imkanlarının musiqi alətlərində təzahürü, bədii ağacoyma sənətində istifadə olunan an uğurlu və uzunömürlü texniki vasitələrdən biri hesab edilir.",
      },
      {
        type: "paragraph",
        text: "Müasir dövrdə məhz bu texnika ilə mütəmadi çalışan, fərdi üslubunun mürəkkəbliyi ilə fərqlənən Balabəy Balabəyov milli musiqi alatlərini əsl sənat əsəri kimi yüksək zirvələrə ucaldan sənətkarlarımızdan biri hesab etmək olar.",
      },
      {
        type: "paragraph",
        text: "Balabəy Balabəyovun sənətinin şöhrəti Azərbaycanın sərhədlərini çoxdan aşıb. Onun yaratdığı bənzərsiz sənət nümunələri bir çox dünya muzeylərində nümayiş olunub. O 1999-cu ilda tamamladığı sədəfli saza görə 2000-ci ildə Bakıda keçirilən \"Xalq yaradıcılıq\" müsabiqəsinin xüsusi diplomuna layiq görulüb. Haqqında söhbət açdığımız bu sazın çanaq hissəsində \"Kitabi-Dədə-Qorqud\" boylarından epizodlar təsvir olunub. Bir basqa təsvirdə isə Qıpçaq Məliyin ordusuna qarşə təkbaşına vuruşan Qaraca Çobanın mübarizəsi əks olunub. Çoban uca dağ başında ətrafında daş-kəsəyin tükənməsindən qoyun-keçilərlə düşməni əzərək onları qovmağa müvəffəq olur. Qəmli Burla xatunun tanəya bilmədiyi nişanlisi Beyrəkla görüşünü əks etdirən əahnə işi lirik ahval-ruhiyyədə işlənmişdir.",
      },
      {
        type: "paragraph",
        text: "Sənətkarın xatəmkarlıq texnikasında möhtəşəm bədii tərtibat verdiyi digər simli musiqi aləti olan tari 2005-ci ildə ərsəyə gətirib. Tarın üzərində müxtəlif rəngli sədəflə yanaşı qızıl, gümüş ağ və qara rəngli brilliant və yaqutdan da istifadə olunub. Təbii ki, bununla da sənətkar xatəmkarlığın rəngarənglik baxımından daha zəngin imkanlar va yüksək peşəkarlıqla nümayiş etdirməvə nail olmuşdur.",
      },
      {
        type: "paragraph",
        text: "Tarın üzərində klassik Azərbaycan şairi Nizami Gəncəvinin \"Xəmsə\"sindən süjetlər tasvir olunub. Musiqi alətində (doqquzu çanaq, biri qol hissəsində olmaqla) əks olunan epizodlar həm bədii, həm də işlənmə texnikasına görə Balabəy ustanın sənətkarlıq istedadının və yaşatdığı sənətin incəliklərinə dərindən bələd olduğunu göstərir. Çanaq hissəsində \"Kərpickəsən kişinin dastanı\", \"Leyli və Məcnunun səhrada görüşü\", \"Ənuşirəvan şah və bayquşların söhbəti\", \"Xosrov va Şirin\" və başqa maraqlı süjetlər təsvir edilmişdir. Bu əl işində Orta Əsr Şərq miniatürlərinə xas olan dəst-xətt ağac üzərində sanki yenidən canlanıb.",
      },
      {
        type: "paragraph",
        text: "\"Xosrov və Şirin\" poemasından Balabəy usta, tarın sağ yanının üzərində iki epizodu canlandırıb. \"Şirin çimərkən Xosrovun ona tamaşa etməsi\" səhnəsi bu dəfə agac üzərində xatəmkarlıq texnikasında öz marağ bədii həllini tapmışdır. \"Şirinin Bisütun dağına Fərhadən yanına getməsi\" səhnəsində isə istedadlı sənətkar, poemadakı kiçik bir süjeti rassam təxəyyülü imkanları daxilinda reallaşdırıb. Burada əfsanovi qəhraman Fərhad əlindəki külüngünü başına qaldıraraq Bisütun dağının sıldırım qayalıqlarını çapır.",
      },
      {
        type: "paragraph",
        text: "Balabəy usta üzərində işlədiyi hər bir alətin formasına uyğun olaraq sadə fiqurları va naxışları bir-biri ilə elə zövqlə uyğunlaşdırır ki, nəticədə sırf milli ornament sənətimiz üçün xarakterik kompozisiyalar ərsəyə gəlmiş olur. Musiqi alətləri üzərində yaratdıgı ayrı-ayrı süjetlərin ən maraqlı cəhəti insanların ifadə tərzi ilə bərabər, onların sənətə və sənət müxtəlifliyindən irəli gələn fərqli, xarici görkəmlərinin dəqiq təsvir edilməsidir.",
      },
      {
        type: "paragraph",
        text: "Balabəy Balabəyov hansı mövzuya üz tutursa onun sənətinin böyüklüyü, özünəməxsusluğu, zərifliyi ilk baxışdan hiss olunur. Balabəy ustanın xatəmkarlıq texnikasının imkanlarından məharətlə yararlanması, milli naxış elementlərini şövqlə icra etməsi onun fərdi üsluba malik təkrarolunmaz sənətkar olmasını bir daha təsdiqləyir.",
      },
      {
        type: "paragraph",
        text: "Bakının simvoluna çevrilmiş \"Alov qüllələri\" Balabəy ustanın əl işində də öz möhtəşəmliyini qoruyub saxlamişdir. \"Qiz Qalası\" kompozisiyasi isə çox düzgün düşünülmüş fikrin məhsuludur. Bir masa üzərində qədimliyi ilə yaşı bilinməyən \"Qız Qalası\" və müasir Avropa oyunlarının loqotipini birləşdirən sənətkar kompozisiyanı tamamlamaq üçün ziyalılıq nişanəsi olan qələmdən istifadə etmişdir. Ən başlıcası odur ki, burada Balabəy usta müstəqil Azerbaycanən ən yeni tarixini öz dəst-xətti ilə yazan İlham Əliyevi özünəməxsus formada, imzası ilə göstərmişdir. Balabəy usta nadir sənəttkar olmaqla yanaşı eyni zamanda gözal ailə başçəsı, sadə, tavazökar, səmimi bir insandir. Yaratdığı bənzərsiz, sənət nümunələri ilə insanları bir anlıq da olsa bütün qayğılardan uzaqlaşdırıb, onlara xoş ovqat bəxş edir.",
      },
      {
        type: "paragraph",
        text: "Balabəy Balabəyova hayatda uzun ömür, can saglığlı va yeni-yeni yaradıcılıq uğurları arzulayırıq.",
      },
    ],
  },
  {
    slug: "publications-2",
    title: "СЕКРЕТЫ МАСТЕРА",
    dateLabel: "28 yanvar 2000-ci il",
    outlet: "Ежедневные Новости",
    byline: "Nonna D-GUBEK",
    cover: {
      src: "/images/pub-2-cover.png",
      alt: "\"Ежедневные Новости\" qəzetində dərc olunmuş məqalə",
      width: 1862,
      height: 1294,
    },
    blocks: [
      {
        type: "heading",
        text: "Saz necə hazırlanır?",
      },
      {
        type: "paragraph",
        text: "Bu orijinal alət üçün təbii ki, dağlıq ərazilərdə bitən tut ağacından istifadə edirlər, çünki ağacın kökləri yerdən axan mineral bulaqlarla qidalanır. Bu ağacın meyvə verməməsi arzu edilir, buna görə onun səsi daha yüksək olacaqdır.",
      },
      {
        type: "paragraph",
        text: "Əgər siz nə vaxtsa əlinizdə saz tutmusunuzsa, yəqin ki, onun mis məftillə birlikdə çəkilmiş bir neçə elementdən ibarət olduğunu görmüsünüz. Hər bir hissə işlənmiş ağacdan hazırlanır və ustanın əlində yumşaldılması və elastik olması üçün qaynar suda təmizlənir və sonra formada uzanır və bərkidilir. Sazın yaşını rənginə görə müəyyən etmək olar: cavan saz daha yüngül olur. Tut ağacında dəmir və digər metallar olduğundan saz dişlənmiş alma kimi zaman keçdikcə qaralır. Amma ən əsası odur ki, onun yaratdığı musiqi əsl musiqiçi ifa etsə, daha da xoş olacaq.",
      },
      {
        type: "paragraph",
        text: "Ustalarımızın əsərləri cəmi dördü qalsa da, uzaq xaricdə tanınır. Məsələn, məşhur Luvrda bu ustadın 75 illik yubileyində prezidentimizə hədiyyə etdiyi sədəflə bəzədilmiş tar Usta (Usta) - Balabəy Balabəyov var.",
      },
      {
        type: "paragraph",
        text: "Azərbaycan ustadları haqqında süjet hazırlamaq üçün xüsusi olaraq Bakıya çəkiliş qrupu gəlib. Bu iki tarın unikallığı ondan ibarət idi ki, onları yetişdirmək üçün iki il zəhmət tələb olunurdu, sədəf tarı və ya azərbaycanca deyildiyi kimi - “sədəfli tar”, mirvari qabıqlarından alınan sədəf tələb edir və itiləmə zamanı sədəfdən gələn toz vərəm və digər ağciyər xəstəlikləri ilə doludur.",
      },
      {
        type: "paragraph",
        text: "Azərbaycanda milli musiqi alətlərinin naxışları ilə yalnız bir usta Balabəy məşğul olur.",
      },
      {
        type: "paragraph",
        text: "Tozdan qorunmaq üçün hər bir qabığın içini suya çevirmək lazımdır, lakin əvvəlcə qabıqların özlərini tapmaq və yalnız bundan sonra aləti yapışdırmaq lazımdır. Sədəflə işlənmə alətlər üçün bəzək kimi xidmət etməklə yanaşı, həm də nəm buraxmır, alətə misilsiz səs verir.",
      },
      {
        type: "paragraph",
        text: "Parisdən gələn nümayəndə heyəti ilə birlikdə Balabəyovun emalatxanasına baş çəkən Fransa səfiri onun iş şəraitindən və emalatxananın vəziyyətindən dəhşətə gəlib və belə bir işin laboratoriya şəraitində görülməli olduğunu bildirib. Amma dövlət tərəfindən unudulmuş və zahirən millətə lazımsız görünən ağalarımız üçün bu, ancaq xəyal ola bilər, çünki yüksək rütbəli məmurlar bir ustadan bahalı hədiyyəni hədiyyə kimi qəbul edərək, hansı şərtlərlə maraqlanmaqdan çəkinmirlər. işləyirlər.",
      },
      {
        type: "paragraph",
        text: "Usta Balabəy 33 yaşında sədəf tozundan astma xəstəliyinə tutuldu, çünki mirvari suda emal etmək üçün müəyyən temperatur saxlamaq lazımdır və emalatxananın özündə istilik yoxdur, ona görə də usta tozun bir hissəsini pəncərəyə ventilyasiya edən stomatoloji qazma və ventilyatordan ibarət cihaz düzəldib.",
      },
      {
        type: "paragraph",
        text: "Bu gün hər kəs yüksək mədəni dəyərlər haqqında deyil, yalnız gündəlik çörəyi haqqında düşünür. Qədim ustadların sirlərindən qalan kiçik şeyləri belə itirsək, düşünməyə heç nə qalmayacaq...",
      },
    ],
  },
  {
    slug: "publications-3",
    title: "Möcüzəli əllər",
    dateLabel: "1999-cu il",
    outlet: "Hürriyyət 143(545)",
    byline: "Zöhrə Fərəcova",
    cover: {
      src: "/images/pub-3-cover.png",
      alt: "\"Hürriyyət\" qəzetində dərc olunmuş məqalə",
      width: 1110,
      height: 838,
    },
    blocks: [
      {
        type: "paragraph",
        text: "\"Sənəti qədim olan xalqın musiqisi əbədidir\"",
      },
      {
        type: "paragraph",
        text: "Hazırladığı musiqi alətlərinin şəkillərini görəndə herətlənmişdim. Xalqımızın tarixi qədimliyini, adət-ənənələrini, təbii sərvətlərini, əfsanələşən Qobustan yaşantılarını sədəflə naxış-naxış milli musiqi alətlərimizə köçürən Balaxanılı usta Balabəy Balabəyovla yaxından tanış olmağı qərara almışdım. Görüşümüz müxtəlif səbəblərdən bir neçə ay gecikdi.",
      },
      {
        type: "paragraph",
        text: "Nəhayət bu günlərdə Balabəyə telefon edib Üzeyir Hacibəyov adına Musiqi Akademiyasında xalq artisti Ramiz Quliyevin müdiri olduğu xalq çalğı alətləri kafedrasında görüşmək üçün razılıq aldım.",
      },
      {
        type: "paragraph",
        text: "Balabəy şərtləşdiyimiz vaxt gəlib çıxmadığı üçün söhbətə R.Quliyevlə başlamalı oldum. R. Quliyevin ilk sözləri bu oldu: \"Balabəyin əlləri möcüzədir\". Sonra isə tələbələrini yola salıb Balabəy haqqında məmnuniyyətlə danışdı.",
      },
      {
        type: "paragraph",
        text: "\"Sənəti qədim olan xalqın musiqisi əbədidir. Bu baxımdan xalqımızın bəxti gətirib. Neçə-neçə qədim sənətimizə ölməzlik gətirən sənətkarlarımızın fanatik sevgiləri nəticəsində bu sənət yaşayır. Lakin, onların özlərinə qayğı yoxdur. Sənətin əbədiliyini, gözəlliyini yaşadan sənətkarları yaşatmaq lazımdır. Balabəyin özü bir xalqın öyünüləsi sənətkarlarındandır. Ona şərait yaradılsa, nəyə qadir olduğu görünər. Balabəyin qabiliyyəti Allah vergisidir. Elə bil onun hər barmağı ayrı-ayrılıqda bir sənət möcüzəsi yaradır.",
      },
      {
        type: "paragraph",
        text: "Qədim musiqi alətlərimizi elə dəqiqliklə, zövqlə işləyir ki, onları çalmaq yox, elə baxmağa da bu xalqın hansı qüdrətə malik olduğunu təsəvvür etmək mümkündür. Çünki bu alətlər \"dindirmədən\" də danışa bilir. Sanki bu alətlər onları hazırlayan usta Balabəyin barmaqlari ilə \"dərdləşib\". İndi də munis sirri həm üzərindəki naxışla, həm də hər telində yaşadır. Heyif belə sənətkarlarımızdan, qiymətlərini almırlar.\"",
      },
      {
        type: "paragraph",
        text: "Söhbətimizin bu yerində qapı açıldı. Balabəy narahatlığıma son qoyaraq göründü. Onun danışdıqlarını siz də eşidin:",
      },
      {
        type: "paragraph",
        text: "\"Sənətə uşaqlıqdan başlamışam\"",
      },
      {
        type: "paragraph",
        text: "\"Atam da usta olub. O, təkcə musiqi aləti deyil, həm də mebel hazırlayardı. Demək olar ki, ilk müəllimim atamdır. Sonra isə, usta Fazil Hüseynovdan bu sənətin bir çox sirlərini öyrəndim. Sədəf işini isə özüm öyrənmişəm. Mənim bir az rəssamlığım da var axı. Mənə qədər də qədim musiqi alətlərinə sədəf vuran ustalar olub. İlk dəfə musiqi aləti üzərində sədəflə obrazlar yaratmaq işi isə mənimdir. Xalçalarımız üzərinə vurulan naxışlara baxın. Görün necə bədii təfəkkürlə obrazlı, canlı işlənib. Mən də musiqi alətləri üzərində bu cür dünya qurmaq istəyirəm\".",
      },
      {
        type: "paragraph",
        text: "\"Yaratdığım musiqi alətlərini muzeylərimizdə görmək istəyirəm\"",
      },
      {
        type: "paragraph",
        text: "Bu gün hər kəs yüksək mədəni dəyərlər haqqında deyil, yalnız gündəlik çörəyi haqqında düşünür. Qədim ustadların sirlərindən qalan kiçik şeyləri belə itirsək, düşünməyə heç nə qalmayacaq...",
      },
      {
        type: "paragraph",
        text: "İkincisi isə, sədəflə çalışmaq olduqca dəqiqlik, səbr və vaxt tələb edir. Bir alətin üzərində iki il işləyirəm. Lap elə alət hazırlansın, Azərbaycanda kimdir onu alan? Açıq danışaq, hansı musiqiçi istəməz ki, belə bir musiqi aləti olsun? Sadəcə onu almağa imkanları yoxdur.",
      },
      {
        type: "paragraph",
        text: "Sədəflə işlədiyim tarı satmaq üçün bütün muzeylərimizə baş çəkdim. Çünki istərdim ki, o alət başqa ölkələrin muzeyinə düşsün. Hətta dəfələrlə ucuz qiymətə satmağa belə razı idim. Muzeylərdə baxdılar, bəyəndilər. Qaytarıb özümə verib \"almaq üçün imkanımız yoxdur\" dedilər.",
      },
      {
        type: "paragraph",
        text: "Hazırda ölkə başçısı Heydər Əliyev tərəfindən Mitterana bağışlanan o alət Fransanın Luvr muzeyində saxlanılır.\"",
        links: [{ text: "alət Fransanın Luvr muzeyində saxlanılır", href: "https://collections.louvre.fr/en/ark:/53355/cl010316615" }],
      },
      {
        type: "paragraph",
        text: "Bundan sonra fransızların həmin tardan çox xoşları gəldiyi üçün mənimlə maraqlanmışdılar. Fransanın Azərbaycandakı səfiri özü bizə gəldi. Yerim olmadığı üçün evdə çalışıram. Əslində orada çalışmaq çox çətindir. Fransa səfiri bu şəraitə baxıb təəccübləndi: \"İnana bilmirəm ki, o cür alət bu şəraitdə hazırlanıb\" dedi.",
      },
      {
        type: "paragraph",
        text: "Respublikamızda isə mənimlə maraqlanan olmadı..",
      },
      {
        type: "paragraph",
        text: "Sədəflə işlədiyim ikinci tarım isə ad günü münasibətilə onun adına verilən parkın açılışı zamanı ölkə başçısı H.Əliyevə bağışladım. Nə deyim, onsuz da bizim ölkədə sənətkarı ruhlandırmaq üçün ona qiymət verən yoxdur.",
      },
      {
        type: "paragraph",
        text: "“O qədər planım var ki…”",
      },
      {
        type: "paragraph",
        text: "\"33 yaşım var. Sözün düzü son vaxtlar qorxmağa başlamışam. Fikirləşirəm ki, onları həyata keçirmək üçün deyəsən heç vaxt imkanım olmayacaq. Adicə sədəf almaq mənim üçün problemdir. Hələ ailəmi dolandırmaq qayğısı da var. O qədər planlarım var ki..",
      },
      {
        type: "paragraph",
        text: "Əsasən şərq üslubunda işləyirəm. İstəyirəm ki, Nizaminin “Xəmsə”-ni bir tarın üzərində yaradım. Dədə Qorqud boylarındakı obrazları sazda, Füzulinin “Leyli və Məcnun”u kamançada yaratmaq istəyirəm. İmkanım olmasa da, necə olur olsun bunları yaradacağam.\"",
      },
      {
        type: "paragraph",
        text: "Redaktorun qeydi: O, tar, kamança və saz üçlüyü yaradaraq öz arzusunu reallığa çevirib: tarda Nizaminin Xəmsəsini, kamançada Füzulinin Leyli və Məcnunu, sazda isə əfsanəvi Dədə Qorqud boylarını canlandırıb və mürəkkəb sədəflərlə bəzədib.",
      },
      {
        type: "paragraph",
        text: "\"Usta yaratdığı musiqi alətində çalmağı da bacarmalıdır.\"",
      },
      {
        type: "paragraph",
        text: "Qətiyyətlə dediyi bu sözlərdən sonra susub bir qədər fikrə gedir. Deyəsən, arzuları ilə imkanı arasındakı uçurumun dərinliyini özü də görür. Ona görə də səsindəki qətiyyət birdən birə azalır.",
      },
      {
        type: "paragraph",
        text: "Deyir: \"İndi bir tar işləyirəm. Onu satmayacağam. Bəlkə heç bir də belə əsər yaratmadım.",
      },
      {
        type: "paragraph",
        text: "Axı yaş ötdükcə gözlərin nuru da azalır. Əgər maddi imkansızlıq üzündən arzularımı həyata keçirə bilməsəm, onda bütün ümidim oğlum Həmidə qalıb. Yəni, Həmid böyüyənə qədər də bu ölkənin vəziyyəti düzəlməyəcək?\"",
      },
    ],
  },
  {
    slug: "publications-4",
    title: "Xalq musiqimizdə \"alman izi\"",
    dateLabel: "2000",
    outlet: "Наше время",
    cover: {
      src: "/images/pub-4-cover.png",
      alt: "\"Наше время\" jurnalında dərc olunmuş məqalə",
      width: 962,
      height: 722,
    },
    blocks: [
      {
        type: "paragraph",
        text: "1989-cu ildə Vağif Sovet dövründə Bakıda milli musiqi alətlərinin hazırlanması ilə məşğul olan yeganə emalatxanaya qoşulanda, ilk olaraq futlyar (qutu) hazırlamaqla işə başladı.",
      },
      {
        type: "paragraph",
        text: "Keçmişdə Azərbaycanda musiqi alətləri ya parça örtüklərdə, ya da sadə qutularda saxlanılırdı. Bu isə müəyyən çətinliklər yaradır, alətləri zədələrdən lazımi səviyyədə qorumurdu.",
      },
      {
        type: "paragraph",
        text: "Müharibədən sonrakı dövrdə Valenberq adlı alman əsilli hərbi əsir — futlyar ustası — Bakıya düşmüşdü. O, kamança, tar və digər musiqi alətləri üçün xüsusi futlyar formaları hazırlamışdı.",
      },
      {
        type: "paragraph",
        text: "Futlyar hazırlamaq üçün əvvəlcə bütöv taxta parçası götürülür. Sonra bu taxta isladılmış kartonla 4–5 qat sanki barama kimi sarınır. Birinci qat mismarlanır, sonrakı qatlar isə bir-birinin üzərinə yapışdırılır. Daha sonra futlyar süni dəri ilə örtülür, armud formasında iki hissəyə bölünür və içindəki taxta “nüvə” çıxarılır. Sonda isə iç hissə məxmərlə bəzədilir, qıfıllar və tutacaqlar əlavə olunur.",
      },
      {
        type: "paragraph",
        text: "“Bu iş sağlamlıq üçün zərərlidir, ona görə də Sovet dövründə bizə süd verilirdi və materiallarla təmin olunurdu,” – deyə Vağif gileylənir. “İndi isə hər şeyi özüm tapmalıyam. Kaş yaxşı bir emalatxanam olaydı! Hazırda gün işığı olmayan zirzəmidə işləyirəm. Onsuz da görməm zəif idi, indi eşitməm də zəifləməyə başlayıb.”",
      },
      {
        type: "paragraph",
        text: "Digər ustalar — Məcid və Bəlabəy evdə işləyirlər, Rəcəb usta isə N. Tusi Universitetində fəaliyyət göstərir. Kaş ki, hamısını bir yaxşı təchiz olunmuş emalatxanada bir araya gətirmək mümkün olaydı! Axı bütün Azərbaycanda cəmi dörd usta qalıb və onların da şagirdi yoxdur — bu iş həm çətindir, həm də demək olar ki, gəlir gətirmir.",
      },
      {
        type: "paragraph",
        text: "Vağif usta yalnız musiqi alətləri üçün futlyar hazırlamırdı. Bir dəfə ona qeyri-adi sifariş verildi: yüksək vəzifəli bir KQB əməkdaşı iki snayper tüfəngi üçün elə futlyarlar istəyirdi ki, snayperlər ağaca qalxarkən nişangahlar yerindən tərpənməsin.",
      },
      {
        type: "paragraph",
        text: "O, bu sifarişi də yerinə yetirdi.",
      },
      {
        type: "paragraph",
        text: "Başqa bir dəfə isə emalatxanaya bir əcnəbi gəldi və tar üçün futlyar sifariş etdi. O, İsveçrədən dostunu ziyarət etməyə gəlmişdi və dostu ona futlyarsız bir tar hədiyyə etmişdi. Vağifin işini görən müştəri onu Bern şəhərindəki idman avadanlıqları zavodunda işləməyə dəvət etdi.",
      },
      {
        type: "paragraph",
        text: "Lakin o dövrdə Vağifə İsveçrəyə getməyə icazə verilmədi. Beləliklə, o bu günə qədər zirzəmidə işləməyə davam edir və həm bizə, həm də musiqiçilərə sevinc bəxş edir.",
      },
      {
        type: "image",
        image: {
          src: "/images/pub-4-img-1.png",
          alt: "Nəşrdən şəkil",
          width: 2074,
          height: 1510,
        },
      },
      {
        type: "heading",
        text: "Snayper tüfəngləri üçün futlyarlar, “xəstə” tar və daha nələr...",
      },
      {
        type: "paragraph",
        text: "“Jurnalın əvvəlki sayında biz Azərbaycanın maraqlı musiqi alətləri — tar və kamança, eləcə də onları yaradan usta haqqında söhbətə başlamışdıq. Bu gün isə Vağif usta bu alətlərin ‘həyatından’ yeni və maraqlı hekayələr danışır. Elə isə başlayaq...”",
      },
      {
        type: "heading",
        text: "Xəsis müştəri və zirək usta haqqında",
      },
      {
        type: "paragraph",
        text: "Bu peşə ilə dolanmaq heç vaxt asan olmayıb, indi isə daha da çətinləşib. Üstəlik, hər müştəri də borcunu vaxtında ödəmir. Vağif usta məşhur sənətkar və tarzən olan müəllimi Kamil Əhmədovla bağlı bir hadisəni xatırlayır.",
      },
      {
        type: "paragraph",
        text: "Onun pulunu vaxtında verməyən xəsis bir müştərisi var idi. Usta ona dərs vermək qərarına gəldi. Bir gün müştəri tarını gətirib dedi:",
      },
      {
        type: "paragraph",
        text: "“Usta, bax gör, nəsə düz səslənmir.”",
      },
      {
        type: "paragraph",
        text: "Usta eynəyini taxdı, tara baxdı, onu əlində çevirib yoxladı, hətta dili ilə də yoxladı və sonda dedi:",
      },
      {
        type: "paragraph",
        text: "“Əzizim, sənin tarın hələ ağac olanda onu zəhərli ilan sancıb. İndi zəhərlənib.”",
      },
      {
        type: "paragraph",
        text: "Müştəri təşviş içində dedi:",
      },
      {
        type: "paragraph",
        text: "“Bəs nə edim, usta? Necə sağaldım bunu? Mənə kömək et, nə desən verəcəyəm!”",
      },
      {
        type: "paragraph",
        text: "Usta cavab verdi:",
      },
      {
        type: "paragraph",
        text: "“10 ədəd təzə, keyfiyyətli kənd yumurtası, yarım kilo təmiz kərə yağı və zəhəri tam çıxarmaq üçün yarım litr təmiz spirt lazımdır. Bunları bu gün gətir, yoxsa bir daha tarını çala bilməyəcəksən.”",
      },
      {
        type: "paragraph",
        text: "Razılaşdılar və iki saat ərzində “ərzaqlar” gətirildi. Xəsis müştəriyə deyildi ki, iki gün sonra gəlsin. Müştəri gedəndən sonra usta şagirdini təzə çörək almağa göndərdi, yumurtaları bişirdi, spirtlə birlikdə digər ustaları da çağırdı. Onlar birlikdə doyunca və ləzzətli bir yemək yedilər.",
      },
      {
        type: "paragraph",
        text: "Daha sonra usta tarın nasaz hissəsini düzəltdi və alət əvvəlkindən də yaxşı səslənməyə başladı.",
      },
      {
        type: "paragraph",
        text: "İki gün sonra müştəri qayıtdı:",
      },
      {
        type: "paragraph",
        text: "“Necədir, usta, tarım sağaldı?”",
      },
      {
        type: "paragraph",
        text: "“Çox çətin iş oldu! Ondan o qədər zəhər çıxartdıq ki! Güclə xilas etdik!”",
      },
      {
        type: "paragraph",
        text: "“Çox sağ ol, usta! Doğrudan da deyirlər ki, sən ən yaxşı ustasan. Allah sənə can sağlığı versin!”",
      },
      {
        type: "image",
        image: {
          src: "/images/pub-4-img-2.png",
          alt: "Nəşrdən şəkil",
          width: 1012,
          height: 802,
        },
      },
      {
        type: "paragraph",
        text: "He had a stingy customer who never paid the agreed amount on time. The master decided to teach him a lesson. One day, the customer came to the workshop with his tar and said, \"Take a look, master. Something's wrong—it doesn’t sound right anymore.\"",
      },
      {
        type: "paragraph",
        text: "The master put on his glasses, examined the tar, turned it around in his hands, even tapped it with his tongue, and finally said,\"My dear friend, when your tar was still a tree, it was bitten by a poisonous snake. Now it’s been poisoned.\"",
      },
      {
        type: "paragraph",
        text: "\"What should I do, master? How can I cure my instrument? Please help me—I’ll give you whatever you need, just tell me,\" the customer pleaded.",
      },
      {
        type: "paragraph",
        text: "The master replied, \"You’ll need 10 fresh, high-quality homemade eggs, half a kilogram of pure butter, and, to neutralize the poison completely, half a liter of pure alcohol. Bring all of this today, or you won’t be able to play your tar again.\"",
      },
      {
        type: "paragraph",
        text: "They agreed, and within two hours, the \"ingredients\" were brought to the master. The stingy customer was told to come back in two days. After the customer left, the master sent his apprentice to buy a fresh loaf of bread, fried up the eggs, mixed the alcohol, and invited the other craftsmen over. Together, they enjoyed a hearty and delicious meal.",
      },
      {
        type: "paragraph",
        text: "Afterward, the master fixed the faulty part of the tar, and it sounded better than ever before.",
      },
      {
        type: "paragraph",
        text: "Two days later, the customer returned.\"Well, master, how is my tar? Is it cured?\"",
      },
      {
        type: "paragraph",
        text: "\"Oh, what a difficult task it was! We pulled out so much poison from it! It was barely saved!\"",
      },
      {
        type: "paragraph",
        text: "\"Ah, thank you, master! They’re right when they say you’re the best craftsman around. May God grant you good health!\"",
      },
      {
        type: "heading",
        text: "“Sazın yaşı neçədir?”",
      },
      {
        type: "paragraph",
        text: "Bu unikal alətin hazırlanması üçün tut ağacından istifadə olunur. Xüsusilə də kökləri yeraltı mineral sularla qidalanan dağlıq ərazilərdə bitən ağaclar seçilir. İdeal halda ağac meyvə verməməlidir, çünki bu halda alətin səsi daha boğuq olur.",
      },
      {
        type: "paragraph",
        text: "Sazın yaşı onun rənginə görə müəyyən edilir — cavan saz daha açıq rəngdə olur. Tut ağacının tərkibində dəmir və digər metallar olduğuna görə zamanla saz qaralır, sanki dişlənmiş alma kimi.",
      },
      {
        type: "heading",
        text: "Tar haqqında əfsanə",
      },
      {
        type: "image",
        image: {
          src: "/images/pub-4-cover.png",
          alt: "Nəşrdən şəkil",
          width: 962,
          height: 722,
        },
      },
      {
        type: "paragraph",
        text: "Qədim zamanlarda cilalanmış ağacdan hazırlanmış bir alətdə çalan bir Musiqiçi yaşayırdı. O, bütün düşüncə və hisslərini musiqi ilə ifadə edir və insanlar onun “dilini” asanlıqla anlayırdılar.",
      },
      {
        type: "paragraph",
        text: "O dövrlərdə həm də çox qəddar bir xan var idi. O, haqqında pis danışılmasına dözə bilmirdi. “Deyişmələrin” qarşısını almaq üçün belə bir fərman vermişdi: kim onun haqqında pis danışsa, boğazına əridilmiş qurğuşun töküləcək.",
      },
      {
        type: "paragraph",
        text: "İnsanlar xandan qorxaraq susurdular. Yalnız Musiqiçi öz həqiqətini musiqi dili ilə deməyə davam edirdi. Bunu eşidən xan onun cəzalandırılmasını əmr etdi. Lakin Musiqiçi dedi:",
      },
      {
        type: "paragraph",
        text: "“Mən danışmadım, alət danışdı.”",
      },
      {
        type: "paragraph",
        text: "Bir qədər düşündükdən sonra xanın sadiq adamları əridilmiş qurğuşunu musiqi alətinin üzərinə tökdülər. Bunun nəticəsində alətdə deşiklər — “yaralar” yarandı. Sonradan bu yaralar öküz ürəyindən hazırlanmış pərdə ilə örtüldü.",
      },
      {
        type: "paragraph",
        text: "Beləliklə, tar yarandı.",
      },
      {
        type: "heading",
        text: "Tar Luvrda",
      },
      {
        type: "paragraph",
        text: "Bizim ustaların işləri — baxmayaraq ki, onların sayı cəmi dörddür — ölkə sərhədlərindən çox uzaqlarda da tanınır. Məsələn, məşhur Luvr muzeyində Bəlabəy ustanın hazırladığı, sədəflə bəzədilmiş bir tar saxlanılır. Bu tar onun prezidentə 75 illiyi münasibətilə hədiyyə etdiyi tarla eynidir.",
      },
      {
        type: "paragraph",
        text: "Bu iki tarın özəlliyi ondadır ki, sədəfli tar çox nadir və bahalıdır. Onun üzərində istifadə olunan sədəf dəniz molyusklarının qabığından əldə edilir və işlənməsi zamanı yaranan xırda toz sağlamlıq üçün təhlükəlidir, hətta ağciyər xəstəliklərinə səbəb ola bilər.",
      },
      {
        type: "paragraph",
        text: "Azərbaycanda bu çətin və təhlükəli sənətlə yalnız bir usta — Bəlabəy məşğuldur.",
      },
      {
        type: "paragraph",
        text: "Hər bir qabığın iç hissəsi toz yaranmaması üçün suyun altında yonulmalıdır. Amma əvvəlcə həmin qabıqları tapmaq lazımdır. Sədəf işləməsi yalnız bəzək məqsədi daşımır — o, həm də aləti nəmdən qoruyur və tara o sehrli, cazibədar səsi verir ki, buna görə tar bu qədər sevilir.",
      },
    ],
  },
];

export const getPublication = (slug: string) =>
  publications.find((p) => p.slug === slug);
