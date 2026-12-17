/** A single image inside a work's gallery. */
export interface WorkImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Covers only: turn a portrait photo 90° counter-clockwise so the works-list card is landscape. */
  rotate?: 90;
}

/** A block of a work's detail page — either prose or a run of images. */
export type WorkBlock =
  | { type: "text"; body: string[] }
  | { type: "gallery"; images: WorkImage[] };

export interface Work {
  slug: string;
  title: string;
  /** Omit when the year is not known. */
  year?: number;
  summary: string;
  /** Omit when the materials are not known. */
  materials?: string;
  cover: WorkImage;
  blocks: WorkBlock[];
}

export const works: Work[] = [
  {
    slug: "khamsa-of-nizami",
    title: "Nizaminin Xəmsəsi (2005)",
    year: 2005,
    summary:
      'Nizami Gəncəvinin beş ölməz poeması ("Sirlər Xəzinəsi", "Xosrov və Şirin", "Leyli və Məcnun", "Yeddi Gözəl", "İskəndərnamə") sədəflə naxışlanmışdır.',
    materials:
      "Qoz ağacı, sədəf anası, qızıl, qara və ağ brilyant və yaqut (yaqut daşları).",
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
          "Materiallar: Qoz ağacı, sədəf anası, qızıl, qara və ağ brilyant və yaqut (yaqut daşları).",
          "Nizaminin Xəmsəsi ilə bəzədilmiş tar.",
        ],
      },
      {
        type: "gallery",
        images: [
          {
            src: "/images/work-khamsa-1.jpeg",
            alt: "Sədəflə bəzədilmiş tarın çanaq hissəsi",
            width: 694,
            height: 1040,
          },
          {
            src: "/images/work-khamsa-2.jpeg",
            alt: "Tarın üzərindəki sədəf naxışların detalı",
            width: 694,
            height: 1040,
          },
          {
            src: "/images/work-khamsa-3.jpeg",
            alt: "Xəmsə səhnələri ilə bəzədilmiş tar",
            width: 1040,
            height: 694,
          },
        ],
      },
      {
        type: "text",
        body: [
          'O, həmişə adını incə şəkildə daxil edir. Diqqətlə baxsanız, sədəf mozaikası ilə yazılmış "Usta Balabəy" yazısını görəcəksiniz — dizaynı pozmayan qədər incə.',
        ],
      },
      {
        type: "gallery",
        images: [
          {
            src: "/images/work-khamsa-signature-highlighted.webp",
            alt: 'Tarın çanağında naxışların içində gizlənmiş sədəf "Usta Balabəy" yazısı: əsl görünüş, vurğulanmış kontur və oxunuş',
            width: 1087,
            height: 1446,
          },
          {
            src: "/images/work-khamsa-signature-photo.webp",
            alt: 'Tarın çanağı: "Usta Balabəy" yazısı sədəf torun içində, orijinal foto',
            width: 896,
            height: 968,
          },
        ],
      },
      {
        type: "gallery",
        images: [
          {
            src: "/images/work-khamsa-4.jpeg",
            alt: "Tarın sədəf işləməsinin yaxın planı",
            width: 694,
            height: 1040,
          },
          {
            src: "/images/work-khamsa-5.jpeg",
            alt: "Xəmsədən səhnə təsviri",
            width: 1040,
            height: 694,
          },
          {
            src: "/images/work-khamsa-6.jpeg",
            alt: "Sədəfli tarın ümumi görünüşü",
            width: 4000,
            height: 3000,
          },
          {
            src: "/images/work-khamsa-7.jpeg",
            alt: "Sədəfli tarın detallı görünüşü",
            width: 4000,
            height: 3000,
          },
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
          'Bu kamança Məhəmməd Füzulinin "Leyli və Məcnun" poeması mövzusunda bəzədilib. Çanağın üzərində poemanın beş tanınmış səhnəsi sədəf mozaikası ilə canlandırılıb. Səhnələrin arasını incə sədəf naxışları birləşdirir, qolu və kəlləsi də eyni ustalıqla işlənib.',
          "Çanaqdakı səhnələr:",
          "1. Məcnun ceyranla: Məcnun ovçunun tələsinə düşmüş ceyranı azad edir, çünki onun gözlərində Leylinin gözlərini görür.",
          "2. Leyli şam və pərvanə ilə: gecə vaxtı Leyli yanan şamın qarşısında oturub şama və pərvanəyə xitab edir; pərvanənin şama yanması kimi o da eşqdən yanır.",
          "3. Məcnun zəncirli halda Leylinin obasında: bir qarı zəncirə bağlanmış Məcnunu dilənçi kimi Leylinin çadırına gətirir.",
          "4. Məcnunun Kəbə ziyarəti: atası oğlunu eşqdən qurtarmaq üçün Kəbəyə aparır, Məcnun isə eşqinin azalmasını yox, artmasını diləyir.",
          "5. Məcnun Leylinin qəbri üstündə: Leylinin ölüm xəbərini eşidən Məcnun onun məzarına gəlir, qəbri qucaqlayıb orada can verir.",
          'Kamança ustanın məşhur üçlüyünün bir hissəsidir: Nizami Gəncəvinin "Xəmsə"si ilə bəzədilmiş tar, Füzulinin yaradıcılığından ilhamlanan bu kamança və "Kitabi-Dədə Qorqud" dastanlarını canlandıran saz.',
          "Materiallar: Qoz ağacı, sədəf, brilyant, qızıl.",
        ],
      },
      {
        type: "gallery",
        images: [
          { src: "/images/work-kamancha-05.webp", alt: "Məcnun ceyranla, sədəf səhnə", width: 1200, height: 1600 },
          { src: "/images/work-kamancha-08.webp", alt: "Leyli şam və pərvanə ilə, sədəf səhnə", width: 1200, height: 1600 },
          { src: "/images/work-kamancha-07.webp", alt: "Leyli şam və pərvanə ilə, çanağın ümumi görünüşü", width: 1200, height: 1600 },
          { src: "/images/work-kamancha-10.webp", alt: "Məcnun zəncirli halda Leylinin obasında, sədəf səhnə", width: 1200, height: 1600 },
          { src: "/images/work-kamancha-16.webp", alt: "Məcnunun Kəbə ziyarəti, sədəf səhnə", width: 1200, height: 1800 },
          { src: "/images/work-kamancha-09.webp", alt: "Məcnun Leylinin qəbri üstündə, sədəf səhnə", width: 1200, height: 1600 },
          { src: "/images/work-kamancha-19.webp", alt: "Məcnun Leylinin qəbri üstündə, yaxın plan", width: 1200, height: 1800 },
          { src: "/images/work-kamancha-04.webp", alt: "Kamançanın ön tərəfi: Məcnun Leylinin qəbri üstündə", width: 1200, height: 1600 },
        ],
      },
      {
        type: "text",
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
        type: "gallery",
        images: [
          { src: "/images/work-kamancha-11.webp", alt: "Kamançanın ümumi görünüşü, ön tərəf", width: 1200, height: 1600 },
          { src: "/images/work-kamancha-03.webp", alt: "Kamançanın ümumi görünüşü, arxa tərəf", width: 1200, height: 1600 },
          { src: "/images/work-kamancha-06.webp", alt: "Kamança, yandan görünüş", width: 1200, height: 1600 },
          { src: "/images/work-kamancha-01.webp", alt: "Uzadılmış kamança və naxışlı çanaq", width: 1200, height: 900 },
          { src: "/images/work-kamancha-12.webp", alt: "Kamançanın çanağı, yuxarıdan görünüş", width: 1200, height: 800 },
          { src: "/images/work-kamancha-14.webp", alt: "Kamançanın çanağı, yandan görünüş", width: 1200, height: 1799 },
          { src: "/images/work-kamancha-17.webp", alt: "Kamança, ümumi görünüş", width: 1200, height: 1799 },
          { src: "/images/work-kamancha-20.webp", alt: "Kamançanın sədəfli kəllə hissəsi və aşıqları", width: 1200, height: 1800 },
        ],
      },
    ],
  },
];

export const getWork = (slug: string) => works.find((w) => w.slug === slug);
