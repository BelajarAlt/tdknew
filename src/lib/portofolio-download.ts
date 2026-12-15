// Unduhan PDF portofolio: berkas PDF ditanam sebagai chunk base64
// (src/data/portofolio-pdf.ts) yang hanya dimuat saat tombol diklik,
// jadi tidak menambah beban halaman. Klik mengubah base64 menjadi
// Blob PDF lalu mengunduhnya sebagai portofolio-talenta-neon-box.pdf.

export async function downloadPortofolioPdf(button?: HTMLElement): Promise<void> {
  const original = button?.textContent ?? '';
  if (button) {
    button.setAttribute('aria-busy', 'true');
    button.textContent = 'Menyiapkan PDF...';
  }
  try {
    const { PORTOFOLIO_PDF_B64 } = await import('../data/portofolio-pdf.ts');
    const binary = atob(PORTOFOLIO_PDF_B64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    const blob = new Blob([bytes], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'portofolio-talenta-neon-box.pdf';
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 4000);
  } finally {
    if (button) {
      button.removeAttribute('aria-busy');
      button.textContent = original;
    }
  }
}
