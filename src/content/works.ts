/** A single image inside a work's gallery. */
export interface WorkImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

/** A block of a work's detail page — either prose or a run of images. */
export type WorkBlock =
  | { type: "text"; body: string[] }
  | { type: "gallery"; images: WorkImage[] };

export interface Work {
  slug: string;
  title: string;
  year: number;
  summary: string;
  materials: string;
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
            src: "/images/work-khamsa-signature.jpg",
            alt: 'Sədəf mozaikası ilə yazılmış "Usta Balabəy" imzası',
            width: 5314,
            height: 2587,
          },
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
];

export const getWork = (slug: string) => works.find((w) => w.slug === slug);
