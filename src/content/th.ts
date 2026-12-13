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
        body: "ผ่านการอบรม Innovator Journey 5 วัน เรียนรู้ framework STEAM4INNOVATOR โดย NIA (สำนักงานนวัตกรรมแห่งชาติ) เพื่อเตรียมพร้อมก่อนไปทำงานกับผู้ประกอบการที่ Pakarang Supply",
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
    sections: {
      outcomes: { items: ["Top 10 จาก 113 ทีม ในงาน AXTRA MILE Hackathon"] },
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
};
