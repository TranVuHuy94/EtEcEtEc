// ========================================
// Ẹt Ẹc Ẹt Ẹc — Product Data
// ========================================

const CATEGORIES = [
    { id: 'mam-dua', name: 'Mắm & Dưa', icon: '🫙' },
    { id: 'kho-rim', name: 'Khô & Rim', icon: '🦑' },
    { id: 'bo', name: 'Bò', icon: '🥩' },
    { id: 'banh-trang', name: 'Bánh tráng', icon: '🫓' },
    { id: 'banh-snack', name: 'Bánh & Snack', icon: '🍪' },
    { id: 'omai-mut', name: 'Ô mai & Mứt', icon: '🍬' },
    { id: 'me', name: 'Me', icon: '🌿' },
    { id: 'trai-cay-hat', name: 'Trái cây sấy & Hạt', icon: '🥜' },
    { id: 'do-uong', name: 'Đồ uống & Sữa', icon: '🥤' },
    { id: 'do-an-che-bien', name: 'Đồ ăn chế biến', icon: '🍗' },
    { id: 'sot-gia-vi', name: 'Sốt & Gia vị', icon: '🌶️' },
    { id: 'banh-tet-gio', name: 'Bánh Tết & Giò', icon: '🎋' },
    { id: 'che-trang-mieng', name: 'Chè & Tráng miệng', icon: '🍮' },
    { id: 'do-an-vat-cay', name: 'Đồ ăn vặt cay', icon: '🔥' },
];

const PURPOSES = [
    { id: 'mut-tet', name: 'Mứt Tết', icon: '🧧' },
    { id: 'qua-bieu', name: 'Quà biếu', icon: '🎁' },
    { id: 'an-vat', name: 'Ăn vặt', icon: '🍿' },
    { id: 'nau-an', name: 'Nấu ăn', icon: '🍳' },
    { id: 'tiec-tung', name: 'Tiệc tùng', icon: '🎉' },
    { id: 'cho-be', name: 'Cho bé', icon: '👶' },
    { id: 'an-sang', name: 'Ăn sáng', icon: '🌅' },
];

const PRODUCTS = [
    // ── Mắm & Dưa ──
    { id: 1, name: 'Dưa món', price: 750, unit: 'hũ', category: 'mam-dua', purposes: ['nau-an', 'qua-bieu'], inStock: true, image: '' },
    { id: 2, name: 'Mắm tép', price: 750, unit: '', category: 'mam-dua', purposes: ['nau-an'], inStock: true, image: '' },
    { id: 3, name: 'Mắm tôm chua', price: 750, unit: '', category: 'mam-dua', purposes: ['nau-an', 'qua-bieu'], inStock: true, image: 'images/mam-tom-chua.jpg' },
    { id: 4, name: 'Mắm nêm cô ri', price: 750, unit: '500ml', category: 'mam-dua', purposes: ['nau-an'], inStock: true, image: 'images/mam-nem-cori.jpg' },
    { id: 5, name: 'Mắm rò', price: 700, unit: '', category: 'mam-dua', purposes: ['nau-an'], inStock: true, image: '' },
    { id: 6, name: 'Mắm dưa cà', price: 700, unit: '', category: 'mam-dua', purposes: ['nau-an'], inStock: true, image: '' },
    { id: 7, name: 'Mắm ruốc', price: 700, unit: '', category: 'mam-dua', purposes: ['nau-an'], inStock: true, image: '' },
    { id: 8, name: 'Mắm cá cơm', price: 700, unit: '', category: 'mam-dua', purposes: ['nau-an'], inStock: true, image: '' },
    { id: 9, name: 'Mắm cà pháo', price: 850, unit: '', category: 'mam-dua', purposes: ['nau-an', 'qua-bieu'], inStock: true, image: '' },

    // ── Khô & Rim ──
    { id: 10, name: 'Mực rim me', price: 700, unit: '200g', category: 'kho-rim', purposes: ['an-vat', 'qua-bieu'], inStock: true, image: '' },
    { id: 11, name: 'Cá cơm rim', price: 700, unit: '200g', category: 'kho-rim', purposes: ['an-vat', 'nau-an'], inStock: false, image: '' },
    { id: 12, name: 'Khô gà', price: 900, unit: '', category: 'kho-rim', purposes: ['an-vat', 'qua-bieu', 'tiec-tung'], inStock: true, image: '' },
    { id: 13, name: 'Mực cán', price: 800, unit: '200g', category: 'kho-rim', purposes: ['an-vat', 'tiec-tung'], inStock: true, image: '' },
    { id: 14, name: 'Mực bento', price: 500, unit: '13 gói', category: 'kho-rim', purposes: ['an-vat', 'cho-be'], inStock: true, image: '' },

    // ── Bò ──
    { id: 15, name: 'Bò sợi', price: 900, unit: '250g', category: 'bo', purposes: ['an-vat', 'qua-bieu', 'tiec-tung'], inStock: true, image: '' },
    { id: 16, name: 'Bò xé lá chanh', price: 1100, unit: '250g', category: 'bo', purposes: ['an-vat', 'qua-bieu', 'tiec-tung'], inStock: true, image: '' },
    { id: 17, name: 'Bò miếng', price: 1100, unit: '250g', category: 'bo', purposes: ['an-vat', 'qua-bieu', 'tiec-tung'], inStock: true, image: '' },
    { id: 18, name: 'Bò xé cay', price: 1100, unit: '250g', category: 'bo', purposes: ['an-vat', 'qua-bieu', 'tiec-tung'], inStock: true, image: '' },

    // ── Bánh tráng ──
    { id: 19, name: 'Bánh tráng cuộn sate', price: 800, unit: '500g', category: 'banh-trang', purposes: ['an-vat', 'tiec-tung'], inStock: true, image: '' },
    { id: 20, name: 'Bánh tráng trộn', price: 300, unit: 'túi', category: 'banh-trang', purposes: ['an-vat'], inStock: false, image: '' },
    { id: 21, name: 'Bánh tráng tỏi phi', price: 600, unit: 'hũ', category: 'banh-trang', purposes: ['an-vat', 'tiec-tung'], inStock: true, image: '' },
    { id: 22, name: 'Bánh tráng hành phi', price: 600, unit: 'hũ', category: 'banh-trang', purposes: ['an-vat', 'tiec-tung'], inStock: true, image: '' },
    { id: 23, name: 'Bánh tráng mỡ hành', price: 600, unit: 'túi', category: 'banh-trang', purposes: ['an-vat'], inStock: true, image: '' },
    { id: 24, name: 'Bánh tráng xike sợi tỏi', price: 800, unit: '500g', category: 'banh-trang', purposes: ['an-vat'], inStock: false, image: '' },
    { id: 25, name: 'Bánh tráng sate tôm hành', price: 800, unit: '500g', category: 'banh-trang', purposes: ['an-vat', 'tiec-tung'], inStock: true, image: '' },
    { id: 26, name: 'Bánh tráng phô mai tôm hành', price: 800, unit: '500g', category: 'banh-trang', purposes: ['an-vat', 'qua-bieu'], inStock: true, image: '' },
    { id: 27, name: 'Bánh tráng sợi tôm hành', price: 800, unit: '500g', category: 'banh-trang', purposes: ['an-vat'], inStock: true, image: '' },
    { id: 28, name: 'Bánh tráng cuộn phô mai', price: 800, unit: '500g', category: 'banh-trang', purposes: ['an-vat', 'qua-bieu'], inStock: true, image: '' },
    { id: 29, name: 'Bánh tráng cuộn tôm hành', price: 800, unit: '500g', category: 'banh-trang', purposes: ['an-vat'], inStock: true, image: '' },
    { id: 30, name: 'Bánh tráng lá khô bò', price: 800, unit: '500g', category: 'banh-trang', purposes: ['an-vat', 'tiec-tung'], inStock: true, image: '' },
    { id: 31, name: 'Bánh tráng dẻo tôm', price: 1400, unit: 'kg', category: 'banh-trang', purposes: ['an-vat', 'nau-an'], inStock: true, image: '' },
    { id: 32, name: 'Bánh tráng cuộn xike', price: 800, unit: '500g', category: 'banh-trang', purposes: ['an-vat'], inStock: true, image: '' },
    { id: 33, name: 'Bánh tráng mắm ruốc to', price: 600, unit: 'túi', category: 'banh-trang', purposes: ['an-vat'], inStock: true, image: '' },
    { id: 34, name: 'Bánh tráng sate bò', price: 600, unit: '', category: 'banh-trang', purposes: ['an-vat'], inStock: true, image: '' },
    { id: 35, name: 'Bánh quy đũa', price: 800, unit: '500g', category: 'banh-trang', purposes: ['an-vat'], inStock: true, image: '' },
    { id: 36, name: 'Bánh đũa que', price: 700, unit: '500g', category: 'banh-trang', purposes: ['an-vat'], inStock: true, image: '' },

    // ── Bánh & Snack ──
    { id: 37, name: 'Bánh Chocopi', price: 750, unit: 'hộp', category: 'banh-snack', purposes: ['an-vat', 'cho-be', 'qua-bieu'], inStock: true, image: '' },
    { id: 38, name: 'Bánh Goute', price: 720, unit: '', category: 'banh-snack', purposes: ['an-vat', 'cho-be'], inStock: true, image: '' },
    { id: 39, name: 'Bánh Hura dâu', price: 720, unit: '', category: 'banh-snack', purposes: ['an-vat', 'cho-be'], inStock: true, image: '' },
    { id: 40, name: 'Bánh Hura xanh', price: 750, unit: '', category: 'banh-snack', purposes: ['an-vat', 'cho-be'], inStock: true, image: '' },
    { id: 41, name: 'Bánh quy Healthy (cà phê, phô mai, rong biển)', price: 650, unit: 'hộp', category: 'banh-snack', purposes: ['an-vat', 'qua-bieu'], inStock: true, image: '' },
    { id: 42, name: 'Bim bim đậu xanh', price: 500, unit: 'gói 150g', category: 'banh-snack', purposes: ['an-vat', 'cho-be'], inStock: true, image: '' },
    { id: 43, name: 'Đồng giá snack (Nui chiên, Ngô chiên, Xương chó, Bim bim đậu hà lan, Tăm cay phô mai, Đùi gà, Tai heo nhí, Cua hành)', price: 650, unit: '', category: 'banh-snack', purposes: ['an-vat', 'cho-be', 'tiec-tung'], inStock: true, image: '' },
    { id: 44, name: 'Bánh quẩy pò', price: 450, unit: 'hộp', category: 'banh-snack', purposes: ['an-vat'], inStock: true, image: '' },
    { id: 45, name: 'Bánh gai', price: 150, unit: 'cái', category: 'banh-snack', purposes: ['an-vat', 'qua-bieu'], inStock: true, image: '' },
    { id: 46, name: 'Bánh gấu nhân (kem bơ, socola, dâu tây)', price: 450, unit: 'gói', category: 'banh-snack', purposes: ['an-vat', 'cho-be'], inStock: true, image: '' },
    { id: 47, name: 'Bánh chuối nướng', price: 600, unit: 'túi', category: 'banh-snack', purposes: ['an-vat'], inStock: true, image: '' },
    { id: 48, name: 'Bánh phồng sữa', price: 500, unit: 'túi', category: 'banh-snack', purposes: ['an-vat', 'cho-be'], inStock: true, image: '' },
    { id: 49, name: 'Bánh (sầu riêng, phú sĩ, khoai môn, lá dứa)', price: 1300, unit: 'bánh', category: 'banh-snack', purposes: ['an-vat', 'qua-bieu'], inStock: true, image: '' },
    { id: 50, name: 'Bánh trứng cuộn Hằng Du Mục', price: 170, unit: 'cái', category: 'banh-snack', purposes: ['an-vat'], inStock: true, image: '' },
    { id: 51, name: 'Bánh gấu trứng', price: 85, unit: 'bánh', category: 'banh-snack', purposes: ['an-vat', 'cho-be'], inStock: false, image: '' },

    // ── Ô mai & Mứt ──
    { id: 52, name: 'Ô mai mix 6 vị', price: 750, unit: '500g', category: 'omai-mut', purposes: ['an-vat', 'qua-bieu'], inStock: true, image: '' },
    { id: 53, name: 'Ô mai mix', price: 750, unit: 'hộp 400g', category: 'omai-mut', purposes: ['an-vat', 'qua-bieu'], inStock: true, image: '' },
    { id: 54, name: 'Ô mai phố cổ', price: 750, unit: '400g', category: 'omai-mut', purposes: ['an-vat', 'qua-bieu'], inStock: true, image: '' },
    { id: 55, name: 'Ô mai viên', price: 700, unit: '300g', category: 'omai-mut', purposes: ['an-vat'], inStock: true, image: '' },
    { id: 56, name: 'Ô mai sấu muối ớt', price: 800, unit: '500g', category: 'omai-mut', purposes: ['an-vat'], inStock: true, image: 'images/o-mai-sau-muoi-ot.jpg' },
    { id: 57, name: 'Ô mai mơ sữa', price: 800, unit: '500g', category: 'omai-mut', purposes: ['an-vat', 'cho-be'], inStock: true, image: '' },
    { id: 58, name: 'Ô mai mận đỏ phấn', price: 800, unit: '500g', category: 'omai-mut', purposes: ['an-vat'], inStock: true, image: '' },
    { id: 59, name: 'Ô mai cóc dẻo cay', price: 900, unit: '500g', category: 'omai-mut', purposes: ['an-vat'], inStock: true, image: '' },
    { id: 60, name: 'Ô mai Jun', price: 200, unit: 'gói', category: 'omai-mut', purposes: ['an-vat', 'cho-be'], inStock: true, image: '' },
    { id: 61, name: 'Đào bổ đôi', price: 700, unit: '400g', category: 'omai-mut', purposes: ['an-vat'], inStock: true, image: '' },
    { id: 62, name: 'Chùm ruột chanh muối', price: 850, unit: '500g', category: 'omai-mut', purposes: ['an-vat'], inStock: true, image: '' },
    { id: 63, name: 'Mứt dâu tây', price: 700, unit: '500g', category: 'omai-mut', purposes: ['an-vat', 'qua-bieu'], inStock: true, image: '' },
    { id: 64, name: 'Mứt dâu tằm', price: 700, unit: '500g', category: 'omai-mut', purposes: ['an-vat', 'qua-bieu'], inStock: true, image: '' },
    { id: 65, name: 'Mứt mãng cầu mix 3 vị', price: 1100, unit: '400g', category: 'omai-mut', purposes: ['an-vat', 'qua-bieu'], inStock: true, image: '' },
    { id: 66, name: 'Kẹo mứt mãng cầu', price: 900, unit: '500g', category: 'omai-mut', purposes: ['an-vat', 'qua-bieu'], inStock: true, image: '' },
    { id: 67, name: 'Mứt táo', price: 850, unit: '500g', category: 'omai-mut', purposes: ['an-vat', 'qua-bieu'], inStock: true, image: '' },
    { id: 68, name: 'Mứt gừng Huế', price: 650, unit: '500g', category: 'omai-mut', purposes: ['an-vat', 'qua-bieu'], inStock: true, image: '' },
    { id: 69, name: 'Mứt dừa trắng', price: 750, unit: '500g', category: 'omai-mut', purposes: ['an-vat', 'qua-bieu'], inStock: true, image: '' },
    { id: 70, name: 'Mứt dừa mix vị', price: 650, unit: 'hộp', category: 'omai-mut', purposes: ['an-vat', 'qua-bieu'], inStock: true, image: '' },
    { id: 71, name: 'Mứt bí', price: 380, unit: 'túi 200g', category: 'omai-mut', purposes: ['an-vat'], inStock: true, image: '' },

    // ── Me ──
    { id: 72, name: 'Me giòn muối ớt', price: 1100, unit: '500g', category: 'me', purposes: ['an-vat', 'qua-bieu'], inStock: true, image: '' },
    { id: 73, name: 'Me dốt rim ớt đỏ', price: 900, unit: '500g', category: 'me', purposes: ['an-vat'], inStock: true, image: '' },
    { id: 74, name: 'Me Lào', price: 900, unit: '500g', category: 'me', purposes: ['an-vat'], inStock: true, image: '' },
    { id: 75, name: 'Me tắc cay', price: 900, unit: '500g', category: 'me', purposes: ['an-vat'], inStock: true, image: '' },
    { id: 76, name: 'Me xí muội', price: 900, unit: '500g', category: 'me', purposes: ['an-vat'], inStock: true, image: '' },
    { id: 77, name: 'Me đường', price: 900, unit: '500g', category: 'me', purposes: ['an-vat', 'cho-be'], inStock: true, image: '' },
    { id: 78, name: 'Me dốt rim đường thốt nốt', price: 1100, unit: '500g', category: 'me', purposes: ['an-vat', 'qua-bieu'], inStock: true, image: '' },
    { id: 79, name: 'Me thái ngâm', price: 1100, unit: 'túi 700g', category: 'me', purposes: ['an-vat'], inStock: true, image: '' },

    // ── Trái cây sấy & Hạt ──
    { id: 80, name: 'Xoài sấy muối ớt', price: 600, unit: '250g túi', category: 'trai-cay-hat', purposes: ['an-vat'], inStock: true, image: '' },
    { id: 81, name: 'Cóc sấy muối ớt', price: 900, unit: '500g', category: 'trai-cay-hat', purposes: ['an-vat'], inStock: true, image: '' },
    { id: 82, name: 'Mít sấy', price: 650, unit: '250g', category: 'trai-cay-hat', purposes: ['an-vat', 'qua-bieu'], inStock: true, image: '' },
    { id: 83, name: 'Chuối dẻo sấy', price: 650, unit: '500g', category: 'trai-cay-hat', purposes: ['an-vat'], inStock: true, image: '' },
    { id: 84, name: 'Chuối sấy gừng mè', price: 650, unit: '500g', category: 'trai-cay-hat', purposes: ['an-vat'], inStock: true, image: '' },
    { id: 85, name: 'Khoai lang sấy dẻo', price: 650, unit: '500g', category: 'trai-cay-hat', purposes: ['an-vat'], inStock: true, image: '' },
    { id: 86, name: 'Hạt macca', price: 1000, unit: '500g', category: 'trai-cay-hat', purposes: ['an-vat', 'qua-bieu'], inStock: true, image: '' },
    { id: 87, name: 'Hạt bí', price: 380, unit: 'túi 150g', category: 'trai-cay-hat', purposes: ['an-vat', 'tiec-tung'], inStock: true, image: '' },
    { id: 88, name: 'Hạt dưa', price: 1000, unit: '500g', category: 'trai-cay-hat', purposes: ['an-vat', 'tiec-tung'], inStock: true, image: '' },
    { id: 89, name: 'Hạt dinh dưỡng', price: 750, unit: '500g', category: 'trai-cay-hat', purposes: ['an-vat', 'qua-bieu'], inStock: true, image: '' },
    { id: 90, name: 'Mãng cầu xiêm', price: 900, unit: '500g', category: 'trai-cay-hat', purposes: ['an-vat', 'qua-bieu'], inStock: true, image: '' },
    { id: 91, name: 'Mãng cầu xiêm mix 9 vị', price: 900, unit: '500g', category: 'trai-cay-hat', purposes: ['an-vat', 'qua-bieu'], inStock: true, image: '' },

    // ── Đồ uống & Sữa ──
    { id: 92, name: 'Trà Cozy (ổi, chanh, dâu, đào)', price: 550, unit: '', category: 'do-uong', purposes: ['an-vat', 'cho-be'], inStock: true, image: '' },
    { id: 93, name: 'Sữa Milo', price: 120, unit: 'hộp (thùng 48 hộp: ￥5,200)', category: 'do-uong', purposes: ['cho-be'], inStock: true, image: '' },
    { id: 94, name: 'Sữa Fami', price: 420, unit: '6 hộp (thùng 36 hộp: ￥2,300)', category: 'do-uong', purposes: ['cho-be'], inStock: true, image: '' },
    { id: 95, name: 'Sữa Dutch Lady', price: 1100, unit: 'hộp 400g', category: 'do-uong', purposes: ['cho-be'], inStock: true, image: '' },
    { id: 96, name: 'Chanh muối nguyên quả', price: 1300, unit: '', category: 'do-uong', purposes: ['an-vat', 'qua-bieu'], inStock: true, image: '' },
    { id: 97, name: 'Hằng đại', price: 450, unit: '', category: 'do-uong', purposes: ['an-vat'], inStock: true, image: '' },

    // ── Đồ ăn chế biến ──
    { id: 98, name: 'Cơm cháy đáy nồi', price: 1400, unit: '500g', category: 'do-an-che-bien', purposes: ['an-vat', 'qua-bieu'], inStock: true, image: '' },
    { id: 99, name: 'Cơm cháy chà bông', price: 400, unit: 'gói', category: 'do-an-che-bien', purposes: ['an-vat'], inStock: true, image: '' },
    { id: 100, name: 'Cơm cháy mắm hành', price: 110, unit: 'túi (10 túi/1 set)', category: 'do-an-che-bien', purposes: ['an-vat'], inStock: true, image: '' },
    { id: 101, name: 'Chân gà sốt Thái', price: 650, unit: 'túi', category: 'do-an-che-bien', purposes: ['an-vat', 'tiec-tung'], inStock: true, image: '' },
    { id: 102, name: 'Chân gà rút xương Anna Lala', price: 120, unit: 'cái', category: 'do-an-che-bien', purposes: ['an-vat'], inStock: true, image: '' },
    { id: 103, name: 'Chân gà tứ xuyên', price: 120, unit: 'cái', category: 'do-an-che-bien', purposes: ['an-vat'], inStock: true, image: '' },
    { id: 104, name: 'Chân gà Bà Tuyết', price: 120, unit: 'cái', category: 'do-an-che-bien', purposes: ['an-vat'], inStock: true, image: '' },
    { id: 105, name: 'Gà nướng mắc khén', price: 1200, unit: 'con', category: 'do-an-che-bien', purposes: ['tiec-tung', 'qua-bieu'], inStock: true, image: '' },
    { id: 106, name: 'Gà ủ muối', price: 1200, unit: 'con', category: 'do-an-che-bien', purposes: ['tiec-tung', 'qua-bieu'], inStock: true, image: '' },
    { id: 107, name: 'Cá bống kho tiêu', price: 1200, unit: '500g', category: 'do-an-che-bien', purposes: ['nau-an', 'qua-bieu'], inStock: true, image: '' },
    { id: 108, name: 'Cá nục kho sẵn', price: 1200, unit: '500g', category: 'do-an-che-bien', purposes: ['nau-an', 'qua-bieu'], inStock: true, image: '' },
    { id: 109, name: 'Lương khô SBT (hạt điều, yến mạch, socola gạo lứt, trà xanh)', price: 550, unit: 'túi 285g', category: 'do-an-che-bien', purposes: ['an-vat'], inStock: true, image: '' },
    { id: 110, name: 'Mì tôm trẻ em An Bình', price: 200, unit: '10 gói', category: 'do-an-che-bien', purposes: ['cho-be', 'nau-an'], inStock: true, image: '' },

    // ── Sốt & Gia vị ──
    { id: 111, name: 'Muối ớt trộn sẵn', price: 400, unit: 'chai', category: 'sot-gia-vi', purposes: ['nau-an'], inStock: true, image: '' },
    { id: 112, name: 'Muối tôm', price: 500, unit: 'hũ 300g', category: 'sot-gia-vi', purposes: ['nau-an', 'qua-bieu'], inStock: true, image: '' },
    { id: 113, name: 'Sốt siêu cay Chú Hải', price: 1050, unit: 'hũ', category: 'sot-gia-vi', purposes: ['nau-an'], inStock: true, image: '' },
    { id: 114, name: 'Set sốt ớt xiêm', price: 1050, unit: '2 chai', category: 'sot-gia-vi', purposes: ['nau-an', 'qua-bieu'], inStock: true, image: '' },
    { id: 115, name: 'Sốt chấm thần thánh', price: 850, unit: 'hũ', category: 'sot-gia-vi', purposes: ['nau-an', 'qua-bieu'], inStock: true, image: '' },

    // ── Bánh Tết & Giò ──
    { id: 116, name: 'Bánh chưng', price: 600, unit: 'cái (550-700g)', category: 'banh-tet-gio', purposes: ['tiec-tung', 'qua-bieu'], inStock: true, image: '' },
    { id: 117, name: 'Bánh chưng to', price: 1080, unit: '(1.1-1.4kg)', category: 'banh-tet-gio', purposes: ['tiec-tung', 'qua-bieu'], inStock: true, image: '' },
    { id: 118, name: 'Bánh tét', price: 1000, unit: '2 đòn', category: 'banh-tet-gio', purposes: ['tiec-tung', 'qua-bieu'], inStock: true, image: '' },
    { id: 119, name: 'Giò lụa', price: 800, unit: '500g', category: 'banh-tet-gio', purposes: ['tiec-tung', 'qua-bieu', 'nau-an'], inStock: true, image: '' },
    { id: 120, name: 'Giò bò', price: 1000, unit: '', category: 'banh-tet-gio', purposes: ['tiec-tung', 'qua-bieu', 'nau-an'], inStock: true, image: '' },

    // ── Chè & Tráng miệng ──
    { id: 121, name: 'Chè dưỡng nhan', price: 700, unit: 'set 400g', category: 'che-trang-mieng', purposes: ['an-vat', 'qua-bieu'], inStock: true, image: '' },

    // ── Đồ ăn vặt cay ──
    { id: 122, name: 'Cay cay đồng giá (tăm cay, cánh gà, hổ kaka, nem nướng, cá hồi, sashimi, bò koke, vòi rồng)', price: 40, unit: 'gói', category: 'do-an-vat-cay', purposes: ['an-vat'], inStock: true, image: '' },
    { id: 123, name: 'Tăm cay Bà Tuyết', price: 85, unit: 'gói', category: 'do-an-vat-cay', purposes: ['an-vat'], inStock: true, image: '' },
    { id: 124, name: 'Bim bim mực', price: 85, unit: 'gói', category: 'do-an-vat-cay', purposes: ['an-vat', 'cho-be'], inStock: true, image: '' },
];

// ── Flavors (Gu của bạn) ──
const FLAVORS = [
    { id: 'chua', name: 'Chua', icon: '🍋' },
    { id: 'chua-cay', name: 'Chua cay', icon: '🌶️' },
    { id: 'chua-ngot', name: 'Chua ngọt', icon: '🍬' },
    { id: 'man', name: 'Mặn', icon: '🧂' },
    { id: 'ngot', name: 'Ngọt', icon: '🍯' },
    { id: 'cay', name: 'Cay', icon: '🔥' },
    { id: 'beo', name: 'Béo / Đậm đà', icon: '🥩' },
    { id: 'healthy', name: 'Healthy', icon: '🥗' },
    { id: 'thom', name: 'Thơm / Gia vị', icon: '🌿' },
];

const FLAVOR_MAP = {
    'chua': [3, 56, 59, 61, 62, 76, 79, 96],
    'chua-cay': [9, 72, 73, 75, 80, 81],
    'chua-ngot': [63, 64, 65, 66, 67, 77],
    'man': [1, 2, 4, 5, 6, 7, 8, 107, 108, 111, 112],
    'ngot': [37, 39, 40, 46, 49, 57, 68, 69, 70, 71, 77, 90, 91, 93, 121],
    'cay': [18, 101, 103, 113, 122, 123, 124],
    'beo': [12, 15, 16, 17, 18, 98, 99, 105, 106, 119, 120],
    'healthy': [41, 82, 83, 84, 85, 86, 89, 92, 109],
    'thom': [3, 4, 16, 21, 22, 68, 84, 105, 114, 115],
};

// ── Post-process: thêm purpose 'an-sang' ──
[44, 45, 48, 50, 93, 94, 95, 99, 100, 110, 116, 117, 118, 119, 120].forEach(id => {
    const p = PRODUCTS.find(x => x.id === id);
    if (p && !p.purposes.includes('an-sang')) p.purposes.push('an-sang');
});

// ── Post-process: thêm purpose 'mut-tet' ──
[52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 116, 117, 118, 87, 88].forEach(id => {
    const p = PRODUCTS.find(x => x.id === id);
    if (p && !p.purposes.includes('mut-tet')) p.purposes.push('mut-tet');
});

// ── Post-process: đánh dấu sản phẩm mới ──
[9, 41, 65, 96, 98, 105, 106, 113, 115, 121].forEach(id => {
    const p = PRODUCTS.find(x => x.id === id);
    if (p) p.isNew = true;
});
