// Data Senjata Meta Pixel Gun 3D & Preset Loadout
const WEAPON_META = [
  {
    id: 1,
    slot: "primary",
    slotLabel: "Primary",
    name: "Ultimatum",
    tier: "S+",
    style: "3-Cat Spam",
    delay: "Input & Output",
    note: "Shotgun burst jarak dekat-menengah dengan damage tinggi dan Wall Break. Sangat kuat sebagai finisher 3-Cat."
  },
  {
    id: 2,
    slot: "primary",
    slotLabel: "Primary",
    name: "Viking",
    tier: "S",
    style: "Casual / 3-Cat",
    delay: "Fixed Delay",
    note: "Shotgun stabil dengan akurasi rapat, reload cepat, dan efek bleeding untuk duel jarak dekat."
  },
  {
    id: 3,
    slot: "backup",
    slotLabel: "Back Up",
    name: "Sparkling Horn",
    tier: "S+",
    style: "3-Cat Spam",
    delay: "Input & Output",
    note: "Pistol laser dengan damage besar dan akurasi instan, populer dipadukan dengan Special tanpa delay."
  },
  {
    id: 4,
    slot: "backup",
    slotLabel: "Back Up",
    name: "Laser Cycler",
    tier: "S",
    style: "3-Cat Spam",
    delay: "Output Only",
    note: "Memiliki ricochet dan tidak menerima input delay dari senjata sebelumnya, menjaga ritme cat-spam tetap mulus."
  },
  {
    id: 5,
    slot: "melee",
    slotLabel: "Melee",
    name: "Heroic Epee",
    tier: "S+",
    style: "Utility / Heal",
    delay: "No Delay",
    note: "Regenerasi HP & armor sambil bergerak, mobilitas tinggi, dan serangan jarak dekat yang konsisten."
  },
  {
    id: 6,
    slot: "melee",
    slotLabel: "Melee",
    name: "Double Cashback",
    tier: "S",
    style: "Movement",
    delay: "No Delay",
    note: "Mobilitas 90 dengan attack speed cepat untuk rotasi map, dodge tembakan, dan flag capture."
  },
  {
    id: 7,
    slot: "special",
    slotLabel: "Special",
    name: "Necklace of the Ice King",
    tier: "S+",
    style: "3-Cat Spam",
    delay: "No Delay",
    note: "Penghubung 3-Cat Spam paling fleksibel karena tidak memiliki input maupun output delay."
  },
  {
    id: 8,
    slot: "special",
    slotLabel: "Special",
    name: "Poison Darts",
    tier: "S",
    style: "3-Cat Spam",
    delay: "No Delay",
    note: "Alternatif tanpa delay dengan efek poison, cocok sebagai jembatan antara Sniper dan Back Up."
  },
  {
    id: 9,
    slot: "sniper",
    slotLabel: "Sniper",
    name: "Harsh Punisher",
    tier: "S+",
    style: "3-Cat Spam",
    delay: "Input & Output",
    note: "Damage sangat tinggi, X-Ray vision, dan fire rate cepat untuk duel Sniper atau 3-Cat."
  },
  {
    id: 10,
    slot: "sniper",
    slotLabel: "Sniper",
    name: "Sakura",
    tier: "S",
    style: "Casual / 3-Cat",
    delay: "Input & Output",
    note: "Kritis tinggi dengan efek area damage kecil dan visual scope yang bersih."
  },
  {
    id: 11,
    slot: "heavy",
    slotLabel: "Heavy",
    name: "Destruction System",
    tier: "S+",
    style: "Area / 3-Cat",
    delay: "Fixed Delay",
    note: "Radius ledakan luas untuk menghabisi musuh yang bersembunyi di balik cover serta rocket jump."
  },
  {
    id: 12,
    slot: "heavy",
    slotLabel: "Heavy",
    name: "Christmas Ultimatum",
    tier: "S",
    style: "Casual / Area",
    delay: "Fixed Delay",
    note: "Cluster bomb efektif di map sempit dan mode Team Fight / Point Capture."
  }
];

const LOADOUT_PRESETS = {
  catspam: {
    title: "Loadout 3-Cat Spam (Anti-Delay)",
    description:
      "Kombinasi klasik agar rotasi Sniper -> Special -> Back Up berjalan tanpa animasi pull-out yang menghambat.",
    slots: [
      { slot: "Primary", weapon: "Ultimatum", note: "Finisher jarak dekat / Wall Break" },
      { slot: "Back Up", weapon: "Laser Cycler", note: "Menerima switch tanpa input delay" },
      { slot: "Melee", weapon: "Heroic Epee", note: "Heal pasif & mobilitas 85" },
      { slot: "Special", weapon: "Necklace of the Ice King", note: "Jembatan No Delay" },
      { slot: "Sniper", weapon: "Harsh Punisher", note: "Opening burst + X-Ray" },
      { slot: "Heavy", weapon: "Destruction System", note: "Area damage & rocket jump" }
    ]
  },
  casual: {
    title: "Loadout Casual / Area Control",
    description:
      "Fokus pada kenyamanan tembakan otomatis, konsistensi jarak menengah, dan kontrol area objektif.",
    slots: [
      { slot: "Primary", weapon: "Viking", note: "Burst shotgun stabil & cepat" },
      { slot: "Back Up", weapon: "Sparkling Horn", note: "Backup damage tinggi" },
      { slot: "Melee", weapon: "Double Cashback", note: "Mobilitas 90 untuk rotasi" },
      { slot: "Special", weapon: "Poison Darts", note: "Damage over time & akurasi" },
      { slot: "Sniper", weapon: "Sakura", note: "Critical hit konsisten" },
      { slot: "Heavy", weapon: "Christmas Ultimatum", note: "Cluster control di objektif" }
    ]
  }
};
