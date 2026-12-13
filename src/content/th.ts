import type { CaseStudySectionId, ProjectSlug, RoleId } from "@/lib/types";

// Thai version (shown under /th). Owner decision 2026-12-13:
// - Mixed Thai-English: descriptive sentences in Thai, keeping common English work terms.
// - Big display headings, names, buttons, labels, tags, skill names and the hero tagline
//   ("Connecting Business, People, Data & Technology." — a slogan) stay English
//   (they are NOT listed here and fall back to the English content).
// - Same facts as the English content — translations only, nothing added.
//
// DRAFT(owner-review): every Thai sentence in this file was written by Claude and needs the
// owner's approval. Anything not overridden here shows in English.

export const profileTh = {
  intro:
    "นักศึกษา Digital Service Innovation ที่สนใจจุดเชื่อมระหว่าง business strategy, technology และ data และสนใจการเปลี่ยนปัญหาที่ซับซ้อนให้กลายเป็น digital solution ที่ใช้งานได้จริง",
  contactText:
    "สนใจงานด้าน digital product ที่มีความหมาย ความท้าทายทางธุรกิจ และโอกาสในการสร้าง impact ผ่านเทคโนโลยี",
  portraitAlt: "รูปของ Thanchicha Hempichit",
};

export interface ProjectTh {
  summary?: string;
  statusNote?: string;
  achievement?: string;
  /** Stat labels, same order as the English `stats`. */
  statLabels?: string[];
  /** Section body / items by section id (titles stay English). */
  sections?: Partial<
    Record<
      CaseStudySectionId,
      {
        body?: string;
        items?: string[];
        groups?: { label: string; items: string[] }[];
      }
    >
  >;
  /** Image alt / caption, same order as the English thumbnail + gallery. */
  thumbnailAlt?: string;
  /** Photo sets by id: Thai note + image alt / caption in the same order as the English. */
  photoSets?: Record<
    string,
    { note?: string; images?: { alt: string; caption?: string }[] }
  >;
  deck?: { note?: string; slideTitles?: string[] };
  /** Thai captions + alts for `screens`, same order. */
  screens?: { note?: string; slides?: { alt: string; caption: string }[] };
  video?: { label?: string; note?: string };
}

const cosakiSummary =
  "แนวคิดแพลตฟอร์มเช่าชุดคอสเพลย์ ที่มุ่งทำให้การจองน่าเชื่อถือขึ้น ลดความไม่แน่นอนในการทำธุรกรรม และสร้างประสบการณ์การเช่าที่ไว้วางใจได้มากขึ้น";
const smartProcureSummary =
  "ช่วยโรงแรมวางแผนสั่งซื้อวัตถุดิบอาหารสด ลดงานที่ต้องทำมือ และเห็นความต้องการได้ชัดขึ้น";

export const projectsTh: Partial<Record<ProjectSlug, ProjectTh>> = {
  cosaki: {
    summary: cosakiSummary,
    video: {
      label: "วิดีโอแนะนำ Cosaki",
      note: "วิดีโอสั้นแนะนำ Cosaki และโซลูชันของเรา",
    },
    deck: {
      note: "เด็คที่ใช้นำเสนอในวัน final pitch",
      slideTitles: [
        "ปก: Cosaki — The End-to-End Cosplay Rental Platform",
        "คอสเพลเยอร์ในงาน Japan Expo 2025",
        "ฝั่งคอสเพลเยอร์: ชุดแพงและใส่ครั้งเดียว เช่าจึงคุ้มกว่าซื้อ",
        "ฝั่งคอสเพลเยอร์: กลุ่มเช่าชุดใน Facebook ค้นหายากและใช้เวลานาน",
        "ฝั่งร้านเช่า: จดคิวในกระดาษหรือ Excel ทำให้คิวซ้อนและคิวตกหล่น",
        "ฝั่งคอสเพลเยอร์: คิวตกหล่นทำให้ไม่ได้ชุดในวันงาน เสียทั้งเงินและความรู้สึก",
        "ฝั่งร้านเช่า: ชุดเสียหายหรือคืนช้า เสียรายได้และสุขภาพจิต",
        "ปัญหาจริงจากกลุ่มเช่าชุดใน Facebook (ปิดชื่อไว้)",
        "รับฟังปัญหาจากลูกค้าจริงที่งาน Verzo Event และ Kokoro Event",
        "Cosaki — Phase 1: มุ่งแก้ปัญหาตลาดการเช่า",
        "Cosplay Rental Platform: secure ecosystem, advanced rental & SaaS, smart search & matching, end-to-end platform",
        "ฝั่งผู้เช่า: แหล่งรวมชุด ค้นหาง่าย ล็อกวันใช้ คิวไม่ตกหล่น (หน้าจอแอป)",
        "ฝั่งร้านเช่า: เพิ่มสินค้า รับคิว จัดการคิว รับเงิน (หน้าจอแอป)",
        "ตลาดคอสเพลย์ในไทย: จำนวนงานและผู้เข้าร่วม",
        "Market opportunity: TAM, SAM และ SOM",
        "Business model (B2B2C): ค่าคอมมิชชันและ escrow, premium visibility",
        "Go-to-market strategy: product-led growth, viral / event content, KOL partnership",
        "แผนภาพคู่แข่ง: generic vs cosplay-focused, marketplace vs own inventory",
        "ทีม",
        "ร้านค้าที่เข้าร่วม",
        "ลงพื้นที่สัมภาษณ์คอสเพลเยอร์ในงาน",
        "Financials: ประมาณการ 5 ปี",
        "Product status: ทำเสร็จแล้วและกำลังทำ",
        "Use of funds",
        "แผน 12 เดือนข้างหน้า",
        "ลองใช้ Cosaki: QR code",
        "สไลด์สำรอง (Backup)",
        "Backup: unit economics",
        "Backup: financial assumptions",
        "Backup: ตารางการเงิน",
        "Backup: ความเสี่ยงและแผนรับมือ",
        "Backup: legal, escrow และ compliance",
        "Backup: use of funds แบบละเอียด",
      ],
    },
    thumbnailAlt:
      "สมาชิกทีม Cosaki สองคนกำลัง pitch บนเวที SIT Innoventure 2026 หน้าสไลด์หัวข้อ Cosplay Rental Platform",
    photoSets: {
      print: {
        note: "โปสเตอร์ pitch และแผ่นพับสำหรับคอสเพลเยอร์กับร้านเช่าชุด",
        images: [
          {
            alt: "โปสเตอร์ Cosaki: ปัญหา โซลูชัน ฟีเจอร์ MVP โมเดลธุรกิจ ตลาด traction ทีม และ tech stack",
          },
          {
            alt: "แผ่นพับสำหรับคอสเพลเยอร์: 4 ฟีเจอร์หลัก และคูปองส่วนลด 50% สำหรับผู้ลงทะเบียนล่วงหน้า",
          },
          {
            alt: "แผ่นพับสำหรับร้านเช่าชุด: 6 ฟีเจอร์สำหรับร้าน สิทธิพิเศษพาร์ทเนอร์ และช่องทางติดต่อ",
          },
        ],
      },
      "field-research": {
        note: "ลงพื้นที่สัมภาษณ์คอสเพลเยอร์ในงานคอสเพลย์",
        images: [
          { alt: "คอสเพลเยอร์กลุ่มสี่คนในงานคอสเพลย์ คนหนึ่งถือใบปลิว Cosaki" },
          { alt: "คอสเพลเยอร์ถือใบปลิว Cosaki ยืนคู่กับคอสเพลเยอร์อีกคนในห้าง" },
          { alt: "คอสเพลเยอร์นั่งพักบนพื้นห้างระหว่างงาน คนหนึ่งกำลังอ่านใบปลิว Cosaki" },
          { alt: "คอสเพลเยอร์สามคนโพสท่าด้วยกันใน MCC Hall" },
          { alt: "คอสเพลเยอร์สองคนโพสท่าที่ราวระเบียงในห้าง" },
          { alt: "คอสเพลเยอร์สองคนถ่ายรูปที่ตู้ถ่ายรูปในห้าง" },
          { alt: "คอสเพลเยอร์สองคนโพสท่าหน้าผนังกระจก" },
          { alt: "คอสเพลเยอร์สองคนนั่งบนม้านั่งในห้าง" },
          { alt: "คอสเพลเยอร์สองคนโพสท่าที่ราวระเบียงซึ่งมองเห็นภายในห้าง" },
          { alt: "คอสเพลเยอร์สี่คนโพสท่าด้วยกันในทางเดิน" },
        ],
      },
      event: {
        images: [
          {
            alt: "บูธ Cosaki มีโปสเตอร์โปรเจกต์ ใบปลิว แล็ปท็อปและแท็บเล็ตที่แสดงดีไซน์แอป และชุดคอสเพลย์สีม่วงแขวนอยู่",
            caption: "บูธ Cosaki ในงาน SIT Innoventure 2026",
          },
          {
            alt: "สมาชิกทีม Cosaki สองคนถือไมค์นำเสนอบนเวที ข้าง ๆ มีโลโก้ KMUTT และ SIT",
            caption: "Pitch Cosaki บนเวที",
          },
          {
            alt: "สมาชิกทีม Cosaki กำลังพูดคุยกับผู้เข้าชมจากทีมอื่นที่บูธ",
            caption: "พูดคุยกับผู้เข้าชมที่บูธ",
          },
        ],
      },
    },
    achievement: "Top 5 จาก 18 ทีม",
    statusNote:
      "เป็น startup concept ที่สำรวจผ่าน problem discovery และ product exploration — ไม่ใช่แพลตฟอร์มที่เปิดให้บริการจริง",
    statLabels: [
      "Cosplayer ที่สัมภาษณ์",
      "ร้านเช่าชุดที่เป็น partner",
      "Costume items ที่รวบรวมได้",
      "จาก 18 ทีม · SIT Innoventure",
    ],
    sections: {
      context: {
        body: "Concept แพลตฟอร์มเช่าชุดคอสเพลย์ ที่ทำให้การจองคิวเชื่อถือได้และการเช่าปลอดภัยขึ้น ทั้งสำหรับ cosplayer และร้านเช่า",
      },
      problem: {
        groups: [
          {
            label: "Cosplayers",
            items: [
              "ชุดราคาสูงและมักใส่แค่ครั้งเดียว การเช่าจึงคุ้มกว่าซื้อ",
              "ชุดให้เช่ากระจายอยู่ในหลายกลุ่ม Facebook หาชุดที่ต้องการได้ยาก",
              "ถ้าคิวตกหล่น ก็ไม่ได้ชุดในวันงาน",
            ],
          },
          {
            label: "Rental shops",
            items: [
              "จดคิวในกระดาษหรือ Excel ทำให้คิวซ้อนและคิวตกหล่น",
              "ชุดกลับมาเสียหาย หรือไม่ได้คืนเลย",
            ],
          },
        ],
      },
      research: {
        body: "สัมภาษณ์ cosplayer 25 คนในงานคอสเพลย์ 2 งาน และรวบรวมปัญหาจริงจากกลุ่มเช่าชุดใน Facebook ไอเดียแรกคือช่วยให้หาชุดง่ายขึ้น แต่ research ชี้ว่าปัญหาที่ใหญ่กว่าคือเรื่องความเชื่อใจ: คิวที่เชื่อถือได้และข้อพิพาทที่น้อยลง",
      },
      solution: {
        body: "แพลตฟอร์มเดียวสำหรับทั้งสองฝั่ง ผู้เช่าหาและจองชุดได้ ร้านเช่าจัดการคิวได้",
        items: [
          "ค้นหาตามตัวละครและไซส์",
          "ปฏิทินจองคิว ไม่ให้คิวตกหล่น",
          "ยืนยันตัวตน (KYC) และระบบถือเงินมัดจำ (escrow)",
          "กติกาค่าปรับมาตรฐาน เมื่อมีข้อพิพาทเรื่องชุดเสียหาย",
        ],
      },
      outcomes: {
        items: [
          "Top 5 จาก 18 ทีม ในงาน SIT Innoventure",
          "มี MVP ที่ค้นหาชุด จองคิวผ่านปฏิทิน มีแดชบอร์ดร้าน รีวิว และแชตได้ ขั้นต่อไปคือระบบชำระเงินและ KYC",
        ],
      },
    },
  },
  smartprocure: {
    summary: smartProcureSummary,
    statusNote:
      "เป็น MVP จากการฝึกงาน ยังไม่ได้ใช้งานจริงใน production และยังไม่ได้วัดผลกระทบต่อการทำงานจริง",
    thumbnailAlt: "Mentor ให้ฟีดแบ็กกับทีมที่โต๊ะ ระหว่างการอบรม Innovator Journey",
    sections: {
      context: {
        body: "MVP จากการฝึกงาน 3 เดือนกับสตาร์ทอัพ B2B ด้าน supply chain ของธุรกิจโรงแรม ทำงานแบบ remote มี mentor review ทุกสัปดาห์ ทีม 3 คนจาก software development, mechanical engineering และ marketing",
      },
      approach: {
        body: "ช่วงเมษายน – พฤษภาคม 2026 ผ่านการอบรม Innovator Journey 5 วัน เรียนรู้ framework STEAM4INNOVATOR โดย NIA (สำนักงานนวัตกรรมแห่งชาติ) เพื่อเตรียมพร้อมก่อนไปทำงานกับผู้ประกอบการที่ Pakarang Supply",
      },
      problem: {
        groups: [
          {
            label: "Hotels",
            items: [
              "เชฟต้องประเมินวัตถุดิบเองจากยอดเข้าพัก มื้ออาหาร และเมนู เลยสั่งเผื่อไว้ก่อน ทำให้เกิด food waste",
              "บางออเดอร์ไม่ถึงยอดสั่งซื้อขั้นต่ำ (MOQ) ของร้าน",
            ],
          },
          {
            label: "Pakarang Supply",
            items: [
              "มองไม่เห็นออเดอร์ล่วงหน้า เลยเตรียมของสดได้ยาก",
              "ต้องรวมยอดออเดอร์จากหลายโรงแรมด้วยมือ",
            ],
          },
        ],
      },
      solution: {
        body: "เว็บแอป 2 ฝั่ง: โรงแรมวางแผนและสั่งวัตถุดิบ ส่วน Pakarang Supply จัดการออเดอร์ทั้งหมดในที่เดียว",
        items: [
          "อัปโหลดรายงานการเข้าพักของโรงแรม ระบบตัดข้อมูลส่วนตัวของแขกออกก่อนใช้",
          "Gemini แนะนำเมนูจากสินค้าที่ร้านมีขาย ส่วนปริมาณคำนวณด้วย rule ที่ตายตัว และผู้ใช้ตรวจทุกอย่างก่อนบันทึก",
          "หักสต็อกที่เหลือและเช็ก MOQ ก่อนส่งออเดอร์",
          "รวมยอดความต้องการจากทุกโรงแรม และ export เป็น Excel ให้ supplier",
        ],
      },
      "how-it-works": {
        body: "ยอดสั่ง = จำนวนแขกที่พัก × สัดส่วนคนที่ทานแต่ละมื้อ × กรัมต่อคน + เผื่อสูญเสีย − สต็อกที่เหลือในตู้เย็น",
        groups: [
          {
            label: "Hotel",
            items: [
              "วางแผนเมนูรายวัน รายมื้อ",
              "รวมแผนหลายวันเป็นออเดอร์เดียว",
              "หักสต็อกที่เหลือ เช็ก MOQ แล้วยืนยัน",
            ],
          },
          {
            label: "Pakarang Supply",
            items: [
              "ดูยอดความต้องการรวมจากทุกโรงแรม",
              "Export รายการสั่งซื้อให้ supplier",
              "อัปเดตสถานะออเดอร์ ราคา MOQ และสต็อก",
            ],
          },
        ],
      },
      contribution: {
        items: [
          "เก็บความต้องการและ requirements จากลูกค้า",
          "User flow ทั้งฝั่งโรงแรมและฝั่ง supplier",
          "System flowchart, โครงสร้างข้อมูล และตรรกะการคำนวณ",
          "พัฒนา ทดสอบ และ deploy เว็บแอป MVP ด้วยตัวเอง โดยใช้ AI ช่วยเขียนโค้ด",
          "จัด data format ให้ตรงกับเพื่อนสาย engineering และอธิบาย logic ให้ทีม marketing",
          "คู่มือการใช้งานทั้ง 2 role",
        ],
      },
      learnings: {
        body: "เป็นโปรเจกต์แรกที่ได้รวมทุกทักษะเข้าด้วยกัน ได้เรียนรู้ว่าต้องเริ่มจากการตัดสินใจของผู้ใช้ ข้อมูลที่ระบบต้องใช้จริง และจุดที่ AI ช่วยได้จริง ๆ",
      },
      outcomes: {
        items: ["จบโครงการฝึกงานและได้รับเกียรติบัตรจาก NIA"],
      },
    },
    photoSets: {
      "innovator-journey": {
        note: "เรียนรู้ framework STEAM4INNOVATOR ก่อนเริ่มฝึกงาน",
        images: [
          { alt: "ทีมทำงานร่วมกันที่โต๊ะ มีแล็ปท็อปและแท็บเล็ต" },
          { alt: "ระดมไอเดียด้วย sticky notes ระหว่างเวิร์กช็อป" },
          { alt: "ผู้เข้าอบรมสองคนนำเสนอไอเดียหน้าห้อง" },
          { alt: "ภาพหมู่ผู้เข้าอบรมและผู้จัดบนขั้นบันได" },
          { alt: "ผู้เข้าอบรมยืนล้อมบอร์ดระหว่างทำกิจกรรมกลุ่ม" },
          { alt: "ผู้เข้าอบรมแชร์ไอเดียผ่านไมค์" },
          { alt: "Mentor ให้ฟีดแบ็กกับทีมที่โต๊ะ" },
          { alt: "ผู้เข้าอบรมยืนหน้าฉากหลัง Innovator Journey" },
          { alt: "ผู้เข้าอบรมสามคนดูงานบนแล็ปท็อปด้วยกัน" },
          { alt: "ผู้เข้าอบรมสี่คนถือของรางวัลจากกิจกรรม" },
          { alt: "ผู้เข้าอบรมพูดผ่านไมค์ระหว่างการอบรม" },
          { alt: "ภาพหมู่จาก Innovator Camp วันที่ 1" },
        ],
      },
      certificate: {
        note: "รับเกียรติบัตรเมื่อจบโครงการฝึกงาน",
        images: [
          { alt: "ผู้เข้าร่วมรับเกียรติบัตรบนเวที" },
          { alt: "ผู้เข้าร่วมสามคนถือเกียรติบัตรคู่กับผู้มอบ" },
          { alt: "ภาพหมู่ผู้เข้าร่วมถือเกียรติบัตรหน้าจอ Innovator Journey" },
          { alt: "ภาพหมู่ผู้เข้าร่วม mentor และผู้จัดในพิธีปิดโครงการ" },
        ],
      },
    },
  },
  "smart-adviser": {
    achievement: "Top 10 จาก 113 ทีม",
    summary: "แนวคิดฟีเจอร์ AI สำหรับ Makro Pro ที่ช่วยให้ลูกค้าทิ้งอาหารน้อยลง และเปิดช่องทางใหม่ในการขายให้ร้าน",
    statusNote: "เป็น concept สำหรับการแข่งขัน ตัวเลขใน roadmap และ impact เป็นสมมติฐานในการวางแผน ไม่ใช่ผลที่วัดได้จริง",
    sections: {
      context: { body: "ทีม 5 คนในงาน hackathon ของ CP AXTRA โจทย์คือหาว่า AI จะสร้างโอกาสใหม่ให้ Makro และ Lotus's ได้อย่างไร" },
      research: { body: "สัมภาษณ์ 12 คน ทำแบบสำรวจลูกค้า Makro และ Lotus's 44 คน ทำ desk research และลงพื้นที่สังเกตที่ Makro บางนา" },
      problem: {
        items: [
          "93.2% ของลูกค้าที่ตอบแบบสำรวจเคยทิ้งอาหารเพราะหมดอายุ แต่มีเพียง 11.3% ที่ให้ความสำคัญกับการติดตามวันหมดอายุ",
          "สินค้าใกล้หมดอายุกลายเป็นของเสียและยอดขายที่หายไปของร้าน",
          "ไอเดียต้องเข้ากับ operation, logistics, ระบบ, ต้นทุน และแบรนด์ของร้านจริง",
        ],
      },
      solution: {
        body: "Smart Adviser เป็นส่วนเสริมในแอป Makro Pro ไม่ได้แยกเป็น product ใหม่",
        items: [
          "ติดตามวันหมดอายุ พร้อมแจ้งเตือนก่อนอาหารจะเสีย",
          "บันทึกการใช้ของ ที่เชื่อมกับ Makro Points",
          "AI แนะนำเมนูและวิธีเก็บรักษาของที่ใกล้หมดอายุ",
          "โปรโมชันเฉพาะบุคคลสำหรับสินค้าที่เสี่ยงขายไม่ออก",
        ],
      },
      contribution: {
        items: [
          "เป็นหัวหน้าทีม 5 คน และดูแล deadline ภายในทีม",
          "กำหนดโจทย์ปัญหาทั้งฝั่งลูกค้าและฝั่งธุรกิจ",
          "ทำแบบสำรวจ สัมภาษณ์ และลงพื้นที่ แล้วสรุปเป็นโอกาสของ product",
          "ร่วมทำสมมติฐาน impact แผนการทำจริง และ roadmap",
          "รวม research, product และ pitch ให้เป็นเรื่องเดียวกัน",
        ],
      },
      learnings: {
        body: "สิ่งที่ลูกค้าอยากได้อย่างเดียวไม่พอ ไอเดียที่ทำได้จริงต้องเข้ากับเป้าหมายธุรกิจ operation ของร้าน ข้อมูลที่มีอยู่ และต้นทุนในการสร้างด้วย",
      },
      outcomes: { items: ["ผ่านจากรอบ workshop Top 20 เข้าสู่ Top 10 ทีมสุดท้าย จากทั้งหมด 113 ทีม"] },
    },
    thumbnailAlt: "สมาชิกทีม 4 คนกำลังระดมความคิดบนกระดาษแผ่นใหญ่ ในงาน AXTRA MILE Hackathon 2025",
    photoSets: {
      event: {
        note: "วัน workshop กับ mentor จาก CP AXTRA",
        images: [
          { alt: "สมาชิกทีม 4 คนกำลังระดมความคิดบนกระดาษแผ่นใหญ่" },
          { alt: "สมาชิกทีมตอบคำถามของ mentor ผ่านไมโครโฟน" },
          { alt: "สมาชิกทีมเล่าไอเดียให้ mentor ฟังที่โต๊ะของทีม" },
          { alt: "ทีมถือป้าย CP AXTRA, Makro และ Lotus’s หน้าฉากงาน hackathon" },
          { alt: "ภาพหมู่ผู้เข้าร่วมและผู้จัดหน้าเวที AXTRA MILE 2025" },
        ],
      },
    },
  },
  "paw-guardian": {
    summary: "แนวคิดเกมที่ทำให้การทำกายภาพบำบัดหลัง stroke มีความหมายขึ้น เล่นด้วย controller จริง 2 ชิ้น",
    statusNote: "เป็น prototype จาก hackathon 2 วัน ไม่ใช่อุปกรณ์การแพทย์หรือวิธีรักษาที่ผ่านการรับรอง",
    sections: {
      problem: {
        body: "ออกแบบเกมที่ช่วยการทำกายภาพบำบัดของผู้ป่วย stroke ในการคุยออนไลน์สั้นๆ เขามักพูดถึงครอบครัว เราจึงใช้เรื่องนี้เป็น insight ตั้งต้น ไม่ได้ถือว่าเป็นความต้องการที่ยืนยันแล้ว",
      },
      solution: {
        body: "“Protect what you love again” ผู้เล่นต้องปกป้องแมวดำ ซึ่งแทนสิ่งที่มีความหมายกับเขา",
        items: [
          "ดาบโฟมติด sensor ขยับแขนเพื่อโจมตีมอนสเตอร์",
          "controller รูปสไลม์แบบบีบ สำหรับฝึกแรงมือ",
          "สลับมือถือ controller ได้ทั้งสองชิ้น ตามการเคลื่อนไหวที่ต้องฝึก",
        ],
      },
      contribution: {
        items: [
          "คิด concept และเรื่องราวของเกมจาก insight ของผู้ใช้",
          "ค้นข้อมูลเรื่องการทำกายภาพบำบัด",
          "ออกแบบและประดิษฐ์ controller ดาบและสไลม์พร้อม sensor",
          "ช่วยทดสอบและประกอบ hardware",
          "pitch prototype ให้กรรมการ",
        ],
      },
      outcomes: { items: ["ได้รางวัล Honorable Mention เป็น 1 ใน 20 ทีมที่ได้รางวัล จาก 50 ทีม"] },
    },
    thumbnailAlt: "สมาชิกทีม 2 คนนำเสนอเกม Paw Guardian บนแล็ปท็อป ในงาน NTU Hackathon 2026",
    photoSets: {
      event: {
        note: "ระหว่างสร้าง ทดสอบ และนำเสนอ prototype",
        images: [
          { alt: "สมาชิกทีม 2 คนนำเสนอเกมบนแล็ปท็อป โดยมี controller วางอยู่บนโต๊ะ" },
          { alt: "ทดสอบ controller แบบปุ่มที่ต่อกับแล็ปท็อประหว่างการสร้าง" },
          { alt: "สมาชิกทีม 2 คนรับรางวัล Honorable Mention" },
          { alt: "ผู้เข้าร่วม 4 คนชูนิ้วโป้งหลังจบงาน" },
          { alt: "ภาพหมู่ผู้เข้าร่วมหน้าจอ NTU Hackathon" },
        ],
      },
    },
  },
  "hello-world-hippo": {
    summary: "ออกแบบเว็บจองห้องเรียนของ SIT KMUTT ใหม่ ให้ใช้งานง่ายและทันสมัยขึ้น",
    sections: {
      context: { body: "หลัง bootcamp 1 เดือน ทีม cross-functional 8 คนมีเวลา 7 วันในการ redesign เว็บจองห้องเรียนของคณะ" },
      problem: {
        body: "เว็บเดิมหน้าตาเก่าและขั้นตอนการจองเข้าใจยาก แต่ต้องคงการ sign-in, สิทธิ์ตาม role, การเลือกห้อง, ตารางเวลา และรายละเอียดการจองไว้",
      },
      solution: {
        items: [
          "Sign-in โดยแต่ละคนได้สิทธิ์ตาม role ของตัวเอง",
          "ขั้นตอนการจอง: เลือกห้อง วัน และเวลา แล้วกรอกรายละเอียด",
          "หน้า Help & FAQ",
        ],
      },
      contribution: {
        items: [
          "เปลี่ยน design จาก Figma เป็นหน้าเว็บแบบ responsive และ UI ที่นำกลับมาใช้ซ้ำได้",
          "คุยรายละเอียดการ implement กับทีม design",
          "ทำงานคู่กับ front-end developer อีกคนที่ดูแล logic และการเชื่อม back-end",
          "แก้ปัญหาที่ติดขัดร่วมกับเพื่อนในทีมและ mentor",
        ],
      },
      learnings: {
        body: "เข้าใจว่างาน front-end อยู่ตรงไหนในทีม cross-functional ตั้งแต่เปลี่ยน design เป็นหน้าเว็บ คุยข้อจำกัดกับ designer ไปจนถึงส่งงานให้ทันเวลาที่สั้น",
      },
      outcomes: { items: ["ได้รางวัลที่ 1 (รางวัล Best Website) และรางวัล Popular Vote"] },
    },
    thumbnailAlt: "ทีมนำเสนอเว็บจองห้องเรียนที่ออกแบบใหม่ ในงาน Hello World HIPPO 2025",
    photoSets: {
      event: {
        note: "ตั้งแต่ช่วง bootcamp จนถึงวันประกาศรางวัล",
        images: [
          { alt: "ทีมนำเสนอเว็บจองห้องเรียนที่ออกแบบใหม่" },
          { alt: "ทีมบนเวทีตอนประกาศรางวัล Popular Vote (จากโพสต์ใน social media)" },
          { alt: "ทีมถือของรางวัล Best Website (จากโพสต์ใน social media)" },
          { alt: "เขียนหน้าฟอร์มด้วย React บนแล็ปท็อประหว่างทำโปรเจกต์" },
          { alt: "ภาพหมู่ในคลาส Tailwind CSS ช่วง bootcamp" },
          { alt: "สมาชิกทีม 2 คนนั่งดูการนำเสนอ" },
          { alt: "สมาชิกทีม 3 คนถือของรางวัล Hello World HIPPO 2025" },
          { alt: "สมาชิกทีมยืนเรียงแถวระหว่างประกาศรางวัล" },
          { alt: "ผู้เข้าร่วมทำงานบนแล็ปท็อปในห้องคอมพิวเตอร์" },
        ],
      },
    },
  },
  "sun-sola": {
    screens: {
      note: "ข้อมูลร้านค้า รีวิว และราคาในภาพเป็นข้อมูลตัวอย่าง",
      slides: [
        { caption: "หน้าแรก", alt: "หน้าแรกของ SUN SOLA มีแบนเนอร์แผงโซลาร์ ข้อความแนะนำ และปุ่ม Go to shop" },
        { caption: "เข้าสู่ระบบ", alt: "หน้าต่าง Login มีช่องอีเมลและรหัสผ่าน ข้างโลโก้ SUN SOLA" },
        { caption: "ร้านค้าทั้งหมด", alt: "หน้ารวมร้านค้า แสดงร้านโซลาร์ที่แนะนำเป็นตาราง พร้อมคะแนนของแต่ละร้าน" },
        { caption: "หน้าร้านค้า", alt: "หน้าร้านค้า มีโลโก้ร้าน คะแนน 4.6 จาก 5 รีวิวล่าสุดพร้อมรูป และแกลเลอรีภาพ" },
        { caption: "รายละเอียดร้านและสินค้า", alt: "รายละเอียดร้าน ข้อมูลติดต่อ และรายการสินค้าพร้อมสเปกและราคา" },
        { caption: "รีวิว", alt: "หน้ารีวิว มีสรุปคะแนนดาว ตัวกรองตามดาว และรีวิวพร้อมรูป" },
      ],
    },
    thumbnailAlt: "เขียนโค้ดบนแล็ปท็อปในงาน SIT Hackathon 2025",
    photoSets: {
      event: {
        note: "ช่วงพัฒนา SUN SOLA ระหว่าง hackathon",
        images: [
          { alt: "เขียนโค้ดบนแล็ปท็อปในงาน SIT Hackathon 2025" },
          { alt: "ชูสองนิ้วหน้าแล็ปท็อปที่รัน back end โดยมีหน้าร้านค้าของ SUN SOLA บนจอ" },
          { alt: "ทำงานหน้าคอมพิวเตอร์ในห้องแข่ง hackathon" },
          { alt: "ผู้เข้าร่วม 2 คนคุยงานกันหน้าแล็ปท็อป" },
        ],
      },
    },
    summary: "marketplace ที่ให้คนเรียนรู้เรื่องพลังงานแสงอาทิตย์ และค้นหา เปรียบเทียบ และรีวิวร้านติดตั้งได้",
    sections: {
      context: { body: "capstone ปี 1 ทีม 3 คน: hackathon 4 วัน แล้วมีเวลาอีก 7 วันในการพัฒนาต่อ" },
      problem: {
        body: "คนที่สนใจโซลาร์เซลล์หาข้อมูลที่เข้าใจง่ายและร้านติดตั้งที่ไว้ใจได้ยาก ส่วนร้านติดตั้งก็ต้องการช่องทางเข้าถึงลูกค้าที่ง่ายขึ้น",
      },
      solution: {
        items: [
          "สมัครสมาชิกแยกระหว่างลูกค้าและผู้ขาย",
          "ผู้ขายสร้างและจัดการร้านและสินค้าของตัวเอง",
          "บทความความรู้เรื่องพลังงานแสงอาทิตย์สำหรับลูกค้า",
          "ลูกค้ารีวิวร้านได้",
        ],
      },
      "how-it-works": {
        body: "React + Tailwind front end → REST API → Node / Express back end → MySQL ข้อมูลเชื่อมกันระหว่างผู้ขาย ลูกค้า ร้าน สินค้า รีวิว และรูปภาพ",
      },
      contribution: {
        items: [
          "เปลี่ยน design จาก Figma เป็นหน้าเว็บด้วย React + Tailwind",
          "เชื่อมหน้าเว็บเข้ากับ REST API",
          "ทดสอบการสร้าง อ่าน แก้ไข และลบข้อมูล และแก้ปัญหาการเชื่อม front-end กับ back-end",
          "แก้ logic ฝั่ง back-end เมื่อการเชื่อมระบบติดขัด",
        ],
      },
      outcomes: {
        items: [
          "ตอน demo ใน hackathon database ยังไม่พร้อม เราจึงใช้ mock data แทนการนำเสนอว่าฟีเจอร์ที่ยังไม่เสร็จใช้ได้แล้ว",
          "พอถึงวันส่งงานจริง การสร้าง อ่าน แก้ไข และลบข้อมูลทำงานกับ database ได้ครบ",
        ],
      },
      learnings: {
        body: "product ที่ใช้งานได้จริงขึ้นอยู่กับ UI, API, โครงสร้างข้อมูล และ back-end ไปพร้อมกัน ไม่ใช่แค่หน้าจอ",
      },
    },
  },
  "suan-thonburi-rom-park-safety": {
    thumbnailAlt: "3D model ของ Emergency Alarm Box ระบุส่วนไซเรน ตัวส่งสัญญาณ กล้อง หน้าต่างกันน้ำ และปุ่มกด",
    deck: {
      note: "สไลด์นำเสนอในชั้นเรียนของทีม ซ่อนชื่อและรหัสนักศึกษาบนหน้าปกไว้",
      slideTitles: [
        "ปก: Group 8 · Design Thinking · SDG 11: Sustainable Cities and Communities",
        "วิดีโอ (2:00): ผู้ใช้สวนเจออะไรบ้าง",
        "ผู้ใช้เจอปัญหาอะไร?",
        "Problem statements: ของหาย และทางเดินมืดไม่ปลอดภัยตอนกลางคืน",
        "กระบวนการ Design Thinking: Empathize, Define, Ideate, Prototype, Test",
        "เราจะแก้ปัญหานี้ได้อย่างไร?",
        "3 prototype solutions",
        "เว็บไซต์ Suan Thon Guard: features และประโยชน์",
        "เว็บไซต์ Suan Thon Guard: technology",
        "Guardian Robot: features และประโยชน์",
        "Guardian Robot: technology",
        "Emergency Alarm Box: features ประโยชน์ ข้อจำกัด และการใช้งาน",
        "Emergency Alarm Box: technology",
        "Emergency Alarm Box: 3D model",
        "3D model และแอปสำหรับเจ้าหน้าที่ รปภ.",
        "หน้าจอแอปสำหรับเจ้าหน้าที่ รปภ.",
        "แอปสำหรับเจ้าหน้าที่: บันทึกเหตุและประวัติ",
        "สมมติฐาน",
        "ผลทดสอบ: Alarm Box 4.53/5, Guardian Robot 4.00/5, เว็บไซต์ 3.63/5",
        "ภาพรวมการวิเคราะห์",
        "วิเคราะห์รายด้าน (1)",
        "วิเคราะห์รายด้าน (2)",
        "สรุป",
        "Thank you"
      ],
    },
    summary: "ใช้ Design Thinking ช่วยให้คนรู้สึกปลอดภัยขึ้นเมื่อมาสวนสาธารณะใกล้ KMUTT ตอนกลางคืน",
    statusNote: "เป็นโปรเจกต์ในวิชาปี 1 คะแนนมาจาก feedback ของการทดสอบกับผู้ใช้ ไม่ใช่ระบบความปลอดภัยที่ติดตั้งใช้งานจริง",
    sections: {
      problem: {
        body: "จากการลงพื้นที่และสัมภาษณ์ พบความกังวลเรื่องความปลอดภัยหลังมืด: ไฟสลัว ทางเดินเปลี่ยว การลักขโมย และ รปภ. ไม่พอสำหรับสวนขนาดใหญ่ เราจึงตั้งคำถามว่า จะช่วยให้คนในสวนขอความช่วยเหลือได้เร็วได้อย่างไร ในเมื่อ รปภ. ดูแลไม่ทั่วถึง",
      },
      solution: {
        items: [
          "Emergency Alarm Box ปุ่มที่ส่งสัญญาณและตำแหน่งให้ รปภ.: 4.53 / 5",
          "Guardian Robot หุ่นยนต์ลาดตระเวนพร้อมกล้องและ sensor: 4.00 / 5 ผู้ใช้กังวลเรื่องต้นทุน การดูแล และความเป็นส่วนตัว",
          "Suan Thon Guard เว็บสำหรับอาสาสมัครดูแลความปลอดภัย: 3.63 / 5 และ 73.68% ไม่สนใจเป็นอาสาสมัคร",
        ],
      },
      contribution: {
        items: [
          "ลงพื้นที่สัมภาษณ์และสังเกต",
          "ทำ persona, user journey และ problem statement",
          "สร้างและนำเสนอ prototype",
          "เก็บและวิเคราะห์ feedback จากการทดสอบกับผู้ใช้",
        ],
      },
      learnings: {
        body: "โปรเจกต์ Design Thinking ครั้งแรกที่ได้ลงมือจริง ได้เรียนรู้การแยกสมมติฐานออกจากหลักฐาน และใช้ prototype เพื่อเรียนรู้ ไม่ใช่เพื่อทำให้เสร็จ ไอเดียที่ดีที่สุดคือไอเดียที่เรียบง่ายที่สุด ไม่ใช่ไอเดียที่ล้ำที่สุด",
      },
    },
  },
  "brownie-business": {
    summary: "โจทย์ในวิชาสองสัปดาห์: เริ่มธุรกิจจากเงิน 120 บาท ทีมเรารับบราวนี่มาขายต่อ และทำรายได้มากที่สุดในห้อง",
    achievement: "รายได้สูงสุดในห้อง",
    statLabels: ["กล่องที่ขายได้ใน 12 วัน", "บาท ยอดขาย", "บาท กำไร", "รายได้ในห้อง"],
    thumbnailAlt: "ทีมถ่ายเซลฟี่ในวันขายของ มีคนหนึ่งถือกล่องกระดาษรับเงิน",
    photoSets: {
      selling: {
        note: "บราวนี่ที่เราขาย และงานเปิดหมวกที่ช่วยเพิ่มรายได้",
        images: [
          { alt: "ทีมถ่ายเซลฟี่ในวันขายของ มีคนหนึ่งถือกล่องกระดาษรับเงิน" },
          { alt: "บราวนี่ช็อกโกแลตอัลมอนด์ 2 ชิ้นในซอง ด้านหลังเป็นกล่องสินค้า" },
          { alt: "งานเปิดหมวก: ผู้แสดงถือไมค์หน้าเวทีกลางแจ้ง มีกล่องรับเงินวางบนเก้าอี้ 2 ใบ" },
        ],
      },
    },
    deck: {
      note: "สไลด์นำเสนอในชั้นเรียนของทีม ไม่ได้ใส่สไลด์ที่มีชื่อ รหัสนักศึกษา และใบปะหน้าพัสดุ",
      slideTitles: [
        "Timeline: เลือกสินค้า คำนวณต้นทุน เปิดรับออเดอร์ หาทุนสำรอง กระจายสินค้า",
        "สินค้า: บราวนี่",
        "ราคา ต้นทุน และกำไรต่อชิ้น",
        "Value: ขนมช็อกโกแลตอัลมอนด์ราคาเป็นมิตร",
        "ลูกค้า: ทุกคนที่ชอบของหวาน",
        "Strategy 1: เปิด pre-order ทางโซเชียลมีเดียเพื่อดูความต้องการ",
        "Strategy 2–3: โพสต์ช่วงที่คนออนไลน์ และขายตรง",
        "Strategy 4: ตั้งราคาถูกที่ซื้อได้ง่าย",
        "Strategy 5: ฝากลูกค้าบอกต่อ",
        "ออเดอร์ 29 ส.ค. – 11 ก.ย.: 118 กล่องใน 12 วัน",
        "ยอดขาย 14,160 บาท · ต้นทุน 7,080 · กำไร 7,080",
        "รายได้ทั้งหมด รวมงานเปิดหมวก",
      ],
    },
    sections: {
      context: { body: "โจทย์วิชา Introduction to Business: เริ่มธุรกิจจริงจากเงิน 120 บาท และทำต่อเนื่องสองสัปดาห์ ทีมเรา 6 คนรับบราวนี่จากโรงงานมาขายต่อ" },
      approach: {
        items: [
          "เปิด pre-order ทางโซเชียลมีเดียเพื่อดูความต้องการก่อนสั่งของ",
          "โพสต์ในช่วงเวลาที่คนออนไลน์มากที่สุด",
          "ตั้งราคาถูก: ชิ้นละ 10 บาท กล่อง 12 ชิ้น 120 บาท (ต้นทุนครึ่งหนึ่ง)",
          "ขายทั้งออนไลน์และขายตรง มีจุดนัดรับและจัดส่ง",
          "ฝากลูกค้าที่ซื้อแล้วช่วยบอกต่อ",
        ],
      },
      contribution: {
        items: [
          "ขายทั้งออนไลน์และขายตรง",
          "เป็นพิธีกรในงานเปิดหมวกของทีม ซึ่งเพิ่มรายได้อีก 1,757.95 บาท",
        ],
      },
      outcomes: {
        items: [
          "ขายได้ 118 กล่องใน 12 วัน (29 สิงหาคม – 11 กันยายน 2024)",
          "ยอดขาย 14,160 บาท กำไร 7,080 บาท รวมงานเปิดหมวกเป็น 8,957.95 บาท",
          "รายได้สูงสุดในห้อง",
        ],
      },
      learnings: {
        items: [
          "ลูกค้าบางคนบอกว่าหวานไป รสชาติจึงสำคัญต่อการกลับมาซื้อซ้ำ",
          "จัดโปรโมชั่น เช่น ลดราคาหรือแถมเมื่อซื้อเยอะ",
          "เปิดเพจทางการ และขอให้ลูกค้ารีวิวและแท็กร้าน",
          "ฝากขายตามร้านโดยแบ่งกำไร เพื่อเข้าถึงลูกค้าใหม่",
        ],
      },
    },
  },
};

export const skillsSectionTh = {
  intro:
    "เลือก role เพื่อกรอง toolkit แล้วกดที่ skill เพื่อดูความหมายและโปรเจกต์ที่ได้นำไปใช้",
  allBlurb:
    "ทุกอย่างใน toolkit ทั้งด้าน business, data, product และ systems โดยแต่ละ skill แสดงเพียงครั้งเดียว",
  appliedLegend: "ใช้จริงในโปรเจกต์",
  emptyPanel: "เลือก skill เพื่อดูความหมายและโปรเจกต์ที่ได้นำไปใช้",
  noProjects: "ตัวอย่างโปรเจกต์จะตามมาเร็วๆ นี้",
};

export const roleBlurbsTh: Record<RoleId, string> = {
  ba: "ทำความเข้าใจความต้องการทางธุรกิจ แล้วแปลงเป็น requirements และกระบวนการที่ชัดเจน",
  da: "เปลี่ยน data และผลการ research ให้เป็น insight ที่ช่วยในการตัดสินใจ",
  product:
    "กำหนดว่าจะสร้างอะไร ให้ใคร และเพราะอะไร ตั้งแต่ discovery จนถึง validation",
  sa: "แปลง requirements ให้เป็นระบบ ข้อมูล และ workflow ที่มีโครงสร้าง",
};

export const skillDescriptionsTh: Record<string, string> = {
  "product-development":
    "พาไอเดียของ product จากปัญหาและ concept ไปสู่สิ่งที่ผู้ใช้ทดลองใช้ได้",
  "requirement-definition":
    "แปลงความต้องการของผู้ใช้และธุรกิจให้เป็น requirements และ workflow ที่มีโครงสร้าง",
  "product-strategy":
    "กำหนดทิศทางของ product จากปัญหาของผู้ใช้ เป้าหมายทางธุรกิจ และข้อจำกัดต่างๆ",
  prioritization:
    "จัดลำดับปัญหาและ feature ตาม value และ effort เพื่อตัดสินใจว่าอะไรควรทำก่อน",
  "business-model-exploration":
    "สำรวจว่า product สร้าง ส่งมอบ และได้รับ value อย่างไรสำหรับ stakeholder แต่ละกลุ่ม",
  "financial-planning-roi":
    "ประเมินต้นทุน ผลตอบแทน และความเป็นไปได้ เพื่อช่วยในการตัดสินใจทางธุรกิจ",
  "stakeholder-alignment":
    "ทำให้ผู้ใช้ partner และทีมเข้าใจเป้าหมายและ requirements ตรงกัน",
  "business-process-analysis":
    "ศึกษาว่างานไหลอย่างไรในปัจจุบัน เพื่อหาช่องว่าง จุดติดขัด และโอกาสในการปรับปรุง",
  "workflow-mapping": "แสดงขั้นตอนการทำงานทีละ step ระหว่างผู้ใช้ ระบบ และทีม",
  "problem-analysis": "แยกปัญหาออกเป็นส่วนๆ จนเจอ root cause ก่อนจะคิดหาทางแก้",
  "product-validation": "ทดสอบว่าไอเดียของ product แก้ปัญหาจริงหรือไม่ ก่อนลงทุนเพิ่ม",
  "data-analysis": "สำรวจและสรุปข้อมูลเพื่อตอบคำถามทางธุรกิจ",
  "data-interpretation": "อธิบายว่าผลลัพธ์หมายความว่าอะไร และควรทำอะไรต่อ",
  "kpi-analysis": "กำหนดและติดตาม metrics ที่บอกว่าเป้าหมายบรรลุหรือไม่",
  "research-synthesis":
    "เปลี่ยนผลการสัมภาษณ์และบันทึก research ให้เป็น pattern และ insight ที่ชัดเจน",
  "financial-modeling":
    "สร้างโมเดลใน spreadsheet เพื่อคาดการณ์ต้นทุน scenario ของรายได้ และความเป็นไปได้",
  "system-analysis":
    "ศึกษาว่าระบบควรทำงานอย่างไรให้ตรงกับ requirements ของผู้ใช้และธุรกิจ",
  "database-concepts":
    "เข้าใจว่าข้อมูลถูกจัดโครงสร้าง จัดเก็บ และเชื่อมโยงกันอย่างไรใน database",
  erd: "ออกแบบ entity และความสัมพันธ์ระหว่างกัน ก่อนสร้าง database",
  "api-concepts":
    "เข้าใจว่าระบบต่างๆ แลกเปลี่ยนข้อมูลกันผ่าน request และ response อย่างไร",
  "data-flow": "แสดงว่าข้อมูลเคลื่อนที่อย่างไรระหว่างผู้ใช้ กระบวนการ และแหล่งเก็บข้อมูล",
  "system-workflow": "กำหนดขั้นตอนและสถานะที่ระบบต้องผ่านเพื่อทำงานหนึ่งให้เสร็จ",
  sdlc: "เข้าใจขั้นตอนการสร้าง software ตั้งแต่ requirements จนถึงการ release",
  testing: "ตรวจสอบว่า product ทำงานตรงตามที่ requirements กำหนด",
  "technical-documentation":
    "เขียน specification และบันทึกของระบบที่ชัดเจน ให้ทีมนำไปพัฒนาต่อได้",
  "user-research": "เรียนรู้ความต้องการ พฤติกรรม และ pain point ของผู้ใช้",
  "user-interviews": "พูดคุยกับผู้ใช้โดยตรงเพื่อเข้าใจประสบการณ์และปัญหาของพวกเขา",
  "customer-journey-mapping":
    "แสดงทุกขั้นตอนที่ลูกค้าต้องผ่าน รวมถึง pain point ระหว่างทาง",
  "problem-discovery": "ยืนยันว่าปัญหาไหนคุ้มค่าที่จะแก้ ก่อนเริ่มออกแบบ solution",
  wireframing: "ร่างโครงสร้างและ layout ของหน้า ก่อนทำ visual design",
  prototyping: "สร้าง product เวอร์ชันที่กดได้หรือเวอร์ชันคร่าวๆ เพื่อสำรวจและทดสอบไอเดีย",
  "project-planning": "จัดการ scope งาน และ timeline เพื่อให้ทีมส่งมอบงานได้",
  documentation: "บันทึก requirements การตัดสินใจ และกระบวนการ ให้คนอื่นทำตามได้",
  agile: "ทำงานเป็นรอบสั้นๆ แบบ iterative พร้อมรับ feedback อย่างสม่ำเสมอ",
  "team-collaboration":
    "ทำงานร่วมกันระหว่างฝั่ง business และ development เพื่อเป้าหมายเดียวกัน",
  communication: "อธิบายไอเดียและ requirements ให้ผู้ฟังแต่ละกลุ่มเข้าใจได้ชัดเจน",
  presentation: "นำเสนอไอเดียและสิ่งที่ค้นพบเป็นเรื่องราวที่ชัดเจนและมีโครงสร้าง",
  figma: "เครื่องมือออกแบบสำหรับทำ wireframe, prototype และ interface layout",
  "draw-io": "เครื่องมือวาด diagram สำหรับ workflow, data flow และ ERD",
  excel: "เครื่องมือ spreadsheet สำหรับวิเคราะห์ข้อมูล คำนวณ และสร้างโมเดล",
  "power-bi":
    "เครื่องมือ business intelligence สำหรับทำ dashboard และ data visualisation",
  sql: "ภาษา query สำหรับดึงและจัดระเบียบข้อมูลใน relational database",
  postman: "เครื่องมือสำหรับส่งและตรวจสอบ API request",
  javascript: "ภาษาโปรแกรมของเว็บ",
  react: "JavaScript library สำหรับสร้าง user interface",
};

export const pagesTh = {
  workIntro:
    "โปรเจกต์ด้าน startup, internship และ hackathon ที่ครอบคลุมทั้ง business, product และ technology",
  workDescription:
    "โปรเจกต์ของ Thanchicha Hempichit ทั้งงาน startup, internship และ hackathon ด้าน business, product และ technology",
  inProgressText:
    "กำลังเตรียมรายละเอียดเพิ่มเติมของโปรเจกต์นี้ ตอนนี้แสดงเฉพาะข้อมูลที่ยืนยันแล้วเท่านั้น",
  notFoundText: "ไม่พบหน้าที่คุณกำลังหา หรือหน้านี้อาจถูกย้ายไปแล้ว",
  siteDescription:
    "Portfolio ของ Thanchicha Hempichit นักศึกษา Digital Service Innovation ที่ KMUTT ผู้เชื่อม business, people, data และ technology เข้าด้วยกัน",
  aboutDescription:
    "เกี่ยวกับ Thanchicha Hempichit นักศึกษา Digital Service Innovation ที่ KMUTT",
  opensInNewTab: "(เปิดในแท็บใหม่)",
  aboutIntro:
    "ฉันทำงานตรงจุดที่ business, ผู้ใช้, data และ technology มาบรรจบกัน ชอบเปลี่ยนปัญหาที่ซับซ้อนให้เป็นทิศทาง product ที่ชัดเจน ช่วยให้ทุกคนเห็นตรงกันในการตัดสินใจที่ทำได้จริง และพาทีมจากไอเดียไปสู่ solution ที่สร้างคุณค่าที่วัดผลได้",
};
