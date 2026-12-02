/* ==========================================================
   EDIT THIS FILE — everything on the website comes from here.
   Change the date once and every event date updates itself.
   Updated 29 Nov 2026 with the real wedding details.
   ========================================================== */
const WEDDING = {
  groom: { name: "Nayan",       te: "నయన్",       parents: "Dr. V. Lokanath Raju & Madhavi" },
  bride: { name: "Yamini",      te: "యామిని",     parents: "S. Ravi Kumar & Nagamani" },

  // Wedding day is called 13 December; Sumuhurtham is 4:02 AM that night
  // (early hours of 14 December). The countdown target is handled in lib/dates.js.
  date: "2026-12-13",          // YYYY-MM-DD
  time: "04:02",               // 24h, muhurtham time (night of the 13th)

  venue: {
    name: "Open Ground near Hotel Tejasvi International",
    address: "Rayagada, Odisha",
    mapQuery: "Hotel Tejasvi International Rayagada Odisha",
    mapsUrl: ""                // optional: paste a Google Maps share link here
  },

  hashtag: "#NaYaParinayam",
  instagram: "https://www.instagram.com/nayaparinayam",
  instagramHandle: "@nayaparinayam",

  rsvp: {
    deadline: "",              // shown on the form, YYYY-MM-DD ("" to hide) — TBC
    whatsapp: "",              // e.g. "919876543210" (country code, no +). Blank = guest picks the contact — TBC
    email: "",                 // optional fallback e-mail address
    endpoint: "https://script.google.com/macros/s/AKfycbxX0kbJm74r5gRMSVyimoe8YmmFwUesX9feAyTmorc3x-Kbg_IzXxsQJ4ixQOoBkHqq/exec"               // optional: Google Apps Script / Formspree URL that collects responses
  },

  /* Timeline. `day` = days before (-) or on (0) the wedding date.
     rsvp:true  => the event appears as a choice in the RSVP form.
     NOTE: Muhurtapuraata time is still a placeholder until confirmed —
     its description says so. */
  events: [
    { day: 0, dayTitle: "The wedding day", time: "07:00", icon: "🪔",
      title: "Muhurtapuraata", te: "ముహూర్తపురాట",
      text: "The wedding day begins with prayers at the auspicious hour, seeking blessings for all the rituals ahead. (Exact time to be announced.)",
      venue: "Same venue as the Wedding & Reception",
      map: "https://www.google.com/maps/search/?api=1&query=Hotel%20Tejasvi%20International%20Rayagada%20Odisha" },

    { day: 0, time: "09:00", icon: "🌼",
      title: "Kaalla Gorlu Kartharlu & Haldi", te: "కాళ్ల గోర్లు కత్తర్లు & హల్దీ",
      text: "Golden turmeric, marigold petals and a lot of laughter — including the cherished Kaalla Gorlu Kartharlu, the traditional cutting of the toenails, performed with blessings and good humour. Wear something you don't mind getting yellow.",
      venue: "Same venue as the Wedding & Reception",
      map: "https://www.google.com/maps/search/?api=1&query=Hotel%20Tejasvi%20International%20Rayagada%20Odisha" },

    { day: 0, time: "11:30", icon: "🙏",
      title: "Ammavari Gudi", te: "అమ్మవారి గుడి",
      text: "A visit to the Goddess's temple to seek her blessings before the evening celebrations begin.",
      venue: "Gramadevata Maa Buradala polamma temple",
      map: "https://www.google.com/maps/place/Gramadevata+Maa+Buradala+polamma+temple/@19.161151,83.4072268,17z/data=!3m1!4b1!4m6!3m5!1s0x3a3b4359c703dbad:0x5d83663f6bf2baa8!8m2!3d19.161151!4d83.4098017!16s%2Fg%2F11csq8mb96?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D" },

    { day: 0, time: "17:30", icon: "✨",
      title: "Alakasambaram", te: "అలక సంబరం",
      text: "A playful, theatrical ritual — the groom pretends to be upset (alaka) and hides away, refusing to come out, until the bride's family coaxes him back with gifts and affection.",
      venue: "Vasudhaiba Kutumbakam Radha Krishna Temple",
      map: "https://www.google.com/maps/place/Vasudhaiba+Kutumbakam+Radha+Krishna+Temple/@19.1726398,83.416157,17z/data=!4m17!1m10!3m9!1s0x3a3b44ac5de9936d:0xa83b423fe43e713!2sHotel+Tejasvi+International!5m2!4m1!1i2!8m2!3d19.1726398!4d83.4187319!16s%2Fg%2F12637nqhs!3m5!1s0x3a3b44ac30ce651f:0x9c5a05fd3d160411!8m2!3d19.1735921!4d83.4172998!16s%2Fg%2F11f_zwpqr_?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D" },

    { day: 0, time: "19:30", icon: "🎉", rsvp: true,
      title: "Reception", te: "రిసెప్షన్",
      text: "An evening of blessings, photos and dinner with the couple — dinner from 7:30 PM at the venue.",
      venue: "Open Ground near Hotel Tejasvi International, Rayagada",
      map: "https://www.google.com/maps/search/?api=1&query=Hotel%20Tejasvi%20International%20Rayagada%20Odisha" },

    { day: 0, time: "04:02", icon: "🔥", rsvp: true,
      title: "Wedding — Sumuhurtham", te: "శుభ ముహూర్తం",
      text: "Jeelakarra Bellam on the heads, the Mangalya Dharana and Talambralu — the sacred moment two lives become one. Sumuhurtham at 4:02 AM on the night of 13 December (early hours of 14 December).",
      venue: "Open Ground near Hotel Tejasvi International, Rayagada",
      map: "https://www.google.com/maps/search/?api=1&query=Hotel%20Tejasvi%20International%20Rayagada%20Odisha" }
  ]
};

export default WEDDING
