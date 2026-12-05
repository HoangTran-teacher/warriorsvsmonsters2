/* words.js - dữ liệu game "Hiệp sĩ diệt quái" – Khối B (địa điểm, thì quá khứ).
   words: w = từ, p = cụm dùng sau "went to", e = emoji, vi = nghĩa. fills: câu điền từ (chọn đáp án).
   tfills: câu gõ từ. mist: câu có lỗi sai (i = vị trí từ sai, bắt đầu từ 0; fix = từ đúng). */
const PL = [
  { w: 'hill', p: 'the hill', e: '⛰️', vi: 'ngọn đồi' }, { w: 'lake', p: 'the lake', e: '🏞️', vi: 'cái hồ' },
  { w: 'theme park', p: 'the theme park', e: '🎢', vi: 'công viên giải trí' }, { w: 'pagoda', p: 'the pagoda', e: '🛕', vi: 'ngôi chùa' },
  { w: 'market', p: 'the market', e: '🛒', vi: 'cái chợ' }, { w: 'zoo', p: 'the zoo', e: '🦁', vi: 'sở thú' },
  { w: 'Ba Na Hills', p: 'Ba Na Hills', e: '🌉', vi: 'Bà Nà Hills (Cầu Vàng)' }, { w: 'Hoan Kiem Lake', p: 'Hoan Kiem Lake', e: '🐢', vi: 'Hồ Hoàn Kiếm (Hồ Gươm)' },
  { w: 'Suoi Tien Theme Park', p: 'Suoi Tien Theme Park', e: '🎡', vi: 'Công viên Suối Tiên' }, { w: 'Bai Dinh Pagoda', p: 'Bai Dinh Pagoda', e: '🏯', vi: 'Chùa Bái Đính' },
  { w: 'Dong Xuan Market', p: 'Dong Xuan Market', e: '🛍️', vi: 'Chợ Đồng Xuân' }, { w: 'Thu Le Zoo', p: 'Thu Le Zoo', e: '🦒', vi: 'Vườn thú Thủ Lệ' }
];
const DATA = {
  title: 'Hiệp sĩ diệt quái – Khối B',
  hint: 'Câu hỏi: địa điểm và thì quá khứ',
  scramble: false,
  words: PL,
  pools: { places: PL.map(o => o.p) },
  fills: [
    ...PL.map(o => ({ s: 'Where did they go last weekend? – They went to ___.', a: o.p, e: o.e, h: o.vi, p: 'places' })),
    { s: 'Did they go to the zoo? – Yes, they ___.', a: 'did', ops: ['did', 'do', 'does', 'went'] },
    { s: 'Did they go to the lake? – No, they ___.', a: 'didn’t', ops: ['didn’t', 'don’t', 'doesn’t', 'weren’t'] },
    { s: 'Where ___ they go last weekend?', a: 'did', ops: ['did', 'do', 'does', 'went'] },
    { s: 'They ___ to Ba Na Hills last summer.', a: 'went', ops: ['went', 'go', 'goed', 'going'] },
    { s: 'We ___ to the market yesterday.', a: 'went', ops: ['went', 'go', 'goes', 'goed'] },
    { s: 'Did they ___ to the pagoda?', a: 'go', ops: ['go', 'went', 'goes', 'going'] }
  ],
  tfills: [
    { s: 'They ___ to the zoo last weekend.', a: ['went'], h: '(go ➜ quá khứ)' }, { s: 'Where ___ they go last weekend?', a: ['did'] },
    { s: 'Did they go to the lake? – No, they ___.', a: ['didn\'t', 'did not'] }, { s: 'Did they go to the market? – Yes, they ___.', a: ['did'] },
    { s: 'We ___ to the pagoda yesterday.', a: ['went'], h: '(go ➜ quá khứ)' }, { s: 'They ___ the zoo last weekend.', a: ['visited'], h: '(visit ➜ quá khứ)' },
    { s: 'Did they ___ to Ba Na Hills?', a: ['go'], h: '(sau “Did”, động từ nguyên mẫu)' }
  ],
  mist: [
    { s: 'They goed to the zoo.', i: 1, fix: 'went' }, { s: 'Did they went to the market?', i: 2, fix: 'go' },
    { s: 'Where do they go last weekend?', i: 1, fix: 'did' }, { s: 'They didn’t went to the lake.', i: 2, fix: 'go' },
    { s: 'Did they go to the lake? Yes, they do.', i: 8, fix: 'did' }, { s: 'They go to the pagoda yesterday.', i: 1, fix: 'went' },
    { s: 'Where did they went last weekend?', i: 3, fix: 'go' }, { s: 'No, they don’t.', i: 2, fix: 'didn’t' }, { s: 'They goed to Ba Na Hills last summer.', i: 1, fix: 'went' }
  ]
};
