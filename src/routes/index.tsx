import { Link, createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowDown, ArrowUpRight, Check, MapPin, Play } from "lucide-react";

import heroIllustration from "@/assets/illustration-creator.webp.asset.json";
import kulinerIllustration from "@/assets/illustration-kuliner.webp.asset.json";
import penginapanIllustration from "@/assets/illustration-penginapan.webp.asset.json";
import umkmIllustration from "@/assets/illustration-umkm.webp.asset.json";
import wisataIllustration from "@/assets/illustration-wisata.webp.asset.json";
import logoNb from "@/assets/logo-nb.webp.asset.json";
import reelCallumCover from "@/assets/reel-callum-cover.webp.asset.json";
import reelHotelCover from "@/assets/reel-hotel-nimo.webp.asset.json";
import reelKulinerCover from "@/assets/reel-kuliner-sasakala.webp.asset.json";
import reelWisataCover from "@/assets/reel-wisata-nimo-highland.webp.asset.json";
import { CollabRequestForm } from "@/components/collab-request-form";
import { InstagramIcon, TikTokIcon } from "@/components/social-icons";
import { Button } from "@/components/ui/button";

const IG_DM_URL = "https://ig.me/m/nasutionboy";
const IG_PROFILE_URL = "https://www.instagram.com/nasutionboy";
const TIKTOK_URL = "https://www.tiktok.com/@nasution.boy";
const CALLUM_REEL_URL = "https://www.instagram.com/reel/DgU1MpTvmaH/";
const REVIEW_REELS = [
  {
    title: "Resto Sunda Sasakala",
    category: "Kuliner & Kafe",
    description: "Menu jadul, patin bambu bumbu lekoh, dan view adem di Kabupaten Garut.",
    url: "https://www.instagram.com/reel/DJd0Yucyv4g/",
    cover: reelKulinerCover.url,
  },
  {
    title: "Nimo Resort, Pangalengan",
    category: "Hotel & Penginapan",
    description: "Sehari staycation di Pangalengan: Nimo Tea, Nimo Highland, dan Nimo Eye.",
    url: "https://www.instagram.com/reel/DJBUZp4y4qY/",
    cover: reelHotelCover.url,
  },
  {
    title: "Bianglala Nimo Highland",
    category: "Tempat Wisata",
    description: "Bianglala terbesar di Indonesia, ada di Pangalengan.",
    url: "https://www.instagram.com/reel/DHspO7gSEUx/",
    cover: reelWisataCover.url,
  },
];

const REVIEW_CATEGORIES = [
  {
    title: "Kuliner & Kafe",
    description: "Makanan khas Sunda, jajanan kaki lima, sampai kafe yang lagi viral.",
    image: kulinerIllustration.url,
    shape: "creator-shape-1",
  },
  {
    title: "Tempat Wisata",
    description: "Curug, kebun teh, pantai selatan, dan spot liburan akhir pekan.",
    image: wisataIllustration.url,
    shape: "creator-shape-2",
  },
  {
    title: "Hotel & Penginapan",
    description: "Hotel, villa, dan glamping: kamar, fasilitas, dan harga jujur.",
    image: penginapanIllustration.url,
    shape: "creator-shape-3",
  },
  {
    title: "Produk & UMKM",
    description: "Produk lokal dan usaha kecil Jawa Barat yang layak dikenal lebih luas.",
    image: umkmIllustration.url,
    shape: "creator-shape-4",
  },
];

const COVERAGE_CITIES = [
  "Bandung",
  "Bogor",
  "Depok",
  "Bekasi",
  "Garut",
  "Sumedang",
  "Cianjur",
  "Sukabumi",
  "Tasikmalaya",
  "Cirebon",
  "Pangandaran",
  "Purwakarta",
];

const COLLAB_FORMATS = [
  {
    title: "Video review TikTok",
    description: "Video pendek yang jujur dan menarik untuk bisnis kamu.",
  },
  {
    title: "Reels Instagram",
    description: "Konten Reels dengan cerita, rasa, dan suasana tempatnya.",
  },
  {
    title: "Instagram Story",
    description: "Liputan langsung saat kunjungan, lengkap dengan tautan.",
  },
  {
    title: "Kunjungan langsung",
    description: "Datang ke lokasi kamu di seluruh Jawa Barat, jumlah orang bisa request.",
  },
];

const COLLAB_BENEFITS = [
  {
    title: "Storyline siap pakai",
    description:
      "Sebelum syuting, brand dapat PDF arahan shooting per scene: hook, dialog, teks layar, sampai caption.",
  },
  {
    title: "Konsep bisa request",
    description:
      "Punya ide atau brief sendiri? Konsep, hook, dan gaya video bisa disesuaikan dengan kebutuhan brand.",
  },
  {
    title: "Video yang bercerita",
    description:
      "Bukan sekadar review. Penonton diajak ikut masuk ke alur usaha kamu, dari awal datang sampai merasakan produknya langsung.",
  },
  {
    title: "Revisi sebelum tayang",
    description: "Draft video dikirim dulu untuk dicek brand. Tayang setelah disetujui.",
  },
  {
    title: "Sesuai brief brand",
    description:
      "Adegan wajib, produk, dan pesan utama dari brief dicek satu per satu sebelum dikirim.",
  },
  {
    title: "Jumlah orang bisa request",
    description:
      "Mau datang sendiri, berdua, atau rame-rame ke lokasi? Banyaknya orang yang ikut syuting bisa disesuaikan dengan kebutuhan brand.",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nasution Boy — Review Kuliner & Wisata Jawa Barat" },
      {
        name: "description",
        content:
          "Jalan, cobain, terus ceritain apa adanya. Review kuliner, wisata, penginapan & UMKM se-Jawa Barat.",
      },
      { property: "og:title", content: "Nasution Boy — Review Kuliner & Wisata Jawa Barat" },
      {
        property: "og:description",
        content:
          "Jalan, cobain, terus ceritain apa adanya. Review kuliner, wisata, penginapan & UMKM se-Jawa Barat.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [activeBenefit, setActiveBenefit] = useState(0);
  const selectedBenefit = COLLAB_BENEFITS[activeBenefit] ?? COLLAB_BENEFITS[0];

  return (
    <div className="creator-site bg-background text-foreground">
      <section className="relative isolate overflow-hidden bg-ink text-ink-foreground">
        <img
          src={heroIllustration.url}
          alt="Ilustrasi kreator muda membawa kamera di kebun teh Jawa Barat"
          className="creator-hero-image absolute inset-0 -z-20 h-full w-full object-cover"
          fetchPriority="high"
        />
        <div className="creator-hero-overlay absolute inset-0 -z-10" />

        <header className="mx-auto flex max-w-6xl items-center justify-between gap-4 bg-ink/50 px-6 py-5 lg:px-8">
          <a href="#" aria-label="Nasution Boy — halaman utama" className="flex items-center gap-3">
            <img
              src={logoNb.url}
              alt=""
              width={48}
              height={48}
              className="h-10 w-10 shrink-0 object-contain min-[400px]:h-12 min-[400px]:w-12"
            />
            <span className="font-logo text-base font-bold min-[400px]:text-xl">
              Nasution Boy
              <span className="block font-sans text-[9px] font-medium uppercase opacity-75 min-[400px]:text-[10px]">
                Content creator · Jawa Barat
              </span>
            </span>
          </a>

          <nav aria-label="Navigasi utama" className="flex items-center gap-5">
            <a href="#review" className="hidden text-sm hover:underline sm:block">
              Review
            </a>
            <a href="#kolaborasi" className="hidden text-sm hover:underline sm:block">
              Kolaborasi
            </a>
            <Button asChild variant="heroOutline" size="sm">
              <a href={IG_DM_URL} target="_blank" rel="noreferrer">
                Hubungi <ArrowUpRight />
              </a>
            </Button>
          </nav>
        </header>

        <div className="creator-hero-content mx-auto max-w-6xl px-6 pb-8 pt-8 min-[400px]:pb-16 min-[400px]:pt-14 sm:pb-24 sm:pt-24 lg:px-8">
          <p className="mb-6 flex items-center gap-2 text-xs font-medium uppercase">
            <MapPin className="h-4 w-4" aria-hidden="true" /> Cerita dari Jawa Barat
          </p>
          <h1 className="font-logo text-5xl font-bold leading-none min-[400px]:text-6xl sm:text-8xl">
            Nasution Boy<span className="text-bronze">.</span>
          </h1>
          <p className="mt-6 max-w-lg font-display text-3xl leading-tight sm:text-4xl">
            Jalan, cobain, terus ceritain
            <br className="hidden sm:block" /> apa adanya.
          </p>
          <p className="mt-5 max-w-md text-sm leading-relaxed opacity-85">
            Review kuliner, wisata, penginapan &amp; UMKM se-Jawa Barat.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="bronze" size="hero">
              <a href={IG_DM_URL} target="_blank" rel="noreferrer">
                Ajak kerja sama <ArrowUpRight />
              </a>
            </Button>
            <Button asChild variant="heroOutline" size="hero">
              <a href="#review">
                Jelajahi review <ArrowDown />
              </a>
            </Button>
          </div>
        </div>

        <div className="border-t border-ink-foreground/20 bg-ink/75">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-5 lg:px-8">
            <p className="text-xs opacity-75">Kuliner. Wisata. Penginapan. Produk lokal.</p>
            <div className="flex gap-5">
              <a href={TIKTOK_URL} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm hover:underline">
                <TikTokIcon className="h-4 w-4" /> TikTok <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
              <a href={IG_PROFILE_URL} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm hover:underline">
                <InstagramIcon className="h-4 w-4" /> Instagram <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <main>
        <section id="review" className="mx-auto max-w-6xl scroll-mt-6 px-6 py-16 lg:px-8 lg:py-24" aria-labelledby="review-title">
          <div className="grid gap-5 md:grid-cols-2 md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase text-primary">Yang saya review</p>
              <h2 id="review-title" className="mt-3 text-4xl leading-tight sm:text-5xl">
                Dicoba langsung.
                <br />
                <span className="italic text-primary">Diceritakan jujur.</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-muted-foreground md:justify-self-end">
              Jalan, cobain, terus ceritain apa adanya. Dari warung pinggir jalan sampai villa di
              pegunungan, semua saya review biar kamu nggak salah pilih.
            </p>
          </div>

          <div className="creator-slider mt-9 lg:grid lg:grid-cols-4 lg:gap-6">
            {REVIEW_CATEGORIES.map((item, i) => (
              <article key={item.title} style={{ animationDelay: `${i * -2.5}s` }} className="creator-slide group min-w-0 basis-[68%] sm:basis-[42%] lg:basis-auto">
                <div className="creator-artwork creator-float relative aspect-square">
                  <div className={`creator-artwork-frame ${item.shape} h-full w-full overflow-hidden bg-muted`}>
                    <img
                      src={item.image}
                      alt={`Ilustrasi ${item.title}`}
                      loading="lazy"
                      className="creator-kenburns h-full w-full object-cover"
                    />
                    <span className="creator-shine pointer-events-none absolute inset-0" aria-hidden="true" />
                  </div>
                </div>
                <h3 className="mt-4 text-2xl leading-tight">{item.title}</h3>
                <p className="mt-2 text-xs leading-6 text-muted-foreground">{item.description}</p>
              </article>
            ))}
          </div>

          <div className="mt-12 border-t border-border pt-10">
            <p className="text-xs font-semibold uppercase text-primary">Review terbaru</p>
            <h3 className="mt-2 text-3xl leading-tight sm:text-4xl">
              Lihat langsung
              <br />
              <span className="italic text-primary">reviewnya.</span>
            </h3>

            <div className="creator-slider mt-6 lg:grid lg:max-w-5xl lg:grid-cols-3 lg:gap-5">
              {REVIEW_REELS.map((reel) => (
                <a key={reel.url} href={reel.url} target="_blank" rel="noreferrer" className="creator-slide group block basis-[72%] sm:basis-[44%] lg:basis-auto">
                  <div className="relative overflow-hidden rounded-sm bg-ink">
                    <img
                      src={reel.cover}
                      alt={`Sampul review ${reel.title}`}
                      loading="lazy"
                      className="aspect-[9/12] w-full object-cover object-top transition-transform duration-700 motion-safe:group-hover:scale-105"
                    />
                    <div className="creator-reel-overlay absolute inset-0" />
                    <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-4 text-sm font-semibold text-ink-foreground">
                      {reel.title} <ArrowUpRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                    </span>
                  </div>
                  <p className="mt-3 text-xs font-semibold uppercase text-primary">{reel.category}</p>
                  <p className="mt-1 text-xs leading-6 text-muted-foreground">{reel.description}</p>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-border bg-secondary/40" aria-labelledby="work-title">
          <div className="mx-auto grid max-w-6xl gap-8 px-6 py-14 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-center lg:px-8">
            <div>
              <p className="text-xs font-semibold uppercase text-primary">Cerita kolaborasi</p>
              <h2 id="work-title" className="mt-3 text-4xl leading-tight sm:text-5xl">
                Cerita produk,
                <br />
                <span className="italic">bukan sekadar promosi.</span>
              </h2>
              <p className="mt-5 max-w-md text-sm leading-7 text-muted-foreground">
                Callum × 3Second. Dari konsep cerita dan arahan shooting, sampai konten yang tayang
                di Instagram.
              </p>
              <Button asChild variant="link" className="mt-5 h-auto px-0 py-2">
                <Link to="/storyline-callum">
                  Lihat storyline Callum <ArrowUpRight />
                </Link>
              </Button>
            </div>

            <a
              href={CALLUM_REEL_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="Tonton Reel Callum × 3Second di Instagram"
              className="group relative mx-auto block w-full max-w-[310px] overflow-hidden rounded-sm bg-ink"
            >
              <img
                src={reelCallumCover.url}
                alt="Cover Reel sandal Callum dari 3Second"
                loading="lazy"
                className="aspect-[9/12] w-full object-cover object-top"
              />
              <div className="creator-reel-overlay absolute inset-0" />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full border border-ink-foreground/70 bg-ink/20 text-ink-foreground transition-transform motion-safe:group-hover:scale-110">
                  <Play className="ml-1 h-5 w-5 fill-current" aria-hidden="true" />
                </span>
              </span>
              <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-5 text-sm font-semibold text-ink-foreground">
                Callum × 3Second <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
              </span>
            </a>
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-8 px-6 py-16 md:grid-cols-[1fr_1.3fr] lg:px-8 lg:py-20" aria-labelledby="area-title">
          <div>
            <p className="text-xs font-semibold uppercase text-primary">Wilayah liputan</p>
            <h2 id="area-title" className="mt-3 text-4xl sm:text-5xl">
              Ke mana pun
              <br />
              <span className="italic text-primary">di Jawa Barat.</span>
            </h2>
            <p className="mt-4 max-w-xs text-sm leading-7 text-muted-foreground">
              Dari pusat kota sampai sudut yang belum banyak diceritakan.
            </p>
          </div>

          <ul className="flex flex-wrap gap-2 self-start">
            {COVERAGE_CITIES.map((city) => (
              <li key={city} className="rounded-full border border-border px-3.5 py-2">
                <span className="text-sm font-medium">{city}</span>
              </li>
            ))}
          </ul>
        </section>

        <section id="kolaborasi" className="scroll-mt-6 bg-ink text-ink-foreground" aria-labelledby="collab-title">
          <div className="mx-auto max-w-6xl px-6 py-12 sm:py-16 lg:px-8 lg:py-20">
            <p className="text-xs font-semibold uppercase text-bronze">Kerja sama brand</p>
            <div className="mt-3 grid gap-3 md:grid-cols-2 md:items-end md:gap-5">
              <h2 id="collab-title" className="text-3xl leading-tight sm:text-5xl">
                Usaha kamu,
                <br />
                <span className="italic">cerita kita berikutnya.</span>
              </h2>
              <p className="max-w-md text-sm leading-6 opacity-75 md:justify-self-end md:leading-7">
                Yuk, bikin konten bareng. Saya datang, coba, lalu ceritakan bisnis kamu ke followers
                dengan cara yang jujur dan menarik.
              </p>
            </div>

            <ul className="creator-slider mt-7 lg:mt-10 lg:grid lg:grid-cols-4 lg:gap-4">
              {COLLAB_FORMATS.map((item) => (
                <li key={item.title} className="creator-slide creator-collab-tile basis-[70%] rounded-xl p-4 sm:basis-[40%] sm:p-5 lg:basis-auto">
                  <h3 className="text-lg leading-snug sm:text-2xl">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-5 opacity-70 sm:mt-2 sm:leading-6">
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-7 md:hidden">
              <div role="tablist" aria-label="Keunggulan kerja sama" className="flex flex-wrap gap-2">
                {COLLAB_BENEFITS.map((item, idx) => (
                  <button
                    key={item.title}
                    type="button"
                    role="tab"
                    aria-selected={activeBenefit === idx}
                    onClick={() => setActiveBenefit(idx)}
                    className="creator-collab-pill inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium"
                  >
                    <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {item.title}
                  </button>
                ))}
              </div>
              {selectedBenefit && (
                <div
                  key={selectedBenefit.title}
                  role="tabpanel"
                  className="creator-collab-panel mt-3 rounded-xl p-4"
                >
                  <p className="text-sm font-semibold text-bronze">{selectedBenefit.title}</p>
                  <p className="mt-1.5 text-xs leading-6 opacity-85">{selectedBenefit.description}</p>
                </div>
              )}
            </div>

            <ul className="mt-8 hidden gap-4 md:grid md:grid-cols-3">
              {COLLAB_BENEFITS.map((item) => (
                <li key={item.title} className="creator-collab-tile flex gap-3 rounded-xl p-5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-bronze" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold">{item.title}</p>
                    <p className="mt-1.5 text-xs leading-6 opacity-70">{item.description}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-8 grid gap-6 border-t border-ink-foreground/15 pt-6 sm:mt-10 sm:pt-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-10">
              <div>
                <p className="font-display text-2xl italic sm:text-3xl">Mulai dari ngobrol dulu.</p>
                <p className="mt-3 max-w-sm text-sm leading-6 opacity-70">
                  Isi formulirnya, teksnya otomatis tersalin, lalu DM Instagram @nasutionboy
                  terbuka. Tinggal tempel dan kirim.
                </p>
              </div>
              <CollabRequestForm formats={COLLAB_FORMATS.map((item) => item.title)} />
            </div>
          </div>
        </section>
      </main>

      <footer className="mx-auto flex max-w-6xl flex-col justify-between gap-5 px-6 py-8 sm:flex-row sm:items-center lg:px-8">
        <div>
          <p className="font-logo text-2xl font-bold">Nasution Boy.</p>
          <p className="mt-1 text-xs text-muted-foreground">Jalan, cobain, ceritain. · Jawa Barat</p>
        </div>
        <div className="flex gap-6 text-xs text-muted-foreground">
          <a href={IG_PROFILE_URL} target="_blank" rel="noreferrer" className="hover:text-primary">
            @nasutionboy
          </a>
          <a href={TIKTOK_URL} target="_blank" rel="noreferrer" className="hover:text-primary">
            @nasution.boy
          </a>
        </div>
      </footer>
    </div>
  );
}
