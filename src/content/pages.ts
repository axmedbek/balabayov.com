/** A prose block on a static page. */
export interface PageLink {
  text: string;
  href: string;
}

export interface PageBlock {
  type: "heading" | "paragraph";
  text: string;
  links?: PageLink[];
}

/** An external feature shown at the bottom of the publications page. */
export interface ExternalFeature {
  title: string;
  sourceLabel: string;
  sourceHref: string;
  media: {
    /** "embed": src is a player URL (e.g. Google Drive /preview) shown in an iframe. */
    kind: "image" | "video" | "embed";
    src: string;
    alt: string;
    width: number;
    height: number;
    poster?: string;
  };
}

/** Home page — "Haqqında" section. */
export const aboutIntro: PageBlock[] = [
  {
    type: "paragraph",
    text: "Balabəy Balabəyov mürəkkəb sədəf işləməsi və qiymətli daşlarla bəzədilmiş musiqi alətlərinin hazırlanmasında məharəti ilə tanınan hörmətli Azərbaycan sənətkarıdır.",
  },
  {
    type: "paragraph",
    text: "O, musiqi alətində sədəflə obrazlar yaradan ilk sənətkar olub.",
  },
  {
    type: "paragraph",
    text: "Balabəy Balabəyov Parisdəki Luvr muzeyində əsəri nümayiş etdirilən ilk azərbaycanlı sənətkar kimi fərqlənir. Bu şərəf ona sonradan Luvrun möhtərəm kolleksiyasına daxil olan sədəflərlə bəzədilmiş tarı ümummilli lider Heydər Əliyevə təqdim edərkən layiq görülüb.",
    links: [{ text: "Parisdəki Luvr muzeyində əsəri", href: "https://collections.louvre.fr/en/ark:/53355/cl010316615" }],
  },
  {
    type: "paragraph",
    text: "Onun diqqətəlayiq yaradıcılığında Nizami Gəncəvinin “Xəmsə”sindən səhnələrlə bəzədilmiş tar, Füzulinin yaradıcılığından ilhamlanan obrazlarla bəzədilmiş kamança və “Kitabi-Dədə Qorqud” dastanlarını canlandıran sazın daxil olduğu mötəbər üçlüyü qeyd etmək olar.",
  },
  {
    type: "paragraph",
    text: "Balabəyovun sənəti beynəlxalq alqış toplayıb, onun əsərləri müxtəlif ölkələrdə, o cümlədən Türkiyə, Hindistan, Almaniya, Danimarka, İsveçrə və İranda nümayiş etdirilib.",
  },
  {
    type: "paragraph",
    text: "Balabəy Balabəyov 13 dekabr 2026-cı ildə gözlərini əbədi yumdu.",
  },
];

/** Biography page body. */
export const biography: PageBlock[] = [
  {
    type: "paragraph",
    text: "Balabəy Balabəyov (23 aprel 1966, Balaxanı, Bakı, Azərbaycan – 13 dekabr 2026) — tanınmış Azərbaycan musiqi aləti sənətkarı və sədəflə kakma sənətinin qabaqcıllarından biri olub. Ənənəvi Azərbaycan sənətkarlığını innovativ üsullarla birləşdirməsi ilə tanınan Balabayov musiqi alətlərində sədəfdən istifadə edərək təsvirlər yaradan və bu qədim sənət növünü inqilab edən ilk usta kimi fərqlənir.",
  },
  {
    type: "heading",
    text: "Erkən həyat",
  },
  {
    type: "paragraph",
    text: "Sənətkar ailəsində doğulan Balabəyin sənət yolu atası, dülgər və müəllim Mirzəbəyin rəhbərliyi ilə başlayıb. Kiçik yaşlarından mürəkkəb sənət əsərləri yaratmaq üçün lazım olan bacarıq və nizam-intizamı mənimsəmişdir. Onun təbii marağı onu dülgərlikdən kənarda musiqi alətlərinin bədii tərtibatına, irsini müəyyən edəcək bir sahəyə apardı.",
  },
  {
    type: "heading",
    text: "Karyera və ustalıq",
  },
  {
    type: "paragraph",
    text: "Balabəyov 1984-cü ildən özünü musiqi alətlərinin yaradılması, təmiri və bədii təkmilləşdirilməsinə həsr etmişdir. Onilliklər ərzində onun sədəf və qiymətli daşlardan innovativ istifadəsi onun işini fərqləndirmişdir. Onun ağac və səslə bağlı texniki biliyi, bədii istedadı ilə birləşərək, ona vizual olaraq heyrətamiz olduğu qədər akustik cəhətdən də üstün olan alətlər hazırlamağa imkan verirdi.",
  },
  {
    type: "paragraph",
    text: "Balabəyovun əsərləri Türkiyə, Almaniya, Hindistan, Danimarka, İsveçrə və İran kimi ölkələrin kolleksiyalarını bəzəyərək dünya miqyasında qeyd olunur. Rəsmi sənət təhsilinin olmamasına baxmayaraq, o, Azərbaycan ədəbiyyatından mürəkkəb mənzərələri, portretləri və səhnələri təsvir etmək üçün sədəf kakmalarından istifadə etməyi mükəmməl bacarıb. Onun yaradıcılığında çox vaxt qədim Azərbaycan xətəmkar üslubu, alətlərinin həm estetik, həm də mədəni dəyərini yüksəldən mozaikaya bənzər texnika öz əksini tapır.",
  },
  {
    type: "heading",
    text: "Görkəmli nailiyyətlər",
  },
  {
    type: "paragraph",
    text: "Balabəyovun sənəti beynəlxalq alqış toplayıb, o cümlədən Parisin nüfuzlu Luvr muzeyində nümayiş etdirilən ilk azərbaycanlı rəssam olub. Bu şərəfə ümummilli lider Heydər Əliyevə bəxş olunmuş, ustalıqla işlənmiş sədəflə bəzədilmiş tarla nail olunmuşdur. Onun ən diqqətəlayiq yaradıcılıqları arasında üçlü alətlər var: Nizami Gəncəvinin Xəmsəsini təsvir edən tar, Füzulinin əsərlərindən ilhamlanan kamança və “Dədə Qorqud kitabı”ndan səhnələri əks etdirən saz. Bu şah əsərlər Azərbaycanın mədəni irsini müstəsna sənətkarlıqla birləşdirir.",
  },
  {
    type: "heading",
    text: "Miras və çağırışlar",
  },
  {
    type: "paragraph",
    text: "Uğurlarına baxmayaraq, Balabəyov sədəf tozu ilə işləmək nəticəsində yaranan məhdud resurslar və sağlamlıq problemləri də daxil olmaqla əhəmiyyətli problemlərlə üzləşib. Onun seminar şəraiti lazımi şəraitin olmamasından heyrətlənən Fransa səfiri kimi beynəlxalq ziyarətçilərin narahatlığına səbəb olub. Buna baxmayaraq, Balabəyov Azərbaycan incəsənətini qoruyub saxlamaq və inkişaf etdirmək üçün dərin ehtirasla ömrünün sonunadək öz sənətinə sadiq qaldı.",
  },
  {
    type: "paragraph",
    text: "Balabəyov öz alətlərini Azərbaycan muzeylərində görmək və gələcək nəsilləri ruhlandırmaq arzusunda idi. O, öz bədii baxışlarını həyata keçirmək üçün tez-tez maddi sıxıntıları dəf edərək, yorulmadan çalışırdı. Onun fədakarlığı Azərbaycan musiqisinin və sənətkarlığının zəngin ənənələrinin yaşamasını təmin edir.",
  },
  {
    type: "paragraph",
    text: "Ömrünün son ilini xərçənglə mübarizədə keçirən Balabəy Balabəyov 13 dekabr 2026-cı ildə gözlərini əbədi yumdu. Sədəfə can verən əllər susdu, amma onun yaratdığı alətlərdə işıq sönmədi. Hər tarın, hər kamançanın, hər sazın üzərində ustadın nəfəsi, səbri və sevgisi yaşamaqdadır.",
  },
];

/** Publications page intro prose. */
export const publicationsIntro: PageBlock[] = [
  {
    type: "paragraph",
    text: "Adını və sənətkarlığını hamının tanıdığı kəndi Balaxanıda əfsanə olsa da, heç vaxt şöhrət dalınca getməyib. Balaxanıda Azərbaycan incəsənətinə töhfələr verən azsaylılardan biri də hörmətli bəstəkar Cahangir Cahangirovla yanaşı, öz ictimaiyyətinin gözündə əsl sənətkar kimi dayanır. Bununla belə, kənddə onun əsərlərinin nümayiş olunduğu sənət mərkəzi açılanda onu dəvət etmədilər. Məmləkətin onun əl işlərinə və ən çox da insanların özünə olan hörmət və heyranlığına baxmayaraq, sakit bir yara kimi qaldı bizim ürəyimizdə..",
  },
  {
    type: "paragraph",
    text: "Əlimizdə sadəcə 90-cı illərdən qoruduğumuz bəzi nəşrlər - xəbər məqalələri, jurnallar və onun sənətkarlığını əks etdirən televiziya şoularından kəsilmiş videolar var.",
  },
];

/** Externally hosted features referenced from the publications page. */
export const externalFeatures: ExternalFeature[] = [
  {
    title: "UNESCO: Mirvari inkrustasiyası sənətkarlığı",
    sourceLabel: "\"UNESCO: Mirvari inkrustasiyası sənətkarlığı\"",
    sourceHref: "https://ich.unesco.org/en/RL/craftsmanship-of-mother-of-pearl-inlay-01874",
    media: {
      kind: "embed",
      src: "https://drive.google.com/file/d/1DFB-urDboRaeYxCOAYjYzcDMsyp94PrO/preview",
      alt: "UNESCO: Mirvari inkrustasiyası sənətkarlığı, video",
      width: 16,
      height: 9,
      poster: "/images/work-khamsa-cover.jpeg",
      poster: "/images/work-khamsa-cover.jpeg",
    },
  },
  {
    title: "Habil Aliyev üçün kamança",
    sourceLabel: "Xəzər TV Habil Əliyev 03.11.2012",
    sourceHref: "https://youtu.be/54ehDysUWyY?si=vQ4EmFoUmDgXbY8r&t=708",
    media: {
      kind: "embed",
      src: "https://drive.google.com/file/d/10ByY6GFEkbrF67_RNeUKQTzRRRa_Ete_/preview",
      alt: "Habil Əliyev üçün hazırlanmış kamança, video",
      width: 16,
      height: 9,
      poster: "/images/pub-1-cover.jpg",
    },
  },
];
