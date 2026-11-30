export async function downloadNotePdf(filename, heading, metadata, sections) {
  const { PDFDocument, StandardFonts } = globalThis.PDFLib;
  const pdf = await PDFDocument.create();
  pdf.setTitle(heading);
  const regular = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const margin = 48;
  const lineHeight = 16;
  let page;
  let y;

  function newPage() {
    page = pdf.addPage([612, 792]);
    y = page.getHeight() - margin;
  }

  function write(text, font, size) {
    const width = page.getWidth() - 2 * margin;
    function line(value) {
      if (y < margin) newPage();
      page.drawText(value, { x: margin, y, font, size });
      y -= lineHeight;
    }
    for (const paragraph of text.split(/\r?\n/)) {
      let current = '';
      for (const word of paragraph.trim().split(/\s+/)) {
        const next = current ? current + ' ' + word : word;
        if (font.widthOfTextAtSize(next, size) <= width) {
          current = next;
          continue;
        }
        if (current) line(current);
        current = '';
        for (const character of word) {
          if (font.widthOfTextAtSize(current + character, size) > width) {
            line(current);
            current = '';
          }
          current += character;
        }
      }
      line(current);
    }
  }

  newPage();
  write(heading, bold, 16);
  for (const entry of metadata) write(entry, regular, 10);
  for (const [label, value] of sections) {
    y -= 8;
    if (y < margin + lineHeight) newPage();
    write(label, bold, 11);
    write(value, regular, 11);
  }

  const bytes = await pdf.save();
  const url = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30_000);
}
