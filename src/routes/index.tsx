import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowDown, ArrowUpRight, Check, MapPin } from "lucide-react";

import heroIllustration from "@/assets/illustration-creator.webp.asset.json";
import kulinerIllustration from "@/assets/illustration-kuliner.webp.asset.json";
import penginapanIllustration from "@/assets/illustration-penginapan.webp.asset.json";
import umkmIllustration from "@/assets/illustration-umkm.webp.asset.json";
import wisataIllustration from "@/assets/illustration-wisata.webp.asset.json";
import logoNb from "@/assets/logo-nb.webp.asset.json";
import reelCallumProdukCover from "@/assets/reel-produk-callum-3second.webp.asset.json";
import reelHotelCover from "@/assets/reel-hotel-nimo.webp.asset.json";
import reelKulinerCover from "@/assets/reel-kuliner-sasakala.webp.asset.json";
import reelNgopiCover from "@/assets/reel-kuliner-ngopi-garut.webp.asset.json";
import reelPijatanCover from "@/assets/reel-lifestyle-pijatan-garut.webp.asset.json";
import reelTionCover from "@/assets/reel-kuliner-tion.webp.asset.json";
import reelWisataCover from "@/assets/reel-wisata-nimo-highland.webp.asset.json";
import reelNailArtCover from "@/assets/reel-nail-art-ggs-garut.webp.asset.json";
import reelBarberCover from "@/assets/reel-barber-garut.webp.asset.json";
import reelTreatmentCover from "@/assets/reel-treatment-ggs-garut.webp.asset.json";
import reelJaztifyCover from "@/assets/reel-jaztify-tournament-garut.webp.asset.json";
import reelChinPavilionCover from "@/assets/reel-chin-pavilion-garut.webp.asset.json";
import reelDapoerNyundaCover from "@/assets/reel-dapoer-nyunda-garut.webp.asset.json";
import reelObrolanCover from "@/assets/reel-obrolan-indoor-outdoor.webp.asset.json";
import { CollabRequestForm } from "@/components/collab-request-form";
import { ReelSuggestForm } from "@/components/reel-suggest-form";
import { InstagramIcon, TikTokIcon } from "@/components/social-icons";
import { Button } from "@/components/ui/button";

const IG_DM_URL = "https://ig.me/m/nasutionboy";
const IG_PROFILE_URL = "https://www.instagram.com/nasutionboy";
const TIKTOK_URL = "https://www.tiktok.com/@nasution.boy";
const REVIEW_REELS = [
  {
    title: "Nail Art di GGS Beauty",
    category: "Lifestyle",
    wilayah: "Garut",
    description: "Nail art untuk cowok juga, di GGS Beauty & Hair Garut.",
    url: "https://www.instagram.com/reel/DgHVpFiPY-U/",
    cover: reelNailArtCover.url,
  },
  {
    title: "Barber & Rambut Keriting",
    category: "Lifestyle",
    wilayah: "Garut",
    description: "Potongan rambut dengan teknik detail, mengikuti tekstur dan karakter rambut keriting.",
    url: "https://www.instagram.com/reel/DgE6todPsAf/",
    cover: reelBarberCover.url,
  },
  {
    title: "Treatment di GGS Beauty",
    category: "Lifestyle",
    wilayah: "Garut",
    description: "Waktu untuk rileks dan recharge dengan treatment di GGS Beauty & Hair Garut.",
    url: "https://www.instagram.com/reel/Df_aNufvRcc/",
    cover: reelTreatmentCover.url,
  },
  {
    title: "Obrolan Indoor & Outdoor",
    category: "Lifestyle",
    wilayah: "Jawa Barat",
    description: "Obrolan santai soal indoor dan outdoor yang nggak beres-beres.",
    url: "https://www.instagram.com/reel/DfKS_aDPFq7/",
    cover: reelObrolanCover.url,
  },
  {
    title: "Jaztify Mobile Legends Tournament",
    category: "Event & Komunitas",
    wilayah: "Garut",
    description: "Keseruan turnamen Mobile Legends Jaztify, dari daftar di Beri Kopi sampai adu skill.",
    url: "https://www.instagram.com/reel/DfEX_hOPGdA/",
    cover: reelJaztifyCover.url,
  },
  {
    title: "Chin Pavilion, Cahaya Villa",
    category: "Kuliner & Kafe",
    wilayah: "Garut",
    description: "Chinese food halal dengan view Gunung Guntur, terbuka untuk umum di Hotel Cahaya Villa.",
    url: "https://www.instagram.com/reel/Dd8ftpYvoWN/",
    cover: reelChinPavilionCover.url,
  },
  {
    title: "Dapoer Nyunda Garut",
    category: "Kuliner & Kafe",
    wilayah: "Garut",
    description: "Ngaliwet Ngariung, Mincuk Ti Lembur, dan tumisan jadul untuk makan bareng di Garut.",
    url: "https://www.instagram.com/reel/Dd0xMciPmzZ/",
    cover: reelDapoerNyundaCover.url,
  },
  {
    title: "Resto Sunda Sasakala",
    category: "Kuliner & Kafe",
    wilayah: "Garut",
    description: "Menu jadul, patin bambu bumbu lekoh, dan view adem di Kabupaten Garut.",
    url: "https://www.instagram.com/reel/DJd0Yucyv4g/",
    cover: reelKulinerCover.url,
  },
  {
    title: "Kafe Vintage Garut",
    category: "Kuliner & Kafe",
    wilayah: "Garut",
    description: "Nongkrong konsep vintage dengan nuansa jadul di Garut.",
    url: "https://www.instagram.com/reel/C5vPk95xBVy/",
    cover: reelTionCover.url,
  },
  {
    title: "Ngopi di Kafe Garut",
    category: "Kuliner & Kafe",
    wilayah: "Garut",
    description: "Cuaca dingin gini enaknya ngopi di kafe favorit Garut.",
    url: "https://www.instagram.com/reel/C53DIg-xg5H/",
    cover: reelNgopiCover.url,
  },
  {
    title: "Pijatan di GGS Beauty",
    category: "Lifestyle",
    wilayah: "Garut",
    description: "Pijatan enak dan rileks di GGS Beauty & Hair, Garut.",
    url: "https://www.instagram.com/reel/DgKcDs9vDmf/",
    cover: reelPijatanCover.url,
  },
  {
    title: "Nimo Resort, Pangalengan",
    category: "Hotel & Penginapan",
    wilayah: "Bandung",
    description: "Sehari staycation di Pangalengan: Nimo Tea, Nimo Highland, dan Nimo Eye.",
    url: "https://www.instagram.com/reel/DJBUZp4y4qY/",
    cover: reelHotelCover.url,
  },
  {
    title: "Bianglala Nimo Highland",
    category: "Tempat Wisata",
    wilayah: "Bandung",
    description: "Bianglala terbesar di Indonesia, ada di Pangalengan.",
    url: "https://www.instagram.com/reel/DHspO7gSEUx/",
    cover: reelWisataCover.url,
  },
  {
    title: "Sandal Callum 3Second",
    category: "Lifestyle",
    wilayah: "Bandung",
    description: "Callum Slip On Sandal: simple, modern, strap bisa disetel sesuai kaki.",
    url: "https://www.instagram.com/reel/DgU1MpTvmaH/",
    cover: reelCallumProdukCover.url,
  },
];

const REVIEW_REGIONS = ["Semua", ...Array.from(new Set(REVIEW_REELS.map((reel) => reel.wilayah)))];
const REVIEW_REEL_CATEGORIES = ["Semua", ...Array.from(new Set(REVIEW_REELS.map((reel) => reel.category)))];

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
  const mainRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const main = mainRef.current;
    if (!main || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add(
          entry.target.classList.contains("creator-section-heading")
            ? "creator-heading-revealed"
            : "creator-reveal-revealed",
        );
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.15, rootMargin: "0px 0px -4% 0px" });
    main.querySelectorAll(".creator-section-heading, .creator-reveal").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
  const [activeBenefit, setActiveBenefit] = useState(0);
  const selectedBenefit = COLLAB_BENEFITS[activeBenefit] ?? COLLAB_BENEFITS[0];
  const [activeRegion, setActiveRegion] = useState("Semua");
  const [activeCategory, setActiveCategory] = useState("Semua");
  const visibleReels = REVIEW_REELS.filter(
    (reel) =>
      (activeRegion === "Semua" || reel.wilayah === activeRegion) &&
      (activeCategory === "Semua" || reel.category === activeCategory),
  );

  return (
    <div className="creator-site bg-background text-foreground">
      <section className="relative isolate overflow-hidden bg-ink text-ink-foreground">
        <img
          src={heroIllustration.url}
          alt="Ilustrasi kreator muda membawa kamera di kebun teh Jawa Barat"
          className="creator-hero-image creator-hero-drift absolute inset-0 -z-20 h-full w-full object-cover"
          fetchPriority="high"
        />
        <div className="creator-hero-overlay absolute inset-0 -z-10" />
        <div className="creator-hero-light pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />

        <header className="creator-hero-enter mx-auto flex max-w-6xl items-center justify-between gap-4 bg-ink/50 px-6 py-5 lg:px-8">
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
            <a href="#review" className="creator-nav-link hidden text-sm sm:block">
              Review
            </a>
            <a href="#kolaborasi" className="creator-nav-link hidden text-sm sm:block">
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
                Jelajahi review <ArrowDown className="creator-scroll-icon" />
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

      <main ref={mainRef}>
        <section id="review" className="mx-auto max-w-6xl scroll-mt-6 px-6 py-12 lg:px-8 lg:py-16" aria-labelledby="review-title">
          <div className="grid gap-4 md:grid-cols-2 md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase text-primary">Yang saya review</p>
              <h2 id="review-title" className="creator-section-heading mt-2 text-2xl leading-tight sm:text-3xl">
                Dicoba langsung.
                <br />
                <span className="italic text-primary">Diceritakan jujur.</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-muted-foreground md:justify-self-end">
              Jalan, cobain, terus ceritain apa adanya. Dari warung pinggir jalan sampai villa di
              pegunungan, semua saya review biar kamu nggak salah pilih.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-x-5 gap-y-6 md:grid-cols-4 lg:gap-6">
            {REVIEW_CATEGORIES.map((item, i) => (
              <article
                key={item.title}
                style={{ animationDelay: `${i * -2.5}s`, "--creator-delay": `${i * 90}ms` } as CSSProperties}
                className="creator-reveal group min-w-0"
              >
                <div className="creator-artwork creator-float relative aspect-square w-28 max-w-full sm:w-36 lg:w-40">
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
                <h3 className="mt-3 font-sans text-base font-semibold leading-6">{item.title}</h3>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">{item.description}</p>
              </article>
            ))}
          </div>

          <div className="mt-8 border-t border-border pt-6">
            <p className="text-xs font-semibold uppercase text-primary">Review terbaru</p>
            <h3 className="creator-section-heading mt-2 text-2xl leading-tight sm:text-3xl">
              Cerita terbaru,
              <br />
              <span className="italic text-primary">langsung dari lokasi.</span>
            </h3>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <select
                aria-label="Saring review berdasarkan kategori"
                value={activeCategory}
                onChange={(event) => setActiveCategory(event.target.value)}
                className="creator-chip-select rounded-full border border-border bg-muted/60 px-3.5 py-1.5 text-xs font-medium text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {REVIEW_REEL_CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
              <div role="group" aria-label="Saring review berdasarkan wilayah" className="creator-chip-row flex min-w-0 flex-1 basis-36 flex-nowrap gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible">
                {REVIEW_REGIONS.map((region) => (
                  <button
                    key={region}
                    type="button"
                    aria-pressed={activeRegion === region}
                    onClick={() => setActiveRegion(region)}
                    className="creator-region-pill inline-flex cursor-pointer items-center rounded-full px-3.5 py-1.5 text-xs font-medium"
                  >
                    {region}
                  </button>
                ))}
              </div>
            </div>

            <div key={`${activeCategory}-${activeRegion}`} className="creator-slider creator-filter-group mt-6 lg:grid lg:grid-cols-4 lg:gap-5">
              {visibleReels.map((reel) => (
                <a key={reel.url} href={reel.url} target="_blank" rel="noreferrer" className="creator-slide creator-reel-card group block min-w-0 basis-[62%] sm:basis-[32%] lg:basis-auto">
                  <div className="creator-reel-media relative aspect-[9/16] overflow-hidden rounded-sm bg-ink">
                    <img
                      src={reel.cover}
                      alt={`Sampul review ${reel.title}`}
                      loading="lazy"
                      className="h-full w-full object-contain object-center"
                    />
                  </div>
                  <h4 className="mt-3 flex items-start justify-between gap-2 text-sm font-semibold leading-5 text-foreground">
                    {reel.title} <ArrowUpRight className="creator-reel-arrow h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                  </h4>
                  <p className="mt-2 flex items-center gap-1.5 text-xs font-semibold uppercase text-primary">
                    <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {reel.wilayah} · {reel.category}
                  </p>
                  <p className="mt-1 text-xs leading-6 text-muted-foreground">{reel.description}</p>
                </a>
              ))}
            </div>
            {visibleReels.length === 0 && (
              <p className="mt-6 py-6 text-sm text-muted-foreground">
                Belum ada review untuk filter ini, coba pilih yang lain.
              </p>
            )}
          </div>
        </section>

        <section
          id="saran-kategori"
          className="scroll-mt-6 border-y border-border bg-secondary"
          aria-labelledby="saran-title"
        >
          <div className="mx-auto grid max-w-6xl gap-6 px-6 py-12 lg:grid-cols-[1fr_1.5fr] lg:gap-12 lg:px-8 lg:py-16">
            <div>
              <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-background text-primary">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="text-xs font-semibold uppercase text-primary">Kurasi konten</p>
              <h2 id="saran-title" className="creator-section-heading mt-2 text-2xl leading-tight sm:text-3xl">
                Kategori & wilayah
                <br />
                <span className="italic text-primary">yang tepat.</span>
              </h2>
              <p className="mt-3 max-w-xs text-sm leading-6 text-muted-foreground">
                Setiap cerita memiliki tempat dan karakter tersendiri.
              </p>
            </div>
            <div className="creator-reveal min-w-0">
              <ReelSuggestForm />
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-6 px-6 py-12 md:grid-cols-[1fr_1.5fr] md:items-center lg:gap-12 lg:px-8 lg:py-16" aria-labelledby="area-title">
          <div>
            <p className="flex items-center gap-2 text-xs font-semibold uppercase text-primary"><MapPin className="h-4 w-4" aria-hidden="true" /> Wilayah liputan</p>
            <h2 id="area-title" className="creator-section-heading mt-2 text-2xl leading-tight sm:text-3xl">
              Jawa Barat,
              <br />
              <span className="italic text-primary">lebih dekat.</span>
            </h2>
            <p className="mt-3 max-w-xs text-sm leading-6 text-muted-foreground">
              Dari pusat kota sampai sudut yang belum banyak diceritakan.
            </p>
          </div>

          <ul className="grid grid-cols-3 gap-x-3 gap-y-1 sm:gap-x-5 lg:grid-cols-4" aria-label="Daerah liputan di Jawa Barat">
            {COVERAGE_CITIES.map((city, i) => (
              <li
                key={city}
                style={{ "--creator-delay": `${i * 45}ms` } as CSSProperties}
                className="creator-reveal creator-city flex min-w-0 items-center gap-2 border-b border-border py-3"
              >
                <span className="creator-city-dot h-1.5 w-1.5 shrink-0 rounded-full bg-primary/60" aria-hidden="true" />
                <span className="min-w-0 break-words text-xs font-medium text-foreground sm:text-sm">{city}</span>
              </li>
            ))}
          </ul>
        </section>

        <section id="kolaborasi" className="scroll-mt-6 bg-ink text-ink-foreground" aria-labelledby="collab-title">
          <div className="mx-auto max-w-6xl px-6 py-12 lg:px-8 lg:py-16">
            <p className="text-xs font-semibold uppercase text-bronze">Kerja sama brand</p>
            <div className="mt-3 grid gap-3 md:grid-cols-2 md:items-end md:gap-5">
              <h2 id="collab-title" className="creator-section-heading text-2xl leading-tight sm:text-3xl">
                Brand Anda,
                <br />
                <span className="italic text-bronze">cerita berikutnya.</span>
              </h2>
              <p className="max-w-md text-sm leading-6 opacity-75 md:justify-self-end md:leading-7">
                Yuk, bikin konten bareng. Saya datang, coba, lalu ceritakan bisnis kamu ke followers
                dengan cara yang jujur dan menarik.
              </p>
            </div>

            <ul className="creator-slider mt-7 lg:mt-9 lg:grid lg:grid-cols-4 lg:gap-4">
              {COLLAB_FORMATS.map((item, i) => (
                <li
                  key={item.title}
                  style={{ "--creator-delay": `${i * 80}ms` } as CSSProperties}
                  className="creator-slide creator-reveal creator-collab-tile basis-[70%] rounded-xl p-4 sm:basis-[40%] sm:p-5 lg:basis-auto"
                >
                  <h3 className="text-lg leading-snug sm:text-2xl">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-5 opacity-70 sm:mt-2 sm:leading-6">
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-secondary/60" aria-labelledby="benefit-title">
          <div className="mx-auto max-w-6xl px-6 py-10 lg:px-8 lg:py-12">
            <p className="text-xs font-semibold uppercase text-primary">Keunggulan kerja sama</p>
            <h2 id="benefit-title" className="creator-section-heading mt-2 text-xl leading-tight sm:text-2xl">
              Yang kamu dapat{" "}
              <span className="italic text-primary">saat kerja sama.</span>
            </h2>

            <div className="mt-5 md:hidden">
              <div role="tablist" aria-label="Keunggulan kerja sama" className="flex flex-wrap gap-2">
                {COLLAB_BENEFITS.map((item, idx) => (
                  <button
                    key={item.title}
                    type="button"
                    role="tab"
                    aria-selected={activeBenefit === idx}
                    onClick={() => setActiveBenefit(idx)}
                    className="creator-benefit-pill inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium"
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
                  className="creator-benefit-panel mt-3 rounded-xl p-4"
                >
                  <p className="text-sm font-semibold text-primary">{selectedBenefit.title}</p>
                  <p className="mt-1.5 text-xs leading-6 text-muted-foreground">{selectedBenefit.description}</p>
                </div>
              )}
            </div>

            <ul className="mt-6 hidden gap-3 md:grid md:grid-cols-3">
              {COLLAB_BENEFITS.map((item, i) => (
                <li
                  key={item.title}
                  style={{ "--creator-delay": `${i * 65}ms` } as CSSProperties}
                  className="creator-reveal creator-benefit-card flex gap-3 rounded-xl p-4"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold">{item.title}</p>
                    <p className="mt-1.5 text-xs leading-6 text-muted-foreground">{item.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-ink text-ink-foreground" aria-labelledby="collab-form-title">
          <div className="mx-auto max-w-6xl px-6 py-12 lg:px-8 lg:py-16">
            <div className="grid gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-10">
              <div className="creator-reveal">
                <p id="collab-form-title" className="font-display text-2xl italic sm:text-3xl">Mulai dari ngobrol dulu.</p>
                <p className="mt-3 max-w-sm text-sm leading-6 opacity-70">
                  Isi formulirnya, teksnya otomatis tersalin, lalu DM Instagram @nasutionboy
                  terbuka. Tinggal tempel dan kirim.
                </p>
              </div>
              <div className="creator-reveal min-w-0" style={{ "--creator-delay": "120ms" } as CSSProperties}>
                <CollabRequestForm formats={COLLAB_FORMATS.map((item) => item.title)} />
              </div>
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
