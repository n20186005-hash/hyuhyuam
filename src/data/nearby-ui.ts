export const nearbyUi = {
  ko: {
    indexTitle: '양양 휴휴암 주변 관광지',
    operator: '운영 및 관리', reviews: '방문자 후기', mapReviews: 'Google 지도에서 후기 보기',
    source: '여행 정보 출처', photoSource: '사진 출처', all: '주변 명소 전체 보기',
    intro: '현남면의 해변과 어항, 양양 북부의 사찰과 시장, 남설악의 골짜기와 강릉 북부 해안을 살펴보세요.',
    groups: ['휴휴암과 현남 해안', '하조대와 손양 해안', '낙산과 양양읍', '양양 내륙과 남설악', '주문진과 강릉 북부'],
    reviewCount: (count: string) => `후기 ${count}개`,
  },
  zh: {
    indexTitle: '襄阳休休庵周边景点',
    operator: '管理与运营', reviews: '游客评价', mapReviews: '在 Google 地图查看游客评价',
    source: '游览资料来源', photoSource: '照片来源', all: '查看全部周边景点',
    intro: '从县南面的沙滩和渔港出发，向北看襄阳的寺院与市场，向西走进南雪岳山谷，向南可串游江陵北部海岸。',
    groups: ['休休庵与县南海岸', '河赵台与巽阳海岸', '洛山与襄阳邑', '襄阳内陆与南雪岳', '注文津与江陵北部'],
    reviewCount: (count: string) => `${count} 条评价`,
  },
  en: {
    indexTitle: 'Places to Visit near Hyuhyuam, Yangyang',
    operator: 'Site management', reviews: 'Visitor reviews', mapReviews: 'Read visitor reviews on Google Maps',
    source: 'Visitor information source', photoSource: 'Photo source', all: 'See all nearby attractions',
    intro: 'Explore Hyeonnam’s beaches and fishing ports, northern Yangyang’s temples and market, the valleys of southern Seoraksan, and the coast of northern Gangneung.',
    groups: ['Hyuhyuam and the Hyeonnam coast', 'Hajodae and the Sonyang coast', 'Naksan and Yangyang town', 'Inland Yangyang and southern Seoraksan', 'Jumunjin and northern Gangneung'],
    reviewCount: (count: string) => `${count} reviews`,
  },
  ja: {
    indexTitle: '襄陽・休休庵の周辺観光スポット',
    operator: '管理・運営', reviews: '訪問者の口コミ', mapReviews: 'Google マップで口コミを見る',
    source: '観光情報の出典', photoSource: '写真の出典', all: '周辺の観光地をすべて見る',
    intro: '県南面の海岸と漁港から、襄陽北部の寺院や市場、南雪岳の谷、江陵北部の海岸まで足を延ばせます。',
    groups: ['休休庵と県南の海岸', '河趙台と巽陽の海岸', '洛山と襄陽邑', '襄陽内陸部と南雪岳', '注文津と江陵北部'],
    reviewCount: (count: string) => `口コミ ${count} 件`,
  },
};
