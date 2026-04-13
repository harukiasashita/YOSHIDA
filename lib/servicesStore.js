export const DEFAULT_SERVICES = [
  {
    id: 'aroma',
    name: 'Aroma Treatment',
    price: '¥8,800〜',
    duration: '60 min',
    description:'厳選されたアロマオイルで全身をほぐす、至福のトリートメント。心身の緊張をほどきます。',
    img: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&q=80',
    alt: 'アロマトリートメント',
  },
  {
    id: 'body',
    name: 'Body Massage',
    price: '¥7,700〜',
    duration: '60 min',
    description:'筋肉の深部にアプローチし、コリや疲労をしっかりほぐします。日常の疲れをリセット。',
    img: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=600&q=80',
    alt: '全身マッサージ',
  },
  {
    id: 'facial',
    name: 'Facial Care',
    price: '¥6,600〜',
    duration: '45 min',
    description:'肌に優しいオーガニック成分で、透明感とハリを引き出すフェイシャルトリートメント。',
    img: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&q=80',
    alt: 'フェイシャルケア',
  },
  {
    id: 'hotstone',
    name: 'Hot Stone',
    price: '¥11,000〜',
    duration: '75 min',
    description:'温かい玄武岩を使ったホットストーンマッサージ。体の芯から温め、深いリラックスへ。',
    img: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=600&q=80',
    alt: 'ホットストーン',
  },
  {
    id: 'foot',
    name: 'Foot Reflexology',
    price: '¥5,500〜',
    duration: '40 min',
    description:'足裏の反射区を丁寧にほぐすリフレクソロジー。全身の血行を促し、疲れをとります。',
    img: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=600&q=80',
    alt: 'フットリフレクソロジー',
  },
  {
    id: 'special',
    name: 'Special Course',
    price: '¥18,700〜',
    duration: '120 min',
    description:'アロマ全身＋フェイシャル＋フットのフルコース。とことん癒されたい方へのご褒美プラン。',
    img: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?w=600&q=80',
    alt: 'スペシャルコース',
  },
];

export function loadServices() {
  if (typeof window === 'undefined') return DEFAULT_SERVICES;
  const stored = localStorage.getItem('salon_services');
  return stored ? JSON.parse(stored) : DEFAULT_SERVICES;
}

export function saveServices(services) {
  localStorage.setItem('salon_services', JSON.stringify(services));
}
