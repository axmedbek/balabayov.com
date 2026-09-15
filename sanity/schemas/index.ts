import { defineArrayMember, defineField, defineType } from "sanity";

/** Reusable image field with a required alt text, for accessibility and SEO. */
const imageWithAlt = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: "image",
    options: { hotspot: true },
    fields: [
      defineField({
        name: "alt",
        title: "Alternativ mətn",
        type: "string",
        description:
          "Şəkli görə bilməyənlər və axtarış sistemləri üçün qısa təsvir.",
        validation: (rule) => rule.required().min(5).max(160),
      }),
    ],
    validation: (rule) => rule.required(),
  });

const siteSettings = defineType({
  name: "siteSettings",
  title: "Sayt parametrləri",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Ad", type: "string" }),
    defineField({ name: "titleAz", title: "Sayt başlığı", type: "string" }),
    defineField({
      name: "descriptionAz",
      title: "Meta təsvir",
      type: "text",
      rows: 3,
      description: "Google nəticələrində görünən təsvir (150–160 simvol).",
      validation: (rule) => rule.max(160),
    }),
    defineField({ name: "email", title: "E-poçt", type: "string" }),
    defineField({ name: "phone", title: "Telefon", type: "string" }),
    imageWithAlt("ogImage", "Paylaşım şəkli (Open Graph)"),
  ],
  preview: { select: { title: "name" } },
});

const work = defineType({
  name: "work",
  title: "Əsərlər",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Başlıq",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "URL",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "year", title: "İl", type: "number" }),
    defineField({
      name: "summary",
      title: "Qısa təsvir",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "materials", title: "Materiallar", type: "string" }),
    imageWithAlt("cover", "Üz qabığı şəkli"),
    defineField({
      name: "body",
      title: "Mətn",
      type: "array",
      of: [
        defineArrayMember({ type: "block" }),
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "alt",
              title: "Alternativ mətn",
              type: "string",
              validation: (rule) => rule.required(),
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: "order",
      title: "Sıra",
      type: "number",
      description: "Kiçik rəqəm əvvəl göstərilir.",
      initialValue: 0,
    }),
  ],
  orderings: [
    {
      title: "Sıra",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
  preview: { select: { title: "title", subtitle: "year", media: "cover" } },
});

const publication = defineType({
  name: "publication",
  title: "Nəşrlər",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Başlıq",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "URL",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "dateLabel",
      title: "Tarix (mətn kimi)",
      type: "string",
      description: 'Məsələn: "İyun, 2019-cu il."',
    }),
    defineField({
      name: "outlet",
      title: "Nəşr orqanı",
      type: "string",
      description: 'Qəzet və ya jurnalın adı, məsələn "Hürriyyət".',
    }),
    defineField({ name: "byline", title: "Müəllif", type: "string" }),
    imageWithAlt("cover", "Üz qabığı şəkli"),
    defineField({
      name: "body",
      title: "Mətn",
      type: "array",
      of: [
        defineArrayMember({ type: "block" }),
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "alt",
              title: "Alternativ mətn",
              type: "string",
              validation: (rule) => rule.required(),
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: "order",
      title: "Sıra",
      type: "number",
      initialValue: 0,
    }),
  ],
  orderings: [
    {
      title: "Sıra",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
  preview: {
    select: { title: "title", subtitle: "outlet", media: "cover" },
  },
});

const biography = defineType({
  name: "biography",
  title: "Tərcümeyi-hal",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Başlıq", type: "string" }),
    defineField({
      name: "body",
      title: "Mətn",
      type: "array",
      of: [defineArrayMember({ type: "block" })],
    }),
  ],
  preview: { select: { title: "title" } },
});

export const schemaTypes = [siteSettings, work, publication, biography];
