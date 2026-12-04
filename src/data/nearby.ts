import { languagesList } from '../i18n/ui';
import south from './nearby/south.json';
import central from './nearby/central.json';
import north from './nearby/north.json';
import mountain from './nearby/mountain.json';
import extra from './nearby/extra.json';
import jumunjin from './nearby/jumunjin.json';

type Language = typeof languagesList[number];
type Copy = {
  name: string;
  intro: string;
  hours: string;
  fee: string;
  advice: string;
  features: string;
  about: string;
  transport: string;
  route: string[];
  tips: string;
  photo: string;
  stay: string;
};
export type Place = {
  slug: string;
  group?: number;
  mapQuery: string;
  mapPlaceId?: string;
  address: string;
  source: string;
  phone: string;
  photo?: string;
  operator?: Partial<Record<Language, string>>;
  operatorSource?: string;
  accessSource?: string;
  photoCredit?: string;
  photoSourceName?: Partial<Record<Language, string>>;
  review?: {
    rating?: number;
    count: number;
    date: string;
    sourceName: string;
    sourceUrl: string;
  };
  copy: Record<Language, Copy>;
};

const initialPlaces: Place[] = [
  {
    slug: 'ingu-beach',
    mapQuery: '인구해변 양양 현남면',
    mapPlaceId: 'ChIJQXx9RnZW318RvnA7KKW7hHs',
    review: {
      rating: 4.0, count: 82, date: '2026-12-04', sourceName: 'Google Maps',
      sourceUrl: 'https://www.google.com/maps/search/?api=1&query=%EC%9D%B8%EA%B5%AC%ED%95%B4%EB%B3%80&query_place_id=ChIJQXx9RnZW318RvnA7KKW7hHs',
    },
    address: '강원특별자치도 양양군 현남면 인구항길 12',
    source: 'https://english.visitkorea.or.kr/svc/whereToGo/locIntrdn/rgnContentsView.do?vcontsId=112680',
    operatorSource: 'https://gunsoo.yangyang.go.kr/gw/portal/yyc_opinfo_guide_reparation',
    operator: {
      ko: '양양군 관광 부서의 해수욕장 운영팀이 인구해수욕장 운영을 담당합니다. 서핑 강습은 각 업체가 운영합니다.',
      zh: '襄阳郡旅游部门的海水浴场运营组负责浴场运营。冲浪课程由各店自行经营。',
      en: 'Yangyang County’s tourism department handles bathing beach operations. Surf schools operate their own lessons.',
      ja: '襄陽郡の観光部門にある海水浴場運営チームが海水浴場を担当します。サーフィン教室は各事業者が運営します。',
    },
    phone: '+82-33-670-2518',
    copy: {
      ko: {
        name: '인구해수욕장', intro: '죽도 남쪽의 넓은 모래사장과 서핑 거리를 휴휴암 나들이에 더해 보세요.',
        hours: '해변은 연중 개방합니다. 7~8월 해수욕장 운영 시간은 09:00~18:00이며, 당일 입수 안내를 따르세요.', fee: '해변 입장은 무료입니다. 서핑 강습과 장비 대여 요금은 업체별로 다릅니다.',
        advice: '산책만 한다면 모래사장과 인구항을 묶으세요. 서핑 강습을 예약했다면 집결 장소를 먼저 확인하고 해변에는 일찍 도착하세요.',
        features: '죽도를 경계로 북쪽에는 죽도해변, 남쪽에는 인구해수욕장이 펼쳐집니다. 모래사장 뒤편 해안도로를 따라 서핑숍과 카페가 이어집니다.',
        about: '해안도로가 개통된 뒤 식당과 카페가 들어서면서, 이곳은 여름 물놀이와 서핑을 한곳에서 즐기는 해변이 됐습니다.',
        transport: '휴휴암에서 북쪽으로 이동해 인구항길로 들어가세요. 한국관광공사 안내에는 소형차 약 30대 규모의 주차 공간이 나옵니다.',
        route: ['인구항길에서 해변으로 내려갑니다.', '모래사장 북쪽에서 죽도를 바라봅니다.', '인구항 방면으로 돌아 나와 해안도로에서 쉽니다.'],
        tips: '입수 제한 표지와 안전요원 안내를 따르세요. 어린이는 보호자와 함께 해변을 이용하고, 서핑 강습 구역과 거리를 두세요.',
        photo: '모래사장 남쪽에서 북쪽을 향해 렌즈를 두면 모래의 곡선과 죽도의 숲을 한 프레임에 담을 수 있습니다.',
        stay: '이른 강습을 예약했다면 인구항길 숙소를, 여러 해변을 둘러볼 계획이라면 주차가 편한 현남면 숙소를 고르세요.',
      },
      zh: {
        name: '仁邱海水浴场', intro: '逛完休休庵，到竹岛南侧走走沙滩，再沿冲浪店集中的海岸路找间咖啡馆。',
        hours: '海滩全年开放。7–8 月海水浴场运营时间为 09:00–18:00，下水请遵循当天公告。', fee: '海滩免费进入，冲浪课和装备租赁由各店定价。',
        advice: '只想散步，就把沙滩和仁邱港排在一起。预约了冲浪课，先看清集合点，再提前抵达海边。',
        features: '竹岛把两片海岸分开，北边是竹岛海滩，南边是仁邱海水浴场。沙滩后方沿海岸公路分布着冲浪店和咖啡馆。',
        about: '沿海公路开通后，餐馆和咖啡馆陆续开设。如今到这里可以把夏季戏水和冲浪安排在同一站。',
        transport: '从休休庵向北，转入仁邱港路。韩国观光公社列出的停车空间可容纳约 30 辆小型车。',
        route: ['从仁邱港路下到海滩。', '走到沙滩北侧看竹岛。', '从仁邱港方向折返，在海岸公路旁休息。'],
        tips: '遵循现场下水标志和救生员指示。带孩子时全程陪同，并与冲浪教学区域保持距离。',
        photo: '站在沙滩南侧向北取景，把沙岸弧线和竹岛树林一起拍进去。',
        stay: '约了早课可住仁邱港路附近。自驾串游多个海滩，可选停车方便的县南面住宿。',
      },
      en: {
        name: 'Ingu Beach', intro: 'Follow up a visit to Hyuhyuam with a walk on the sand south of Jukdo and a stop along Ingu’s surf-shop strip.',
        hours: 'The shore is open year-round. The July–August bathing season lists hours of 09:00–18:00. Follow the signs posted that day.', fee: 'Beach access is free. Surf schools set their own lesson and rental rates.',
        advice: 'Pair the sand with Ingu Port for a short walk. If you’ve booked a lesson, confirm where the group meets and arrive early.',
        features: 'Jukdo divides the coast here, with Jukdo Beach to the north and Ingu Beach to the south. Surf shops and cafés line the coastal road behind the sand.',
        about: 'Restaurants and cafés followed the opening of the coastal road. Today, visitors can fit summer bathing and a surf lesson into the same stop.',
        transport: 'Head north from Hyuhyuam and turn onto Inguhang-gil. The Korea Tourism Organization lists parking for approximately 30 small cars.',
        route: ['Walk down to the sand from Inguhang-gil.', 'Head to the north end for a view of Jukdo.', 'Loop back toward Ingu Port and take a break on the coastal road.'],
        tips: 'Follow water-access signs and lifeguard directions. Stay with children and give surf classes room to practice.',
        photo: 'Frame north from the southern end of the sand to capture the curve of the beach and wooded Jukdo together.',
        stay: 'Book near Inguhang-gil for an early lesson. If you’re driving between beaches, look for accommodation with parking in Hyeonnam-myeon.',
      },
      ja: {
        name: '仁邱海水浴場', intro: '休休庵の参拝後は、竹島の南に広がる砂浜を歩き、サーフショップが並ぶ海岸道路でひと休みできます。',
        hours: '海岸は通年開放。7〜8月の海水浴場の運営時間は09:00〜18:00です。入水は当日の掲示に従ってください。', fee: '砂浜への入場は無料です。レッスンと用具レンタルの料金は店舗ごとに異なります。',
        advice: '短い散歩なら砂浜と仁邱港を一緒に回りましょう。レッスンを予約したら集合場所を確認し、早めに到着してください。',
        features: '竹島を挟んで北に竹島海岸、南に仁邱海水浴場が広がります。砂浜の背後の海岸道路にはサーフショップとカフェが並びます。',
        about: '海岸道路の開通後、飲食店やカフェが増えました。夏は海水浴とサーフィンを一度に楽しめる場所です。',
        transport: '休休庵から北上し、仁邱港キルへ。韓国観光公社の案内では小型車約30台分の駐車スペースがあります。',
        route: ['仁邱港キルから砂浜へ下ります。', '砂浜の北側まで歩いて竹島を眺めます。', '仁邱港方面へ戻り、海岸道路沿いで休憩します。'],
        tips: '入水の掲示と監視員の指示に従い、子どもに付き添ってください。サーフィン教室の練習エリアとは間隔を空けましょう。',
        photo: '砂浜の南側から北にカメラを向けると、砂浜のカーブと竹島の林が一枚に収まります。',
        stay: '朝のレッスンなら仁邱港キル周辺、車で複数の海岸を巡るなら駐車場のある県南面の宿が便利です。',
      },
    },
  },
  {
    slug: 'jukdo-observatory',
    mapQuery: '죽도 전망대 양양 현남면 인구리 1-1',
    review: {
      rating: 4.4, count: 41, date: '2026-12-04', sourceName: 'Google Maps',
      sourceUrl: 'https://www.google.com/maps/place/Jukdo+Observatory/data=!4m4!3m3!1s0x5fdf57bf5edaf273:0x8daa86598d8dafee!16s%2Fg%2F11j09tnmg6',
    },
    address: '강원특별자치도 양양군 현남면 인구리 1-1',
    source: 'https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=220852',
    operatorSource: 'https://yangyangcouncil.go.kr/viewer/minutes/6467.do',
    accessSource: 'https://tour.yangyang.go.kr/pub/yy10view.do?mode=v&seq=167',
    operator: {
      ko: '죽도 전망대는 양양군의 현남면 소재지 정비사업으로 조성됐습니다. 방문 문의는 양양군 관광 안내로 연결됩니다.',
      zh: '竹岛展望台由襄阳郡在县南面整治项目中建设。游客可向襄阳郡旅游部门咨询。',
      en: 'Yangyang County built the observatory through its Hyeonnam-myeon improvement project. Direct visitor inquiries to the county tourism office.',
      ja: '竹島展望台は襄陽郡の県南面整備事業で造られました。見学については襄陽郡の観光案内に問い合わせられます。',
    },
    phone: '+82-33-670-2397',
    copy: {
      ko: {
        name: '죽도정과 죽도 전망대', intro: '인구해수욕장과 죽도해변 사이에서 숲길을 올라 두 해변과 동해를 한눈에 내려다봅니다.',
        hours: '양양군 안내 기준 4월 1일~10월 31일 06:00~20:00, 11월 1일~3월 31일 07:00~18:00에 출입할 수 있습니다.', fee: '입장료는 무료입니다.',
        advice: '해변 산책에 전망대 한 곳을 더하고 싶을 때 들르세요. 첫 방문은 숲길과 갈림길이 잘 보이는 낮이 편합니다.',
        features: '소나무와 대나무 사이에 정자가 있고, 옆 전망대에 오르면 바다와 해안선이 펼쳐집니다.',
        about: '죽도는 둘레가 약 1km인 작은 섬이었으며 지금은 육지와 이어집니다. 숲길과 해안 산책로가 가까워 짧은 코스로 묶기 좋습니다. 1965년에 세운 죽도정의 팔각지붕과 정면 세 칸, 측면 두 칸을 눈여겨보세요.',
        transport: '휴휴암에서 인구리 방면으로 이동한 뒤 지도에서 양양 죽도 전망대를 고르세요. 현장에 주차장과 화장실이 있습니다.',
        route: ['인구리에서 죽도 입구를 찾습니다.', '숲길로 올라 죽도정에서 쉽니다.', '옆 전망대를 돌아보고 해안 산책로로 내려갑니다.'],
        tips: '비가 온 뒤에는 젖은 계단과 바닥을 조심하세요. 일출 시간이 입구 개방보다 이르면 개방된 해변에서 먼저 바다를 보세요.',
        photo: '정자 근처에서는 소나무를 앞에 넣고, 전망대에서는 해안선이 길게 이어지도록 넓게 담아보세요.',
        stay: '일출을 볼 계획이라면 인구리 근처 숙소를 고르면 이른 아침 이동이 짧습니다.',
      },
      zh: {
        name: '竹岛亭与竹岛展望台', intro: '在仁邱海水浴场和竹岛海滩之间走进树林，上到高处俯看两侧海滩与东海。',
        hours: '襄阳郡公布的出入时间为 4 月 1 日至 10 月 31 日 06:00–20:00，11 月 1 日至次年 3 月 31 日 07:00–18:00。', fee: '免费入场。',
        advice: '想给海滩散步加一处制高点，就来这里。第一次走建议选白天，林间小径和岔路容易辨认。',
        features: '竹岛亭坐落在松林和竹林之间。登上旁边的展望台，可以看见展开的海面和两侧海岸。',
        about: '竹岛原是一座周长约 1 公里的小岛，如今与陆地相连。林间小径紧邻沿海步道，适合串成一段短线路。竹岛亭建于 1965 年，可留意八角屋顶，以及正面三开间、侧面两开间的格局。',
        transport: '从休休庵前往仁邱里，导航时选襄阳的竹岛展望台。景点设有停车场和洗手间。',
        route: ['从仁邱里找到竹岛入口。', '沿林间小径上行，在竹岛亭休息。', '到旁边的展望台看海，再下到沿海步道。'],
        tips: '雨后留意湿滑台阶和地面。日出早于山门开放时，先去已开放的海滩看日出。',
        photo: '在亭旁把松树放进前景，到展望台再用广角拍延伸出去的海岸线。',
        stay: '计划看日出可住仁邱里附近，清晨到入口的路程较短。',
      },
      en: {
        name: 'Jukdojeong Pavilion and Jukdo Observatory', intro: 'Climb the wooded headland between Ingu and Jukdo beaches for a view across both shores and the East Sea.',
        hours: 'Yangyang County lists access from 06:00 to 20:00 April 1–October 31 and from 07:00 to 18:00 November 1–March 31.', fee: 'Admission is free.',
        advice: 'Add the observatory when you want a high viewpoint on a beach walk. Daylight makes the forest path and its junctions easier to follow on a first visit.',
        features: 'The pavilion sits among pines and bamboo. The observatory alongside it opens up views over the sea and coastline.',
        about: 'Jukdo was a small island about 1 km around. Now connected to the mainland, it has a forest path and a coastal walk you can combine in one short outing. The pavilion dates to 1965. Look for its octagonal roof and three front bays, with two bays along each side.',
        transport: 'Travel from Hyuhyuam toward Ingu-ri and select the observatory in Yangyang on your map. Parking and restrooms are available.',
        route: ['Find the Jukdo entrance from Ingu-ri.', 'Climb the forest path and pause at Jukdojeong Pavilion.', 'Take in the observatory view, then descend to the coastal path.'],
        tips: 'Watch for slick steps and paths after rain. If sunrise is before the gate opens, watch it from an open beach first.',
        photo: 'Use a pine branch as foreground near the pavilion and a wide frame for the long sweep of coast from the observatory.',
        stay: 'Stay near Ingu-ri to keep the trip to the trailhead short on a sunrise morning.',
      },
      ja: {
        name: '竹島亭と竹島展望台', intro: '仁邱海水浴場と竹島海岸の間にある林を登り、両側の浜と東海を見渡します。',
        hours: '襄陽郡の案内では4月1日〜10月31日は06:00〜20:00、11月1日〜3月31日は07:00〜18:00に入れます。', fee: '入場無料です。',
        advice: '海岸散歩に高台を一つ加えたいときに立ち寄りましょう。初めてなら分岐が見やすい日中が歩きやすいです。',
        features: '松と竹の間に竹島亭が建ち、隣の展望台から海と海岸線を見渡せます。',
        about: '竹島は周囲約1kmの小さな島で、現在は陸続きです。林の道と海沿いの遊歩道を短いコースにまとめられます。1965年に建てられた竹島亭では、八角の屋根と正面三間・側面二間の構成に注目してください。',
        transport: '休休庵から仁邱里へ向かい、地図では襄陽の竹島展望台を選びます。駐車場とトイレがあります。',
        route: ['仁邱里から竹島の入口へ向かいます。', '林の道を登り竹島亭で休憩します。', '隣の展望台から海を眺め、海沿いの遊歩道へ下ります。'],
        tips: '雨上がりはぬれた階段や路面に注意してください。日の出が入口の開門より早いときは、先に開放されている砂浜から眺めましょう。',
        photo: '竹島亭の近くでは松を手前に入れ、展望台では長く続く海岸線を広角で撮ってみましょう。',
        stay: '日の出を見るなら仁邱里周辺に泊まると、早朝の入口までの移動が短くなります。',
      },
    },
  },
  {
    slug: 'namae-port',
    mapQuery: '남애항 양양 현남면',
    address: '강원특별자치도 양양군 현남면 매바위길 138',
    source: 'https://english.visitkorea.or.kr/svc/whereToGo/locIntrdn/rgnContentsView.do?vcontsId=75134',
    operatorSource: 'https://tour.yangyang.go.kr/pub/vs_susan.do',
    operator: {
      ko: '남애항은 국가어항이며, 양양군청 해양수산과가 항구를 관리합니다.',
      zh: '南涯港是国家渔港，由襄阳郡海洋水产科管理。',
      en: 'Namaehang is a national fishing port managed by Yangyang County’s Marine Affairs and Fisheries Division.',
      ja: '南涯港は国家漁港で、襄陽郡の海洋水産課が管理しています。',
    },
    review: {
      rating: 4.2, count: 87, date: '2026-12-04', sourceName: 'Google Maps',
      sourceUrl: 'https://www.google.com/maps/search/?api=1&query=%EB%82%A8%EC%95%A0%ED%95%AD%20%EC%96%91%EC%96%91%20%ED%98%84%EB%82%A8%EB%A9%B4',
    },
    phone: '+82-33-670-2397',
    copy: {
      ko: {
        name: '남애항', intro: '휴휴암 남쪽 어항에서 정박한 어선과 방파제 끝의 등대를 보고 회 거리에서 점심을 즐깁니다.',
        hours: '항구는 연중 24시간 개방합니다. 전망대와 식당 이용 시간은 현장 안내를 확인하세요.', fee: '항구 주차는 무료입니다. 식사와 어촌 체험은 별도 비용이 듭니다.',
        advice: '휴휴암을 먼저 둘러본 뒤 남애항에서 점심을 잡으면 이동이 간단합니다. 사진을 우선한다면 식사 전에 항구 안쪽부터 걸으세요.',
        features: '붉은 등대와 흰 등대, 방파제, 정박한 배가 항구의 풍경을 이룹니다. 방파제 입구 쪽에는 남애항 스카이워크가 있습니다.',
        about: '양양의 주요 어항이자 양양팔경 중 한 곳입니다. 오징어와 가자미 등이 잡히며 항구 주변에 횟집이 모여 있습니다.',
        transport: '휴휴암에서 남쪽으로 내려가 매바위길 138을 목적지로 설정하세요. 무료 주차장과 화장실이 있습니다.',
        route: ['주차 후 항구 안쪽에서 정박한 배를 봅니다.', '보행 구간을 따라 스카이워크 입구 쪽으로 걷습니다.', '항구 안쪽으로 돌아와 횟집 거리에서 식사합니다.'],
        tips: '어선 하역 구역과 출입 통제된 방파제를 피하세요. 너울이 치는 날에는 물가에서 떨어져 걸으세요.',
        photo: '항구 안쪽의 공개 보행 구간에서 배와 등대를 함께 담아보세요. 붉은 등대와 흰 등대는 각각 다른 방향으로 돌아서 보면 구도가 달라집니다.',
        stay: '조용한 항구 산책을 원하면 남애리 주변, 서핑과 카페도 계획했다면 인구리 숙소를 살펴보세요.',
      },
      zh: {
        name: '南涯港', intro: '到休休庵以南的渔港看停泊的渔船和防波堤灯塔，再在港边的生鱼片餐馆吃午饭。',
        hours: '港区全年 24 小时开放。观景台和餐馆营业时间以现场公告为准。', fee: '港区停车免费，餐饮和渔村体验另付费。',
        advice: '先逛休休庵，再到南涯港吃午饭，衔接方便。想拍照的话，吃饭前先从港池内侧走起。',
        features: '红灯塔、白灯塔、防波堤和停泊渔船构成港湾景色。南涯港天空步道在防波堤入口一侧。',
        about: '南涯港是襄阳的主要渔港，也是襄阳八景之一。当地渔获包括鱿鱼和鲽鱼，港边聚集着生鱼片餐馆。',
        transport: '从休休庵向南，导航至梅岩路 138 号。港区设有免费停车场和洗手间。',
        route: ['停车后从港池内侧看停靠的渔船。', '沿人行路走到天空步道入口一侧。', '回到港池内侧，到生鱼片餐馆一带用餐。'],
        tips: '避开渔船装卸区和封闭的防波堤。遇到涌浪，步行时与水边保持距离。',
        photo: '在港池内侧的公共人行路上把停泊渔船和灯塔一起取景。分别朝红灯塔和白灯塔拍，可以得到两种构图。',
        stay: '想清晨在港边散步，可看南涯里附近的住宿。若还打算冲浪和逛咖啡馆，选仁邱里更方便。',
      },
      en: {
        name: 'Namaehang Port', intro: 'Look for moored fishing boats and breakwater lights south of Hyuhyuam, then stop for lunch at the harbor’s sliced raw fish restaurants.',
        hours: 'The port is open 24 hours year-round. Check posted hours for the observatory and restaurants.', fee: 'Harbor parking is free. Meals and fishing village activities cost extra.',
        advice: 'Make Hyuhyuam your first stop and reach Namaehang for lunch. If photos are your priority, walk the inner harbor before eating.',
        features: 'Red and white lighthouses, breakwaters and moored boats frame the harbor. Look for the Namaehang Skywalk by the breakwater entrance.',
        about: 'A working fishing port and one of the Eight Sights of Yangyang, Namaehang lands squid and flatfish. Sliced raw fish restaurants cluster around the harbor.',
        transport: 'Head south from Hyuhyuam and navigate to 138 Maebawi-gil. Free parking and restrooms are available.',
        route: ['Park and start with the moored boats along the inner harbor.', 'Follow the public walking area toward the skywalk entrance.', 'Return to the inner harbor for lunch on the restaurant strip.'],
        tips: 'Keep clear of boat unloading areas and closed breakwaters. When swell comes in, walk well back from the water’s edge.',
        photo: 'Frame the boats and a lighthouse together from the inner harbor’s public walkway. Turn toward each lighthouse in turn for two different compositions.',
        stay: 'Look in Namae-ri for a quiet harbor walk in the morning, or in Ingu-ri if surfing and café stops are also on your itinerary.',
      },
      ja: {
        name: '南涯港', intro: '休休庵の南の漁港で停泊する漁船と防波堤の灯台を眺め、港沿いの刺身店で昼食を取れます。',
        hours: '港は通年24時間開放です。展望台と飲食店の営業時間は現地の案内を確認してください。', fee: '港の駐車場は無料です。飲食と漁村体験は別料金です。',
        advice: '先に休休庵を見学し、南涯港で昼食にすると回りやすいです。撮影が目的なら食事の前に港の内側から歩きましょう。',
        features: '赤と白の灯台、防波堤と停泊する漁船が港の景色をつくります。防波堤の入口側に南涯港スカイウォークがあります。',
        about: '襄陽を代表する漁港の一つで、襄陽八景に数えられます。イカやカレイ類が水揚げされ、港周辺に刺身店が集まっています。',
        transport: '休休庵から南へ向かい、メバウィキル138を目的地に設定します。無料駐車場とトイレがあります。',
        route: ['駐車後、港の内側で停泊中の漁船を眺めます。', '歩行区間を通ってスカイウォークの入口側へ向かいます。', '港の内側へ戻り、刺身店が並ぶ通りで食事します。'],
        tips: '漁船の荷さばき場と立入禁止の防波堤を避け、うねりがある日は水際から離れて歩いてください。',
        photo: '港の内側の公共歩道から漁船と灯台を同じ画面に。赤い灯台と白い灯台にそれぞれカメラを向けると構図が変わります。',
        stay: '朝に漁港を静かに散歩したいなら南涯里、サーフィンやカフェ巡りも予定するなら仁邱里の宿が便利です。',
      },
    },
  },
];

export const places: Place[] = [...initialPlaces, ...south, ...central, ...north, ...mountain, ...extra, ...jumunjin];

export const nearbyLabels = {
  ko: {
    title: '주변 둘러보기', intro: '휴휴암을 기준으로 북쪽의 인구해수욕장과 죽도, 남쪽의 남애항을 돌아보세요.',
    advice: '방문 계획', features: '볼거리', about: '이곳의 이야기', facts: '기본 정보', hours: '이용 시간', fee: '요금', transport: '가는 방법', route: '추천 동선', tips: '방문 팁', photo: '사진 찍기 좋은 곳', stay: '숙소 고르기', map: '지도와 주소', source: '한국관광공사 안내 및 사진', contact: '관광 문의', faq: '자주 묻는 질문',
    questions: ['언제 갈 수 있나요?', '이용 요금은 얼마인가요?', '휴휴암에서 어떻게 가나요?', '어디에서 사진을 찍기 좋은가요?', '숙소는 어디에 잡으면 좋나요?'],
  },
  zh: {
    title: '周边游览', intro: '从休休庵出发，向北游览仁邱海水浴场与竹岛，向南到南涯港看渔船和灯塔。',
    advice: '游览建议', features: '景点特色', about: '关于景点', facts: '基础信息', hours: '开放时间', fee: '门票与费用', transport: '交通方式', route: '游览路线', tips: '游览须知', photo: '拍照机位', stay: '住宿建议', map: '地址与地图', source: '韩国观光公社指南与照片', contact: '旅游咨询', faq: '常见问题',
    questions: ['什么时候可以去？', '游览要花多少钱？', '从休休庵怎么去？', '哪里适合拍照？', '住在哪里方便？'],
  },
  en: {
    title: 'Places near Hyuhyuam', intro: 'Head north to Ingu Beach and Jukdo, or follow the coast south to the fishing boats and lighthouses of Namaehang Port.',
    advice: 'Plan your visit', features: 'What to see', about: 'About the area', facts: 'Visitor information', hours: 'Opening hours', fee: 'Admission and fees', transport: 'Getting there', route: 'Suggested route', tips: 'Visitor tips', photo: 'Photo spots', stay: 'Where to stay', map: 'Address and map', source: 'Korea Tourism Organization guide and photo', contact: 'Tourist information', faq: 'Frequently asked questions',
    questions: ['When can I visit?', 'What does it cost?', 'How do I get there from Hyuhyuam?', 'Where should I take photos?', 'Where should I stay?'],
  },
  ja: {
    title: '周辺観光', intro: '休休庵から北へ向かうと仁邱海水浴場と竹島、南へ向かうと漁船と灯台のある南涯港を巡れます。',
    advice: '訪問の計画', features: '見どころ', about: 'この場所について', facts: '基本情報', hours: '利用時間', fee: '料金', transport: 'アクセス', route: 'おすすめの順路', tips: '訪問時の注意', photo: '撮影スポット', stay: '宿泊エリア', map: '住所と地図', source: '韓国観光公社の案内・写真', contact: '観光案内', faq: 'よくある質問',
    questions: ['いつ訪問できますか？', '料金はいくらですか？', '休休庵からどう行けますか？', 'どこで撮影するとよいですか？', 'どこに泊まると便利ですか？'],
  },
} satisfies Record<Language, Record<string, string | string[]>>;
