import ganeshaRoyalImg from '../assets/images/ganesha-royal.jpg';
import couplePortraitImg from '../assets/images/couple-portrait.jpg';
import haldiMehndiImg from '../assets/images/haldi-mehndi.jpg';
import varmalaCeremonyImg from '../assets/images/varmala-ceremony.jpg';
import vivahPherasImg from '../assets/images/vivah-pheras.jpg';
import receptionPalaceImg from '../assets/images/reception-palace.jpg';
import kalashWelcomeImg from '../assets/images/kalash-welcome.jpg';

export const ROYAL_PHOTOS = {
  ganesha: ganeshaRoyalImg,
  royalPortrait: couplePortraitImg,
  haldiMehndi: haldiMehndiImg,
  varmala: varmalaCeremonyImg,
  vivahPheras: vivahPherasImg,
  receptionPalace: receptionPalaceImg,
  kalashWelcome: kalashWelcomeImg,
};

export const STORY_SCENES = [
  {
    id: 'ganesha',
    src: ganeshaRoyalImg,
    alt: 'AI illustrated Lord Ganesha seated upon a glowing lotus in a temple arch',
    hindiTitle: '॥ श्री गणेश वंदना ॥',
    title: 'Divine Blessing of Lord Ganesha',
    variant: 'medallion',
    description:
      'Invoking Lord Vignaharta Ganesha upon a luminous pink lotus flanked by sacred temple pillars and glowing brass diyas.',
  },
  {
    id: 'royal-couple',
    src: couplePortraitImg,
    alt: 'AI illustrated wedding couple Mayank and Sapna beneath floral mandap arch',
    hindiTitle: '॥ शुभ परिणय झलक ॥',
    title: 'Mayank & Sapna — Royal Vivah',
    variant: 'arch',
    description:
      'Adorned in crimson-gold bridal lehenga and ivory-maroon sherwani beneath cascading rose and marigold mandap arches.',
  },
  {
    id: 'haldi-mehndi',
    src: haldiMehndiImg,
    alt: 'AI illustrated couple celebrating Haldi and Mehndi with yellow marigold garlands and turmeric',
    hindiTitle: '॥ शुभ हल्दी एवं मेहंदी उत्सव ॥',
    title: 'Haldi & Mehndi • 31 Jan 2027',
    sealedTitle: 'Haldi & Mehndi Celebration',
    variant: 'palace',
    description:
      'Sunlit marigold pavilion filled with turmeric ubtan blessings, intricate bridal mehndi, and joyful family melodies at Gulmohar Garden, Kadilpur, Prayagraj.',
  },
  {
    id: 'varmala',
    src: varmalaCeremonyImg,
    alt: 'AI illustrated couple holding fragrant rose and jasmine Varmala garlands',
    hindiTitle: '॥ वरमाला — जयमाला संस्कार ॥',
    title: 'Sacred Varmala Exchange',
    variant: 'cameo',
    description:
      'Exchanging fragrant rose-and-jasmine garlands within an ornate golden lotus mandala of lifelong devotion.',
  },
  {
    id: 'pheras',
    src: vivahPherasImg,
    alt: 'AI illustrated bride and groom circling sacred Havan Kund fire under golden mandap',
    hindiTitle: '॥ सप्तपदी — पवित्र अग्नि परिक्रमा ॥',
    title: 'Seven Sacred Pheras • 2 Feb 2027',
    sealedTitle: 'Seven Sacred Pheras',
    variant: 'palace',
    description:
      'Hand-in-hand in golden Gathbandhan at Gulmohar Garden, Kadilpur, Prayagraj, circumambulating the glowing Havan Kund blessed by Vedic mantras.',
  },
  {
    id: 'reception',
    src: receptionPalaceImg,
    alt: 'AI illustrated twilight heritage palace illuminated with sky lanterns for reception',
    hindiTitle: '॥ स्वागत एवं आशीर्वाद समारोह ॥',
    title: 'Reception • Hotel Surya Galaxy',
    variant: 'palace',
    description:
      'Celebrating together on 5 Feb 2027 at Hotel Surya Galaxy, Shuklaganj, Unnao beneath floating twilight sky lanterns.',
    sealedDescription:
      'Celebrating together at Hotel Surya Galaxy, Shuklaganj, Unnao beneath floating twilight sky lanterns.',
  },
  {
    id: 'kalash',
    src: kalashWelcomeImg,
    alt: 'AI illustrated sacred golden Purna Kalash and lit brass temple diyas',
    hindiTitle: '॥ मंगल कलश स्वागत ॥',
    title: 'Sacred Kalash & Aashirwad',
    variant: 'medallion',
    description:
      'Consecrated Purna Kalash topped with coconut and mango leaves flanked by twin flickering brass diyas.',
  },
];
