# Balabəy Balabəyov — balabayov.com

Framer-də qurulmuş saytın Next.js ilə yazılmış əvəzi. Aylıq abunə xərci yoxdur:
Vercel və Sanity-nin pulsuz tarifləri bu sayt üçün kifayət edir.

## Texnologiya

| Qat | Seçim | Səbəb |
| --- | --- | --- |
| Framework | Next.js 16 (App Router) | Statik HTML generasiyası — SEO üçün ən güclüsü |
| Dil | TypeScript (strict) | — |
| Üslub | Tailwind CSS v4 | — |
| Animasiya | CSS + IntersectionObserver, Framer Motion (hero) | Məzmun heç vaxt gizli qalmır |
| CMS | Sanity (opsional) | Pulsuz tarif, hazır idarə paneli |
| Hostinq | Vercel | Pulsuz, avtomatik HTTPS |

## Komandalar

```bash
npm run dev      # lokal inkişaf — http://localhost:3000
npm run build    # istehsal versiyası
npm run start    # istehsal serveri
npm run lint     # kod yoxlaması
```

## Struktur

```
src/
  app/                    # səhifələr (route-lar)
    page.tsx              # ana səhifə
    biography/            # tərcümeyi-hal
    works/                # işlər + [slug] detal səhifəsi
    publications/         # nəşrlər + [slug] detal səhifəsi
    studio/               # Sanity idarə paneli (/studio)
    sitemap.ts robots.ts  # SEO faylları (avtomatik generasiya)
  components/             # ortaq komponentlər
  content/                # MƏZMUN — mətnlər burada
    site.ts               # ad, əlaqə, naviqasiya
    works.ts              # əsərlər
    publications.ts       # nəşrlər
    pages.ts              # tərcümeyi-hal və "Haqqında" mətnləri
  lib/sanity.ts           # Sanity klienti
public/
  images/                 # bütün şəkillər
  video/                  # video faylları
```

## Məzmunu necə dəyişmək olar

Hazırda məzmun `src/content/` qovluğundakı fayllardadır. Mətn dəyişmək üçün
həmin faylı redaktə edin və yenidən deploy edin (Vercel-ə push etmək kifayətdir).

Şəkil əlavə etmək üçün faylı `public/images/` qovluğuna atın və məzmun faylında
yolunu (`/images/fayl-adi.jpg`) ölçüləri ilə birlikdə yazın. **Ölçüləri düzgün
yazmaq vacibdir** — səhv ölçü səhifənin "sıçramasına" (layout shift) və Google
reytinqinin aşağı düşməsinə səbəb olur.

## Sanity (idarə paneli) qurulumu

Sanity istəyə bağlıdır — qurulmasa da sayt işləyir. Qurmaq üçün:

1. [sanity.io/manage](https://sanity.io/manage) saytında pulsuz layihə yaradın.
2. `.env.example` faylını `.env.local` adı ilə kopyalayın və doldurun:

   ```
   NEXT_PUBLIC_SANITY_PROJECT_ID=sizin_project_id
   NEXT_PUBLIC_SANITY_DATASET=production
   ```

3. `npm run dev` işə salın və `http://localhost:3000/studio` ünvanına keçin.

Sxem `sanity/schemas/index.ts` faylındadır: Sayt parametrləri, Əsərlər, Nəşrlər
və Tərcümeyi-hal. Şəkillərdə "alternativ mətn" mütləqdir — həm əlilliyi olan
istifadəçilər, həm də Google üçün.

> Qeyd: hazırda səhifələr `src/content/` fayllarından oxuyur. Sanity-yə keçid
> üçün hər səhifədə məzmun importunu Sanity sorğusu ilə əvəz etmək lazımdır —
> məzmun fayllarının strukturu Sanity sxemi ilə eyni formada qurulub ki, bu
> keçid sadə olsun.

## SEO

Hazır vəziyyət:

- Bütün səhifələr statik HTML kimi generasiya olunur (Google JS gözləmir).
- Hər səhifənin unikal `title`, `description` və `canonical` ünvanı var.
- JSON-LD: `Person` (sayt geneli), `VisualArtwork` (əsərlər), `NewsArticle` (nəşrlər).
- `sitemap.xml` və `robots.txt` avtomatik generasiya olunur.
- Open Graph və Twitter Card şəkilləri.
- Heç bir məzmun `opacity: 0` ilə göndərilmir — animasiyalar yalnız brauzerdə əlavə olunur.

Sayt yayımlandıqdan sonra ediləcəklər:

1. `src/content/site.ts` faylında `url` sahəsini yoxlayın.
2. [Google Search Console](https://search.google.com/search-console)-a saytı əlavə
   edin və `https://www.balabayov.com/sitemap.xml` ünvanını göndərin.
3. Köhnə Framer saytından yeni sayta keçid zamanı ünvanlar eynidir
   (`/works`, `/biography`, `/publications`), ona görə reytinq itkisi olmamalıdır.

## Deploy (Vercel)

1. Layihəni GitHub-a yükləyin.
2. [vercel.com](https://vercel.com) → New Project → repozitoriyanı seçin.
3. Sanity istifadə edirsinizsə, Environment Variables bölməsinə
   `NEXT_PUBLIC_SANITY_PROJECT_ID` və `NEXT_PUBLIC_SANITY_DATASET` əlavə edin.
4. Deploy. Domeni (balabayov.com) Vercel-in Domains bölməsindən bağlayın.

## Şəkillər haqqında

Bütün şəkillər mövcud saytdan endirilib və `public/images/` qovluğundadır.
Orijinal yüksək keyfiyyətli nüsxələr varsa, eyni adla əvəz etmək kifayətdir —
ölçülər dəyişirsə, məzmun faylında `width`/`height` dəyərlərini də yeniləyin.
