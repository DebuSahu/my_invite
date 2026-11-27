export const WEDDING_DATA = {
  sanskritInvocation: '॥ श्री गणेशाय नमः ॥',
  ganeshShloka: [
    'वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।',
    'निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥',
  ],
  ganeshShlokaMeaning:
    'O Lord Ganesha of curved trunk and brilliance of a million suns, remove every obstacle and shower eternal grace upon this sacred union.',
  couple: {
    groom: {
      name: 'Mayank',
      hindiName: 'मयंक',
      relationLabel: 'Beloved Son of',
      parentsLine: 'Smt. Savita Sahu & Shri Om Prakash Sahu',
      mother: 'Smt. Savita Sahu',
      father: 'Shri Om Prakash Sahu',
      houseTitle: 'Var Paksh • Sahu Family',
      hindiHouseTitle: 'वर पक्ष • साहू परिवार',
    },
    bride: {
      name: 'Sapna',
      hindiName: 'सपना',
      relationLabel: 'Beloved Daughter of',
      parentsLine: 'Smt. Kiran Kushawaha & Late Ramesh Kushwaha',
      mother: 'Smt. Kiran Kushawaha',
      father: 'Late Shri Ramesh Kushwaha',
      fatherOriginal: 'Late Ramesh Kushwaha',
      houseTitle: 'Vadhu Paksh • Kushwaha Family',
      hindiHouseTitle: 'वधू पक्ष • कुशवाहा परिवार',
    },
  },
  dates: {
    wedding: {
      id: 'vivah',
      title: 'Shubh Vivah',
      hindiTitle: 'शुभ विवाह एवं पाणिग्रहण संस्कार',
      shortDate: '2 Feb 2027',
      fullDate: 'Tuesday, 2 February 2027',
      isoTarget: '2027-02-02T19:00:00+05:30',
      day: '02',
      monthYear: 'February 2027',
      weekday: 'Tuesday',
      subtitle: 'Sacred Hindu Wedding Ceremony',
      description:
        'Auspicious union consecrated with Vedic mantras, Jaimala, Kanyadaan, Saptapadi (Seven Sacred Pheras) around the Holy Agni, and heartfelt family blessings.',
      ritualHighlights: ['Ganesh Pujan', 'Baraat & Varmala', 'Kanyadaan', 'Saptapadi & Sindoor'],
    },
    reception: {
      id: 'reception',
      title: 'Grand Reception',
      hindiTitle: 'स्वागत एवं आशीर्वाद समारोह',
      shortDate: '5 Feb 2027',
      fullDate: 'Friday, 5 February 2027',
      isoTarget: '2027-02-05T19:30:00+05:30',
      day: '05',
      monthYear: 'February 2027',
      weekday: 'Friday',
      venueName: 'Hotel Surya Galaxy',
      venueLocality: 'Shuklaganj, Unnao',
      venueFull: 'Hotel Surya Galaxy, Shuklaganj, Unnao',
      mapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Hotel+Surya+Galaxy,+Shuklaganj,+Unnao',
      subtitle: 'Aashirwad Samaroh & Royal Dinner',
      description:
        'An evening of royal hospitality, festive music, sacred blessings for the newlyweds, and celebratory dining with cherished family and friends.',
      ritualHighlights: ['Warm Welcome', 'Stage Blessings', 'Royal Dinner', 'Festive Celebration'],
    },
  },
  sacredRituals: [
    {
      sanskrit: 'गणेश पूजन एवं कलश स्थापना',
      title: 'Ganesh Pujan & Kalash Sthapana',
      description:
        'Every auspicious Hindu rite begins by invoking Lord Vignaharta Ganesha and consecrating the Purna Kalash for peace, prosperity, and divine protection.',
    },
    {
      sanskrit: 'वरमाला (जयमाला)',
      title: 'Varmala / Jaimala',
      description:
        'Mayank and Sapna exchange fragrant floral garlands amidst joyous cheers and petal showers, symbolizing mutual respect and wholehearted acceptance.',
    },
    {
      sanskrit: 'सप्तपदी (सात फेरे)',
      title: 'Saptapadi — Seven Sacred Vows',
      description:
        'Walking seven circles around the sacred fire (Agni) as witness, the couple pledges eternal friendship, nourishment, strength, joy, and lifelong devotion.',
    },
    {
      sanskrit: 'आशीर्वाद समारोह',
      title: 'Aashirwad & Grand Reception',
      description:
        'Elders, relatives, and loved ones gather at Hotel Surya Galaxy, Shuklaganj, Unnao to shower eternal blessings upon the newly wedded couple.',
    },
  ],
  blessingPresets: [
    '॥ श्री गणेशाय नमः ॥ Wishing Mayank & Sapna a blessed and radiant married life forever.',
    'May Goddess Lakshmi and Lord Narayan shower endless happiness, peace, and prosperity upon both families.',
    'Sada Saubhagyavati Bhava! Heartiest congratulations on your sacred union.',
    'Warmest blessings from our entire family — eagerly looking forward to celebrating with you!',
  ],
  closingMantra: 'मंगलम् भगवान् विष्णुः, मंगलम् गरुडध्वजः । मंगलम् पुण्डरीकाक्षः, मंगलाय तनो हरिः ॥',
  closingMantraMeaning:
    'May all auspiciousness dwell in the union of Mayank & Sapna, blessed forever by the Supreme Divine.',
};

export function downloadEventIcs(eventKey) {
  const isVivah = eventKey === 'vivah';
  const summary = isVivah
    ? 'Shubh Vivah: Mayank & Sapna (Hindu Wedding)'
    : 'Grand Reception: Mayank & Sapna';
  const dtStart = isVivah ? '20270202T190000' : '20270205T193000';
  const dtEnd = isVivah ? '20270202T235900' : '20270205T233000';
  const location = isVivah
    ? 'Shubh Vivah Ceremony — Sahu & Kushwaha Families'
    : 'Hotel Surya Galaxy, Shuklaganj, Unnao';
  const description = isVivah
    ? 'Sacred Hindu Wedding of Mayank (S/o Smt. Savita Sahu & Shri Om Prakash Sahu) and Sapna (D/o Smt. Kiran Kushawaha & Late Ramesh Kushwaha).'
    : 'Grand Wedding Reception of Mayank & Sapna at Hotel Surya Galaxy, Shuklaganj, Unnao.';

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Mayank & Sapna Royal Vivah//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:mayank-sapna-${eventKey}-2027@royalvivah`,
    `DTSTAMP:20261127T100000Z`,
    `DTSTART;TZID=Asia/Kolkata:${dtStart}`,
    `DTEND;TZID=Asia/Kolkata:${dtEnd}`,
    `SUMMARY:${summary}`,
    `LOCATION:${location}`,
    `DESCRIPTION:${description}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = isVivah
    ? 'Mayank-Sapna-Shubh-Vivah-2Feb2027.ics'
    : 'Mayank-Sapna-Reception-5Feb2027.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
