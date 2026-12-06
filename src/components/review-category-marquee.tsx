import { useEffect, useState } from "react";

export type ReviewCategory = { title: string; description: string; image: string };

// Four copies of the list: the track slides by exactly half its width, so the loop is seamless on wide screens too.
const COPIES = [0, 1, 2, 3];

export function ReviewCategoryMarquee({ categories }: { categories: ReviewCategory[] }) {
  const [playing, setPlaying] = useState(false);

  // Decided after mount: the server cannot read the visitor's motion setting.
  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  return (
    <div className="mt-6">
      <div className="creator-marquee" role="region" aria-label="Kategori yang saya review" tabIndex={0}>
        <ul className="creator-marquee-track" data-playing={playing}>
          {COPIES.map((copy) =>
            categories.map((item) => (
              <li key={`${copy}-${item.title}`} aria-hidden={copy > 0 || undefined} className="creator-marquee-item">
                <img
                  src={item.image}
                  alt=""
                  width={512}
                  height={512}
                  decoding="async"
                  className="h-24 w-24 shrink-0 object-contain sm:h-28 sm:w-28"
                />
                <div className="min-w-0">
                  <h3 className="font-sans text-sm font-semibold leading-5 sm:text-base">{item.title}</h3>
                  <p className="mt-0.5 text-xs leading-5 text-muted-foreground sm:text-sm">{item.description}</p>
                </div>
              </li>
            )),
          )}
        </ul>
      </div>
    </div>
  );
}
