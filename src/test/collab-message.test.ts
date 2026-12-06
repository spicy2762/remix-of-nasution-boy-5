import { describe, expect, it } from "vitest";

import { COLLAB_HEADCOUNTS, buildCollabMessage } from "@/lib/collab-message";

describe("buildCollabMessage", () => {
  it("writes every filled field into the DM text", () => {
    const text = buildCollabMessage({
      nama: "Budi",
      usaha: "Kopi Karsa",
      jenis: "Reels Instagram",
      kota: "Bandung",
      jumlahOrang: "Berdua",
      ide: "Kunjungan sore hari",
      kontak: "0812-3456-7890",
    });

    expect(text).toContain("Halo Nasution Boy! Saya mau ajukan kerja sama.");
    expect(text).toContain("Nama: Budi");
    expect(text).toContain("Usaha: Kopi Karsa");
    expect(text).toContain("Jenis kerja sama: Reels Instagram");
    expect(text).toContain("Kota / lokasi: Bandung");
    expect(text).toContain("Jumlah orang yang datang: Berdua");
    expect(text).toContain("Ide konsep: Kunjungan sore hari");
    expect(text).toContain("Kontak: 0812-3456-7890");
  });

  it("leaves optional lines out when the visitor skips them", () => {
    const text = buildCollabMessage({
      nama: "Budi",
      usaha: "Kopi Karsa",
      jenis: "Video review TikTok",
      kota: "Garut",
      jumlahOrang: "Sendiri",
      ide: "   ",
      kontak: "",
    });

    expect(text).not.toContain("Ide konsep:");
    expect(text).not.toContain("Kontak:");
    expect(text).toContain("Jumlah orang yang datang: Sendiri");
  });

  it("offers the headcount a brand can request", () => {
    expect(COLLAB_HEADCOUNTS).toEqual(["Sendiri", "Berdua", "Rame-rame (3+ orang)"]);
  });
});
