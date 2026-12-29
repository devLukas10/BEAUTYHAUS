import { jsPDF } from "jspdf";
import { formatPrice, type Service } from "./data";

type BookingReceipt = {
  code: string;
  name: string;
  phone: string;
  date: Date;
  time: string;
  service: Service;
};

const code39: Record<string, string> = {
  "0": "nnnwwnwnn", "1": "wnnwnnnnw", "2": "nnwwnnnnw", "3": "wnwwnnnnn",
  "4": "nnnwwnnnw", "5": "wnnwwnnnn", "6": "nnwwwnnnn", "7": "nnnwnnwnw",
  "8": "wnnwnnwnn", "9": "nnwwnnwnn", A: "wnnnnwnnw", B: "nnwnnwnnw",
  C: "wnwnnwnnn", D: "nnnnwwnnw", E: "wnnnwwnnn", F: "nnwnwwnnn",
  G: "nnnnnwwnw", H: "wnnnnwwnn", I: "nnwnnwwnn", J: "nnnnwwwnn",
  K: "wnnnnnnww", L: "nnwnnnnww", M: "wnwnnnnwn", N: "nnnnwnnww",
  O: "wnnnwnnwn", P: "nnwnwnnwn", Q: "nnnnnnwww", R: "wnnnnnwwn",
  S: "nnwnnnwwn", T: "nnnnwnwwn", U: "wwnnnnnnw", V: "nwwnnnnnw",
  W: "wwwnnnnnn", X: "nwnnwnnnw", Y: "wwnnwnnnn", Z: "nwwnwnnnn",
  "-": "nwnnnwnwn", ".": "wwnnnwnnn", " ": "nwwnnnwnn", "$": "nwnwnwnnn",
  "/": "nwnwnnnwn", "+": "nwnnnwnwn", "%": "nnnwnwnwn", "*": "nwnnwnwnn",
};

function drawCode39(doc: jsPDF, value: string, centerX: number, top: number) {
  const narrow = 0.16;
  const wide = 0.44;
  const gap = 0.16;
  const barHeight = 12;
  const encoded = `*${value.toUpperCase()}*`;
  const patterns = encoded.split("").map((character) => {
    const pattern = code39[character];
    if (!pattern) throw new Error(`Caractere inválido no código de barras: ${character}`);
    return pattern;
  });
  const totalWidth = patterns.reduce(
    (width, pattern) => width + pattern.split("").reduce((lineWidth, size) => lineWidth + (size === "w" ? wide : narrow), 0) + gap,
    -gap,
  );
  let x = centerX - totalWidth / 2;
  doc.setFillColor(23, 21, 44);
  patterns.forEach((pattern, patternIndex) => {
    pattern.split("").forEach((size, index) => {
      const width = size === "w" ? wide : narrow;
      if (index % 2 === 0) doc.rect(x, top, width, barHeight, "F");
      x += width;
    });
    if (patternIndex < patterns.length - 1) x += gap;
  });
}

export function downloadBookingReceipt({ code, name, phone, date, time, service }: BookingReceipt) {
  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a6" });
  const pageWidth = 105;
  const margin = 8;

  doc.setFillColor(23, 21, 44);
  doc.rect(0, 0, pageWidth, 24, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("times", "bold");
  doc.setFontSize(18);
  doc.text("BEAUTYHAUS", pageWidth / 2, 11, { align: "center" });
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7);
  doc.text("COMPROVATIVO DE AGENDAMENTO", pageWidth / 2, 18, { align: "center" });

  doc.setTextColor(23, 21, 44);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.text(`PEDIDO  ${code}`, margin, 30);
  drawCode39(doc, code, pageWidth / 2, 34);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(6);
  doc.text(code, pageWidth / 2, 49, { align: "center" });

  doc.setDrawColor(195, 188, 180);
  doc.setLineDashPattern([1, 1], 0);
  doc.line(margin, 54, pageWidth - margin, 54);
  doc.setLineDashPattern([], 0);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(6);
  doc.setTextColor(135, 128, 120);
  doc.text("CLIENTE", margin, 61);
  doc.text("CONTACTO", pageWidth - margin, 61, { align: "right" });
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(23, 21, 44);
  doc.text(doc.splitTextToSize(name, 49)[0] || name, margin, 66);
  doc.text(phone.length > 18 ? `${phone.slice(0, 16)}...` : phone, pageWidth - margin, 66, { align: "right" });

  doc.setFont("helvetica", "bold");
  doc.setFontSize(6);
  doc.setTextColor(135, 128, 120);
  doc.text("SERVIÇO", margin, 75);
  doc.setFont("times", "bold");
  doc.setFontSize(12);
  doc.setTextColor(23, 21, 44);
  const serviceLines = doc.splitTextToSize(service.name, pageWidth - margin * 2 - 20);
  doc.text(serviceLines.slice(0, 2), margin, 82);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7);
  doc.setTextColor(100, 94, 105);
  doc.text(`${date.toLocaleDateString("pt-AO")}  •  ${time}  •  ${service.duration} min`, margin, 93);

  doc.setDrawColor(195, 188, 180);
  doc.setLineDashPattern([1, 1], 0);
  doc.line(margin, 99, pageWidth - margin, 99);
  doc.setLineDashPattern([], 0);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7);
  doc.setTextColor(72, 67, 76);
  doc.text("1 atendimento", margin, 106);
  doc.text(formatPrice(service.price), pageWidth - margin, 106, { align: "right" });

  doc.setFillColor(247, 245, 242);
  doc.roundedRect(margin, 112, pageWidth - margin * 2, 17, 2, 2, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(23, 21, 44);
  doc.text("TOTAL", margin + 4, 122);
  doc.setTextColor(193, 43, 82);
  doc.setFontSize(11);
  doc.text(formatPrice(service.price), pageWidth - margin - 4, 122, { align: "right" });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(6);
  doc.setTextColor(115, 108, 116);
  doc.text("Apresente este comprovativo no seu atendimento.", pageWidth / 2, 137, { align: "center" });
  doc.text("Obrigada por escolher Beautyhaus!", pageWidth / 2, 142, { align: "center" });
  doc.save(`beautyhaus-${code}.pdf`);
}
