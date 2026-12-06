import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { Loader2, MapPin, Sparkles, Tag } from "lucide-react";

import { Button } from "@/components/ui/button";
import { suggestReelCategory } from "@/lib/reel-suggest.functions";
import type { SuggestionResult } from "@/lib/reel-suggest";

export function ReelSuggestForm() {
  const runSuggestion = useServerFn(suggestReelCategory);
  const [caption, setCaption] = useState("");
  const [transcript, setTranscript] = useState("");
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState<SuggestionResult | null>(null);
  const [error, setError] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!caption.trim() && !transcript.trim()) {
      setError("Isi caption atau transkrip dulu ya.");
      return;
    }
    setPending(true);
    setError("");
    setResult(null);
    try {
      const suggestion = await runSuggestion({ data: { caption, transcript } });
      setResult(suggestion);
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Saran belum bisa diambil sekarang. Coba lagi sebentar ya.",
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="grid gap-4">
      <form className="grid gap-3.5" onSubmit={(event) => void handleSubmit(event)} noValidate>
        <div className="grid gap-1.5">
          <label className="creator-field-label" htmlFor="suggest-caption">
            Caption Reel
          </label>
          <textarea
            id="suggest-caption"
            className="creator-field min-h-24 resize-y"
            value={caption}
            onChange={(event) => setCaption(event.target.value)}
            placeholder="Tempel caption Instagram-nya di sini."
          />
        </div>

        <div className="grid gap-1.5">
          <label className="creator-field-label" htmlFor="suggest-transcript">
            Transkrip <span className="font-normal opacity-60">(opsional)</span>
          </label>
          <textarea
            id="suggest-transcript"
            className="creator-field min-h-24 resize-y"
            value={transcript}
            onChange={(event) => setTranscript(event.target.value)}
            placeholder="Kalimat yang diucapin di video, biar sarannya makin akurat."
          />
        </div>

        <div>
          <Button type="submit" variant="bronze" size="hero" disabled={pending} className="w-full px-6 sm:w-auto">
            {pending ? <Loader2 className="animate-spin" /> : <Sparkles />}
            {pending ? "Model lagi mikir..." : "Cari saran kategori"}
          </Button>
          <p className="mt-2 text-xs leading-5 opacity-65">
            Saran dari AI — tetap dicek sendiri sebelum dipakai buat ngisi filter review.
          </p>
        </div>
      </form>

      {error && (
        <p role="alert" className="text-sm font-medium text-bronze">
          {error}
        </p>
      )}

      {result && (
        <div className="creator-collab-panel rounded-xl p-5">
          <p className="creator-field-label">Saran dari model</p>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <span className="creator-segment rounded-full px-3.5 py-1.5 text-xs font-medium" aria-pressed="true">
              <Tag className="mr-1.5 inline h-3.5 w-3.5" aria-hidden="true" />
              {result.kategori}
            </span>
            <span className="creator-segment rounded-full px-3.5 py-1.5 text-xs font-medium" aria-pressed="true">
              <MapPin className="mr-1.5 inline h-3.5 w-3.5" aria-hidden="true" />
              {result.wilayah}
            </span>
          </div>
          <p className="mt-3 text-sm leading-6 opacity-85">{result.alasan}</p>
        </div>
      )}
    </div>
  );
}
