/** Minimal single-page PDF (Helvetica, WinAnsi). Non-ASCII becomes “?”. */

function escapePdf(value: string): string {
  const ascii = value.replace(/[^\x20-\x7e]/g, "?");
  return ascii.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

export function certificatePdf(input: {
  holder: string;
  title: string;
  number: string;
  issued: string;
  level: string;
  curriculum: string;
  assessment: string;
  verifyUrl: string;
}): Uint8Array {
  const lines = [
    { size: 11, y: 720, text: "GODS AI ACADEMY" },
    { size: 22, y: 680, text: "Certificate of completion" },
    { size: 13, y: 640, text: input.title },
    { size: 12, y: 600, text: `Awarded to ${input.holder}` },
    { size: 11, y: 560, text: `Certificate number ${input.number}` },
    { size: 11, y: 538, text: `Issued ${input.issued}` },
    { size: 11, y: 516, text: `Level at issue: ${input.level}` },
    { size: 11, y: 494, text: `Curriculum ${input.curriculum} · Assessment ${input.assessment}` },
    { size: 10, y: 450, text: "This is an academy record of assessed coursework." },
    { size: 10, y: 434, text: "It is not an accredited degree or a government license." },
    { size: 10, y: 400, text: "Verify:" },
    { size: 9, y: 382, text: input.verifyUrl },
  ];
  const commands = ["BT", ...lines.flatMap((line) => [`/F1 ${line.size} Tf`, `72 ${line.y} Td`, `(${escapePdf(line.text)}) Tj`, "0 0 Td"]), "ET"].join("\n");
  // The Td commands above accumulate. Rebuild absolutely with Tm instead.
  const stream = ["BT", ...lines.flatMap((line) => [`/F1 ${line.size} Tf`, `1 0 0 1 64 ${line.y} Tm`, `(${escapePdf(line.text)}) Tj`]), "ET"].join("\n");
  void commands;
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>",
    `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`,
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
  ];
  let body = "%PDF-1.4\n";
  const offsets: number[] = [0];
  objects.forEach((object, index) => {
    offsets.push(body.length);
    body += `${index + 1} 0 obj\n${object}\nendobj\n`;
  });
  const xref = body.length;
  body += `xref\n0 ${objects.length + 1}\n`;
  body += "0000000000 65535 f \n";
  for (let i = 1; i < offsets.length; i += 1) {
    body += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  body += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
  return new TextEncoder().encode(body);
}
