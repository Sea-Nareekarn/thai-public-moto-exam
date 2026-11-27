// มาตรฐานป้ายจราจรและเครื่องหมายบนพื้นทางของไทย (SVG คมชัดสำหรับข้อสอบ)
window.TRAFFIC_SIGNS_SVG = {
  // ป้ายบังคับ: หยุด (แปดเหลี่ยมพื้นแดง)
  stop: `
    <svg viewBox="0 0 120 120" class="sign-svg" aria-label="ป้ายหยุด">
      <polygon points="36,8 84,8 112,36 112,84 84,112 36,112 8,84 8,36" fill="#D32F2F" stroke="#FFFFFF" stroke-width="4"/>
      <polygon points="38,13 82,13 107,38 107,82 82,107 38,107 13,82 13,38" fill="none" stroke="#FFFFFF" stroke-width="2.5"/>
      <text x="60" y="70" text-anchor="middle" fill="#FFFFFF" font-size="30" font-weight="800" font-family="sans-serif">หยุด</text>
    </svg>`,

  // ป้ายบังคับ: ให้ทาง (สามเหลี่ยมหัวคว่ำ ขอบแดงพื้นขาว)
  yield: `
    <svg viewBox="0 0 120 120" class="sign-svg" aria-label="ป้ายให้ทาง">
      <polygon points="10,18 110,18 60,108" fill="#FFFFFF" stroke="#D32F2F" stroke-width="11" stroke-linejoin="round"/>
      <text x="60" y="54" text-anchor="middle" fill="#D32F2F" font-size="18" font-weight="800" font-family="sans-serif">ให้ทาง</text>
    </svg>`,

  // ป้ายบังคับ: ห้ามเข้า (วงกลมแดงขีดขาวแนวนอน)
  no_entry: `
    <svg viewBox="0 0 120 120" class="sign-svg" aria-label="ป้ายห้ามเข้า">
      <circle cx="60" cy="60" r="52" fill="#D32F2F" stroke="#B71C1C" stroke-width="2"/>
      <rect x="20" y="50" width="80" height="20" rx="3" fill="#FFFFFF"/>
    </svg>`,

  // ป้ายบังคับ: ห้ามเลี้ยวขวา
  no_right_turn: `
    <svg viewBox="0 0 120 120" class="sign-svg" aria-label="ป้ายห้ามเลี้ยวขวา">
      <circle cx="60" cy="60" r="50" fill="#FFFFFF" stroke="#D32F2F" stroke-width="11"/>
      <path d="M46,88 L46,52 Q46,40 58,40 L76,40" fill="none" stroke="#111827" stroke-width="9" stroke-linecap="round"/>
      <polygon points="73,28 92,40 73,52" fill="#111827"/>
      <line x1="25" y1="25" x2="95" y2="95" stroke="#D32F2F" stroke-width="10"/>
    </svg>`,

  // ป้ายบังคับ: ห้ามกลับรถ
  no_u_turn: `
    <svg viewBox="0 0 120 120" class="sign-svg" aria-label="ป้ายห้ามกลับรถ">
      <circle cx="60" cy="60" r="50" fill="#FFFFFF" stroke="#D32F2F" stroke-width="11"/>
      <path d="M74,86 L74,48 A16,16 0 0 0 42,48 L42,64" fill="none" stroke="#111827" stroke-width="9" stroke-linecap="round"/>
      <polygon points="31,61 42,79 53,61" fill="#111827"/>
      <line x1="25" y1="25" x2="95" y2="95" stroke="#D32F2F" stroke-width="10"/>
    </svg>`,

  // ป้ายบังคับ: ห้ามแซง
  no_overtaking: `
    <svg viewBox="0 0 120 120" class="sign-svg" aria-label="ป้ายห้ามแซง">
      <circle cx="60" cy="60" r="50" fill="#FFFFFF" stroke="#D32F2F" stroke-width="11"/>
      <!-- รถซ้าย (สีแดง) -->
      <rect x="26" y="54" width="26" height="18" rx="4" fill="#D32F2F"/>
      <rect x="30" y="45" width="18" height="11" rx="3" fill="#D32F2F"/>
      <circle cx="32" cy="74" r="4" fill="#111827"/>
      <circle cx="46" cy="74" r="4" fill="#111827"/>
      <!-- รถขวา (สีดำ) -->
      <rect x="66" y="54" width="26" height="18" rx="4" fill="#111827"/>
      <rect x="70" y="45" width="18" height="11" rx="3" fill="#111827"/>
      <circle cx="72" cy="74" r="4" fill="#111827"/>
      <circle cx="86" cy="74" r="4" fill="#111827"/>
      <line x1="25" y1="25" x2="95" y2="95" stroke="#D32F2F" stroke-width="9"/>
    </svg>`,

  // ป้ายบังคับ: ห้ามจอดรถ (วงกลมพื้นน้ำเงิน ขอบแดง ขีดแดง 1 เส้น)
  no_parking: `
    <svg viewBox="0 0 120 120" class="sign-svg" aria-label="ป้ายห้ามจอดรถ">
      <circle cx="60" cy="60" r="50" fill="#1565C0" stroke="#D32F2F" stroke-width="11"/>
      <line x1="25" y1="25" x2="95" y2="95" stroke="#D32F2F" stroke-width="11"/>
    </svg>`,

  // ป้ายบังคับ: ห้ามหยุดรถ (วงกลมพื้นน้ำเงิน ขอบแดง กากบาทแดง)
  no_stopping: `
    <svg viewBox="0 0 120 120" class="sign-svg" aria-label="ป้ายห้ามหยุดรถ">
      <circle cx="60" cy="60" r="50" fill="#1565C0" stroke="#D32F2F" stroke-width="11"/>
      <line x1="25" y1="25" x2="95" y2="95" stroke="#D32F2F" stroke-width="11"/>
      <line x1="95" y1="25" x2="25" y2="95" stroke="#D32F2F" stroke-width="11"/>
    </svg>`,

  // ป้ายบังคับ: ให้เดินรถทางเดียวไปข้างหน้า
  one_way_ahead: `
    <svg viewBox="0 0 120 120" class="sign-svg" aria-label="ป้ายให้เดินรถทางเดียวไปข้างหน้า">
      <circle cx="60" cy="60" r="52" fill="#1565C0" stroke="#FFFFFF" stroke-width="3"/>
      <line x1="60" y1="90" x2="60" y2="38" stroke="#FFFFFF" stroke-width="12" stroke-linecap="round"/>
      <polygon points="38,46 60,20 82,46" fill="#FFFFFF"/>
    </svg>`,

  // ป้ายบังคับ: วงเวียน
  roundabout: `
    <svg viewBox="0 0 120 120" class="sign-svg" aria-label="ป้ายวงเวียน">
      <circle cx="60" cy="60" r="52" fill="#1565C0" stroke="#FFFFFF" stroke-width="3"/>
      <path d="M60,26 A34,34 0 0 1 88,45" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round"/>
      <polygon points="88,33 94,50 77,46" fill="#FFFFFF"/>
      <path d="M89,68 A34,34 0 0 1 52,93" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round"/>
      <polygon points="60,99 44,91 56,81" fill="#FFFFFF"/>
      <path d="M32,76 A34,34 0 0 1 46,30" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round"/>
      <polygon points="36,27 53,24 47,40" fill="#FFFFFF"/>
    </svg>`,

  // ป้ายบังคับ: ห้ามรถจักรยานยนต์
  no_motorcycle: `
    <svg viewBox="0 0 120 120" class="sign-svg" aria-label="ป้ายห้ามรถจักรยานยนต์">
      <circle cx="60" cy="60" r="50" fill="#FFFFFF" stroke="#D32F2F" stroke-width="11"/>
      <circle cx="38" cy="76" r="11" fill="none" stroke="#111827" stroke-width="4.5"/>
      <circle cx="82" cy="76" r="11" fill="none" stroke="#111827" stroke-width="4.5"/>
      <path d="M38,76 L54,54 L72,54 L82,76 M54,54 L48,44 L60,44" fill="none" stroke="#111827" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="25" y1="25" x2="95" y2="95" stroke="#D32F2F" stroke-width="9"/>
    </svg>`,

  // ป้ายเตือน (มาตรฐานไทย: สี่เหลี่ยมข้าวหลามตัดพื้นเหลือง ขอบดำ): ทางโค้งขวา
  warn_curve_right: `
    <svg viewBox="0 0 120 120" class="sign-svg" aria-label="ป้ายเตือนทางโค้งขวา">
      <rect x="22" y="22" width="76" height="76" rx="6" transform="rotate(45 60 60)" fill="#FFC107" stroke="#111827" stroke-width="5"/>
      <path d="M52,88 L52,58 Q52,44 66,44 L74,44" fill="none" stroke="#111827" stroke-width="9" stroke-linecap="round"/>
      <polygon points="70,33 88,44 70,55" fill="#111827"/>
    </svg>`,

  // ป้ายเตือน: ทางแคบทั้งสองด้าน
  warn_narrow_road: `
    <svg viewBox="0 0 120 120" class="sign-svg" aria-label="ป้ายเตือนทางแคบทั้งสองด้าน">
      <rect x="22" y="22" width="76" height="76" rx="6" transform="rotate(45 60 60)" fill="#FFC107" stroke="#111827" stroke-width="5"/>
      <path d="M40,86 L40,62 L49,50 L49,32" fill="none" stroke="#111827" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M80,86 L80,62 L71,50 L71,32" fill="none" stroke="#111827" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,

  // ป้ายเตือน: ถนนลื่น
  warn_slippery: `
    <svg viewBox="0 0 120 120" class="sign-svg" aria-label="ป้ายเตือนถนนลื่น">
      <rect x="22" y="22" width="76" height="76" rx="6" transform="rotate(45 60 60)" fill="#FFC107" stroke="#111827" stroke-width="5"/>
      <rect x="44" y="38" width="32" height="16" rx="4" fill="#111827"/>
      <rect x="49" y="31" width="22" height="9" rx="3" fill="#111827"/>
      <path d="M47,58 Q36,68 48,76 Q58,83 45,91" fill="none" stroke="#111827" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M73,58 Q62,68 74,76 Q84,83 71,91" fill="none" stroke="#111827" stroke-width="4.5" stroke-linecap="round"/>
    </svg>`,

  // ป้ายเตือน: ระวังคนข้ามถนน
  warn_pedestrian: `
    <svg viewBox="0 0 120 120" class="sign-svg" aria-label="ป้ายเตือนระวังคนข้ามถนน">
      <rect x="22" y="22" width="76" height="76" rx="6" transform="rotate(45 60 60)" fill="#FFC107" stroke="#111827" stroke-width="5"/>
      <circle cx="60" cy="36" r="7" fill="#111827"/>
      <path d="M60,44 L60,64 M47,53 L60,49 L73,57 M60,64 L49,84 M60,64 L71,84" fill="none" stroke="#111827" stroke-width="5.5" stroke-linecap="round"/>
    </svg>`,

  // ป้ายเตือน: ทางร่วมทางแยก (+)
  warn_crossroad: `
    <svg viewBox="0 0 120 120" class="sign-svg" aria-label="ป้ายเตือนทางแยก">
      <rect x="22" y="22" width="76" height="76" rx="6" transform="rotate(45 60 60)" fill="#FFC107" stroke="#111827" stroke-width="5"/>
      <line x1="60" y1="30" x2="60" y2="90" stroke="#111827" stroke-width="11"/>
      <line x1="30" y1="60" x2="90" y2="60" stroke="#111827" stroke-width="11"/>
    </svg>`,

  // ป้ายเตือน: ทางรถไฟไม่มีเครื่องกั้น (รูปหัวรถจักร/กากบาท)
  warn_railway: `
    <svg viewBox="0 0 120 120" class="sign-svg" aria-label="ป้ายเตือนทางรถไฟ">
      <rect x="22" y="22" width="76" height="76" rx="6" transform="rotate(45 60 60)" fill="#FFC107" stroke="#111827" stroke-width="5"/>
      <line x1="60" y1="28" x2="60" y2="92" stroke="#111827" stroke-width="7"/>
      <line x1="46" y1="38" x2="74" y2="38" stroke="#111827" stroke-width="5"/>
      <line x1="46" y1="50" x2="74" y2="50" stroke="#111827" stroke-width="5"/>
      <line x1="46" y1="62" x2="74" y2="62" stroke="#111827" stroke-width="5"/>
      <line x1="46" y1="74" x2="74" y2="74" stroke="#111827" stroke-width="5"/>
      <line x1="46" y1="86" x2="74" y2="86" stroke="#111827" stroke-width="5"/>
    </svg>`,

  // เครื่องหมายพื้นทาง: เส้นทึบคู่สีเหลือง
  road_double_yellow: `
    <svg viewBox="0 0 180 110" class="sign-svg sign-wide" aria-label="เส้นทึบคู่สีเหลือง">
      <rect x="5" y="5" width="170" height="100" rx="8" fill="#374151"/>
      <line x1="84" y1="10" x2="84" y2="100" stroke="#FACC15" stroke-width="6"/>
      <line x1="96" y1="10" x2="96" y2="100" stroke="#FACC15" stroke-width="6"/>
      <path d="M45,82 L45,35" stroke="#FFFFFF" stroke-width="4" stroke-dasharray="6,6" opacity="0.5"/>
      <path d="M135,28 L135,75" stroke="#FFFFFF" stroke-width="4" stroke-dasharray="6,6" opacity="0.5"/>
    </svg>`,

  // เครื่องหมายพื้นทาง: เส้นทแยงมุมสีเหลือง (ลายรังผึ้ง / Box Junction)
  road_yellow_box: `
    <svg viewBox="0 0 180 110" class="sign-svg sign-wide" aria-label="เส้นทแยงมุมสีเหลืองห้ามหยุดรถ">
      <rect x="5" y="5" width="170" height="100" rx="8" fill="#374151"/>
      <rect x="35" y="18" width="110" height="74" fill="none" stroke="#FACC15" stroke-width="4"/>
      <line x1="35" y1="18" x2="145" y2="92" stroke="#FACC15" stroke-width="3.5"/>
      <line x1="145" y1="18" x2="35" y2="92" stroke="#FACC15" stroke-width="3.5"/>
      <line x1="35" y1="55" x2="90" y2="18" stroke="#FACC15" stroke-width="3"/>
      <line x1="90" y1="92" x2="145" y2="55" stroke="#FACC15" stroke-width="3"/>
      <line x1="35" y1="55" x2="90" y2="92" stroke="#FACC15" stroke-width="3"/>
      <line x1="90" y1="18" x2="145" y2="55" stroke="#FACC15" stroke-width="3"/>
    </svg>`,

  // เครื่องหมายพื้นทาง: ขอบทางขาว-แดง
  road_curb_red_white: `
    <svg viewBox="0 0 180 110" class="sign-svg sign-wide" aria-label="ขอบทางขาวสลับแดง">
      <rect x="5" y="5" width="170" height="70" rx="6" fill="#4B5563"/>
      <rect x="5" y="75" width="28" height="24" fill="#DC2626"/>
      <rect x="33" y="75" width="28" height="24" fill="#FFFFFF"/>
      <rect x="61" y="75" width="28" height="24" fill="#DC2626"/>
      <rect x="89" y="75" width="28" height="24" fill="#FFFFFF"/>
      <rect x="117" y="75" width="28" height="24" fill="#DC2626"/>
      <rect x="145" y="75" width="30" height="24" fill="#FFFFFF"/>
      <rect x="5" y="75" width="170" height="24" fill="none" stroke="#1F2937" stroke-width="2"/>
    </svg>`,

  // เครื่องหมายพื้นทาง: ขอบทางขาว-เหลือง
  road_curb_yellow_white: `
    <svg viewBox="0 0 180 110" class="sign-svg sign-wide" aria-label="ขอบทางขาวสลับเหลือง">
      <rect x="5" y="5" width="170" height="70" rx="6" fill="#4B5563"/>
      <rect x="5" y="75" width="28" height="24" fill="#FACC15"/>
      <rect x="33" y="75" width="28" height="24" fill="#FFFFFF"/>
      <rect x="61" y="75" width="28" height="24" fill="#FACC15"/>
      <rect x="89" y="75" width="28" height="24" fill="#FFFFFF"/>
      <rect x="117" y="75" width="28" height="24" fill="#FACC15"/>
      <rect x="145" y="75" width="30" height="24" fill="#FFFFFF"/>
      <rect x="5" y="75" width="170" height="24" fill="none" stroke="#1F2937" stroke-width="2"/>
    </svg>`
};
