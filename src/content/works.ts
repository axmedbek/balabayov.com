/** A single image inside a work's gallery. */
export interface WorkImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Transparent SVG with the same aspect ratio, drawn over the photo (e.g. to trace a hidden inscription). */
  overlay?: string;
  /** Covers only: turn a portrait photo 90° counter-clockwise so the works-list card is landscape. */
  rotate?: 90;
  /** Covers only: show the whole photo inside the card instead of cropping it (for round or tall objects). */
  contain?: boolean;
}

/** A block of a work's detail page — either prose or a run of images. */
export type WorkBlock =
  | {
      type: "text";
      heading?: string;
      body: string[];
      /** Show the paragraphs as a quotation (e.g. the master's own words). */
      quote?: boolean;
      /** Optional external link shown under the paragraphs. */
      link?: { href: string; label: string };
    }
  | { type: "gallery"; images: WorkImage[] };

export interface Work {
  slug: string;
  title: string;
  /** Omit when the year is not known. */
  year?: number;
  summary: string;
  /** Omit when the materials are not known. */
  materials?: string;
  /** Omit when there is no photo yet; the works list then shows a plain card. */
  cover?: WorkImage;
  /** Optional video (e.g. the master explaining the piece) shown beside the opening text. */
  introVideo?: { src: string; title: string; caption?: string; portrait?: boolean };
  blocks: WorkBlock[];
}

const allWorks: Work[] = [
  {
    slug: "qaval",
    title: "Qaval (2006–2007)",
    year: 2007,
    summary: "Çənbəri sədəf mozaikası ilə örtülmüş, zəngləri incə metal halqalardan olan qaval.",
    cover: {
      src: "/images/work-qaval-2.webp",
      alt: "Sədəflə bəzədilmiş qaval",
      width: 1200,
      height: 1800,
      contain: true,
    },
    blocks: [
      {
        type: "text",
        body: [
          "Usta Balabəy bu qaval üzərində 2006–2007-ci illərdə işləyib. Qavalın taxta çənbəri bütövlükdə sədəflə örtülüb: üz tərəfdə pullu, balıq pulcuğunu xatırladan sədəf mozaikası, yan tərəfdə isə gül naxışlı sədəf zolağı və onu haşiyələyən incə nəbati ornament işlənib. Çənbərin daxilinə sıra ilə metal halqalar bərkidilib; qaval çalınanda onların cingiltisi dərinin səsini tamamlayır.",
        ],
      },
      {
        type: "gallery",
        images: [
          { src: "/images/work-qaval-1.webp", alt: "Sədəfli qaval, ümumi görünüş", width: 720, height: 1080 },
          { src: "/images/work-qaval-2.webp", alt: "Sədəfli qaval, öndən görünüş", width: 1200, height: 1800 },
          { src: "/images/work-qaval-3.webp", alt: "Qavalın sədəfli çənbəri və metal halqaları, yaxın plan", width: 1200, height: 1800 },
        ],
      },
      {
        type: "gallery",
        images: [
          { src: "/images/work-qaval-trio.webp", alt: "Sədəfli qaval, tar və kamança bir yerdə", width: 1600, height: 1066 },
        ],
      },
    ],
  },
  {
    slug: "louvre-tar",
    title: "Luvr muzeyindəki tar (1993)",
    year: 1993,
    summary:
      "Heydər Əliyevin Fransa prezidenti Fransua Mitterana bağışladığı, hazırda Parisdəki Luvr muzeyinin kolleksiyasında saxlanılan sədəfli tar.",
    materials: "Ağac, sədəf, məxmər, dəri.",
    cover: {
      src: "/images/work-louvre-1.webp",
      alt: "Luvr muzeyində saxlanılan, Balabəy Balabəyovun 1993-cü ildə hazırladığı sədəfli tar",
      width: 1600,
      height: 1240,
    },
    blocks: [
      {
        type: "text",
        body: [
          "Usta Balabəyin 1993-cü ildə sədəflə işlədiyi bu tar ölkə başçısı Heydər Əliyev tərəfindən Fransa prezidenti Fransua Mitterana bağışlanıb. Hazırda alət Parisdəki Luvr muzeyinin İslam incəsənəti şöbəsinin kolleksiyasında, AFI 1868 inventar nömrəsi ilə saxlanılır.",
          "Materiallar: Ağac, sədəf, məxmər, dəri.",
        ],
      },
      {
        type: "gallery",
        images: [
          { src: "/images/work-louvre-1.webp", alt: "Tarın ümumi görünüşü", width: 1600, height: 1240 },
        ],
      },
      {
        type: "text",
        heading: "Tarın üzərində Azərbaycan",
        body: [
          "Usta bu tarın çanağını bütövlükdə Azərbaycana həsr edib. Üst hissədə Qobustan qayaüstü təsvirləri, onun altında isə tonqal ətrafında yallı gedən insanlar işlənib. Aşağı hissədə Bakının neft buruqları və neft nasosu, yan tərəflərdə Xəzərin balığı, buğda sünbülü, üzüm salxımları və pambıq gülləri təsvir olunub.",
          'Çanağın arxa tərəfində Xəzərin dalğaları üzərində Qız qalası və altında sədəflə yazılmış "BAKI-93" sözləri var. Bu yazı alətin harada və nə vaxt yarandığını öz üzərində daşıyır.',
        ],
      },
      {
        type: "gallery",
        images: [
          { src: "/images/work-louvre-2.webp", alt: "Çanağın önü: yuxarıda Qobustan təsvirləri və yallı, aşağıda neft buruqları", width: 982, height: 1548 },
          { src: "/images/work-louvre-5.webp", alt: 'Xəzərin dalğaları üzərində Qız qalası və "BAKI-93" yazısı', width: 1600, height: 1282 },
          { src: "/images/work-louvre-3.webp", alt: "Çanağın yan tərəfi: balıq və buğda sünbülü", width: 1600, height: 954 },
          { src: "/images/work-louvre-4.webp", alt: "Çanağın yan tərəfi: üzüm salxımları və pambıq gülləri", width: 1600, height: 1078 },
        ],
      },
      {
        type: "text",
        heading: "Ustanın öz sözləri",
        quote: true,
        body: [
          "Sədəflə işlədiyim tarı satmaq üçün bütün muzeylərimizə baş çəkdim. Çünki istərdim ki, o alət başqa ölkələrin muzeyinə düşsün. Hətta dəfələrlə ucuz qiymətə satmağa belə razı idim. Muzeylərdə baxdılar, bəyəndilər. Qaytarıb özümə verib \"almaq üçün imkanımız yoxdur\" dedilər. Hazırda ölkə başçısı Heydər Əliyev tərəfindən Mitterana bağışlanan o alət Fransanın Luvr muzeyində saxlanılır.",
          "Bundan sonra fransızların həmin tardan çox xoşları gəldiyi üçün mənimlə maraqlanmışdılar. Fransanın Azərbaycandakı səfiri özü bizə gəldi. Yerim olmadığı üçün evdə çalışıram. Əslində orada çalışmaq çox çətindir. Fransa səfiri bu şəraitə baxıb təəccübləndi: \"İnana bilmirəm ki, o cür alət bu şəraitdə hazırlanıb\" dedi.",
          "Respublikamızda isə mənimlə maraqlanan olmadı…",
        ],
      },
      {
        type: "text",
        heading: "Müəllifliyin tanınması uğrunda",
        body: [
          "Luvr muzeyinin kataloqunda tarın mənşəyi \"İran dünyası – Qafqaz\" (Monde iranien – Caucase) kimi göstərilir, ustanın adı isə qeyd olunmayıb. Balabəy Balabəyov ömrünün son illərində muzeylə əlaqə saxlamağa, kataloqda bu alətin məhz Azərbaycan ustası tərəfindən yaradıldığının yazılmasına çalışdı. Lakin ölkədə bu məsələ ilə maraqlanan, ona əhəmiyyət verən olmadı. Halbuki tarın üzərindəki \"BAKI-93\" yazısı onun Azərbaycanda yaradıldığını özü göstərir.",
        ],
        link: {
          href: "https://collections.louvre.fr/en/ark:/53355/cl010316615",
          label: "Tarı Luvr muzeyinin kataloqunda görün",
        },
      },
      {
        type: "text",
        body: [
          "Fotolar: © 2010 Musée du Louvre, Dist. GrandPalaisRmn / Claire Tabbagh. Mənbə: collections.louvre.fr/ark:/53355/cl010316615",
        ],
      },
    ],
  },
  {
    slug: "khamsa-of-nizami",
    title: "Nizaminin Xəmsəsi (2005)",
    year: 2005,
    summary:
      'Nizami Gəncəvinin beş ölməz poeması ("Sirlər Xəzinəsi", "Xosrov və Şirin", "Leyli və Məcnun", "Yeddi Gözəl", "İskəndərnamə") sədəflə naxışlanmışdır.',
    materials:
      "Qoz ağacı, sədəf, qızıl, qara və ağ brilyant və yaqut (yaqut daşları).",
    introVideo: {
      src: "https://drive.google.com/file/d/1qroc7m_J8GJ0Za0a73A2BRfcgkjcFuI5/preview",
      title: "Usta Balabəy öz əsərləri haqqında danışır",
      caption: "Sənətkar öz dilindən",
      portrait: true,
    },
    cover: {
      src: "/images/work-khamsa-cover.jpeg",
      alt: "Nizaminin Xəmsəsi ilə bəzədilmiş sədəfli tar",
      width: 1040,
      height: 694,
    },
    blocks: [
      {
        type: "text",
        body: [
          'Nizami Gəncəvinin beş ölməz poeması ("Sirlər Xəzinəsi", "Xosrov və Şirin", "Leyli və Məcnun", "Yeddi Gözəl", "İskəndərnamə") sədəflə naxışlanmışdır. Bu şah əsər ayrı-ayrılıqda əl ilə kəsilmiş sədəf parçaları ilə bəzədilib. Bir sözlə, ilkin ideya və dizayndan tutmuş rəsm, əl işi və kəsim işlərinə qədər hər bir detal 2005-ci ildə Balabəy Balabəyov tərəfindən icra edilmişdir. Bu sənət əsərinin tamamlanması bir ildən çox vaxt apardı.',
          "Materiallar: Qoz ağacı, sədəf, qızıl, qara və ağ brilyant və yaqut (yaqut daşları).",
          "Nizaminin Xəmsəsi ilə bəzədilmiş tar.",
        ],
      },
      {
        type: "text",
        heading: '1. "Sirlər xəzinəsi": Ənuşirəvan və bayquşlar',
        body: [
          'Ənuşirəvan vəziri ilə ova çıxarkən xaraba bir kəndin yanından keçir. Orada iki bayquş söhbət edir: biri qızını o birinin oğluna verir və başlıq olaraq bir neçə xaraba kənd istəyir. O biri isə cavab verir ki, şah zülmünü davam etdirsə, ona yüz xaraba kənd də verə bilər. Vəzir bu söhbəti şaha açanda Ənuşirəvan xəcalət çəkir və ədalətə üz tutur. Usta səhnəni ay və ulduzlu gecə səmasının altında işləyib: atlı şah və vəzir, xarabalığın üstündə iki bayquş.',
        ],
      },
      {
        type: "gallery",
        images: [
          { src: "/images/work-khamsa-n10.webp", alt: '"Sirlər xəzinəsi": atlı Ənuşirəvan və vəziri, xarabalıqda iki bayquş', width: 1200, height: 900 },
        ],
      },
      {
        type: "text",
        heading: '2. "Sirlər xəzinəsi": Kərpickəsən kişinin dastanı',
        body: [
          "Bir gənc qocalığına baxmayaraq zəhmətlə kərpic kəsən kişiyə rişxənd edir: bu yaşda bu ağır işin nəyinə lazımdır? Qoca cavab verir ki, başqasına əl açmamaq, alın təri ilə çörək qazanmaq üçün işləyir. Nizami bu dastanla halal əməyin dəyərini anladır. Usta səhnəni çanağın arxa üzündə, qızıl simgirin sağ tərəfində işləyib: kərpic kəsən qoca, yığılmış kərpiclər və onunla danışan gənc.",
        ],
      },
      {
        type: "gallery",
        images: [
          { src: "/images/work-khamsa-n04.webp", alt: "Kərpic kəsən qoca və gənc, yığılmış kərpiclər", width: 1200, height: 900 },
        ],
      },
      {
        type: "text",
        heading: '3. "Xosrov və Şirin": Xosrov Şirini bulaqda görür',
        body: [
          "Xosrov ova çıxarkən bulaqda çimən Şirini görür və ona vurulur. Poemanın bu məşhur səhnəsi tarın yan tərəfində lirik əhval-ruhiyyədə işlənib: suyun içində Şirin, ağacların arxasında atlı Xosrov.",
        ],
      },
      {
        type: "gallery",
        images: [
          { src: "/images/work-khamsa-7.jpeg", alt: '"Xosrov və Şirin": Xosrov Şirini bulaqda görür, sədəf səhnə', width: 4000, height: 3000 },
          { src: "/images/work-khamsa-n02.webp", alt: "Bulaqda çimən Şirin və atlı Xosrov, çanağın yan tərəfi", width: 1200, height: 900 },
        ],
      },
      {
        type: "text",
        heading: '4. "Xosrov və Şirin": Fərhad Bisütunda',
        body: [
          "Şirinə aşiq olan Fərhad onun üçün Bisütun dağını çapıb yol açmağa başlayır və qayanın üzərinə Şirinin surətini həkk edir. Şirin atla onun yanına gəlir və Fərhadın zəhmətinə heyran qalır. Usta Fərhadı külüngü əlində, qayadakı surəti və atlı Şirini çanağın arxa üzündə, qızıl simgirin sol tərəfində işləyib.",
        ],
      },
      {
        type: "gallery",
        images: [
          { src: "/images/work-khamsa-n03.webp", alt: "Bisütun dağını çapan Fərhad, qayadakı Şirin surəti və atlı Şirin", width: 1200, height: 900 },
        ],
      },
      {
        type: "text",
        heading: '5. "Xosrov və Şirin": saray məclisi',
        body: [
          "Xosrovun sarayındakı məclislər poemada Barbəd və Nəkisa kimi məşhur musiqiçilərin ifası ilə keçir. Bu səhnədə taclı hökmdar və xanım sütunlu eyvanda oturub, önlərində meyvə və daş-qaşla dolu qablar var. Ətrafda çəng, dəf və saz çalan musiqiçilər əyləşib, səhnənin arxasında isə ay və ulduzlu gecə səması görünür.",
        ],
      },
      {
        type: "gallery",
        images: [
          { src: "/images/work-khamsa-n12.webp", alt: "Sütunlu eyvanda taclı hökmdar və xanım, ətrafda çəng, dəf və saz çalan musiqiçilər", width: 1200, height: 900 },
        ],
      },
      {
        type: "text",
        heading: '6. "Leyli və Məcnun": Məcnun vəhşi heyvanlar arasında',
        body: [
          "Eşqindən səhraya düşən Məcnun vəhşi heyvanlarla dostlaşır: şir və ceyranlar onun yanından ayrılmır. Səhnənin bir tərəfində heyvanların arasında dayanan Məcnun, digər tərəfində çadırda oturan Leyli təsvir olunub. Ayrı düşmüş iki aşiq burada eyni səhnədə, bir ağacın iki tərəfində görünür.",
        ],
      },
      {
        type: "gallery",
        images: [
          { src: "/images/work-khamsa-n11.webp", alt: "Şir və ceyranlar arasında Məcnun, çadırda Leyli", width: 1200, height: 900 },
        ],
      },
      {
        type: "text",
        heading: '7. "Leyli və Məcnun": Məcnunun Kəbə ziyarəti',
        body: [
          "Bu səhnə tarın qolunda, pərdələrin arasında işlənib. Atası Məcnunu eşqdən qurtarmaq üçün Kəbəyə aparır, Məcnun isə orada eşqinin azalmasını yox, artmasını diləyir. Səhnədə əsalı ata, Məcnun, xurma ağacları və Kəbə görünür, qolun digər hissəsində isə dəvə karvanı və zəvvarlar işlənib.",
        ],
      },
      {
        type: "gallery",
        images: [
          { src: "/images/work-khamsa-5.jpeg", alt: "Tarın qolunda Məcnunun Kəbə ziyarəti səhnəsi", width: 1040, height: 694 },
          { src: "/images/work-khamsa-n06.webp", alt: "Tarın qolunda zəvvarlar və xurma ağacları, yaxın plan", width: 1200, height: 1600 },
          { src: "/images/work-khamsa-n07h.webp", alt: "Tarın qolunda dəvə karvanı və zəvvarlar", width: 1600, height: 600 },
        ],
      },
      {
        type: "text",
        heading: '8. "Yeddi gözəl": Bəhram və Fitnə ovda',
        body: [
          'Bəhram şah ovda kənizi Fitnənin gözü qarşısında ceyranın ayağını oxla qulağına tikir. Fitnə isə bunu möcüzə yox, məşqin nəticəsi adlandırır və hökmdarın qəzəbinə gəlir. Usta bu səhnəni çanağın aşağı hissəsində işləyib: ata minmiş Bəhram, yanında Fitnə, ox dəymiş ceyranlar və axan çay.',
        ],
      },
      {
        type: "gallery",
        images: [
          { src: "/images/work-khamsa-1.jpeg", alt: '"Yeddi gözəl": Bəhram və Fitnə ovda, sədəf səhnə', width: 694, height: 1040 },
          { src: "/images/work-khamsa-2.jpeg", alt: "Tarın çanağı: yuxarıda saray səhnəsi, aşağıda Bəhram və Fitnə ovda", width: 694, height: 1040 },
          { src: "/images/work-khamsa-n01.webp", alt: "Bəhram və Fitnə ovda, çanağın aşağı hissəsi", width: 1200, height: 1600 },
        ],
      },
      {
        type: "text",
        heading: '9. "Yeddi gözəl": Bəhram və çoban',
        body: [
          "Bəhram ovdan qayıdarkən bir çobanın itini ağacdan asdığını görür. Çoban izah edir ki, sürünü qoruması lazım olan it dişi canavarla əlbir olub qoyunları ona yedirdirmiş. Bu əhvalat Bəhramın gözünü açır: o, öz vəzirinin də xəyanət edib xalqı soyduğunu anlayır və ölkədə ədaləti bərpa edir. Səhnədə atlı Bəhram, əsalı qoca çoban, ağacdan asılmış it və qoyunlar təsvir olunub.",
        ],
      },
      {
        type: "gallery",
        images: [
          { src: "/images/work-khamsa-n08.webp", alt: "Atlı Bəhram, qoca çoban, ağacdan asılmış it və qoyunlar, yaxın plan", width: 1200, height: 900 },
          { src: "/images/work-khamsa-n09.webp", alt: "Bəhram və çoban səhnəsi çanağın yan tərəfində", width: 1200, height: 900 },
        ],
      },
      {
        type: "text",
        heading: '10. "İskəndərnamə": İskəndər və alimlər',
        body: [
          '"İskəndərnamə"də İskəndər dövrün alim və filosoflarını ətrafına toplayıb onlarla dünyanın yaranışı, hikmət və ədalət haqqında söhbət edir. Çanağın yuxarı hissəsində taxtda oturan hökmdar və onun qarşısında əlində kitab tutan müdrik qocalar bu hikmət məclisini canlandırır.',
        ],
      },
      {
        type: "gallery",
        images: [
          { src: "/images/work-khamsa-n13.webp", alt: "Taxtda oturan hökmdar və qarşısında kitablı alimlər, çanağın yuxarı hissəsi", width: 1200, height: 900 },
        ],
      },
      {
        type: "text",
        heading: "Kəllədə Nizaminin portreti",
        body: ["Tarın kəlləsini Nizami Gəncəvinin qızıldan işlənmiş portreti bəzəyir. Aşıqlar və kəllənin yan tərəfləri də sədəf torla örtülüb."],
      },
      {
        type: "gallery",
        images: [
          { src: "/images/work-khamsa-4.jpeg", alt: "Tarın kəlləsində Nizami Gəncəvinin qızıl portreti", width: 694, height: 1040 },
          { src: "/images/work-khamsa-n19.webp", alt: "Tarın kəlləsi və sədəfli aşıqları, yandan görünüş", width: 1200, height: 900 },
        ],
      },
      {
        type: "text",
        heading: "Ustanın imzası",
        body: [
          'O, həmişə adını incə şəkildə daxil edir. Diqqətlə baxsanız, sədəf mozaikası ilə yazılmış "Usta Balabəy" yazısını görəcəksiniz — dizaynı pozmayan qədər incə.',
        ],
      },
      {
        type: "gallery",
        images: [
          {
            src: "/images/work-khamsa-signature-photo.webp",
            alt: 'Tarın çanağı: "Usta Balabəy" yazısı sədəf torun içində gizlənib, orijinal foto',
            width: 896,
            height: 968,
          },
          {
            src: "/images/work-khamsa-signature-photo.webp",
            alt: 'Eyni foto: sədəf torun içindəki "Usta Balabəy" hərflərinin xətləri sarı rənglə vurğulanıb',
            width: 896,
            height: 968,
            overlay: "/images/work-khamsa-signature-trace.svg",
          },
        ],
      },
      {
        type: "text",
        heading: "Tarın ümumi görünüşü",
        body: [],
      },
      {
        type: "gallery",
        images: [
          { src: "/images/work-khamsa-3.jpeg", alt: "Nizaminin Xəmsəsi ilə bəzədilmiş sədəfli tarın ümumi görünüşü", width: 1040, height: 694 },
          { src: "/images/work-khamsa-6.jpeg", alt: "Çanağın arxa üzü: solda Fərhad və atlı Şirin, sağda Kərpickəsən kişi", width: 4000, height: 3000 },
          { src: "/images/work-khamsa-n17.webp", alt: "Tarın tam boyu, öndən görünüş", width: 1200, height: 1600 },
          { src: "/images/work-khamsa-n18.webp", alt: "Tarın yandan görünüşü", width: 1200, height: 1799 },
          { src: "/images/work-khamsa-n14.webp", alt: "Tarın çanağı öndən: yuxarıda alimlər məclisi, aşağıda Bəhram ovda", width: 1200, height: 1600 },
          { src: "/images/work-khamsa-n15.webp", alt: "Çanağın bir yanı: Leyli və Məcnun, Bəhram və çoban", width: 1200, height: 900 },
          { src: "/images/work-khamsa-n16.webp", alt: "Çanağın digər yanı: saray məclisi və Ənuşirəvan", width: 1200, height: 900 },
          { src: "/images/work-khamsa-n23.webp", alt: "Uzadılmış tar, ümumi görünüş", width: 1200, height: 900 },
          { src: "/images/work-khamsa-n20.webp", alt: "Tarın qolunun yan tərəfində nəbati sədəf naxışlar", width: 1200, height: 900 },
        ],
      },
    ],
  },
  {
    slug: "nard",
    title: "Nərd (2014–2015)",
    year: 2015,
    summary:
      'Nizami Gəncəvinin "Xosrov və Şirin" və "Leyli və Məcnun" poemalarından səhnələrlə bəzədilmiş, yarımçıq qalmış sədəfli nərd.',
    materials: "Sədəf, qızıl, brilyant daşlar, daşlaşmış ağac (təbii daş).",
    cover: {
      src: "/images/work-nard-16.webp",
      alt: "Sədəfli nərdin oyun xanaları və brilyantla bəzədilmiş nərd daşı",
      width: 1200,
      height: 1600,
      rotate: 90,
    },
    blocks: [
      {
        type: "text",
        body: [
          'Balabəy Balabəyov bu nərd üzərində 2014–2015-ci illərdə işləməyə başlasa da, onu sona çatdırmaq ona qismət olmadı. Taxtanın bir tərəfində Nizami Gəncəvinin "Xosrov və Şirin" poemasından səhnə təsvir olunub: ay işığında Bisütun dağını çapan Fərhad və atlı Şirin. Fərhadın çapdığı dağ təbii daşdan, daşlaşmış (fossilləşmiş) ağacdan işlənib. Digər tərəfdə "Leyli və Məcnun"dan səhrada ceyranı oxşayan Məcnun canlanır. Səhnələr sədəf və qızılla işlənib, gecə səmasındakı ulduzlar brilyant daşlarla bəzədilib, ətrafı isə həndəsi sədəf mozaikası ilə haşiyələnib. Yarımçıq qalsa da, bu əsər ustanın əl işinin incəliyini olduğu kimi göstərir.',
          "Materiallar: Sədəf, qızıl, brilyant daşlar, daşlaşmış ağac (təbii daş).",
        ],
      },
      {
        type: "gallery",
        images: [
          { src: "/images/work-nard-01.webp", alt: "Fərhad və Şirin səhnəsi, ümumi görünüş", width: 1200, height: 1800 },
          { src: "/images/work-nard-03.webp", alt: "Fərhadın sədəfdən işlənmiş təsviri, yaxın plan", width: 1200, height: 1800 },
          { src: "/images/work-nard-04.webp", alt: "Atlı Şirinin sədəfdən işlənmiş təsviri, yaxın plan", width: 1200, height: 1800 },
          { src: "/images/work-nard-05.webp", alt: "Ay, brilyant ulduzlar və Fərhad", width: 1200, height: 1800 },
          { src: "/images/work-nard-06.webp", alt: "Fərhad səhnəsi, yandan görünüş", width: 1200, height: 1800 },
          { src: "/images/work-nard-07.webp", alt: "Şirin və at, yandan görünüş", width: 1200, height: 1800 },
          { src: "/images/work-nard-08.webp", alt: "Fərhad və Şirin səhnəsi, yandan görünüş", width: 1200, height: 1800 },
          { src: "/images/work-nard-09.webp", alt: "Səhnə və qızıl haşiyəli sədəf mozaikası", width: 1200, height: 1800 },
          { src: "/images/work-nard-10.webp", alt: "Səhnənin aşağı hissəsi və sədəf mozaikası", width: 1200, height: 1600 },
        ],
      },
      {
        type: "text",
        body: ['Taxtanın digər tərəfi: "Leyli və Məcnun"dan səhrada ceyranı oxşayan Məcnun.'],
      },
      {
        type: "gallery",
        images: [
          { src: "/images/work-nard-12.webp", alt: "Məcnun və ceyran səhnəsi", width: 1200, height: 1800 },
          { src: "/images/work-nard-13.webp", alt: "Məcnun və ceyran, yandan görünüş", width: 1200, height: 1800 },
          { src: "/images/work-nard-15.webp", alt: "Abalon sədəfdən ağac və brilyant ulduzlar, yaxın plan", width: 1200, height: 1600 },
        ],
      },
      {
        type: "text",
        body: ["Detallar: oyun xanaları, nərd daşı və haşiyələr."],
      },
      {
        type: "gallery",
        images: [
          { src: "/images/work-nard-16.webp", alt: "Oyun xanaları və brilyantla bəzədilmiş nərd daşı", width: 1200, height: 1600 },
          { src: "/images/work-nard-17.webp", alt: "Sədəf oyun xanaları və naxışlı haşiyə", width: 1200, height: 1600 },
          { src: "/images/work-nard-18.webp", alt: "Sədəf, qızıl və brilyantlarla bəzədilmiş nərd daşı", width: 1200, height: 1600 },
          { src: "/images/work-nard-19.webp", alt: "Qızıl naxışlı künc haşiyəsi", width: 1200, height: 1600 },
          { src: "/images/work-nard-20.webp", alt: "Sədəf mozaikası və naxışlı haşiyə", width: 1200, height: 1600 },
          { src: "/images/work-nard-21.webp", alt: "Sədəf naxışlı kənar haşiyə", width: 1200, height: 1800 },
          { src: "/images/work-nard-22.webp", alt: "Nərdin kənar haşiyəsi və tutacağı", width: 1200, height: 1800 },
        ],
      },
    ],
  },
  {
    slug: "fuzuli-kamancha",
    title: "Füzulinin \"Leyli və Məcnun\"u (2006–2007)",
    year: 2007,
    materials: "Qoz ağacı, sədəf, brilyant, qızıl.",
    introVideo: {
      src: "https://drive.google.com/file/d/1qroc7m_J8GJ0Za0a73A2BRfcgkjcFuI5/preview",
      title: "Usta Balabəy öz əsərləri haqqında danışır",
      caption: "Sənətkar öz dilindən",
      portrait: true,
    },
    summary:
      'Məhəmməd Füzulinin "Leyli və Məcnun" poemasından səhnələrlə bəzədilmiş sədəfli kamança.',
    cover: {
      src: "/images/work-kamancha-13.webp",
      alt: "Füzulinin \"Leyli və Məcnun\" mövzusunda sədəflə bəzədilmiş kamança",
      width: 1200,
      height: 800,
    },
    blocks: [
      {
        type: "text",
        body: [
          'Bu kamança Məhəmməd Füzulinin "Leyli və Məcnun" poeması mövzusunda bəzədilib. Çanağın üzərində poemanın beş tanınmış səhnəsi sədəf mozaikası ilə canlandırılıb; aşağıda hər səhnə ayrıca təqdim olunur. Səhnələrin arasını incə sədəf naxışları birləşdirir, qolu və kəlləsi də eyni ustalıqla işlənib.',
          'Kamança ustanın məşhur üçlüyünün bir hissəsidir: Nizami Gəncəvinin "Xəmsə"si ilə bəzədilmiş tar, Füzulinin yaradıcılığından ilhamlanan bu kamança və "Kitabi-Dədə Qorqud" dastanlarını canlandıran saz.',
          "Materiallar: Qoz ağacı, sədəf, brilyant, qızıl.",
        ],
      },
      {
        type: "text",
        heading: "1. Məcnun və ceyran",
        body: [
          "Leylidən ayrı düşən Məcnun insanlardan uzaqlaşıb səhralara üz tutur, vəhşi heyvanlarla dostlaşır. Bir gün ovçunun tələsinə düşmüş ceyranı görür və onu azad etdirir, çünki ceyranın gözləri ona Leylinin gözlərini xatırladır. Usta bu səhnəni ay işığında, xurma ağacları arasında ceyranı mehribanlıqla oxşayan Məcnunla təsvir edib.",
        ],
      },
      {
        type: "gallery",
        images: [
          { src: "/images/work-kamancha-05.webp", alt: "Məcnun ceyranla, sədəf səhnə", width: 1200, height: 1600 },
          { src: "/images/work-kamancha-06.webp", alt: "Məcnun ceyranla, çanağın ümumi görünüşü", width: 1200, height: 1600 },
        ],
      },
      {
        type: "text",
        heading: "2. Leyli şam və pərvanə ilə",
        body: [
          "Məcnundan ayrı salınan Leyli dərdini heç kimə aça bilmir, gecələr tənhalıqda yalnız şama və pərvanəyə müraciət edir. Poemanın ən lirik yerlərindən biri olan bu səhnədə Leyli yanıb əriyən şamda və oda atılan pərvanədə öz taleyini görür. Sədəfdən işlənmiş şam, uçan pərvanələr və ay işığı bu kədərli gecəni canlandırır.",
        ],
      },
      {
        type: "gallery",
        images: [
          { src: "/images/work-kamancha-08.webp", alt: "Leyli şam və pərvanə ilə, sədəf səhnə", width: 1200, height: 1600 },
          { src: "/images/work-kamancha-07.webp", alt: "Leyli şam və pərvanə ilə, çanağın ümumi görünüşü", width: 1200, height: 1600 },
        ],
      },
      {
        type: "text",
        heading: "3. Məcnun zəncirli halda Leylinin obasında",
        body: [
          "Leylini bir dəfə görmək üçün Məcnun özünü zəncirə vurdurur və dilənçi qarının yanında dəli qiyafəsində Leylinin obasına gəlir. Qarı onu çadırdan-çadıra gəzdirir və beləcə Məcnun sevgilisinin çadırına qədər çatır. Səhnədə zəncirli Məcnun, onu aparan qarı və çadırda oturan Leyli təsvir olunub.",
        ],
      },
      {
        type: "gallery",
        images: [
          { src: "/images/work-kamancha-10.webp", alt: "Məcnun zəncirli halda Leylinin obasında, sədəf səhnə", width: 1200, height: 1600 },
          { src: "/images/work-kamancha-14.webp", alt: "Zəncirli Məcnun səhnəsi, çanağın yandan görünüşü", width: 1200, height: 1799 },
        ],
      },
      {
        type: "text",
        heading: "4. Məcnunun Kəbə ziyarəti",
        body: [
          "Oğlunun halından dərdə düşən ata Məcnunu Kəbəyə aparır ki, orada Allahdan ona şəfa diləsin. Lakin Məcnun Kəbənin qarşısında eşqdən qurtulmağı yox, əksinə, eşqinin daha da artmasını diləyir. Səhnədə əsasına söykənmiş ata, yanında Məcnun və arxa planda Kəbə görünür.",
        ],
      },
      {
        type: "gallery",
        images: [
          { src: "/images/work-kamancha-16.webp", alt: "Məcnunun Kəbə ziyarəti, sədəf səhnə", width: 1200, height: 1800 },
        ],
      },
      {
        type: "text",
        heading: "5. Məcnun Leylinin qəbri üstündə",
        body: [
          "Leylinin ölüm xəbərini eşidən Məcnun onun məzarına gəlir. Qəbri qucaqlayıb son dəfə dərdini deyir və elə orada canını tapşırır. Ömür boyu bir-birinə qovuşa bilməyən aşiqlər ölümdən sonra yan-yana dəfn olunur. Usta poemanın bu son səhnəsini gecə səmasının altında, başdaşı ucalan məzarla təsvir edib.",
        ],
      },
      {
        type: "gallery",
        images: [
          { src: "/images/work-kamancha-09.webp", alt: "Məcnun Leylinin qəbri üstündə, sədəf səhnə", width: 1200, height: 1600 },
          { src: "/images/work-kamancha-19.webp", alt: "Məcnun Leylinin qəbri üstündə, yaxın plan", width: 1200, height: 1800 },
          { src: "/images/work-kamancha-04.webp", alt: "Kamançanın ön tərəfi: Məcnun Leylinin qəbri üstündə", width: 1200, height: 1600 },
          { src: "/images/work-kamancha-12.webp", alt: "Qəbir səhnəsi, çanağın yuxarıdan görünüşü", width: 1200, height: 800 },
        ],
      },
      {
        type: "text",
        heading: "Ustanın imzası",
        body: [
          'Usta adını burada da incə şəkildə yerləşdirib: çanağın yuxarısında, qolun birləşdiyi yerdə naxışların içində sədəfdən "Balabəy" imzası gizlənib.',
        ],
      },
      {
        type: "gallery",
        images: [
          { src: "/images/work-kamancha-signature.webp", alt: 'Çanaqdakı gizli sədəf "Balabəy" imzası: əsl görünüş, vurğulanmış kontur və oxunuş', width: 1087, height: 1446 },
          { src: "/images/work-kamancha-02.webp", alt: 'Çanağın yuxarısında naxışların içində gizlənmiş sədəf "Balabəy" imzası', width: 1200, height: 1600 },
        ],
      },
      {
        type: "text",
        heading: "Kamançanın ümumi görünüşü",
        body: ["Qolu, kəlləsi və aşıqları da çanaq kimi sədəflə işlənib."],
      },
      {
        type: "gallery",
        images: [
          { src: "/images/work-kamancha-11.webp", alt: "Kamançanın ümumi görünüşü, ön tərəf", width: 1200, height: 1600 },
          { src: "/images/work-kamancha-03.webp", alt: "Kamançanın ümumi görünüşü, arxa tərəf", width: 1200, height: 1600 },
          { src: "/images/work-kamancha-01.webp", alt: "Uzadılmış kamança və naxışlı çanaq", width: 1200, height: 900 },
          { src: "/images/work-kamancha-17.webp", alt: "Kamança, ümumi görünüş", width: 1200, height: 1799 },
          { src: "/images/work-kamancha-20.webp", alt: "Kamançanın sədəfli kəllə hissəsi və aşıqları", width: 1200, height: 1800 },
        ],
      },
    ],
  },
];

/** Display order on the works page; works not listed here follow at the end. */
const ORDER = ["louvre-tar", "khamsa-of-nizami", "fuzuli-kamancha", "qaval", "nard"];

const rank = (slug: string) => {
  const i = ORDER.indexOf(slug);
  return i === -1 ? ORDER.length : i;
};

export const works: Work[] = [...allWorks].sort((a, b) => rank(a.slug) - rank(b.slug));

export const getWork = (slug: string) => works.find((w) => w.slug === slug);
