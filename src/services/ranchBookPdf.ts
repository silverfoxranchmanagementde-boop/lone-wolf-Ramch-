import { jsPDF } from 'jspdf';
import { UserAccount } from '../context/AuthContext';
import { BROTHERS_DATA, CABIN_ROOMS } from '../data/brothersData';

export function generateRanchStorybookPdf(user: UserAccount | null) {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'letter', // 612 x 792 pt
  });

  const pageWidth = 612;
  const pageHeight = 792;
  const margin = 48;
  const contentWidth = pageWidth - margin * 2;

  // Helper to add decorative border
  const addPageBorders = (pageNumber: number, totalPages: number) => {
    doc.setDrawColor(82, 45, 25); // Leather brown
    doc.setLineWidth(3);
    doc.rect(24, 24, pageWidth - 48, pageHeight - 48);

    doc.setDrawColor(217, 119, 6); // Amber gold
    doc.setLineWidth(1);
    doc.rect(30, 30, pageWidth - 60, pageHeight - 60);

    // Footer
    doc.setFont('times', 'italic');
    doc.setFontSize(9);
    doc.setTextColor(140, 110, 90);
    doc.text('Lone Wolf Western Ranch · Phoenix, Arizona', margin, pageHeight - 38);
    doc.text(`Page ${pageNumber}`, pageWidth - margin, pageHeight - 38, { align: 'right' });
  };

  // Helper for multi-line paragraphs
  let cursorY = margin + 30;

  const checkPageBreak = (neededHeight: number) => {
    if (cursorY + neededHeight > pageHeight - margin - 30) {
      doc.addPage();
      cursorY = margin + 30;
      return true;
    }
    return false;
  };

  const addHeading = (text: string, subtitle?: string) => {
    checkPageBreak(50);
    doc.setFont('times', 'bold');
    doc.setFontSize(18);
    doc.setTextColor(60, 30, 15);
    doc.text(text, margin, cursorY);
    cursorY += 20;

    if (subtitle) {
      doc.setFont('times', 'italic');
      doc.setFontSize(11);
      doc.setTextColor(180, 83, 9);
      doc.text(subtitle, margin, cursorY);
      cursorY += 18;
    }

    doc.setDrawColor(180, 83, 9);
    doc.setLineWidth(1);
    doc.line(margin, cursorY, margin + contentWidth, cursorY);
    cursorY += 16;
  };

  const addParagraph = (text: string) => {
    doc.setFont('times', 'normal');
    doc.setFontSize(11);
    doc.setTextColor(35, 20, 12);
    const splitLines = doc.splitTextToSize(text, contentWidth);
    const textHeight = splitLines.length * 15;
    checkPageBreak(textHeight + 10);
    doc.text(splitLines, margin, cursorY);
    cursorY += textHeight + 12;
  };

  const addQuote = (quoteText: string) => {
    doc.setFont('times', 'italic');
    doc.setFontSize(11.5);
    doc.setTextColor(140, 50, 15);
    const split = doc.splitTextToSize(`“${quoteText}”`, contentWidth - 30);
    const h = split.length * 15;
    checkPageBreak(h + 16);
    doc.setDrawColor(217, 119, 6);
    doc.setLineWidth(2);
    doc.line(margin + 6, cursorY, margin + 6, cursorY + h);
    doc.text(split, margin + 20, cursorY + 12);
    cursorY += h + 18;
  };

  // ==========================================
  // PAGE 1: COVER PAGE
  // ==========================================
  // Cover border
  doc.setDrawColor(82, 45, 25);
  doc.setLineWidth(6);
  doc.rect(20, 20, pageWidth - 40, pageHeight - 40);

  doc.setDrawColor(217, 119, 6);
  doc.setLineWidth(2);
  doc.rect(30, 30, pageWidth - 60, pageHeight - 60);

  // Title
  doc.setFont('times', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(180, 83, 9);
  doc.text('THE OFFICIAL FRONTIER CHRONICLES OF', pageWidth / 2, 140, { align: 'center' });

  doc.setFontSize(30);
  doc.setTextColor(50, 25, 10);
  doc.text('LONE WOLF RANCH', pageWidth / 2, 185, { align: 'center' });

  doc.setFont('times', 'italic');
  doc.setFontSize(15);
  doc.setTextColor(120, 60, 25);
  doc.text('The Saga of the Seven Brothers, Their Steeds, & The Silver Fox', pageWidth / 2, 220, { align: 'center' });

  doc.setDrawColor(180, 83, 9);
  doc.setLineWidth(1.5);
  doc.line(pageWidth / 2 - 140, 245, pageWidth / 2 + 140, 245);

  // Center Emblem
  doc.setFont('times', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(140, 80, 40);
  doc.text('★   ★   ★   ★   ★', pageWidth / 2, 275, { align: 'center' });

  // Personalized Dedication Box
  const dedBoxY = 380;
  doc.setFillColor(250, 244, 230);
  doc.setDrawColor(180, 83, 9);
  doc.setLineWidth(1);
  doc.roundedRect(pageWidth / 2 - 190, dedBoxY, 380, 160, 6, 6, 'FD');

  doc.setFont('times', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(180, 83, 9);
  doc.text('OFFICIALLY INSCRIBED FOR:', pageWidth / 2, dedBoxY + 30, { align: 'center' });

  doc.setFontSize(17);
  doc.setTextColor(40, 20, 10);
  const recipientName = user?.fullName || 'Distinguished Posse Member';
  const recipientHandle = user?.cowboyUsername ? `@${user.cowboyUsername}` : '@FrontierRider';
  doc.text(recipientName, pageWidth / 2, dedBoxY + 58, { align: 'center' });

  doc.setFont('times', 'italic');
  doc.setFontSize(13);
  doc.setTextColor(180, 83, 9);
  doc.text(`Frontier Moniker: ${recipientHandle}`, pageWidth / 2, dedBoxY + 80, { align: 'center' });

  if (user?.comfortHorse) {
    doc.setFont('times', 'normal');
    doc.setFontSize(10.5);
    doc.setTextColor(80, 50, 30);
    doc.text(`Dedicated with Companion Horse: ${user.comfortHorse.name} (${user.comfortHorse.breed})`, pageWidth / 2, dedBoxY + 110, { align: 'center' });
    doc.setFont('times', 'italic');
    doc.setFontSize(9.5);
    doc.text(user.comfortHorse.comfortMessage, pageWidth / 2, dedBoxY + 130, { align: 'center' });
  }

  // Publication metadata
  doc.setFont('times', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(120, 90, 70);
  doc.text('Superstition Mountain Foothills · Phoenix, Arizona', pageWidth / 2, 680, { align: 'center' });
  doc.text('Territorial Archival Edition · Est. 1887', pageWidth / 2, 700, { align: 'center' });

  // ==========================================
  // PAGE 2: PREFACE & THE MATRIARCH
  // ==========================================
  doc.addPage();
  cursorY = margin + 30;

  addHeading('Prologue: The Bloodline of the Sonoran Frontier', 'Where the Desert Saguaro Stands Watch');
  addParagraph('High above the salt marshes of the Salt River and stretching eastward into the jagged volcanic teeth of the Superstition Mountains lies the Lone Wolf Ranch. It is a land measured not merely in thousands of acres, but in heartbeats, in the iron grit of horses hooves against flint caprock, and in the unbroken word of seven brothers.');

  addHeading('Chapter I: Eleanor “The Silver Fox” Lone-Wolf', 'The Queen of the Superstitions & Matriarch of the Pack');
  addParagraph('No man ever tamed the Sonoran desert without first answering to Eleanor Lone-Wolf. When the fever took the Old Patriarch during the bitter flash floods of 1884, seven boys sat in the dust of a broken wagon, their future as hollow as a winter skull. Yet did Eleanor shed no brine for the vultures. Nay, she strapped her father’s engraved Colt Peacemaker beneath her calico apron and declared unto the silence: “Thou shalt not swallow mine own.”');
  addQuote('I birthed seven lions, sir; think you I shall suffer them to be governed by jackals?');
  addParagraph('Astride her snow-white Andalusian desert mare, Silver Ghost, Eleanor rode the rimrocks. She taught Wyatt the unbending spine of range law; taught Jesse the sorrow and sweetness of mahogany acoustic ballads; taught Travis how to gentle the wildest bronc with salt and whispered words; and sent young Dallas into the canyons with bow and flint to learn the silent language of stone.');

  // ==========================================
  // PAGE 3: THE SEVEN BROTHERS (PART 1)
  // ==========================================
  doc.addPage();
  cursorY = margin + 30;

  addHeading('Chapter II: Wyatt Lone-Wolf & Diablo', 'Brother #1 · The Outlaw King & Herd Patriarch');
  addParagraph(BROTHERS_DATA[0].backstory);
  addParagraph(`His companion horse, Diablo, is a coal-black American Quarter Horse that answers to no whip or bit, but solely to Wyatt’s softest low whistle. Together, they have ridden out three-thousand head of cattle through lightning storms that turned the night as bright as high noon.`);
  addQuote(BROTHERS_DATA[0].quote);

  addHeading('Chapter III: Jesse Lone-Wolf & Sundown', 'Brother #2 · The Six-String Balladeer & Troubadour');
  addParagraph(BROTHERS_DATA[1].backstory);
  addParagraph(`Sundown, a golden palomino mare with flaxen mane, walks in perfect cadence to Jesse’s fingerpicking. When the sun dips purple behind the saguaros, Jesse sits on the cedar porch planks with his 1942 acoustic, playing tunes that settle the restless steers three miles down the arroyo.`);
  addQuote(BROTHERS_DATA[1].quote);

  // ==========================================
  // PAGE 4: THE SEVEN BROTHERS (PART 2)
  // ==========================================
  doc.addPage();
  cursorY = margin + 30;

  addHeading('Chapter IV: Travis Lone-Wolf & Apache Dust', 'Brother #3 · The Bronco Whisperer & Rodeo Champion');
  addParagraph(BROTHERS_DATA[2].backstory);
  addParagraph(`Apache Dust, a wild Cerbat mountain buckskin dun with zebra stripes upon his hocks, was caught on the caprock above Apache Junction. Travis gentled the firebrand not with spurs, but with forty straight hours of calm companionship in the corral dust.`);
  addQuote(BROTHERS_DATA[2].quote);

  addHeading('Chapter V: Dallas Lone-Wolf & Ghost Wind', 'Brother #4 · The Mountain Scout & Wilderness Tracker');
  addParagraph(BROTHERS_DATA[3].backstory);
  addParagraph(`Dallas and his silver-dappled grey Appaloosa warhorse, Ghost Wind, are the guardians of the high ridges. He can track a cougar over bare granite where even a rattlesnake leaves no trail.`);
  addQuote(BROTHERS_DATA[3].quote);

  // ==========================================
  // PAGE 5: THE SEVEN BROTHERS (PART 3)
  // ==========================================
  doc.addPage();
  cursorY = margin + 30;

  addHeading('Chapter VI: Colton Lone-Wolf & Copperhead', 'Brother #5 · The Iron Smith & Leather Artisan');
  addParagraph(BROTHERS_DATA[4].backstory);
  addParagraph(`At the ranch forge, Colton’s hammer strikes true on the 300-pound Peter Wright anvil. His horse, Copperhead, a massive sorrel Belgian draft cross, hauled the very granite boulders that form the great fireplace chimney of the cabin.`);
  addQuote(BROTHERS_DATA[4].quote);

  addHeading('Chapter VII: Levi Lone-Wolf & Blackjack', 'Brother #6 · Aces High & Saloon Gentleman');
  addParagraph(BROTHERS_DATA[5].backstory);
  addParagraph(`Fastest tongue and swiftest draw in Yavapai County, Levi won his thoroughbred desert stallion Blackjack in an all-night poker duel against a railroad baron.`);
  addQuote(BROTHERS_DATA[5].quote);

  addHeading('Chapter VIII: Beau Lone-Wolf & Starlight', 'Brother #7 · The Desert Stargazer & Night Sentry');
  addParagraph(BROTHERS_DATA[6].backstory);
  addParagraph(`Young Beau keeps a brass telescope in the cabin loft, mapping the heavens. His fleabitten paint mare Starlight can see through pitch-black midnight, keeping the sleeping cattle safe from canyon drop-offs.`);
  addQuote(BROTHERS_DATA[6].quote);

  // ==========================================
  // PAGE 6: THE CABIN & EPILOGUE
  // ==========================================
  doc.addPage();
  cursorY = margin + 30;

  addHeading('Chapter IX: The Lone Wolf Cabin & Bunkhouse', 'The Great Hearth Built of Seven Tons of River Stone');
  addParagraph(CABIN_ROOMS[0].description);
  addParagraph(`Within the bunkhouse, seven handcrafted cedar bunks lined with Pendleton blankets hold the tired bones of the brothers after a long drive. Seven saddles hang on the cedar walls, each tooled with individual motifs: Agave flowers, horsehead brands, card suits, and mountain constellations.`);

  addHeading('Epilogue: The Sworn Posse Oath', 'The Code of the Arizona Frontier');
  addParagraph('“We swear by the desert sun and the cold night stars: To defend the herd, to ride straight, to feed the weary wanderer, and never to draw iron unless honor and blood demand it. As long as mesquite burns in the hearth, the Lone Wolf Pack rides together.”');

  // Decorative closing seal
  cursorY += 20;
  doc.setFont('times', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(180, 83, 9);
  doc.text('CONCLUDED IN THE TERRITORY OF ARIZONA · PHOENIX ARCHIVES', pageWidth / 2, cursorY, { align: 'center' });

  // Add borders and page numbers to all pages
  const totalPages = doc.getNumberOfPages();
  for (let i = 2; i <= totalPages; i++) {
    doc.setPage(i);
    addPageBorders(i, totalPages);
  }

  // Trigger download
  doc.save('The-Chronicles-of-Lone-Wolf-Ranch.pdf');
}
