export type CollabFormValues = {
  nama: string;
  usaha: string;
  jenis: string;
  kota: string;
  jumlahOrang: string;
  ide: string;
  kontak: string;
};

export const COLLAB_HEADCOUNTS = ["Sendiri", "Berdua", "Rame-rame (3+ orang)"];

export function buildCollabMessage(values: CollabFormValues): string {
  const lines = [
    "Halo Nasution Boy! Saya mau ajukan kerja sama.",
    "",
    `Nama: ${values.nama.trim()}`,
    `Usaha: ${values.usaha.trim()}`,
    `Jenis kerja sama: ${values.jenis.trim()}`,
    `Kota / lokasi: ${values.kota.trim()}`,
    `Jumlah orang yang datang: ${values.jumlahOrang.trim()}`,
  ];

  const ide = values.ide.trim();
  if (ide) lines.push(`Ide konsep: ${ide}`);

  const kontak = values.kontak.trim();
  if (kontak) lines.push(`Kontak: ${kontak}`);

  return lines.join("\n");
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Clipboard permission denied or insecure context: try the legacy path below.
  }

  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "-1000px";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const copied = document.execCommand("copy");
    document.body.removeChild(area);
    return copied;
  } catch {
    return false;
  }
}
