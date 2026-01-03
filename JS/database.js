let listProducts = [
    //Snack
    {
        id: 1,
        name: 'Snack tôm cay',
        price: 9000,
        quantity: 1000,
        image: '../asset/anhbimbim/bimbimcay.jpg',
        sale: 20,
        sold: 2.0,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Oishi',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'80g',
                Thanh_phan:'bột mỳ, đường, nước, ớt, chất điều vị, bột gia vị tôm',
                From:'Hà Nội',
            },
            describe: 'Bim bim Oishi là một nhãn hiệu bim bim phổ biến gắn liền với kỉ niệm ăn vặt tuổi thơ của nhiều thế hệ, với sự đa dạng về mẫu mã đủ vị cũng như kích thước phù hợp cho mọi người. Bim bim Oishi Snack tôm cay gói siêu to khổng lồ 68g giòn cay thơm ngon với chất lượng đảm bảo',
            rate: 'danh gia',
        }
    },

    {
        id: 2,
        name: 'Snack cua chua cay',
        price: 8000,
        quantity: 3000,
        image: '../asset/anhbimbim/bimbimcua.jpg',
        sale: 99,
        sold: 2.5,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Oishi',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'80g',
                Thanh_phan:'bột mỳ, đường, nước, ớt, bột gia vị cua, gia vị tổng hợp',
                From:'Hà Nội',
            },
            describe: 'Oishi là thương hiệu bánh kẹo nổi tiếng được nhiều người yêu thích tại Việt Nam. Một trong những sản phẩm nổi bật nhất của thương hiệu này là các loại bánh snack Oishi phô mai, snack cua Crab Me, snack nhân đậu phộng Pinattsu, snack que nhân kem Akiko,.. <br> Snack bim bim Oishi đủ vị gói lớn thuộc top sản phẩm snack ăn vặt tuổi thơ bán chạy, sản phẩm được nhiều người đón nhận, đánh giá tích cực và chưa bao giờ hết “HOT” tại thị trường Việt Nam..',
            rate: 'danh gia',
        }
    },

    {
        id: 3,
        name: 'Snack hành',
        price: 8000,
        quantity: 2000,
        image: '../asset/anhbimbim/bimbimhang.jpg',
        sale: 60,
        sold: 2.0,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Oishi',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'80g',
                Thanh_phan:'bột mỳ, đường, nước, ớt, hành, chất điều vị',
                From:'Hà Nội',
            },
            describe: 'Oishi là thương hiệu bánh kẹo nổi tiếng được nhiều người yêu thích tại Việt Nam. Một trong những sản phẩm nổi bật nhất của thương hiệu này là các loại bánh snack Oishi phô mai, snack cua Crab Me, snack nhân đậu phộng Pinattsu, snack que nhân kem Akiko,.. <br> Snack bim bim Oishi đủ vị gói lớn thuộc top sản phẩm snack ăn vặt tuổi thơ bán chạy, sản phẩm được nhiều người đón nhận, đánh giá tích cực và chưa bao giờ hết “HOT” tại thị trường Việt Nam..',
            rate: 'danh gia',
        }
    },

    {
        id: 4,
        name: "Snack lay's rong biển",
        price: 10000,
        quantity: 3000,
        image: '../asset/anhbimbim/bimbimlayrongbien.jpg',
        sale: 50,
        sold: 2.0,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Lays',
                Han_su_dung:'12 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'68g',
                Thanh_phan:'Khoai tây, dầu thực vật, bột gia vị Tảo Biển Nori 6%, đường, maltodetrin, muối, hương tự nhiên và giống tự nhiên, chất điều vị, gia vị',
                From:'Hà Nội',
            },
            describe: 'Snack Khoai tây Lays đủ vị gói nhỏ và gói lớn thuộc top sản phẩm snack khoai tây bán chạy, sản phẩm được nhiều người đón nhận, đánh giá tích cực và chưa bao giờ hết “HOT” tại thị trường Việt Nam. <br> Lays là nhãn hãng snack khoai tây số 1 thế giới đến từ Mỹ. <br> Trực thuộc tập đoàn danh tiếng PepsiCo, Lays đã có mặt ở hơn 100 quốc gia và chinh phục được sự yêu thích của hàng triệu người trên toàn thế giới. <br> Snack Khoai tây Lays đủ vị gói nhỏ và gói lớn có nhiều hương vị thơm ngon khó cưỡng, kích thích vị giác với giá thành khá thấp.  <br> Có đầy đủ các vị snack khoai tây cho người dùng lựa chọn',
            rate: 'danh gia',
        }
    },
    {
        id: 5,
        name: "Snack thịt nướng",
        price: 10000,
        quantity: 2000,
        image: '../asset/anhbimbim/bimbimlaythitnuong.jpg',
        sale: 50,
        sold: 1.5,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
             info_detail:
            {
                Thuong_hieu:'Lays',
                Han_su_dung:'12 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'68g',
                Thanh_phan:'Khoai tây 52%, dầu cám gạo 32%, tinh bột mì 7%, bột gia vị thịt nướng, chất điều vị, chất tạo ngọt, màu tự nhiên, chất điều chỉnh độ chua, chất chống đông vón ',
                From:'Hà Nội',
            },
            describe: 'Snack Khoai tây Lays đủ vị gói nhỏ và gói lớn thuộc top sản phẩm snack khoai tây bán chạy, sản phẩm được nhiều người đón nhận, đánh giá tích cực và chưa bao giờ hết “HOT” tại thị trường Việt Nam. <br> Lays là nhãn hãng snack khoai tây số 1 thế giới đến từ Mỹ. <br> Trực thuộc tập đoàn danh tiếng PepsiCo, Lays đã có mặt ở hơn 100 quốc gia và chinh phục được sự yêu thích của hàng triệu người trên toàn thế giới. <br> Snack Khoai tây Lays đủ vị gói nhỏ và gói lớn có nhiều hương vị thơm ngon khó cưỡng, kích thích vị giác với giá thành khá thấp.  <br> Có đầy đủ các vị snack khoai tây cho người dùng lựa chọn',
            rate: 'danh gia',
        }
    },
    {
        id: 6,
        name: "Snack oishi 4X",
        price: 8000,
        quantity: 4000,
        image: '../asset/anhbimbim/bimbimoshi4X.jpg',
        sale: 50,
        sold: 2.0,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Oishi',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'80g',
                Thanh_phan:'bột mỳ, đường, nước, ớt, chất điều vị, chất tạo màu',
                From:'Hà Nội',
            },
            describe: 'Oishi là thương hiệu bánh kẹo nổi tiếng được nhiều người yêu thích tại Việt Nam. Một trong những sản phẩm nổi bật nhất của thương hiệu này là các loại bánh snack Oishi phô mai, snack cua Crab Me, snack nhân đậu phộng Pinattsu, snack que nhân kem Akiko,.. <br> Snack bim bim Oishi đủ vị gói lớn thuộc top sản phẩm snack ăn vặt tuổi thơ bán chạy, sản phẩm được nhiều người đón nhận, đánh giá tích cực và chưa bao giờ hết “HOT” tại thị trường Việt Nam..',
            rate: 'danh gia',
        }
    },
    {
        id: 7,
        name: "Bim bim ostar thịt nướng",
        price: 10000,
        quantity: 4000,
        image: '../asset/anhbimbim/bimbimostarthitnuong.jpg',
        sale: 50,
        sold: 3.5,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Ostar',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'88g',
                Thanh_phan:'bột mỳ, đường, ớt, bột gia vị, dầu chiết xuất từ cây hương thảo',
                From:'Hà Nội',
            },
            describe: 'OStar là một trong những thương hiệu bánh snack nổi tiếng và chất lượng nhất trên thị trường Việt Nam thuộc công ty chuyên sản xuất bánh kẹo đến từ Hàn Quốc Orion. <br> Bánh snack Ostar được làm hoàn toàn từ khoai tây tươi tự nhiên đã được chọn lựa kĩ càng trên nông trường Đà Lạt. <br> Sản phẩm mang đến cho người tiêu dùng những miếng bánh vàng ươm, giòn và giữ nguyên mùi vị của khoai tây kết hợp cùng một số hương vị khác. <br> Bánh còn đượv đảm bảo về chất lượng và vệ sinh an toàn thực phẩm không gây ảnh hưởng đến sức khoẻ người tiêu dùng.',
            rate: 'danh gia',
        }
    },
    {
        id: 8,
        name: "Bim Bim poca",
        price: 9000,
        quantity: 3000,
        image: '../asset/anhbimbim/bimbimpoca.jpg',
        sale: 50,
        sold: 2.0,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Poca',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'40g',
                Thanh_phan:'bột mỳ, tinh bột sắn, dầu thực vật, bột bắp, bột gia vị',
                From:'Hà Nội',
            },
            describe: 'Snack Poca đủ vị giòn rụm gói nhỏ và gói lớn thuộc top sản phẩm snack bim bim ăn vặt bán chạy, sản phẩm được nhiều người đón nhận, đánh giá tích cực và chưa bao giờ hết “HOT” tại thị trường Việt Nam. <br> Snack Poca là nhãn hàng snack nổi tiếng trực thuộc tập đoàn danh tiếng PepsiCo, bim bim Poca đã có mặt trên nhiều quốc gia và chinh phục được sự yêu thích của hàng triệu người trên toàn thế giới. <br> Cùng mở các gói Snack Poca Nhiều Hương Vị để khai tiệc với bạn bè trong những giờ giải lao thú vị. <br> Từng miếng bánh thơm ngon, giòn rụm, nhiều hương vị hấp dẫn và hình dáng vui nhộn sẽ làm bạn cứ muốn cùng ăn, cùng chia sẻ với bạn bè trong những bữa tiệc vui bất tận!',
            rate: 'danh gia',
        }
    },
    {
        id: 9,
        name: "Bim Bim poca muối ớt",
        price: 8000,
        quantity: 3000,
        image: '../asset/anhbimbim/bimbimpocamuoiot.jpg',
        sale: 50,
        sold: 2.5,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Poca',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'40g',
                Thanh_phan:'bột mỳ, tinh bột sắn, dầu thực vật, bột bắp, bột gia vị  (đường, muối, hương tự nhiên, chất điều vị',
                From:'Hà Nội',
            },
            describe: 'Snack Poca đủ vị giòn rụm gói nhỏ và gói lớn thuộc top sản phẩm snack bim bim ăn vặt bán chạy, sản phẩm được nhiều người đón nhận, đánh giá tích cực và chưa bao giờ hết “HOT” tại thị trường Việt Nam. <br> Snack Poca là nhãn hàng snack nổi tiếng trực thuộc tập đoàn danh tiếng PepsiCo, bim bim Poca đã có mặt trên nhiều quốc gia và chinh phục được sự yêu thích của hàng triệu người trên toàn thế giới. <br> Cùng mở các gói Snack Poca Nhiều Hương Vị để khai tiệc với bạn bè trong những giờ giải lao thú vị. <br> Từng miếng bánh thơm ngon, giòn rụm, nhiều hương vị hấp dẫn và hình dáng vui nhộn sẽ làm bạn cứ muốn cùng ăn, cùng chia sẻ với bạn bè trong những bữa tiệc vui bất tận!',
            rate: 'danh gia',
        }
    },
    {
        id: 10,
        name: "Snack bí đỏ",
         price:10000,
        quantity: 3000,
        image: '../asset/anhbimbim/bimbimsnackbido.jpg',
        sale: 50,
        sold: 2.0,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Oishi',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'80g',
                Thanh_phan:'bột mỳ, bột bí đỏ, chất điều vị, ớt, chất tạo màu',
                From:'Hà Nội',
            },
            describe: 'Oishi là thương hiệu bánh kẹo nổi tiếng được nhiều người yêu thích tại Việt Nam. Một trong những sản phẩm nổi bật nhất của thương hiệu này là các loại bánh snack Oishi phô mai, snack cua Crab Me, snack nhân đậu phộng Pinattsu, snack que nhân kem Akiko,.. <br> Snack bim bim Oishi đủ vị gói lớn thuộc top sản phẩm snack ăn vặt tuổi thơ bán chạy, sản phẩm được nhiều người đón nhận, đánh giá tích cực và chưa bao giờ hết “HOT” tại thị trường Việt Nam..',
            rate: 'danh gia',
        }
    },
    {
        id: 11,
        name: "Bim bim swing",
        price: 10000,
        quantity: 3000,
        image: '../asset/anhbimbim/bimbimswing.jpg',
        sale: 50,
        sold: 2.0,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Orion',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'58g',
                Thanh_phan:' Khoai tây tươi, dầu thực vật, bột gia vị, muối, bột đậu nành, bột hành, bột cà chua, dầu chiết xuất từ cây hương thảo, chất điều chỉnh hương vị',
                From:'Hà Nội',
            },
            describe: 'Bánh Snack khoai tây Swing Orion đủ vị gói nhỏ và gói lớn là sản phẩm của Orion là thương hiệu bánh kẹo nổi tiếng được nhiều người yêu thích từ Hàn Quốc. <br> Snack khoai tây Swing thuộc top sản phẩm snack khoai tây bán chạy, sản phẩm được nhiều người đón nhận, đánh giá tích cực và chưa bao giờ hết “HOT” tại thị trường Việt Nam. <br> Bánh Snack khoai tây Swing Orion đủ vị gói nhỏ và gói lớn có nhiều hương vị thơm ngon khó cưỡng, kích thích vị giác. Từng miếng snack giòn rụm được phủ một lớp gia vị đậm đà, thơm phức, tuyệt hảo. Ăn một miếng snack Swing, cảm nhận vị cay trong miệng, vị gà đậm đà, vị phô mai bùng nổ hay vị thơm béo từ tôm hùm, bò nướng, kích thích mọi giác quan.',
            rate: 'danh gia',
        }
    },
    {
        id: 12,
        name: "Snack cheetos cheese",
        price: 8000,
        quantity: 2000,
        image: '../asset/tong_hop_do_an/cheetoscheese/chetocheese.png',
        sale: 50,
        sold: 2.0,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Cheetos',
                Han_su_dung:'6 tháng',
                Xuat_su:'Mỹ',
                Trong_luong:'68g',
                Thanh_phan:' Bột ngô tăng cường, dầu thực vật, phô mai (bột whey, phô mai cheddar [sữa, men phô mai, muối, enzyme], dầu hạt cải, maltodextrin chiết xuất từ ngô, muối, hương tự nhiên & tổng hợp,chất tạo màu',
                From:'Hà Nội',
            },
            describe: 'Thành phần: Bột ngô tăng cường, dầu thực vật (Dầu bắp, dầu hạt cải, dầu hướng dương), phô mai (bột whey, phô mai cheddar [sữa, men phô mai, muối, enzyme], dầu hạt cải, maltodextrin chiết xuất từ ngô, muối, hương tự nhiên & tổng hợp, axít lactic, axít citric,chất tạo màu)',
            rate: 'danh gia',
        }
    },
    {
        id: 13,
        name: "Snack flaming hot",
        price: 8000,
        quantity: 2000,
        image: '../asset/tong_hop_do_an/cheetosflaminghot/chetohot.webp',
        sale: 50,
        sold: 2.0,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Cheetos',
                Han_su_dung:'6 tháng',
                Xuat_su:'Mỹ',
                Trong_luong:'68g',
                Thanh_phan:' Bột ngô tăng cường, dầu thực vật (Dầu bắp, dầu hạt cải, dầu hướng dương), bột ớt, gia vị tự nhiên và tổng hợp, chất tạo màu, muối',
                From:'Hà Nội',
            },
            describe: 'Snack cheetos là món bánh ăn vặt được nổi tiếng trên toàn thế giới và được ưa chuộng bởi các khách hàng thuộc mọi lứa tuổi. <br> Giòn rụm rôm rốp, đậm vị phô mai, cay cay tê lưỡi, là đồ ăn vặt tuyệt đỉnh cho khung giờ “snack time” mỗi ngày! <br> Đồ ăn vặt cao cấp nhập khẩu Mỹ với các hương vị gây nghiện. <br> Những que Cheetos giòn rụm, đậm vị phô mai nguyên chất thơm ngon tuyệt vời với nhiều vị ',
            rate: 'danh gia',
        }
    },
    {
        id: 14,
        name: "Snack cheetos macandcheese",
        price: 9000,
        quantity: 2500,
        image: '../asset/tong_hop_do_an/cheetosmacandcheese/macandcheese.jpg',
        sale: 50,
        sold: 2.0,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Cheetos',
                Han_su_dung:'6 tháng',
                Xuat_su:'Mỹ',
                Trong_luong:'68g',
                Thanh_phan:'Bột ngô tăng cường, dầu thực vật (Dầu bắp, dầu hạt cải, dầu hướng dương), phô mai (bột whey, phô mai cheddar [sữa, men phô mai, muối, enzyme], dầu hạt cải, maltodextrin chiết xuất từ ngô, hương tự nhiên & tổng hợp',
                From:'Hà Nội',
            },
            describe: 'Snack cheetos là món bánh ăn vặt được nổi tiếng trên toàn thế giới và được ưa chuộng bởi các khách hàng thuộc mọi lứa tuổi. <br> Giòn rụm rôm rốp, đậm vị phô mai, cay cay tê lưỡi, là đồ ăn vặt tuyệt đỉnh cho khung giờ “snack time” mỗi ngày! <br> Đồ ăn vặt cao cấp nhập khẩu Mỹ với các hương vị gây nghiện. <br> Những que Cheetos giòn rụm, đậm vị phô mai nguyên chất thơm ngon tuyệt vời với nhiều vị ',
            rate: 'danh gia',
        }
    },
    {
        id: 15,
        name: "Doritos bbq",
        price: 40000,
        quantity: 2000,
        image: '../asset/tong_hop_do_an/doritosbbq/doribbq.jpg',
        sale: 50,
        sold: 1.5,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Doritos',
                Han_su_dung:'6 tháng',
                Xuat_su:'Mỹ',
                Trong_luong:'68g',
                Thanh_phan:':Ngô, dầu thực vật (hướng dương, ngô), maltodextrin, muối, whey, phô mai cheddar ( pho mai, muối, emzyme), bơ sữa, chất điều vị, màu nhân tạo, hương tự nhiên và nhân tạo',
                From:'Hà Nội',
            },
            describe: 'Doritos được chế biến từ ngô. Trải qua quá trình lựa chọn kĩ lưỡng, chế biến khép kín giúp giữ được độ ngọt, ngon và chất dinh dưỡng tự nhiên. <br> Sự hấp dẫn của loại bánh này nằm ở hương vị đậm đà, độ giòn rụm và lớp bột gia vị bao phủ bên ngoài giúp kích thích vị giác, sẽ khiến bạn "bốc" mãi không ngừng. <br> Món snack "quốc dân" được yêu thích trên toàn thế giới, luôn trong tình trạng cháy hàng. <br> Hương vị thơm ngon lại đảm bảo chất dinh dưỡng hằng ngày nên nhiều bạn trẻ hiện nay rất thích ăn không những vì độ thơm ngon hiển nhiên mà còn vì sự tiện lợi và giá thành lại phải chăng.',
            rate: 'danh gia',
        }
    },
    {
        id: 16,
        name: "Doritos toasted",
        price: 45000,
        quantity: 2000,
        image: '../asset/tong_hop_do_an/doritostoastedcorn/doritoascorn.jpg',
        sale: 50,
        sold: 1.3,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Doritos',
                Han_su_dung:'6 tháng',
                Xuat_su:'Mỹ',
                Trong_luong:'68g',
                Thanh_phan:'Bắp, dầu thực vật, bột gia vị Taco 8.5% sữa dạng rắn, muối, đường dextrose, bột hành, chất điều vị, bột cà chua, chất điều chỉnh độ chua , dịch chiết nấm men, màu tự nhiên',
                From:'Hà Nội',
            },
            describe: 'Doritos được chế biến từ ngô. Trải qua quá trình lựa chọn kĩ lưỡng, chế biến khép kín giúp giữ được độ ngọt, ngon và chất dinh dưỡng tự nhiên. <br> Sự hấp dẫn của loại bánh này nằm ở hương vị đậm đà, độ giòn rụm và lớp bột gia vị bao phủ bên ngoài giúp kích thích vị giác, sẽ khiến bạn "bốc" mãi không ngừng. <br> Món snack "quốc dân" được yêu thích trên toàn thế giới, luôn trong tình trạng cháy hàng. <br> Hương vị thơm ngon lại đảm bảo chất dinh dưỡng hằng ngày nên nhiều bạn trẻ hiện nay rất thích ăn không những vì độ thơm ngon hiển nhiên mà còn vì sự tiện lợi và giá thành lại phải chăng.',
            rate: 'danh gia',
        }
    },
    {
        id: 17,
        name: "Lays bò bít tết",
        price: 10000,
        quantity: 3000,
        image: '../asset/tong_hop_do_an/Lays/bobittet.jpg',
        sale: 50,
        sold: 3.0,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Lays',
                Han_su_dung:'12 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'68g',
                Thanh_phan:'Khoai tây, bột gia vị thịt bò, dầu thực vật, gai vị thịt bò, đường, muối, hương tự nhiên và giống tự nhiên, chất điều vị, gia vị (tỏi, hành, ớt, gừng),',
                From:'Hà Nội',
            },
            describe: 'Snack Khoai tây Lays đủ vị gói nhỏ và gói lớn thuộc top sản phẩm snack khoai tây bán chạy, sản phẩm được nhiều người đón nhận, đánh giá tích cực và chưa bao giờ hết “HOT” tại thị trường Việt Nam. <br> Lays là nhãn hãng snack khoai tây số 1 thế giới đến từ Mỹ. <br> Trực thuộc tập đoàn danh tiếng PepsiCo, Lays đã có mặt ở hơn 100 quốc gia và chinh phục được sự yêu thích của hàng triệu người trên toàn thế giới. <br> Snack Khoai tây Lays đủ vị gói nhỏ và gói lớn có nhiều hương vị thơm ngon khó cưỡng, kích thích vị giác với giá thành khá thấp.  <br> Có đầy đủ các vị snack khoai tây cho người dùng lựa chọn',
            rate: 'danh gia',
        }
    },
    {
        id: 18,
        name: "Lays bò kem",
        price: 10000,
        quantity: 3000,
        image: '../asset/tong_hop_do_an/Lays/bokem.jpg',
        sale: 50,
        sold: 2.0,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Lays',
                Han_su_dung:'12 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'68g',
                Thanh_phan:'Khoai tây, bột gia vị thịt bò, dầu thực vật, đường, muối, hương tự nhiên và giống tự nhiên, chất điều vị, gia vị (tỏi, hành, ớt, gừng)',
                From:'Hà Nội',
            },
            describe: 'Snack Khoai tây Lays đủ vị gói nhỏ và gói lớn thuộc top sản phẩm snack khoai tây bán chạy, sản phẩm được nhiều người đón nhận, đánh giá tích cực và chưa bao giờ hết “HOT” tại thị trường Việt Nam. <br> Lays là nhãn hãng snack khoai tây số 1 thế giới đến từ Mỹ. <br> Trực thuộc tập đoàn danh tiếng PepsiCo, Lays đã có mặt ở hơn 100 quốc gia và chinh phục được sự yêu thích của hàng triệu người trên toàn thế giới. <br> Snack Khoai tây Lays đủ vị gói nhỏ và gói lớn có nhiều hương vị thơm ngon khó cưỡng, kích thích vị giác với giá thành khá thấp.  <br> Có đầy đủ các vị snack khoai tây cho người dùng lựa chọn',
            rate: 'danh gia',
        }
    },
    {
        id: 19,
        name: "Lays cổ điển",
        price: 10000,
        quantity: 5000,
        image: '../asset/tong_hop_do_an/Lays/codien.jpg',
        sale: 50,
        sold: 4.0,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Lays',
                Han_su_dung:'12 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'68g',
                Thanh_phan:'Khoai tây, dầu thực vật, đường, muối, hương tự nhiên và giống tự nhiên, chất điều vị, gia vị (tỏi, hành, ớt, gừng), bột nước tương tảo biển, dầu đậu nành,',
                From:'Hà Nội',
            },
            describe: 'Snack Khoai tây Lays đủ vị gói nhỏ và gói lớn thuộc top sản phẩm snack khoai tây bán chạy, sản phẩm được nhiều người đón nhận, đánh giá tích cực và chưa bao giờ hết “HOT” tại thị trường Việt Nam. <br> Lays là nhãn hãng snack khoai tây số 1 thế giới đến từ Mỹ. <br> Trực thuộc tập đoàn danh tiếng PepsiCo, Lays đã có mặt ở hơn 100 quốc gia và chinh phục được sự yêu thích của hàng triệu người trên toàn thế giới. <br> Snack Khoai tây Lays đủ vị gói nhỏ và gói lớn có nhiều hương vị thơm ngon khó cưỡng, kích thích vị giác với giá thành khá thấp.  <br> Có đầy đủ các vị snack khoai tây cho người dùng lựa chọn',
            rate: 'danh gia',
        }
    },
    {
        id: 20,
        name: "Lays kem chua hành",
        price: 10000,
        quantity: 2000,
        image: '../asset/tong_hop_do_an/Lays/kemchuahanh.jpg',
        sale: 50,
        sold: 1.7,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Lays',
                Han_su_dung:'12 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'68g',
                Thanh_phan:'Khoai tây, dầu thực vật, đường, muối, hương tự nhiên và giống tự nhiên, chất điều vị, gia vị (tỏi, hành, ớt, gừng), bột nước tương tảo biển, dầu đậu nành,',
                From:'Hà Nội',
            },
            describe: 'Snack Khoai tây Lays đủ vị gói nhỏ và gói lớn thuộc top sản phẩm snack khoai tây bán chạy, sản phẩm được nhiều người đón nhận, đánh giá tích cực và chưa bao giờ hết “HOT” tại thị trường Việt Nam. <br> Lays là nhãn hãng snack khoai tây số 1 thế giới đến từ Mỹ. <br> Trực thuộc tập đoàn danh tiếng PepsiCo, Lays đã có mặt ở hơn 100 quốc gia và chinh phục được sự yêu thích của hàng triệu người trên toàn thế giới. <br> Snack Khoai tây Lays đủ vị gói nhỏ và gói lớn có nhiều hương vị thơm ngon khó cưỡng, kích thích vị giác với giá thành khá thấp.  <br> Có đầy đủ các vị snack khoai tây cho người dùng lựa chọn',
            rate: 'danh gia',
        }
    },
    {
        id: 21,
        name: "Lays phố hà nội",
        price: 10000,
        quantity: 2500,
        image: '../asset/tong_hop_do_an/Lays/phohanoi.jpg',
        sale: 50,
        sold: 2.3,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Lays',
                Han_su_dung:'12 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'68g',
                Thanh_phan:'Khoai tây, dầu thực vật, đường, muối, hương tự nhiên và giống tự nhiên, chất điều vị, gia vị (tỏi, hành, ớt, gừng), bột nước tương tảo biển, dầu đậu nành,',
                From:'Hà Nội',
            },
            describe: 'Snack Khoai tây Lays đủ vị gói nhỏ và gói lớn thuộc top sản phẩm snack khoai tây bán chạy, sản phẩm được nhiều người đón nhận, đánh giá tích cực và chưa bao giờ hết “HOT” tại thị trường Việt Nam. <br> Lays là nhãn hãng snack khoai tây số 1 thế giới đến từ Mỹ. <br> Trực thuộc tập đoàn danh tiếng PepsiCo, Lays đã có mặt ở hơn 100 quốc gia và chinh phục được sự yêu thích của hàng triệu người trên toàn thế giới. <br> Snack Khoai tây Lays đủ vị gói nhỏ và gói lớn có nhiều hương vị thơm ngon khó cưỡng, kích thích vị giác với giá thành khá thấp.  <br> Có đầy đủ các vị snack khoai tây cho người dùng lựa chọn',
            rate: 'danh gia',
        }
    },
    {
        id: 22,
        name: "Lays sườn nướng",
        price: 10000,
        quantity: 3000,
        image: '../asset/tong_hop_do_an/Lays/suonnuong.jpg',
        sale: 50,
        sold: 3.2,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Lays',
                Han_su_dung:'12 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'68g',
                Thanh_phan:'Khoai tây, dầu thực vật, đường, muối, hương tự nhiên và giống tự nhiên, chất điều vị, gia vị (tỏi, hành, ớt, gừng), bột nước tương tảo biển, dầu đậu nành,',
                From:'Hà Nội',
            },
            describe: 'Snack Khoai tây Lays đủ vị gói nhỏ và gói lớn thuộc top sản phẩm snack khoai tây bán chạy, sản phẩm được nhiều người đón nhận, đánh giá tích cực và chưa bao giờ hết “HOT” tại thị trường Việt Nam. <br> Lays là nhãn hãng snack khoai tây số 1 thế giới đến từ Mỹ. <br> Trực thuộc tập đoàn danh tiếng PepsiCo, Lays đã có mặt ở hơn 100 quốc gia và chinh phục được sự yêu thích của hàng triệu người trên toàn thế giới. <br> Snack Khoai tây Lays đủ vị gói nhỏ và gói lớn có nhiều hương vị thơm ngon khó cưỡng, kích thích vị giác với giá thành khá thấp.  <br> Có đầy đủ các vị snack khoai tây cho người dùng lựa chọn',
            rate: 'danh gia',
        }
    },
    {
        id: 23,
        name: "Lays tôm hùm",
        price: 20000,
        quantity: 2000,
        image: '../asset/tong_hop_do_an/Lays/tomhum.jpg',
        sale: 50,
        sold: 1.8,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Lays',
                Han_su_dung:'12 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'68g',
                Thanh_phan:'Khoai tây, dầu thực vật, đường, muối, hương tự nhiên và giống tự nhiên, chất điều vị, gia vị (tỏi, hành, ớt, gừng), bột nước tương tảo biển, dầu đậu nành,',
                From:'Hà Nội',
            },
            describe: 'Snack Khoai tây Lays đủ vị gói nhỏ và gói lớn thuộc top sản phẩm snack khoai tây bán chạy, sản phẩm được nhiều người đón nhận, đánh giá tích cực và chưa bao giờ hết “HOT” tại thị trường Việt Nam. <br> Lays là nhãn hãng snack khoai tây số 1 thế giới đến từ Mỹ. <br> Trực thuộc tập đoàn danh tiếng PepsiCo, Lays đã có mặt ở hơn 100 quốc gia và chinh phục được sự yêu thích của hàng triệu người trên toàn thế giới. <br> Snack Khoai tây Lays đủ vị gói nhỏ và gói lớn có nhiều hương vị thơm ngon khó cưỡng, kích thích vị giác với giá thành khá thấp.  <br> Có đầy đủ các vị snack khoai tây cho người dùng lựa chọn',
            rate: 'danh gia',
        }
    },
    {
        id: 24,
        name: "Lays truffle",
        price: 10000,
        quantity: 2500,
        image: '../asset/tong_hop_do_an/Lays/truffle.jpg',
        sale: 50,
        sold: 1.5,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Lays',
                Han_su_dung:'12 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'68g',
                Thanh_phan:'Khoai tây, dầu thực vật, đường, muối, hương tự nhiên và giống tự nhiên, chất điều vị, gia vị (tỏi, hành, ớt, gừng), bột nước tương tảo biển, dầu đậu nành,',
                From:'Hà Nội',
            },
            describe: 'Snack Khoai tây Lays đủ vị gói nhỏ và gói lớn thuộc top sản phẩm snack khoai tây bán chạy, sản phẩm được nhiều người đón nhận, đánh giá tích cực và chưa bao giờ hết “HOT” tại thị trường Việt Nam. <br> Lays là nhãn hãng snack khoai tây số 1 thế giới đến từ Mỹ. <br> Trực thuộc tập đoàn danh tiếng PepsiCo, Lays đã có mặt ở hơn 100 quốc gia và chinh phục được sự yêu thích của hàng triệu người trên toàn thế giới. <br> Snack Khoai tây Lays đủ vị gói nhỏ và gói lớn có nhiều hương vị thơm ngon khó cưỡng, kích thích vị giác với giá thành khá thấp.  <br> Có đầy đủ các vị snack khoai tây cho người dùng lựa chọn',
            rate: 'danh gia',
        }
    },
    {
        id: 25,
        name: "Ostar cua sốt",
        price: 8000,
        quantity: 2000,
        image: '../asset/tong_hop_do_an/ostars/cuasot.jpg',
        sale: 50,
        sold: 2.0,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
             info_detail:
            {
                Thuong_hieu:'Ostar',
                Han_su_dung:'12 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'88g',
                Thanh_phan:' Khoai tây tươi, dầu thực vật, bột gia vị cua, (đường, maltodextrin, muối, bột sữa, chất điều vị mononatri glutamat (E621), bột hành, bột tỏi,), dầu chiết xuất từ cây hương thảo',
                From:'Hà Nội',
            },
            describe: 'OStar là một trong những thương hiệu bánh snack nổi tiếng và chất lượng nhất trên thị trường Việt Nam thuộc công ty chuyên sản xuất bánh kẹo đến từ Hàn Quốc Orion. <br> Bánh snack Ostar được làm hoàn toàn từ khoai tây tươi tự nhiên đã được chọn lựa kĩ càng trên nông trường Đà Lạt. <br> Sản phẩm mang đến cho người tiêu dùng những miếng bánh vàng ươm, giòn và giữ nguyên mùi vị của khoai tây kết hợp cùng một số hương vị khác. <br> Bánh còn đượv đảm bảo về chất lượng và vệ sinh an toàn thực phẩm không gây ảnh hưởng đến sức khoẻ người tiêu dùng.',
            rate: 'danh gia',
        }
    },
    {
        id: 26,
        name: "Ostar kim chi",
        price: 8000,
        quantity: 3000,
        image: '../asset/tong_hop_do_an/ostars/kimchi.jpg',
        sale: 50,
        sold: 4.2,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
             info_detail:
            {
                Thuong_hieu:'Ostar',
                Han_su_dung:'12 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'88g',
                Thanh_phan:' Khoai tây tươi, dầu thực vật, bột gia vị cua, (đường, maltodextrin, muối, bột sữa, chất điều vị mononatri glutamat (E621), bột hành, bột tỏi,), dầu chiết xuất từ cây hương thảo',
                From:'Hà Nội',
            },
            describe: 'OStar là một trong những thương hiệu bánh snack nổi tiếng và chất lượng nhất trên thị trường Việt Nam thuộc công ty chuyên sản xuất bánh kẹo đến từ Hàn Quốc Orion. <br> Bánh snack Ostar được làm hoàn toàn từ khoai tây tươi tự nhiên đã được chọn lựa kĩ càng trên nông trường Đà Lạt. <br> Sản phẩm mang đến cho người tiêu dùng những miếng bánh vàng ươm, giòn và giữ nguyên mùi vị của khoai tây kết hợp cùng một số hương vị khác. <br> Bánh còn đượv đảm bảo về chất lượng và vệ sinh an toàn thực phẩm không gây ảnh hưởng đến sức khoẻ người tiêu dùng.',
            rate: 'danh gia',
        }
    },
    {
        id: 27,
        name: "Ostar rong biển",
        price: 8000,
        quantity: 2500,
        image: '../asset/tong_hop_do_an/ostars/rongbien.jpg',
        sale: 50,
        sold: 2.0,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
             info_detail:
            {
                Thuong_hieu:'Ostar',
                Han_su_dung:'12 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'88g',
                Thanh_phan:' Khoai tây tươi, dầu thực vật, bột gia vị cua, (đường, maltodextrin, muối, bột sữa, chất điều vị mononatri glutamat (E621), bột hành, bột tỏi,), dầu chiết xuất từ cây hương thảo',
                From:'Hà Nội',
            },
            describe: 'OStar là một trong những thương hiệu bánh snack nổi tiếng và chất lượng nhất trên thị trường Việt Nam thuộc công ty chuyên sản xuất bánh kẹo đến từ Hàn Quốc Orion. <br> Bánh snack Ostar được làm hoàn toàn từ khoai tây tươi tự nhiên đã được chọn lựa kĩ càng trên nông trường Đà Lạt. <br> Sản phẩm mang đến cho người tiêu dùng những miếng bánh vàng ươm, giòn và giữ nguyên mùi vị của khoai tây kết hợp cùng một số hương vị khác. <br> Bánh còn đượv đảm bảo về chất lượng và vệ sinh an toàn thực phẩm không gây ảnh hưởng đến sức khoẻ người tiêu dùng.',
            rate: 'danh gia',
        }
    },
    {
        id: 28,
        name: "Ostar muối",
        price: 8000,
        quantity: 2000,
        image: '../asset/tong_hop_do_an/ostars/salt.jpg',
        sale: 50,
        sold: 2.0,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
             info_detail:
            {
                Thuong_hieu:'Ostar',
                Han_su_dung:'12 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'88g',
                Thanh_phan:' Khoai tây tươi, dầu thực vật, bột gia vị cua, (đường, maltodextrin, muối, bột sữa, chất điều vị mononatri glutamat (E621), bột hành, bột tỏi,), dầu chiết xuất từ cây hương thảo',
                From:'Hà Nội',
            },
            describe: 'OStar là một trong những thương hiệu bánh snack nổi tiếng và chất lượng nhất trên thị trường Việt Nam thuộc công ty chuyên sản xuất bánh kẹo đến từ Hàn Quốc Orion. <br> Bánh snack Ostar được làm hoàn toàn từ khoai tây tươi tự nhiên đã được chọn lựa kĩ càng trên nông trường Đà Lạt. <br> Sản phẩm mang đến cho người tiêu dùng những miếng bánh vàng ươm, giòn và giữ nguyên mùi vị của khoai tây kết hợp cùng một số hương vị khác. <br> Bánh còn đượv đảm bảo về chất lượng và vệ sinh an toàn thực phẩm không gây ảnh hưởng đến sức khoẻ người tiêu dùng.',
            rate: 'danh gia',
        }
    },
    {
        id: 29,
        name: "Ostar trứng muối",
        price: 8000,
        quantity: 2000,
        image: '../asset/tong_hop_do_an/ostars/trungmuoi.jpg',
        sale: 50,
        sold: 2.0,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
             info_detail:
            {
                Thuong_hieu:'Ostar',
                Han_su_dung:'12 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'88g',
                Thanh_phan:' Khoai tây tươi, dầu thực vật, bột gia vị cua, (đường, maltodextrin, muối, bột sữa, chất điều vị mononatri glutamat (E621), bột hành, bột tỏi,), dầu chiết xuất từ cây hương thảo',
                From:'Hà Nội',
            },
            describe: 'OStar là một trong những thương hiệu bánh snack nổi tiếng và chất lượng nhất trên thị trường Việt Nam thuộc công ty chuyên sản xuất bánh kẹo đến từ Hàn Quốc Orion. <br> Bánh snack Ostar được làm hoàn toàn từ khoai tây tươi tự nhiên đã được chọn lựa kĩ càng trên nông trường Đà Lạt. <br> Sản phẩm mang đến cho người tiêu dùng những miếng bánh vàng ươm, giòn và giữ nguyên mùi vị của khoai tây kết hợp cùng một số hương vị khác. <br> Bánh còn đượv đảm bảo về chất lượng và vệ sinh an toàn thực phẩm không gây ảnh hưởng đến sức khoẻ người tiêu dùng.',
            rate: 'danh gia',
        }
    },
    {
        id: 30,
        name: "Pinnatsu cay",
        price: 15000,
        quantity: 2300,
        image: '../asset/tong_hop_do_an/pinnatsucay/pinacay.jpg',
        sale: 50,
        sold: 2.0,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Oishi',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'80g',
                Thanh_phan:'Đậu phộng 40%, bột mì, tinh bột biến tính, đường, mạch nha, Bột ớt, dầu ăn, hương nước cốt dừa, muối i-ốt, bột ngọt và chất chống oxy hoá',
                From:'Hà Nội',
            },
            describe: 'Oishi là thương hiệu bánh kẹo nổi tiếng được nhiều người yêu thích tại Việt Nam. Một trong những sản phẩm nổi bật nhất của thương hiệu này là các loại bánh snack Oishi phô mai, snack cua Crab Me, snack nhân đậu phộng Pinattsu, snack que nhân kem Akiko,.. <br> Snack bim bim Oishi đủ vị gói lớn thuộc top sản phẩm snack ăn vặt tuổi thơ bán chạy, sản phẩm được nhiều người đón nhận, đánh giá tích cực và chưa bao giờ hết “HOT” tại thị trường Việt Nam..',
            rate: 'danh gia',
        }
    },
    {
        id: 31,
        name: "Pinnatsu dừa",
        price: 15000,
        quantity: 2000,
        image: '../asset/tong_hop_do_an/pinnatsudua/pinadua.jpg',
        sale: 50,
        sold: 2.0,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Oishi',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'80g',
                Thanh_phan:'Đậu phộng 40%, bột mì, tinh bột biến tính, đường, mạch nha, Bột ớt, dầu ăn, hương nước cốt dừa, muối i-ốt, bột ngọt và chất chống oxy hoá',
                From:'Hà Nội',
            },
            describe: 'Oishi là thương hiệu bánh kẹo nổi tiếng được nhiều người yêu thích tại Việt Nam. Một trong những sản phẩm nổi bật nhất của thương hiệu này là các loại bánh snack Oishi phô mai, snack cua Crab Me, snack nhân đậu phộng Pinattsu, snack que nhân kem Akiko,.. <br> Snack bim bim Oishi đủ vị gói lớn thuộc top sản phẩm snack ăn vặt tuổi thơ bán chạy, sản phẩm được nhiều người đón nhận, đánh giá tích cực và chưa bao giờ hết “HOT” tại thị trường Việt Nam..',
            rate: 'danh gia',
        }
    },
    {
        id: 32,
        name: "Poca phồng tôm",
        price: 7000,
        quantity: 3400,
        image: '../asset/tong_hop_do_an/poca/banhphongtom.jpg',
        sale: 50,
        sold: 2.3,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Orion',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'40g',
                Thanh_phan:'Bột mì, tinh bột sắn, dầu thực vật, bột gia vị tôm, bột bắp, bột gia vị  (đường, muối, hương tự nhiên, chất điều vị E621, E627 và E631)',
                From:'Hà Nội',
            },
            describe: 'Snack Poca đủ vị giòn rụm gói nhỏ và gói lớn thuộc top sản phẩm snack bim bim ăn vặt bán chạy, sản phẩm được nhiều người đón nhận, đánh giá tích cực và chưa bao giờ hết “HOT” tại thị trường Việt Nam. <br> Snack Poca là nhãn hàng snack nổi tiếng trực thuộc tập đoàn danh tiếng PepsiCo, bim bim Poca đã có mặt trên nhiều quốc gia và chinh phục được sự yêu thích của hàng triệu người trên toàn thế giới. <br> Cùng mở các gói Snack Poca Nhiều Hương Vị để khai tiệc với bạn bè trong những giờ giải lao thú vị. <br> Từng miếng bánh thơm ngon, giòn rụm, nhiều hương vị hấp dẫn và hình dáng vui nhộn sẽ làm bạn cứ muốn cùng ăn, cùng chia sẻ với bạn bè trong những bữa tiệc vui bất tận',
            rate: 'danh gia',
        }
    },
    {
        id: 33,
        name: "Poca bbq",
        price: 8000,
        quantity: 3400,
        image: '../asset/tong_hop_do_an/poca/bbq.jpg',
        sale: 50,
        sold: 2.5,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Orion',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'40g',
                Thanh_phan:'Bột mì, tinh bột sắn, dầu thực vật, bột gia vị bò, bột bắp, bột gia vị  (đường, muối, hương tự nhiên, chất điều vị E621, E627 và E631)',
                From:'Hà Nội',
            },
            describe: 'Snack Poca đủ vị giòn rụm gói nhỏ và gói lớn thuộc top sản phẩm snack bim bim ăn vặt bán chạy, sản phẩm được nhiều người đón nhận, đánh giá tích cực và chưa bao giờ hết “HOT” tại thị trường Việt Nam. <br> Snack Poca là nhãn hàng snack nổi tiếng trực thuộc tập đoàn danh tiếng PepsiCo, bim bim Poca đã có mặt trên nhiều quốc gia và chinh phục được sự yêu thích của hàng triệu người trên toàn thế giới. <br> Cùng mở các gói Snack Poca Nhiều Hương Vị để khai tiệc với bạn bè trong những giờ giải lao thú vị. <br> Từng miếng bánh thơm ngon, giòn rụm, nhiều hương vị hấp dẫn và hình dáng vui nhộn sẽ làm bạn cứ muốn cùng ăn, cùng chia sẻ với bạn bè trong những bữa tiệc vui bất tận',
            rate: 'danh gia',
        }
    },
    {
        id: 34,
        name: "Poca bí đỏ nướng",
        price: 8000,
        quantity: 1700,
        image: '../asset/tong_hop_do_an/Poca/bidonuong.jpg',
        sale: 50,
        sold: 1.5,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Orion',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'40g',
                Thanh_phan:'Bột mì, tinh bột sắn, dầu thực vật, bột gia vị bí đỏ, bột bắp, bột gia vị  (đường, muối, hương tự nhiên, chất điều vị E621, E627 và E631),...',
                From:'Hà Nội',
            },
            describe: 'Snack Poca đủ vị giòn rụm gói nhỏ và gói lớn thuộc top sản phẩm snack bim bim ăn vặt bán chạy, sản phẩm được nhiều người đón nhận, đánh giá tích cực và chưa bao giờ hết “HOT” tại thị trường Việt Nam. <br> Snack Poca là nhãn hàng snack nổi tiếng trực thuộc tập đoàn danh tiếng PepsiCo, bim bim Poca đã có mặt trên nhiều quốc gia và chinh phục được sự yêu thích của hàng triệu người trên toàn thế giới. <br> Cùng mở các gói Snack Poca Nhiều Hương Vị để khai tiệc với bạn bè trong những giờ giải lao thú vị. <br> Từng miếng bánh thơm ngon, giòn rụm, nhiều hương vị hấp dẫn và hình dáng vui nhộn sẽ làm bạn cứ muốn cùng ăn, cùng chia sẻ với bạn bè trong những bữa tiệc vui bất tận!',
            rate: 'danh gia',
        }
    },
    {
        id: 35,
        name: "Poca bò lúc lắc",
        price: 10000,
        quantity: 2600,
        image: '../asset/tong_hop_do_an/poca/boluclac.jpg',
        sale: 50,
        sold: 2.3,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Orion',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'40g',
                Thanh_phan:'Bột mì, tinh bột sắn, dầu thực vật, bột gia vị bò, bột bắp, bột gia vị  (đường, muối, hương tự nhiên, chất điều vị E621, E627 và E631),...',
                From:'Hà Nội',
            },
            describe: 'Snack Poca đủ vị giòn rụm gói nhỏ và gói lớn thuộc top sản phẩm snack bim bim ăn vặt bán chạy, sản phẩm được nhiều người đón nhận, đánh giá tích cực và chưa bao giờ hết “HOT” tại thị trường Việt Nam. <br> Snack Poca là nhãn hàng snack nổi tiếng trực thuộc tập đoàn danh tiếng PepsiCo, bim bim Poca đã có mặt trên nhiều quốc gia và chinh phục được sự yêu thích của hàng triệu người trên toàn thế giới. <br> Cùng mở các gói Snack Poca Nhiều Hương Vị để khai tiệc với bạn bè trong những giờ giải lao thú vị. <br> Từng miếng bánh thơm ngon, giòn rụm, nhiều hương vị hấp dẫn và hình dáng vui nhộn sẽ làm bạn cứ muốn cùng ăn, cùng chia sẻ với bạn bè trong những bữa tiệc vui bất tận',
            rate: 'danh gia',
        }
    },
    {
        id: 36,
        name: "Poca gà cay",
        price: 10000,
        quantity: 2000,
        image: '../asset/tong_hop_do_an/poca/gaquay.jpg',
        sale: 50,
        sold: 2.0,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Orion',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'40g',
                Thanh_phan:'Bột mì, tinh bột sắn, dầu thực vật, bột gia vị gà, bột bắp, bột gia vị  (đường, muối, hương tự nhiên, chất điều vị E621, E627 và E631),...',
                From:'Hà Nội',
            },
            describe: 'Snack Poca đủ vị giòn rụm gói nhỏ và gói lớn thuộc top sản phẩm snack bim bim ăn vặt bán chạy, sản phẩm được nhiều người đón nhận, đánh giá tích cực và chưa bao giờ hết “HOT” tại thị trường Việt Nam. <br> Snack Poca là nhãn hàng snack nổi tiếng trực thuộc tập đoàn danh tiếng PepsiCo, bim bim Poca đã có mặt trên nhiều quốc gia và chinh phục được sự yêu thích của hàng triệu người trên toàn thế giới. <br> Cùng mở các gói Snack Poca Nhiều Hương Vị để khai tiệc với bạn bè trong những giờ giải lao thú vị. <br> Từng miếng bánh thơm ngon, giòn rụm, nhiều hương vị hấp dẫn và hình dáng vui nhộn sẽ làm bạn cứ muốn cùng ăn, cùng chia sẻ với bạn bè trong những bữa tiệc vui bất tận',
            rate: 'danh gia',
        }
    },
    {
        id: 37,
        name: "Poca mực cay",
        price: 10000,
        quantity: 2000,
        image: '../asset/tong_hop_do_an/poca/muoiot.jpg',
        sale: 50,
        sold: 2.0,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Orion',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'40g',
                Thanh_phan:'Bột mì, tinh bột sắn, dầu thực vật, bột gia vị mực, bột bắp, bột gia vị  (đường, muối, hương tự nhiên, chất điều vị E621, E627 và E631),...',
                From:'Hà Nội',
            },
            describe: 'Snack Poca đủ vị giòn rụm gói nhỏ và gói lớn thuộc top sản phẩm snack bim bim ăn vặt bán chạy, sản phẩm được nhiều người đón nhận, đánh giá tích cực và chưa bao giờ hết “HOT” tại thị trường Việt Nam. <br> Snack Poca là nhãn hàng snack nổi tiếng trực thuộc tập đoàn danh tiếng PepsiCo, bim bim Poca đã có mặt trên nhiều quốc gia và chinh phục được sự yêu thích của hàng triệu người trên toàn thế giới. <br> Cùng mở các gói Snack Poca Nhiều Hương Vị để khai tiệc với bạn bè trong những giờ giải lao thú vị. <br> Từng miếng bánh thơm ngon, giòn rụm, nhiều hương vị hấp dẫn và hình dáng vui nhộn sẽ làm bạn cứ muốn cùng ăn, cùng chia sẻ với bạn bè trong những bữa tiệc vui bất tận',
            rate: 'danh gia',
        }
    },
    {
        id: 38,
        name: "Poca que giòn phô mai",
        price: 10000,
        quantity: 2000,
        image: '../asset/tong_hop_do_an/poca/quegionphomai.jpg',
        sale: 50,
        sold: 1.8,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Orion',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'40g',
                Thanh_phan:'Bột mì, tinh bột sắn, dầu thực vật, bột gia vị phô mai, bột bắp, bột gia vị  (đường, muối, hương tự nhiên, chất điều vị E621, E627 và E631),...',
                From:'Hà Nội',
            },
            describe: 'Snack Poca đủ vị giòn rụm gói nhỏ và gói lớn thuộc top sản phẩm snack bim bim ăn vặt bán chạy, sản phẩm được nhiều người đón nhận, đánh giá tích cực và chưa bao giờ hết “HOT” tại thị trường Việt Nam. <br> Snack Poca là nhãn hàng snack nổi tiếng trực thuộc tập đoàn danh tiếng PepsiCo, bim bim Poca đã có mặt trên nhiều quốc gia và chinh phục được sự yêu thích của hàng triệu người trên toàn thế giới. <br> Cùng mở các gói Snack Poca Nhiều Hương Vị để khai tiệc với bạn bè trong những giờ giải lao thú vị. <br> Từng miếng bánh thơm ngon, giòn rụm, nhiều hương vị hấp dẫn và hình dáng vui nhộn sẽ làm bạn cứ muốn cùng ăn, cùng chia sẻ với bạn bè trong những bữa tiệc vui bất tận',
            rate: 'danh gia',
        }
    },
    {
        id: 39,
        name: "Poca tôm hùm nướng",
        price: 10000,
        quantity: 2000,
        image: '../asset/tong_hop_do_an/poca/tomhumnuong.jpg',
        sale: 50,
        sold: 2.0,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Oriom',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'40g',
                Thanh_phan:'Bột mì, tinh bột sắn, dầu thực vật, bột gia vị tôm, bột bắp, bột gia vị  (đường, muối, hương tự nhiên, chất điều vị E621, E627 và E631),...',
                From:'Hà Nội',
            },
            describe: 'Snack Poca đủ vị giòn rụm gói nhỏ và gói lớn thuộc top sản phẩm snack bim bim ăn vặt bán chạy, sản phẩm được nhiều người đón nhận, đánh giá tích cực và chưa bao giờ hết “HOT” tại thị trường Việt Nam. <br> Snack Poca là nhãn hàng snack nổi tiếng trực thuộc tập đoàn danh tiếng PepsiCo, bim bim Poca đã có mặt trên nhiều quốc gia và chinh phục được sự yêu thích của hàng triệu người trên toàn thế giới. <br> Cùng mở các gói Snack Poca Nhiều Hương Vị để khai tiệc với bạn bè trong những giờ giải lao thú vị. <br> Từng miếng bánh thơm ngon, giòn rụm, nhiều hương vị hấp dẫn và hình dáng vui nhộn sẽ làm bạn cứ muốn cùng ăn, cùng chia sẻ với bạn bè trong những bữa tiệc vui bất tận',
            rate: 'danh gia',
        }
    },
    {
        id: 40,
        name: "Poca xóc bò",
        price: 10000,
        quantity: 2000,
        image: '../asset/tong_hop_do_an/poca/xocbo.jpg',
        sale: 50,
        sold: 2.0,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Orion',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'40g',
                Thanh_phan:'Bột mì, tinh bột sắn, dầu thực vật, bột gia vị bò, bột bắp, bột gia vị  (đường, muối, hương tự nhiên, chất điều vị E621, E627 và E631),...',
                From:'Hà Nội',
            },
            describe: 'Snack Poca đủ vị giòn rụm gói nhỏ và gói lớn thuộc top sản phẩm snack bim bim ăn vặt bán chạy, sản phẩm được nhiều người đón nhận, đánh giá tích cực và chưa bao giờ hết “HOT” tại thị trường Việt Nam. <br> Snack Poca là nhãn hàng snack nổi tiếng trực thuộc tập đoàn danh tiếng PepsiCo, bim bim Poca đã có mặt trên nhiều quốc gia và chinh phục được sự yêu thích của hàng triệu người trên toàn thế giới. <br> Cùng mở các gói Snack Poca Nhiều Hương Vị để khai tiệc với bạn bè trong những giờ giải lao thú vị. <br> Từng miếng bánh thơm ngon, giòn rụm, nhiều hương vị hấp dẫn và hình dáng vui nhộn sẽ làm bạn cứ muốn cùng ăn, cùng chia sẻ với bạn bè trong những bữa tiệc vui bất tận',
            rate: 'danh gia',
        }
    },
    {
        id: 41,
        name: "Rong biển bigbang ko cay",
        price: 60000,
        quantity: 1300,
        image: '../asset/tong_hop_do_an/rongbienbigbangkhongcay/rongkocay.jpg',
        sale: 50,
        sold: 1.3,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Tao Kae Noi',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'68g',
                Thanh_phan:'Tảo Biển, Đường, Muối, Gia Vị, Protein Thực Vật Thủy Phân, Đậu Nành Lên Men, Bột mực, Chất Điều Vị (E631, E627), mù tạt, lúa mì',
                From:'Hà Nội',
            },
            describe: 'Snack Rong Biển Tao Kae Noi BIG BANG được làm bằng phương pháp nướng truyền thống giúp rong biển vẫn giữ được đặc tính tự nhiên, đặc biệt là các dưỡng chất được bảo tồn… <br> Quy trình nướng chuyên biệt nên an toàn cho sức khỏe của bạn, đặc biệt rất thơm ngon, giòn tan và có mùi vị đặc trưng. <br> Ngoài ra, lá rong biển nướng giòn tẩm vị đậm đà, là món ăn vặt phổ biến tại Thái, các fan rong biển không thể bỏ qua',
            rate: 'danh gia',
        }
    },
    {
        id: 42,
        name: "Rong biển bigbang cay",
        price: 55000,
        quantity: 1400,
        image: '../asset/tong_hop_do_an/rongbienbingbangcay/rongcay.jpg',
        sale: 50,
        sold: 1.0,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Tao Kae Noi',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'40g',
                Thanh_phan:'Tảo Biển, Đường, Muối, Gia Vị, ớt, Protein Thực Vật Thủy Phân, Đậu Nành Lên Men, Bột mực, Chất Điều Vị (E631, E627), mù tạt, lúa mì',
                From:'Hà Nội',
            },
            describe: 'Snack Rong Biển Tao Kae Noi BIG BANG được làm bằng phương pháp nướng truyền thống giúp rong biển vẫn giữ được đặc tính tự nhiên, đặc biệt là các dưỡng chất được bảo tồn… <br> Quy trình nướng chuyên biệt nên an toàn cho sức khỏe của bạn, đặc biệt rất thơm ngon, giòn tan và có mùi vị đặc trưng. <br> Ngoài ra, lá rong biển nướng giòn tẩm vị đậm đà, là món ăn vặt phổ biến tại Thái, các fan rong biển không thể bỏ qua.',
            rate: 'danh gia',
        }
    },
    {
        id: 43,
        name: "Rong biển cuốn cay",
        price: 10000,
        quantity: 3400,
        image: '../asset/tong_hop_do_an/rongbiencuoncay/rongcuoncay.jpg',
        sale: 50,
        sold: 2.5,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Tao Kae Noi',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'40g',
                Thanh_phan:'Tảo Biển, Đường, Muối, Gia Vị, ớt, Protein Thực Vật Thủy Phân, Đậu Nành Lên Men, Bột mực, Chất Điều Vị (E631, E627), mù tạt, lúa mì',
                From:'Hà Nội',
            },
            describe: 'Snack Rong Biển Tao Kae Noi BIG BANG được làm bằng phương pháp nướng truyền thống giúp rong biển vẫn giữ được đặc tính tự nhiên, đặc biệt là các dưỡng chất được bảo tồn… <br> Quy trình nướng chuyên biệt nên an toàn cho sức khỏe của bạn, đặc biệt rất thơm ngon, giòn tan và có mùi vị đặc trưng. <br> Ngoài ra, lá rong biển nướng giòn tẩm vị đậm đà, là món ăn vặt phổ biến tại Thái, các fan rong biển không thể bỏ qua',
            rate: 'danh gia',
        }
    },
    
    {
        id: 44,
        name: "Swing gateriyaki",
        price: 10000,
        quantity: 3000,
        image: '../asset/tong_hop_do_an/swings/gateriyaki.jpg',
        sale: 50,
        sold: 2.0,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Orion',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'58g',
                Thanh_phan:'Đường, nước, bột gạo, bột mì, bột gia vị thịt, gia vị tổng hợp, hương liệu, chất điều chỉnh tự nhiên, chất điều chỉnh độ acid',
                From:'Hà Nội',
            },
            describe: 'Bánh Snack khoai tây Swing Orion đủ vị gói nhỏ và gói lớn là sản phẩm của Orion là thương hiệu bánh kẹo nổi tiếng được nhiều người yêu thích từ Hàn Quốc. <br> Snack khoai tây Swing thuộc top sản phẩm snack khoai tây bán chạy, sản phẩm được nhiều người đón nhận, đánh giá tích cực và chưa bao giờ hết “HOT” tại thị trường Việt Nam. <br> Bánh Snack khoai tây Swing Orion đủ vị gói nhỏ và gói lớn có nhiều hương vị thơm ngon khó cưỡng, kích thích vị giác. Từng miếng snack giòn rụm được phủ một lớp gia vị đậm đà, thơm phức, tuyệt hảo. Ăn một miếng snack Swing, cảm nhận vị cay trong miệng, vị gà đậm đà, vị phô mai bùng nổ hay vị thơm béo từ tôm hùm, bò nướng, kích thích mọi giác quan.',
            rate: 'danh gia',
        }
    },
    {
        id: 45,
        name: "Swing honeybutter",
        price: 10000,
        quantity: 2000,
        image: '../asset/tong_hop_do_an/swings/honeybutter.jpg',
        sale: 50,
        sold: 2.5,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Orion',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'58g',
                Thanh_phan:'Đường, nước, bột gạo, bột mì, gia vị tổng hợp, gia vị mật ong, hương liệu, chất điều chỉnh tự nhiên, chất điều chỉnh độ acid',
                From:'Hà Nội',
            },
            describe: 'Bánh Snack khoai tây Swing Orion đủ vị gói nhỏ và gói lớn là sản phẩm của Orion là thương hiệu bánh kẹo nổi tiếng được nhiều người yêu thích từ Hàn Quốc. <br> Snack khoai tây Swing thuộc top sản phẩm snack khoai tây bán chạy, sản phẩm được nhiều người đón nhận, đánh giá tích cực và chưa bao giờ hết “HOT” tại thị trường Việt Nam. <br> Bánh Snack khoai tây Swing Orion đủ vị gói nhỏ và gói lớn có nhiều hương vị thơm ngon khó cưỡng, kích thích vị giác. Từng miếng snack giòn rụm được phủ một lớp gia vị đậm đà, thơm phức, tuyệt hảo. Ăn một miếng snack Swing, cảm nhận vị cay trong miệng, vị gà đậm đà, vị phô mai bùng nổ hay vị thơm béo từ tôm hùm, bò nướng, kích thích mọi giác quan.',
            rate: 'danh gia',
        }
    },
    {
        id: 46,
        name: "Swings bò nướng tiêu",
        price: 10000,
        quantity: 2300,
        image: '../asset/tong_hop_do_an/swings/maxbonuongtieu.jpg',
        sale: 50,
        sold: 2.1,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Orion',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'58g',
                Thanh_phan:'Đường, nước, bột gạo, bột mì, bột gia vị bò , tiêu đen, gia vị tổng hợp, hương liệu, chất điều chỉnh tự nhiên, chất điều chỉnh độ acid',
                From:'Hà Nội',
            },
            describe: 'Bánh Snack khoai tây Swing Orion đủ vị gói nhỏ và gói lớn là sản phẩm của Orion là thương hiệu bánh kẹo nổi tiếng được nhiều người yêu thích từ Hàn Quốc. <br> Snack khoai tây Swing thuộc top sản phẩm snack khoai tây bán chạy, sản phẩm được nhiều người đón nhận, đánh giá tích cực và chưa bao giờ hết “HOT” tại thị trường Việt Nam. <br> Bánh Snack khoai tây Swing Orion đủ vị gói nhỏ và gói lớn có nhiều hương vị thơm ngon khó cưỡng, kích thích vị giác. Từng miếng snack giòn rụm được phủ một lớp gia vị đậm đà, thơm phức, tuyệt hảo. Ăn một miếng snack Swing, cảm nhận vị cay trong miệng, vị gà đậm đà, vị phô mai bùng nổ hay vị thơm béo từ tôm hùm, bò nướng, kích thích mọi giác quan.',
            rate: 'danh gia',
        }
    },
    {
        id: 47,
        name: "Swings bít tết",
        price: 10000,
        quantity: 3000,
        image: '../asset/tong_hop_do_an/swings/sbittet.jpg',
        sale: 50,
        sold: 3.4,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Orion',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'58g',
                Thanh_phan:'Đường, nước, bột gạo, bột mì,bột gia vị bò, gia vị tổng hợp, hương liệu, chất điều chỉnh tự nhiên, chất điều chỉnh độ acid',
                From:'Hà Nội',
            },
            describe: 'Bánh Snack khoai tây Swing Orion đủ vị gói nhỏ và gói lớn là sản phẩm của Orion là thương hiệu bánh kẹo nổi tiếng được nhiều người yêu thích từ Hàn Quốc. <br> Snack khoai tây Swing thuộc top sản phẩm snack khoai tây bán chạy, sản phẩm được nhiều người đón nhận, đánh giá tích cực và chưa bao giờ hết “HOT” tại thị trường Việt Nam. <br> Bánh Snack khoai tây Swing Orion đủ vị gói nhỏ và gói lớn có nhiều hương vị thơm ngon khó cưỡng, kích thích vị giác. Từng miếng snack giòn rụm được phủ một lớp gia vị đậm đà, thơm phức, tuyệt hảo. Ăn một miếng snack Swing, cảm nhận vị cay trong miệng, vị gà đậm đà, vị phô mai bùng nổ hay vị thơm béo từ tôm hùm, bò nướng, kích thích mọi giác quan.',
            rate: 'danh gia',
        }
    },
    {
        id: 48,
        name: "Swimng tảo biển",
        price: 10000,
        quantity: 1700,
        image: '../asset/tong_hop_do_an/swings/taobien.jpg',
        sale: 50,
        sold: 2.0,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Orion',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'58g',
                Thanh_phan:'Khoai tây tươi, dầu thực vật, bột gia vị, muối, gai vị tảo biển, bột đậu nành, bột hành, bột cà chua, dầu chiết xuất từ cây hương thảo, chất điều chỉnh hương vị',
                From:'Hà Nội',
            },
            describe: 'Bánh Snack khoai tây Swing Orion đủ vị gói nhỏ và gói lớn là sản phẩm của Orion là thương hiệu bánh kẹo nổi tiếng được nhiều người yêu thích từ Hàn Quốc. <br> Snack khoai tây Swing thuộc top sản phẩm snack khoai tây bán chạy, sản phẩm được nhiều người đón nhận, đánh giá tích cực và chưa bao giờ hết “HOT” tại thị trường Việt Nam. <br> Bánh Snack khoai tây Swing Orion đủ vị gói nhỏ và gói lớn có nhiều hương vị thơm ngon khó cưỡng, kích thích vị giác. Từng miếng snack giòn rụm được phủ một lớp gia vị đậm đà, thơm phức, tuyệt hảo. Ăn một miếng snack Swing, cảm nhận vị cay trong miệng, vị gà đậm đà, vị phô mai bùng nổ hay vị thơm béo từ tôm hùm, bò nướng, kích thích mọi giác quan.',
            rate: 'danh gia',
        }
    },
    {
        id: 49,
        name: "Snack bắp ngọt",
        price: 6000,
        quantity: 3500,
        image: '../asset/tong_hop_do_an/tonghopsnackoishi/bapngot.jpg',
        sale: 50,
        sold: 2.5,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Oishi',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'80g',
                Thanh_phan:'Bắp (36%),Dầu Ăn (với chất chống oxi hóa(E32a,E3zt)),Bột Mì, Đường, Gia vị Phô Mai, Bột Gạo, Sữa bột, Muối I-ốt, Chất Điều Vị(E621),Maltodextrin, Chất Xơ Lúa Mì, chất Ổn định(E471(i)), Hương Bắp Nhân Tạo',
                From:'Hà Nội',
            },
            describe: 'Oishi là thương hiệu bánh kẹo nổi tiếng được nhiều người yêu thích tại Việt Nam. Một trong những sản phẩm nổi bật nhất của thương hiệu này là các loại bánh snack Oishi phô mai, snack cua Crab Me, snack nhân đậu phộng Pinattsu, snack que nhân kem Akiko,.. <br> Snack bim bim Oishi đủ vị gói lớn thuộc top sản phẩm snack ăn vặt tuổi thơ bán chạy, sản phẩm được nhiều người đón nhận, đánh giá tích cực và chưa bao giờ hết “HOT” tại thị trường Việt Nam..',
            rate: 'danh gia',
        }
    },
    {
        id: 50,
        name: "Snack bắp phô mai",
        price: 6000,
        quantity: 3400,
        image: '../asset/tong_hop_do_an/tonghopsnackoishi/bapphomai.jpg',
        sale: 50,
        sold: 3.0,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Oishi',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'80g',
                Thanh_phan:'Bắp (36%),Dầu Ăn (với chất chống oxi hóa(E32a,E3zt)),Bột Mì, Đường, Gia vị Phô Mai, Bột Gạo, Sữa bột, Muối I-ốt, Chất Điều Vị(E621),Maltodextrin, Chất Xơ Lúa Mì, chất Ổn định(E471(i)), Hương Bắp Nhân Tạo',
                From:'Hà Nội',
            },
            describe: 'Oishi là thương hiệu bánh kẹo nổi tiếng được nhiều người yêu thích tại Việt Nam. Một trong những sản phẩm nổi bật nhất của thương hiệu này là các loại bánh snack Oishi phô mai, snack cua Crab Me, snack nhân đậu phộng Pinattsu, snack que nhân kem Akiko,.. <br> Snack bim bim Oishi đủ vị gói lớn thuộc top sản phẩm snack ăn vặt tuổi thơ bán chạy, sản phẩm được nhiều người đón nhận, đánh giá tích cực và chưa bao giờ hết “HOT” tại thị trường Việt Nam..',
            rate: 'danh gia',
        }
    },
    {
        id: 51,
        name: "Snack bí đỏ",
        price: 6000,
        quantity: 4500,
        image: '../asset/tong_hop_do_an/tonghopsnackoishi/bido.jpg',
        sale: 50,
        sold: 4.5,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Oishi',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'80g',
                Thanh_phan:'Bột Mì, Tinh Bột Sắn, Dầu Ăn Bí Đỏ (2%) Đường, Bột Bò, Muối I-ốt, Bột Hành, Bột Tương, Bột Tỏi, Bột Ngọt, Bột Ớt Chiết Xuất Dành Dành Màu Thực Phẩm tổng hợp (E129) và Chất Chống Oxy hóa (E320 E321)',
                From:'Hà Nội',
            },
            describe: 'Oishi là thương hiệu bánh kẹo nổi tiếng được nhiều người yêu thích tại Việt Nam. Một trong những sản phẩm nổi bật nhất của thương hiệu này là các loại bánh snack Oishi phô mai, snack cua Crab Me, snack nhân đậu phộng Pinattsu, snack que nhân kem Akiko,.. <br> Snack bim bim Oishi đủ vị gói lớn thuộc top sản phẩm snack ăn vặt tuổi thơ bán chạy, sản phẩm được nhiều người đón nhận, đánh giá tích cực và chưa bao giờ hết “HOT” tại thị trường Việt Nam..',
            rate: 'danh gia',
        }
    },
    {
        id: 52,
        name: "Snack chay",
        price: 5000,
        quantity: 2000,
        image: '../asset/tong_hop_do_an/tonghopsnackoishi/chay.jpg',
        sale: 50,
        sold: 2.1,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Oishi',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'80g',
                Thanh_phan:'Đậu Hà Lan, Tinh Bột Sắn, Dầu Ăn ( với Chất Chống Oxy Hoá (E320, E321)), Khoai Tây Miếng, Đường, Bột Tỏi, Muối I-ốt, Nước Tương, Hương Thịt Chay Giống Tự Nhiên, Chất Điều Vị (E621).',
                From:'Hà Nội',
            },
            describe: 'Oishi là thương hiệu bánh kẹo nổi tiếng được nhiều người yêu thích tại Việt Nam. Một trong những sản phẩm nổi bật nhất của thương hiệu này là các loại bánh snack Oishi phô mai, snack cua Crab Me, snack nhân đậu phộng Pinattsu, snack que nhân kem Akiko,.. <br> Snack bim bim Oishi đủ vị gói lớn thuộc top sản phẩm snack ăn vặt tuổi thơ bán chạy, sản phẩm được nhiều người đón nhận, đánh giá tích cực và chưa bao giờ hết “HOT” tại thị trường Việt Nam..',
            rate: 'danh gia',
        }
    },
    {
        id: 53,
        name: "Snack đậu xanh",
        price: 5000,
        quantity: 2000,
        image: '../asset/tong_hop_do_an/tonghopsnackoishi/dauxanh.jpg',
        sale: 50,
        sold: 5.0,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Oishi',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'80g',
                Thanh_phan:'Bột Mì, Dầu Ăn (với Chất Chống Oxy Hóa (E320 và E321)), Bột Gạo, Bột Bắp, Đường, Đậu Xanh (6%), Sữa Gầy, Muối I-ốt, Hương Sữa Dừa Giống Tự Nhiên, Chất Nhũ Hóa (E471), Màu Thực Phẩm Tự Nhiên (E164), Màu Thực Phẩm Tổng Hợp (E133)',
                From:'Hà Nội',
            },
            describe: 'Oishi là thương hiệu bánh kẹo nổi tiếng được nhiều người yêu thích tại Việt Nam. Một trong những sản phẩm nổi bật nhất của thương hiệu này là các loại bánh snack Oishi phô mai, snack cua Crab Me, snack nhân đậu phộng Pinattsu, snack que nhân kem Akiko,.. <br> Snack bim bim Oishi đủ vị gói lớn thuộc top sản phẩm snack ăn vặt tuổi thơ bán chạy, sản phẩm được nhiều người đón nhận, đánh giá tích cực và chưa bao giờ hết “HOT” tại thị trường Việt Nam.. ',
            rate: 'danh gia',
        }
    },
    {
        id: 54,
        name: "Snack lula",
        price: 20000,
        quantity: 1500,
        image: '../asset/tong_hop_do_an/tonghopsnackoishi/lula.jpg',
        sale: 50,
        sold: 1.3,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Oishi',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'80g',
                Thanh_phan:'Bắp,Dầu Ăn với chất chống oxi hóa,Bột Mì, Đường, Gia vị Phô Mai, Bột Gạo, Sữa bột, Muối I-ốt, Chất Điều Vị',
                From:'Hà Nội',
            },
            describe: 'Oishi là thương hiệu bánh kẹo nổi tiếng được nhiều người yêu thích tại Việt Nam. Một trong những sản phẩm nổi bật nhất của thương hiệu này là các loại bánh snack Oishi phô mai, snack cua Crab Me, snack nhân đậu phộng Pinattsu, snack que nhân kem Akiko,.. <br> Snack bim bim Oishi đủ vị gói lớn thuộc top sản phẩm snack ăn vặt tuổi thơ bán chạy, sản phẩm được nhiều người đón nhận, đánh giá tích cực và chưa bao giờ hết “HOT” tại thị trường Việt Nam..',
            rate: 'danh gia',
        }
    },
    {
        id: 55,
        name: "Snack mực",
        price: 6000,
        quantity: 3600,
        image: '../asset/tong_hop_do_an/tonghopsnackoishi/muc.jpg',
        sale: 50,
        sold: 3.7,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Oishi',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'80g',
                Thanh_phan:'Bột mì. xốt tôm cay (gia vị tôm cay, dầu ăn (với chất chống oxy hóa), mạch nha, muối i ốt, chất điều vị, chất điều chỉnh acid, tinh bột sắn, đường, tinh bột bắp 6%, ớt mảnh, chất xơ, chất nhũ hóa, chất tạo xốp, màu thực phẩm tự nhiên',
                From:'Hà Nội',
            },
            describe: 'Oishi là thương hiệu bánh kẹo nổi tiếng được nhiều người yêu thích tại Việt Nam. Một trong những sản phẩm nổi bật nhất của thương hiệu này là các loại bánh snack Oishi phô mai, snack cua Crab Me, snack nhân đậu phộng Pinattsu, snack que nhân kem Akiko,.. <br> Snack bim bim Oishi đủ vị gói lớn thuộc top sản phẩm snack ăn vặt tuổi thơ bán chạy, sản phẩm được nhiều người đón nhận, đánh giá tích cực và chưa bao giờ hết “HOT” tại thị trường Việt Nam..',
            rate: 'danh gia',
        }
    },
    {
        id: 56,
        name: "Snack ớt xanh",
        price: 6000,
        quantity: 2100,
        image: '../asset/tong_hop_do_an/tonghopsnackoishi/otxanh.jpg',
        sale: 50,
        sold: 2.3,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Oishi',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'80g',
                Thanh_phan:'Bột Mì, Tinh Bột Sắn, Ớt xanh, Đường, Bột Bò, Muối I-ốt, Bột Hành, Bột Tương, Bột Tỏi, Bột Ngọt, Bột Ớt',
                From:'Hà Nội',
            },
            describe: 'Oishi là thương hiệu bánh kẹo nổi tiếng được nhiều người yêu thích tại Việt Nam. Một trong những sản phẩm nổi bật nhất của thương hiệu này là các loại bánh snack Oishi phô mai, snack cua Crab Me, snack nhân đậu phộng Pinattsu, snack que nhân kem Akiko,.. <br> Snack bim bim Oishi đủ vị gói lớn thuộc top sản phẩm snack ăn vặt tuổi thơ bán chạy, sản phẩm được nhiều người đón nhận, đánh giá tích cực và chưa bao giờ hết “HOT” tại thị trường Việt Nam..',
            rate: 'danh gia',
        }
    },
    {
        id: 57,
        name: "Snack phô mát miếng",
        price: 6000,
        quantity: 2100,
        image: '../asset/tong_hop_do_an/tonghopsnackoishi/phomatmieng.jpg',
        sale: 50,
        sold: 2.0,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Oishi',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'80g',
                Thanh_phan:'Bột Bắp, Tinh Bột Sắn, Dầu Ăn (với Chất Chống Oxy Hóa (E320 và E321)), Bột Phômai (3%), Bột Sữa Gầy, Muối I-ốt, Đường, Chất Điều Vị (E621), Bột Nổi',
                From:'Hà Nội',
            },
            describe: 'Oishi là thương hiệu bánh kẹo nổi tiếng được nhiều người yêu thích tại Việt Nam. Một trong những sản phẩm nổi bật nhất của thương hiệu này là các loại bánh snack Oishi phô mai, snack cua Crab Me, snack nhân đậu phộng Pinattsu, snack que nhân kem Akiko,.. <br> Snack bim bim Oishi đủ vị gói lớn thuộc top sản phẩm snack ăn vặt tuổi thơ bán chạy, sản phẩm được nhiều người đón nhận, đánh giá tích cực và chưa bao giờ hết “HOT” tại thị trường Việt Nam..',
            rate: 'danh gia',
        }
    },
    {
        id: 58,
        name: "Snack cà chua",
        price: 8000,
        quantity: 3400,
        image: '../asset/tong_hop_do_an/tonghopsnackoishi/tomato.jpg',
        sale: 50,
        sold: 2.0,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Oishi',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'80g',
                Thanh_phan:'Bột Mì, Tinh Bột Sắn, Cà chua, Đường, Bột Bò, Muối I-ốt, Bột Ngọt, chất điều chỉnh hương vị',
                From:'Hà Nội',
            },
            describe: 'Oishi là thương hiệu bánh kẹo nổi tiếng được nhiều người yêu thích tại Việt Nam. Một trong những sản phẩm nổi bật nhất của thương hiệu này là các loại bánh snack Oishi phô mai, snack cua Crab Me, snack nhân đậu phộng Pinattsu, snack que nhân kem Akiko,.. <br> Snack bim bim Oishi đủ vị gói lớn thuộc top sản phẩm snack ăn vặt tuổi thơ bán chạy, sản phẩm được nhiều người đón nhận, đánh giá tích cực và chưa bao giờ hết “HOT” tại thị trường Việt Nam..',
            rate: 'danh gia',
        }
    },
    {
        id: 59,
        name: "Snack tôm cay",
        price: 8000,
        quantity: 2000,
        image: '../asset/tong_hop_do_an/tonghopsnackoishi/tomcaydacbiet.jpg',
        sale: 50,
        sold: 2.5,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Oishi',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'80g',
                Thanh_phan:' Bột mì, tinh bột sắn,bột gia vị tôm, dầu thực vật, bột bắp, bột gia vị',
                From:'Hà Nội',
            },
            describe: 'Oishi là thương hiệu bánh kẹo nổi tiếng được nhiều người yêu thích tại Việt Nam. Một trong những sản phẩm nổi bật nhất của thương hiệu này là các loại bánh snack Oishi phô mai, snack cua Crab Me, snack nhân đậu phộng Pinattsu, snack que nhân kem Akiko,.. <br> Snack bim bim Oishi đủ vị gói lớn thuộc top sản phẩm snack ăn vặt tuổi thơ bán chạy, sản phẩm được nhiều người đón nhận, đánh giá tích cực và chưa bao giờ hết “HOT” tại thị trường Việt Nam..',
            rate: 'danh gia',
        }
    },
    {
        id: 60,
        name: "Snack tôm miếng",
        price: 7000,
        quantity: 1800,
        image: '../asset/tong_hop_do_an/tonghopsnackoishi/tommieng.jpg',
        sale: 50,
        sold: 1.5,
        category:'Snack',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Oishi',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'80g',
                Thanh_phan:' Bột mì, tinh bột sắn,bột gia vị tôm, dầu thực vật, bột bắp, bột gia vị',
                From:'Hà Nội',
            },
            describe: 'Oishi là thương hiệu bánh kẹo nổi tiếng được nhiều người yêu thích tại Việt Nam. Một trong những sản phẩm nổi bật nhất của thương hiệu này là các loại bánh snack Oishi phô mai, snack cua Crab Me, snack nhân đậu phộng Pinattsu, snack que nhân kem Akiko,.. <br> Snack bim bim Oishi đủ vị gói lớn thuộc top sản phẩm snack ăn vặt tuổi thơ bán chạy, sản phẩm được nhiều người đón nhận, đánh giá tích cực và chưa bao giờ hết “HOT” tại thị trường Việt Nam..',
            rate: 'danh gia',
        }
    },

    //Kẹo

    {
        id: 61,
        name: "Kẹo dẻo chip chip gấu",
        price: 15000,
        quantity: 2300,
        image: '../asset/anhkeodeo/keochipchipgau.jpg',
        sale: 50,
        sold: 2.0,
        category:'kẹo',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Orion',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'58g',
                Thanh_phan:'Đường , chất điều chỉnh vị, chất tạo màu , siro, bột năng',
                From:'Hà Nội',
            },
            describe: 'Kẹo dẻo chip chip đủ vị thuộc top những sản phẩm kẹo ăn vặt bán chạy nhất tại các hệ thống siêu thị lớn, nhận được rất nhiều review tích cực và săn đón tại thị trường Việt Nam. <br> Viên kẹo mềm dẻo, dai ngon với nhiều hương vị mới lạ.',
            rate: 'danh gia',
        }
    },
    {
        id: 62,
        name: "Ô mai gừng",
        price: 70000,
        quantity: 1300,
        image: '../asset/tong_hop_do_an/omaimogung/omai.jpg',
        sale: 50,
        sold: 1.0,
        category:'kẹo',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Hồng Lam',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'100g',
                Thanh_phan:' đường, me, gừng, gia vị, chất điều chỉnh gia vị , chất tạo màu',
                From:'Hà Nội',
            },
            describe: ' Ô mai được biết đến như một nét văn hóa ẩm thực truyền thống đặc sắc của xứ Kinh Kỳ. <br> Không chỉ với người Việt Nam, ô mai từ lâu đã được nhiều thực khách nước ngoài ưa chuộng. Ô mai xưa được xem là sự kết hợp hài hòa của tinh hoa đất Việt. <br> Bởi mỗi loại ô mai không phải chỉ để ăn cho vui, cho ngon mà đều có những công dụng nhất định đối với sức khỏe con người. Mùa nào thức ấy, mỗi loại ô mai đều có hương vị riêng. Tất cả cùng nhau tạo nên nét phong phú hấp dẫn của món ô mai ',
            rate: 'danh gia',
        }
    },
    
    {
        id: 63,
        name: "Soloca sỏi ",
        price: 20000,
        quantity: 1.3,
        image: '../asset/tong_hop_do_an/rockchocolate/socolasoi.jpg',
        sale: 50,
        sold: 1.2,
        category:'kẹo',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Socola',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'120g',
                Thanh_phan:' đường, xi-rô glucose, sữa bột nguyên chất, rượu cacao, kem, phụ gia thực phẩm , chất tạo màu',
                From:'Hà Nội',
            },
            describe: 'Với tạo hình viên sỏi cực kì độc đáo, vị Chocolate thơm ngon sẽ là một món quà vặt mà bạn không thể cưỡng lại được. <br> Túi kẹo nhỏ gọn, hợp túi tiền, sẽ là món quà vặt thích hợp để nhâm nhi khi xem phim, đọc truyện, đi chơi, dã ngoại.',
            rate: 'danh gia',
        }
    },
    {
        id: 64,
        name: "Kitkat classic",
        price: 40000,
        quantity: 1400,
        image: '../asset/tong_hop_do_an/Kitkatclassic/kitkatden.jpg',
        sale: 50,
        sold: 1.6,
        category:'kẹo',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Kitkat',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'100g',
                Thanh_phan:'lớp phủ socola, bánh quy, bột mì, banking soda, hương liệu, men nở, bột vị socola, hương liệu,',
                From:'Hà Nội',
            },
            describe: 'Bánh kitkat socola là sự hòa quyện độc đáo giữa vị ngọt ngào của chocolate, vị béo ngậy của sữa, độ xốp, giòn của bánh. Sản phẩm mang đến cho bạn hương vị thơm ngon, hấp dẫn. - kẹo socola kitkat không chứa phẩm màu hoặc hóa chất độc hại, quá trình sản xuất được kiểm định nghiêm ngặt, đảm bảo chất lượng. <br> Vị mới ra mắt và đc đón nhận cực tốt tại Nhật, ăn ngon lại healthy là đây. Bánh xốp giòn tan đc phủ socola vị bánh quy lúa mạch nướng ít ngọt thơm thơm béo béo, ăn là nghiện ngay',
            rate: 'danh gia',
        }
    },
    {
        id: 65,
        name: "Kitkat matcha",
        price: 45000,
        quantity: 1300,
        image: '../asset/tong_hop_do_an/Kitkatmatcha/kitkatxanh.jpg',
        sale: 50,
        sold: 1.4,
        category:'kẹo',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Kitkat',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'100g',
                Thanh_phan:'lớp phủ socola, bánh quy, bột mì, banking soda, hương liệu, men nở, bột vị socola, hương liệu, matcha,',
                From:'Hà Nội',
            },
            describe: 'Bánh kitkat socola là sự hòa quyện độc đáo giữa vị ngọt ngào của chocolate, vị béo ngậy của sữa, độ xốp, giòn của bánh. Sản phẩm mang đến cho bạn hương vị thơm ngon, hấp dẫn. <br> Kẹo socola kitkat không chứa phẩm màu hoặc hóa chất độc hại, quá trình sản xuất được kiểm định nghiêm ngặt, đảm bảo chất lượng. <br> Vị mới ra mắt và đc đón nhận cực tốt tại Nhật, ăn ngon lại healthy là đây. Bánh xốp giòn tan đc phủ socola vị bánh quy lúa mạch nướng ít ngọt thơm thơm béo béo, ăn là nghiện ngay',
            rate: 'danh gia',
        }
    },
    {
        id: 66,
        name: "Kẻo dẹo lot 100 xoài",
        price: 40000,
        quantity: 1200,
        image: '../asset/tong_hop_do_an/keodeolot100xoai/lot100xoai.jpg',
        sale: 50,
        sold: 1.9,
        category:'kẹo',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Fucuo',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'145g',
                Thanh_phan:'Đường kính trắng, mạch nha, chất tạo gel, bột nếp, hương ngô vàng Cornee, chất điều vị',
                From:'Hà Nội',
            },
            describe: 'Kẹo dẻo hương vị xoài thuộc top những sản phẩm kẹo ăn vặt bán chạy nhất tại các hệ thống siêu thị lớn, nhận được rất nhiều review tích cực và săn đón tại thị trường Việt Nam.  Viên kẹo mềm dẻo, dai ngon với nhiều hương vị mới lạ ',
            rate: 'danh gia',
        }
    },

    {
        id: 67,
        name: "Kẹo dẻo xoài bóc vỏ",
        price: 35000,
        quantity: 2000,
        image: '../asset/tong_hop_do_an/keodeoxoaibocvo/xoaibocvo.jpg',
        sale: 50,
        sold: 2.0,
        category:'kẹo',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Fucuo',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'140g',
                Thanh_phan:'Đường fructose, nước ép xoài cô đặc, chất điều vị,  gia vị tổng hợp',
                From:'Hà Nội',
            },
            describe: 'Kẹo dẻo hương vị xoài thuộc top những sản phẩm kẹo ăn vặt bán chạy nhất tại các hệ thống siêu thị lớn, nhận được rất nhiều review tích cực và săn đón tại thị trường Việt Nam.  Viên kẹo mềm dẻo, dai ngon với nhiều hương vị mới lạ',
            rate: 'danh gia',
        }
    },
    {
        id: 68,
        name: "Kẹo rượu ebpona",
        price: 15000,
        quantity: 2100,
        image: '../asset/tong_hop_do_an/ruouebpona/ebpona.jpg',
        sale: 50,
        sold: 1.8,
        category:'kẹo',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Fucuo',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'120g',
                Thanh_phan:'Đường, socola, chất điều chỉnh độ acid, màu tự nhiên, chất nhũ hoá, chất chống oxi hoá',
                From:'Hà Nội',
            },
            describe: 'Với tạo hình chai rượu cực kì độc đáo, vị Chocolate thơm ngon sẽ là một món quà vặt mà bạn không thể cưỡng lại được. <br> Túi kẹo nhỏ gọn, hợp túi tiền, sẽ là món quà vặt thích hợp để nhâm nhi khi xem phim, đọc truyện, đi chơi, dã ngoại',
            rate: 'danh gia',
        }
    },
    {
        id: 69,
        name: "Kẹo chip phủ đường",
        price: 15000,
        quantity: 1500,
        image: '../asset/anhkeodeo/keochipphuduong.jpg',
        sale: 50,
        sold: 1.5,
        category:'kẹo',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Orion',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'130g',
                Thanh_phan:' Đường, sirô , chất điều chỉnh độ acid, màu tự nhiên, chất nhũ hoá, chất chống oxi hoá',
                From:'Hà Nội',
            },
            describe: 'Kẹo dẻo chip chip thuộc top những sản phẩm kẹo ăn vặt bán chạy nhất tại các hệ thống siêu thị lớn, nhận được rất nhiều review tích cực và săn đón tại thị trường Việt Nam. <br> Viên kẹo mềm dẻo, được phủ thêm 1 lớp đường, dai ngon với nhiều hương vị mới lạ',
            rate: 'danh gia',
        }
    },
    {
        id: 70,
        name: "Kẹo dẻo Alpenliebe",
        price: 30000,
        quantity: 2500,
        image: '../asset/anhkeodeo/keodeoAlpenliebe.jpg',
        sale: 50,
        sold: 2.0,
        category:'kẹo',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Alpenliebe',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'230g',
                Thanh_phan:'Đường, chất điều chỉnh độ acid, màu tự nhiên, chất nhũ hoá, chất chống oxi hoá',
                From:'Hà Nội',
            },
            describe: 'Kẹo dẻo Alpenliebe Jelly đủ vị thuộc top những sản phẩm kẹo ăn vặt bán chạy nhất tại các hệ thống siêu thị lớn, nhận được rất nhiều review tích cực và săn đón tại thị trường Việt Nam. Viên kẹo mềm dẻo, dai ngon với nhiều hương vị mới lạ ',
            rate: 'danh gia',
        }
    },
    {
        id: 71,
        name: "Kẹo dẻo hình thù trái cây",
        price: 15000,
        quantity: 2200,
        image: '../asset/anhkeodeo/keodeohinhthutraicay.jpg',
        sale: 50,
        sold: 2.0,
        category:'kẹo',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Orion',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'140g',
                Thanh_phan:'Đường, chất điều chỉnh độ acid, màu tự nhiên, chất nhũ hoá, chất chống oxi hoá',
                From:'Hà Nội',
            },
            describe: 'Kẹo dẻo hương vị độc đáo thuộc top những sản phẩm kẹo ăn vặt bán chạy nhất tại các hệ thống siêu thị lớn, nhận được rất nhiều review tích cực và săn đón tại thị trường Việt Nam.  Viên kẹo mềm dẻo, dai ngon với nhiều hương vị mới lạ, gồm những tạo hình trái cây vô cùng bắt mắt',
            rate: 'danh gia',
        }
    },
    {
        id: 72,
        name: "Socola trắng",
        price: 25000,
        quantity: 1200,
        image: '../asset/tong_hop_do_an/whitechocolate/solocatrang.jpg',
        sale: 50,
        sold: 1.4,
        category:'kẹo',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Fucuo',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'120g',
                Thanh_phan:'Đường, chất điều chỉnh độ acid, sữa, màu tự nhiên, chất nhũ hoá, chất chống oxi hoá',
                From:'Hà Nội',
            },
            describe: ' Socola trắng WonderLand của Belcholat sẽ biến trải nghiệm trong không gian bếp của bạn trở nên tuyệt vời hơn bao giờ hết với khả năng tạo ra các món truffle căng mịn, mousse chocolate trắng thơm ngon hoặc lớp vỏ socola giòn tan cho các món tráng miệng sang trọng. <br> Với phong vị thượng hạng và chất lượng tuyệt hảo, hãy thoải mái sáng tạo nên những món ăn hấp dẫn, những đồ tráng miệng ngọt ngào từ White Chocolate WonderLand của Belcholat',
            rate: 'danh gia',
        }
    },
    {
        id: 73,
        name: "Kẻo dẻo jun",
        price: 14000,
        quantity: 1600,
        image: '../asset/anhkeodeo/keodeojun.jpg',
        sale: 50,
        sold: 1.4,
        category:'kẹo',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Orion',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'150g',
                Thanh_phan:'Đường, chất tạo mùi, chất điều chỉnh độ acid, màu tự nhiên, chất nhũ hoá, chất chống oxi hoá',
                From:'Hà Nội',
            },
            describe: 'Kẹo dẻo hương vị độc đáo thuộc top những sản phẩm kẹo ăn vặt bán chạy nhất tại các hệ thống siêu thị lớn, nhận được rất nhiều review tích cực và săn đón tại thị trường Việt Nam.  Viên kẹo mềm dẻo, dai ngon với nhiều hương vị mới lạ, gồm những tạo hình vô cùng bắt mắt',
            rate: 'danh gia',
        }
    },
    {
        id: 74,
        name: "Kẻo dẹo xốp",
        price: 10000,
        quantity: 1200,
        image: '../asset/anhkeodeo/kẹodeoxop.jpg',
        sale: 50,
        sold: 1.2,
        category:'kẹo',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Orion',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'130g',
                Thanh_phan:'Đường, chất tạo mùi, chất điều chỉnh độ acid, màu tự nhiên, chất nhũ hoá, chất chống oxi hoá',
                From:'Hà Nội',
            },
            describe: 'Kẹo dẻo hương vị độc đáo thuộc top những sản phẩm kẹo ăn vặt bán chạy nhất tại các hệ thống siêu thị lớn, nhận được rất nhiều review tích cực và săn đón tại thị trường Việt Nam.  Viên kẹo mềm dẻo, dai ngon với nhiều hương vị mới lạ, gồm những tạo hình vô cùng bắt mắt',
            rate: 'danh gia',
        }
    },

    //Đồ khô

    {
        id: 75,
        name: "Khô bò",
        price: 70000,
        quantity: 2000,
        image: '../asset/anhkhobo/khobo.jpg',
        sale: 50,
        sold: 1.3,
        category:'Do_kho',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Tuyền Kỳ',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'300g',
                Thanh_phan:'100% thịt bò - Ngũ vị hương - Dầu hào, ớt bột, sate, sả, gừng, tiêu, gia vị tổng hợp',
                From:'Hà Nội',
            },
            describe: 'Khô bò miếng làm từ thịt bò 100% ko pha trộn đóng lon pet 250gr.<br> Khô bò là món ăn vặt được làm từ thịt bò tươi đem tẩm ướp rồi sấy hoặc phơi khô ở nhiệt độ cao giúp món ăn giữ được lâu mà không cần bảo quản lạnh. Vị của món khô bò được rất nhiều người yêu thích. <br> Chỉ cần xé miếng bò khô dai dai, thêm chút nước cốt chanh là bạn đã có thể thưởng thức đầy đủ hương vị vừa cay vừa ngọt của món ăn vặt này. Món bò khô không chỉ hấp dẫn, lạ miệng mà nó còn mang lại nhiều giá trị dinh dưỡng rất ít người biết đến. <br> Hương vị cay cay, đậm đà, thơm ngon của từng thớ thịt bò khô xé luôn khiến nó trở thành món nhắm “lai rai” ngon khó cưỡng của đấng mày râu cùng như món quà vặt khoái khẩu của tất cả mọi người. <br> Với nguồn gốc xuất xứ uy tín, bạn sẽ không còn bận tâm về vấn đề đảm bảo vệ sinh thực phẩm mà vẫn yên tâm sử dụng cho cả gia đình.',
            rate: 'danh gia',
        }
    },
    {
        id: 76,
        name: "Khô bò xé sợi",
        price: 50000,
        quantity: 1800,
        image: '../asset/anhkhobo/khoboxesoi.jpg',
        sale: 50,
        sold: 1.5,
        category:'Do_kho',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Tuyền Kỳ',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'300g',
                Thanh_phan:'100% thịt bò - Ngũ vị hương - Dầu hào, ớt bột, sate, sả, gừng, gia vị tổng hợp',
                From:'Hà Nội',
            },
            describe: 'Khô bò miếng làm từ thịt bò 100% ko pha trộn đóng lon. <br> Khô bò là món ăn vặt được làm từ thịt bò tươi đem tẩm ướp rồi sấy hoặc phơi khô ở nhiệt độ cao giúp món ăn giữ được lâu mà không cần bảo quản lạnh. Vị của món khô bò được rất nhiều người yêu thích. <br> Chỉ cần xé miếng bò khô dai dai, thêm chút nước cốt chanh là bạn đã có thể thưởng thức đầy đủ hương vị vừa cay vừa ngọt của món ăn vặt này. Món bò khô không chỉ hấp dẫn, lạ miệng mà nó còn mang lại nhiều giá trị dinh dưỡng rất ít người biết đến. <br> Hương vị cay cay, đậm đà, thơm ngon của từng thớ thịt bò khô xé luôn khiến nó trở thành món nhắm “lai rai” ngon khó cưỡng của đấng mày râu cùng như món quà vặt khoái khẩu của tất cả mọi người. <br> Với nguồn gốc xuất xứ uy tín, bạn sẽ không còn bận tâm về vấn đề đảm bảo vệ sinh thực phẩm mà vẫn yên tâm sử dụng cho cả gia đình.',
            rate: 'danh gia',
        }
    },
    {
        id: 77,
        name: "Mít sấy",
        price: 40000,
        quantity: 1700,
        image: '../asset/tong_hop_do_an/mitsay/mit.jpg',
        sale: 50,
        sold: 1.8,
        category:'Do_kho',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Tuyền Kỳ',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'230g',
                Thanh_phan:'Mít tự nhiên, đường, chất bão hòa, chất điều chỉnh độ acid, chất chống oxi hóa',
                From:'Hà Nội',
            },
            describe: 'Mít màu vàng tươi, múi đều, không vụn vỡ. Mít được sấy khô nhưng vẫn giữ được hương vị thơm ngon đặc trưng, đảm bảo an toàn hợp vệ sinh. <br> Mít sấy chứa rất nhiều dưỡng chất quý giá như: vitamin, chất xơ, khoáng chất, protein, kali, magie… mít sau khi sấy khô đã loại bỏ được phần nước thừa, cô đặc dưỡng chất giúp người dùng có thể gia tăng hàm lượng dưỡng chất bổ sung vào cơ thể mỗi ngày.',
            rate: 'danh gia',
        }
    },
    {
        id: 78,
        name: "Khô bò",
        price: 60000,
        quantity: 1800,
        image: '../asset/tong_hop_do_an/khobo/khobo.jpg',
        sale: 50,
        sold: 1.3,
        category:'Do_kho',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Tuyền Kỳ',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'250g',
                Thanh_phan:'100% thịt bò - Ngũ vị hương - Dầu hào, ớt bột, sate, sả, gừng , tiêu, gia vị tổng hợp',
                From:'Hà Nội',
            },
            describe: 'Khô bò miếng làm từ thịt bò 100% ko pha trộn đóng lon . <br> Khô bò là món ăn vặt được làm từ thịt bò tươi đem tẩm ướp rồi sấy hoặc phơi khô ở nhiệt độ cao giúp món ăn giữ được lâu mà không cần bảo quản lạnh. Vị của món khô bò được rất nhiều người yêu thích. <br> Chỉ cần xé miếng bò khô dai dai, thêm chút nước cốt chanh là bạn đã có thể thưởng thức đầy đủ hương vị vừa cay vừa ngọt của món ăn vặt này. Món bò khô không chỉ hấp dẫn, lạ miệng mà nó còn mang lại nhiều giá trị dinh dưỡng rất ít người biết đến. <br> Hương vị cay cay, đậm đà, thơm ngon của từng thớ thịt bò khô xé luôn khiến nó trở thành món nhắm “lai rai” ngon khó cưỡng của đấng mày râu cùng như món quà vặt khoái khẩu của tất cả mọi người. <br> Với nguồn gốc xuất xứ uy tín, bạn sẽ không còn bận tâm về vấn đề đảm bảo vệ sinh thực phẩm mà vẫn yên tâm sử dụng cho cả gia đình.',
            rate: 'danh gia',
        }
    },
    {
        id: 79,
        name: "Khô gà",
        price: 50000,
        quantity: 2000,
        image: '../asset/tong_hop_do_an/khoga/batkhoga.jpg',
        sale: 50,
        sold: 2.0,
        category:'Do_kho',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Tuyền Kỳ',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'180g',
                Thanh_phan:'100% thịt gà, chanh, lá chanh, Ngũ vị hương , Dầu hào, ớt bột, sả, gừng, gia vị tổng hợp',
                From:'Hà Nội',
            },
            describe: 'Khô Gà làm từ thịt gà 100% ko pha trộn đóng lon . <br> Khô gà là món ăn vặt được làm từ thịt gà tươi đem tẩm ướp rồi sấy hoặc phơi khô ở nhiệt độ cao giúp món ăn giữ được lâu mà không cần bảo quản lạnh. Vị của món khô gà được rất nhiều người yêu thích. <br> Chỉ cần xé miếng gà khô dai dai, thêm chút nước cốt chanh là bạn đã có thể thưởng thức đầy đủ hương vị vừa cay vừa ngọt của món ăn vặt này. Món gà khô không chỉ hấp dẫn, lạ miệng mà nó còn mang lại nhiều giá trị dinh dưỡng rất ít người biết đến. <br> Hương vị cay cay, đậm đà, thơm ngon của từng thớ thịt gà khô xé luôn khiến nó trở thành món nhắm “lai rai” ngon khó cưỡng của đấng mày râu cùng như món quà vặt khoái khẩu của tất cả mọi người. <br> Với nguồn gốc xuất xứ uy tín, bạn sẽ không còn bận tâm về vấn đề đảm bảo vệ sinh thực phẩm mà vẫn yên tâm sử dụng cho cả gia đình.',
            rate: 'danh gia',
        }
    },
    {
        id: 80,
        name: "Khô heo đóng hộp",
        price: 60000,
        quantity: 2000,
        image: '../asset/tong_hop_do_an/khoheodonghop/khoheo.jpg',
        sale: 50,
        sold: 1.9,
        category:'Do_kho',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Tuyền Kỳ',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'180g',
                Thanh_phan:'100% thịt gà, chanh, lá chanh, Ngũ vị hương , Dầu hào, ớt bột, sả, gừng, gia vị tổng hợp',
                From:'Hà Nội',
            },
            describe: 'Khô hep làm từ thịt heo 100% ko pha trộn đóng lon . <br> Khô heo là món ăn vặt được làm từ thịt heo tươi đem tẩm ướp rồi sấy hoặc phơi khô ở nhiệt độ cao giúp món ăn giữ được lâu mà không cần bảo quản lạnh. Vị của món khô heo được rất nhiều người yêu thích. <br> Chỉ cần xé miếng heo khô dai dai, thêm chút nước cốt chanh là bạn đã có thể thưởng thức đầy đủ hương vị vừa cay vừa ngọt của món ăn vặt này. Món heo khô không chỉ hấp dẫn, lạ miệng mà nó còn mang lại nhiều giá trị dinh dưỡng rất ít người biết đến. <br> Hương vị cay cay, đậm đà, thơm ngon của từng thớ thịt heo khô xé luôn khiến nó trở thành món nhắm “lai rai” ngon khó cưỡng của đấng mày râu cùng như món quà vặt khoái khẩu của tất cả mọi người. <br> Với nguồn gốc xuất xứ uy tín, bạn sẽ không còn bận tâm về vấn đề đảm bảo vệ sinh thực phẩm mà vẫn yên tâm sử dụng cho cả gia đình.',
            rate: 'danh gia',
        }
    },
    
    //Chân gà

    {
        id: 81,
        
        name: 'chân gà rút xương',
        price: 15000,
        quantity: 1200,
        image: '../asset/anhchanga/changa.jpg',
        sale: 10,
        sold: 2.0,//tính theo đơn vị nghìn
        category:'Chan_ga',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Alishan',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'35g',
                Thanh_phan:' Chân gà Muối ăn,  Đường kính,  Xì dầu, Hoa Hồi, Thảo quả, Trần Bì, Đường Quy, Ớt, Tinh Dầu tỏi, Hành… , Hàm lượng dinh dưỡng: Năng lượng : 6% - Protein : 27% - Lipit : 11% - Natri : 53%',
                From:'Hà Nội',
            },
            describe: 'Chân gà rút xương Cay là sản phẩm chân gà ăn liền được sản xuất chính hãng tại Việt Nam,mỗi gói chân gà rút xương được tuyển chọn từ những chân gà to và tươi ngon,được rút xương kỹ lưỡng,trải qua quá trình chế biến cùng nhiều loại gia vị thảo mộc,tạo nên hương vị đặc biệt thơm ngon và phù hợp với khẩu vị của tất cả mọi người. <br> Mỗi gói chân gà rút xương thành phẩm được đóng gói hút chân không cẩn thận giúp bảo quản sản phẩm luôn được thơm ngon và an toàn đến người dùng. <br> Sản phẩm chân gà rút xương dùng ăn liền ngay sau khi mở bao bì,đặc biệt ngon hơn khi để tủ lạnh trước khi dùng,là món ăn vặt rất tiện lợi mọi lúc mọi nơi.',
            rate: 'đánh giá',
        }
    },
    {
        id: 82,
        name: "Chân gà ăn liền cay bách thảo",
        price: 15000,
        quantity: 1700,
        image: '../asset/tong_hop_do_an/changaanliencaybachthao/bachthao.jpg',
        sale: 50,
        sold: 2.1,
        category:'Chan_ga',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Alishan',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'35g',
                Thanh_phan:'Chân gà.  Muối, đường trắng, ớt bột, hoa hòi, thảo quả, hạt tiêu, quế, lá thơm, thì là, mật ong, gia vị thảo mộc',
                From:'Hà Nội',
            },
            describe: 'Chân gà rút xương Cay là sản phẩm chân gà ăn liền được sản xuất chính hãng tại Việt Nam,mỗi gói chân gà rút xương được tuyển chọn từ những chân gà to và tươi ngon,được rút xương kỹ lưỡng,trải qua quá trình chế biến cùng nhiều loại gia vị thảo mộc,tạo nên hương vị đặc biệt thơm ngon và phù hợp với khẩu vị của tất cả mọi người. <br> Mỗi gói chân gà rút xương thành phẩm được đóng gói hút chân không cẩn thận giúp bảo quản sản phẩm luôn được thơm ngon và an toàn đến người dùng. <br> Sản phẩm chân gà rút xương dùng ăn liền ngay sau khi mở bao bì,đặc biệt ngon hơn khi để tủ lạnh trước khi dùng,là món ăn vặt rất tiện lợi mọi lúc mọi nơi.',
            rate: 'danh gia',
        }
    },
    {
        id: 83,
        name: "Chân gà ăn liền cay chef biggy",
        price: 15000,
        quantity: 1800,
        image: '../asset/tong_hop_do_an/changaanliencaychefbiggy/chefbiggycay.jpg',
        sale: 50,
        sold: 1.8,
        category:'Chan_ga',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Alishan',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'35g',
                Thanh_phan:'Chân gà.  Muối, đường trắng, ớt bột, hoa hòi, thảo quả, hạt tiêu, quế, lá thơm, thì là, mật ong, gia vị thảo mộc',
                From:'Hà Nội',
            },
            describe: 'Chân gà rút xương Cay là sản phẩm chân gà ăn liền được sản xuất chính hãng tại Việt Nam,mỗi gói chân gà rút xương được tuyển chọn từ những chân gà to và tươi ngon,được rút xương kỹ lưỡng,trải qua quá trình chế biến cùng nhiều loại gia vị thảo mộc,tạo nên hương vị đặc biệt thơm ngon và phù hợp với khẩu vị của tất cả mọi người. <br> Mỗi gói chân gà rút xương thành phẩm được đóng gói hút chân không cẩn thận giúp bảo quản sản phẩm luôn được thơm ngon và an toàn đến người dùng. <br> Sản phẩm chân gà rút xương dùng ăn liền ngay sau khi mở bao bì,đặc biệt ngon hơn khi để tủ lạnh trước khi dùng,là món ăn vặt rất tiện lợi mọi lúc mọi nơi.',
            rate: 'danh gia',
        }
    },
    {
        id: 84,
        name: "Chân gà heyyo cung đình",
        price: 15000,
        quantity: 1900,
        image: '../asset/tong_hop_do_an/changaheyyocungdinh/heyyocungdinh.jpg',
        sale: 50,
        sold: 2.0,
        category:'Chan_ga',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Alishan',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'35g',
                Thanh_phan:'Chân gà.  Muối, đường trắng, ớt bột, hoa hòi, thảo quả, hạt tiêu, quế, lá thơm, thì là, mật ong, gia vị thảo mộc',
                From:'Hà Nội',
            },
            describe: 'Chân gà rút xương Cay là sản phẩm chân gà ăn liền được sản xuất chính hãng tại Việt Nam,mỗi gói chân gà rút xương được tuyển chọn từ những chân gà to và tươi ngon,được rút xương kỹ lưỡng,trải qua quá trình chế biến cùng nhiều loại gia vị thảo mộc,tạo nên hương vị đặc biệt thơm ngon và phù hợp với khẩu vị của tất cả mọi người. <br> Mỗi gói chân gà rút xương thành phẩm được đóng gói hút chân không cẩn thận giúp bảo quản sản phẩm luôn được thơm ngon và an toàn đến người dùng. <br> Sản phẩm chân gà rút xương dùng ăn liền ngay sau khi mở bao bì,đặc biệt ngon hơn khi để tủ lạnh trước khi dùng,là món ăn vặt rất tiện lợi mọi lúc mọi nơi.',
            rate: 'danh gia',
        }
    },
    {
        id: 85,
        name: "Chân gà yuyu ga mot",
        price: 15000,
        quantity: 2000,
        image: '../asset/tong_hop_do_an/changayuyungamot/ngamot.jpg',
        sale: 50,
        sold: 2.1,
        category:'Chan_ga',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Alishan',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'35g',
                Thanh_phan:'Chân gà.  Muối, đường trắng, ớt bột, hoa hòi, thảo quả, hạt tiêu, quế, lá thơm, thì là, mật ong, gia vị thảo mộc',
                From:'Hà Nội',
            },
            describe: 'Chân gà rút xương Cay là sản phẩm chân gà ăn liền được sản xuất chính hãng tại Việt Nam,mỗi gói chân gà rút xương được tuyển chọn từ những chân gà to và tươi ngon,được rút xương kỹ lưỡng,trải qua quá trình chế biến cùng nhiều loại gia vị thảo mộc,tạo nên hương vị đặc biệt thơm ngon và phù hợp với khẩu vị của tất cả mọi người. <br> Mỗi gói chân gà rút xương thành phẩm được đóng gói hút chân không cẩn thận giúp bảo quản sản phẩm luôn được thơm ngon và an toàn đến người dùng. <br> Sản phẩm chân gà rút xương dùng ăn liền ngay sau khi mở bao bì,đặc biệt ngon hơn khi để tủ lạnh trước khi dùng,là món ăn vặt rất tiện lợi mọi lúc mọi nơi.',
            rate: 'danh gia',
        }
    },
    {
        id: 86,
        name: "Cổ vịt đóng gói",
        price: 16000,
        quantity: 1800,
        image: '../asset/tong_hop_do_an/covitdonggoi/vitdonggoi.jpg',
        sale: 50,
        sold: 2.0,
        category:'Chan_ga',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Alishan',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'35g',
                Thanh_phan:'Cổ vịt.  Muối, đường trắng, ớt bột, hoa hòi, thảo quả, hạt tiêu, quế, lá thơm, thì là, mật ong, gia vị thảo mộc',
                From:'Hà Nội',
            },
            describe: 'Cổ vịt Cay là sản phẩm cổ vịt ăn liền được sản xuất chính hãng tại Việt Nam,mỗi gói cổ vịt được tuyển chọn từ những cổ vịt to và tươi ngon, trải qua quá trình chế biến cùng nhiều loại gia vị thảo mộc,tạo nên hương vị đặc biệt thơm ngon và phù hợp với khẩu vị của tất cả mọi người. <br> Mỗi gói cổ vịt thành phẩm được đóng gói hút chân không cẩn thận giúp bảo quản sản phẩm luôn được thơm ngon và an toàn đến người dùng. <br> Sản phẩm cổ vịt dùng ăn liền ngay sau khi mở bao bì,đặc biệt ngon hơn khi để tủ lạnh trước khi dùng,là món ăn vặt rất tiện lợi mọi lúc mọi nơi.',
            rate: 'danh gia',
        }
    },
    {
        id: 87,
        name: "Đùi vịt đóng gói",
        price: 20000,
        quantity: 1500,
        image: '../asset/tong_hop_do_an/duivitthomcaydonggoi/duivit.jpg',
        sale: 50,
        sold: 1.7,
        category:'Chan_ga',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Alishan',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'40g',
                Thanh_phan:'Đùi vịt.  Muối, đường trắng, ớt bột, hoa hòi, thảo quả, hạt tiêu, quế, lá thơm, thì là, mật ong, gia vị thảo mộc',
                From:'Hà Nội',
            },
            describe: 'Đùi vịt Cay là sản phẩm đùi vịt ăn liền được sản xuất chính hãng tại Việt Nam,mỗi gói Đùi vịt được tuyển chọn từ những đùi vịt to và tươi ngon, trải qua quá trình chế biến cùng nhiều loại gia vị thảo mộc,tạo nên hương vị đặc biệt thơm ngon và phù hợp với khẩu vị của tất cả mọi người. <br> Mỗi gói đùi vịt thành phẩm được đóng gói hút chân không cẩn thận giúp bảo quản sản phẩm luôn được thơm ngon và an toàn đến người dùng. <br> Sản phẩm đùi vịt dùng ăn liền ngay sau khi mở bao bì,đặc biệt ngon hơn khi để tủ lạnh trước khi dùng,là món ăn vặt rất tiện lợi mọi lúc mọi nơi.',
            rate: 'danh gia',
        }
    },
    
    //Combo
    
    {
        id:88,
        name: "Combo 4 hũ đùi gà",
        price: 98000,
        quantity: 3100,
        image: '../asset/tong_hop_do_an/combobatuyet/combo4huduiga.jpg',
        sale: 50,
        sold: 2.5,
        category:'Combo',
        rating:'4.7',
        comment:'50',
        discount:'50%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'Ăn Cùng Bà Tuyết',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'100g',
                Thanh_phan:' Bột mì,bơ, đường, ớt , vị phô mai cùng gia vị điều chỉnh hương vị',
                From:'Hà Nội',
            },
            describe: 'Combo bao gồm 4 hũ đùi gà siêu to, siêu ngon, mang lại cảm giác hương vị tuổi thơ <br>  "Ăn vặt thì nhất định phải Ăn cùng bà Tuyết, bởi vì: <br> - Đồ ăn vặt bà Tuyết uy tín, chất lượng, đảm bảo an toàn vệ sinh, quy trình sản xuất rõ ràng minh bạch <br> - Đồ ăn vặt bà Tuyết mang hương vị đặc trưng của tuổi thơ, giá cả phải chăng, phù hợp với mọi lứa tuổi <br> - Đồ ăn vặt được làm chỉn chu từ hình thức bên ngoài đến chất lượng bên trong',
            rate: 'danh gia',
        }
    },
    {
        id: 89,
        name: "Combo 10 hũ bim bim mái tôn",
        price: 150000,
        quantity: 3000,
        image: '../asset/tong_hop_do_an/combobatuyet/combo10hubimbimmaiton.jpg',
        sale: 50,
        sold: 2.2,
        category:'Combo',
        rating:'4.7',
        comment:'50',
        discount:'50%',
        description:
        {
             info_detail:
            {
                Thuong_hieu:'Ăn Cùng Bà Tuyết',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'100g',
                Thanh_phan:' Bột mì,bơ, đường, ớt , vị phô mai cùng gia vị điều chỉnh hương vị',
                From:'Hà Nội',
            },
            describe: 'Combo 10 hũ bim bim mái tôn ăn cùng bà tuyết. Bim bim mái tôn (100g): Bim bim tẩm ướp đậm đà, cay mặn ngọt, giòn <br>  "Ăn vặt thì nhất định phải Ăn cùng bà Tuyết, bởi vì: <br> - Đồ ăn vặt bà Tuyết uy tín, chất lượng, đảm bảo an toàn vệ sinh, quy trình sản xuất rõ ràng minh bạch <br> - Đồ ăn vặt bà Tuyết mang hương vị đặc trưng của tuổi thơ, giá cả phải chăng, phù hợp với mọi lứa tuổi <br> - Đồ ăn vặt được làm chỉn chu từ hình thức bên ngoài đến chất lượng bên trong',
            rate: 'danh gia',
        }
    },
    {
        id: 90,
        name: "Combo 10 hũ đùi gà rong biển",
        price: 130000,
        quantity: 2100,
        image: '../asset/tong_hop_do_an/combobatuyet/combo10huduigarongbien.jpg',
        sale: 50,
        sold: 2.3,
        category:'Combo',
        rating:'4.7',
        comment:'50',
        discount:'50%',
        description:
        {
             info_detail:
            {
                Thuong_hieu:'Ăn Cùng Bà Tuyết',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'100g',
                Thanh_phan:' Bột mì,bơ, đường, ớt , vị rong biển cùng gia vị điều chỉnh hương vị',
                From:'Hà Nội',
            },
            describe: 'Combo 10 hũ bim bim mái tôn ăn cùng bà tuyết. Đùi gà rong biển (200g): Rong biển phủ xung quanh miếng đùi gà, giòn giòn, vị mặn ngọt hòa quyện và không cay <br>  "Ăn vặt thì nhất định phải Ăn cùng bà Tuyết, bởi vì: <br> - Đồ ăn vặt bà Tuyết uy tín, chất lượng, đảm bảo an toàn vệ sinh, quy trình sản xuất rõ ràng minh bạch <br> - Đồ ăn vặt bà Tuyết mang hương vị đặc trưng của tuổi thơ, giá cả phải chăng, phù hợp với mọi lứa tuổi <br> - Đồ ăn vặt được làm chỉn chu từ hình thức bên ngoài đến chất lượng bên trong',
            rate: 'danh gia',
        }
    },
    {
        id: 91,
        name: "Combo 10 hũ tăm cay",
        price: 111000,
        quantity: 2000,
        image: '../asset/tong_hop_do_an/combobatuyet/combo10hutamcay.png',
        sale: 50,
        sold: 2.2,
        category:'Combo',
        rating:'4.7',
        comment:'50',
        discount:'50%',
        description:
        {
             info_detail:
            {
                Thuong_hieu:'Ăn Cùng Bà Tuyết',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'100g',
                Thanh_phan:' Bột mì,bơ, đường, ớt , vị phô mai , bột ớt, cùng gia vị điều chỉnh hương vị <br>  "Ăn vặt thì nhất định phải Ăn cùng bà Tuyết, bởi vì: <br> - Đồ ăn vặt bà Tuyết uy tín, chất lượng, đảm bảo an toàn vệ sinh, quy trình sản xuất rõ ràng minh bạch <br> - Đồ ăn vặt bà Tuyết mang hương vị đặc trưng của tuổi thơ, giá cả phải chăng, phù hợp với mọi lứa tuổi <br> - Đồ ăn vặt được làm chỉn chu từ hình thức bên ngoài đến chất lượng bên trong',
                From:'Hà Nội',
            },
            describe: 'Combo 10 hũ tăm cay ăn cùng bà tuyết',
            rate: 'danh gia',
        }
    },
    {
        id: 92,
        name: "Combo bim bim mái tôn",
        price: 60000,
        quantity: 2000,
        image: '../asset/tong_hop_do_an/combobatuyet/combobimbimmaiton.jpg',
        sale: 50,
        sold: 2.1,
        category:'Combo',
        rating:'4.7',
        comment:'50',
        discount:'50%',
        description:
        {
             info_detail:
            {
                Thuong_hieu:'Ăn Cùng Bà Tuyết',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'100g',
                Thanh_phan:' Bột mì,bơ, đường, ớt , vị phô mai cùng gia vị điều chỉnh hương vị',
                From:'Hà Nội',
            },
            describe: ' Bim bim mái tôn (100g): Bim bim tẩm ướp đậm đà, cay mặn ngọt, giòn <br>  "Ăn vặt thì nhất định phải Ăn cùng bà Tuyết, bởi vì: <br> - Đồ ăn vặt bà Tuyết uy tín, chất lượng, đảm bảo an toàn vệ sinh, quy trình sản xuất rõ ràng minh bạch <br> - Đồ ăn vặt bà Tuyết mang hương vị đặc trưng của tuổi thơ, giá cả phải chăng, phù hợp với mọi lứa tuổi <br> - Đồ ăn vặt được làm chỉn chu từ hình thức bên ngoài đến chất lượng bên trong',
            rate: 'danh gia',
        }
    },
    {
        id: 93,
        name: "Combo bimbim mái tôn và đùi gà",
        price: 65000,
        quantity: 2000,
        image: '../asset/tong_hop_do_an/combobatuyet/combobimbimmaitonvaduiga.png',
        sale: 50,
        sold: 2.0,
        category:'Combo',
        rating:'4.7',
        comment:'50',
        discount:'50%',
        description:
        {
             info_detail:
            {
                Thuong_hieu:'Ăn Cùng Bà Tuyết',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'100g',
                Thanh_phan:' Bột mì,bơ, đường, ớt , vị phô mai cùng gia vị điều chỉnh hương vị',
                From:'Hà Nội',
            },
            describe: ' Bim bim mái tôn (100g): Bim bim tẩm ướp đậm đà, cay mặn ngọt, giòn và Bim bim mái tôn (100g): Bim bim tẩm ướp đậm đà, cay mặn ngọt, giòn <br>  "Ăn vặt thì nhất định phải Ăn cùng bà Tuyết, bởi vì: <br> - Đồ ăn vặt bà Tuyết uy tín, chất lượng, đảm bảo an toàn vệ sinh, quy trình sản xuất rõ ràng minh bạch <br> - Đồ ăn vặt bà Tuyết mang hương vị đặc trưng của tuổi thơ, giá cả phải chăng, phù hợp với mọi lứa tuổi <br> - Đồ ăn vặt được làm chỉn chu từ hình thức bên ngoài đến chất lượng bên trong',
            rate: 'danh gia',
        }
    },
    {
        id: 94,
        name: "Combo bò kobe",
        price: 50000,
        quantity: 3400,
        image: '../asset/tong_hop_do_an/combobatuyet/combobokobe.jpg',
        sale: 50,
        sold: 2.0,
        category:'Combo',
        rating:'4.7',
        comment:'50',
        discount:'50%',
        description:
        {
             info_detail:
            {
                Thuong_hieu:'Ăn Cùng Bà Tuyết',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'100g',
                Thanh_phan:' Bột mì,bơ, đường, ớt , vị thịt bò cùng gia vị điều chỉnh hương vị',
                From:'Hà Nội',
            },
            describe: 'Combo gói bò kobe <br> Bò kobe:  Dải bò kobe dai ngon, có phần đậm đà hơn sashimi và nem nướng phên, đậm chất hương vị tuổi thơ <br>  "Ăn vặt thì nhất định phải Ăn cùng bà Tuyết, bởi vì: <br> - Đồ ăn vặt bà Tuyết uy tín, chất lượng, đảm bảo an toàn vệ sinh, quy trình sản xuất rõ ràng minh bạch <br> - Đồ ăn vặt bà Tuyết mang hương vị đặc trưng của tuổi thơ, giá cả phải chăng, phù hợp với mọi lứa tuổi <br> - Đồ ăn vặt được làm chỉn chu từ hình thức bên ngoài đến chất lượng bên trong',
            rate: 'danh gia',
        }
    },
    {
        id: 95,
        name: "Combo cầu sấm",
        price: 175000,
        quantity: 1800,
        image: '../asset/tong_hop_do_an/combobatuyet/combocausam.png',
        sale: 50,
        sold: 2.0,
        category:'Combo',
        rating:'4.7',
        comment:'50',
        discount:'50%',
        description:
        {
             info_detail:
            {
                Thuong_hieu:'Ăn Cùng Bà Tuyết',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'100g',
                Thanh_phan:' Bột mì,bơ, đường, ớt, các loại gia vị tổng hợp cùng gia vị điều chỉnh hương vị',
                From:'Hà Nội',
            },
            describe: 'Nem nướng phên (30 gói): Siêu phẩm làm nên thương hiệu Ăn cùng bà Tuyết, rất đậm đà hương vị tuổi thơ + Snack sashimi (30 gói): Được tẩm ướp gia vị hài hòa, ăn rất cuốn + Bò kobe (30 gói):  Dải bò kobe dai ngon, có phần đậm đà hơn sashimi và nem nướng phên, đậm chất hương vị tuổi thơ <br>  "Ăn vặt thì nhất định phải Ăn cùng bà Tuyết, bởi vì: <br> - Đồ ăn vặt bà Tuyết uy tín, chất lượng, đảm bảo an toàn vệ sinh, quy trình sản xuất rõ ràng minh bạch <br> - Đồ ăn vặt bà Tuyết mang hương vị đặc trưng của tuổi thơ, giá cả phải chăng, phù hợp với mọi lứa tuổi <br> - Đồ ăn vặt được làm chỉn chu từ hình thức bên ngoài đến chất lượng bên trong',
            rate: 'danh gia',
        }
    },
    {
        id: 96,
        name: "Combo chân gà bà tuyết",
        price: 125000,
        quantity: 2500,
        image: '../asset/tong_hop_do_an/combobatuyet/combochangabatuyet.png',
        sale: 50,
        sold: 2.1,
        category:'Combo',
        rating:'4.7',
        comment:'50',
        discount:'50%',
        description:
        {
             info_detail:
            {
                Thuong_hieu:'Ăn Cùng Bà Tuyết',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'100g',
                Thanh_phan:'Bột mì,bơ, đường, ớt, các loại gia vị tổng hợp cùng gia vị điều chỉnh hương vị',
                From:'Hà Nội',
            },
            describe: 'COMBO MIX CHÂN GÀ : 5 chân gà tê cay + 5 chân gà sả tắc +5 chân gà chua cay - ĂN CÙNG BÀ TUYẾT <br>  "Ăn vặt thì nhất định phải Ăn cùng bà Tuyết, bởi vì: <br> - Đồ ăn vặt bà Tuyết uy tín, chất lượng, đảm bảo an toàn vệ sinh, quy trình sản xuất rõ ràng minh bạch <br> - Đồ ăn vặt bà Tuyết mang hương vị đặc trưng của tuổi thơ, giá cả phải chăng, phù hợp với mọi lứa tuổi <br> - Đồ ăn vặt được làm chỉn chu từ hình thức bên ngoài đến chất lượng bên trong',
            rate: 'danh gia',
        }
    },
    {
        id: 97,
        name: "Com chiến binh tận thế",
        price: 115000,
        quantity: 2300,
        image: '../asset/tong_hop_do_an/combobatuyet/combochienbinhtanthe.png',
        sale: 50,
        sold: 2.4,
        category:'Combo',
        rating:'4.7',
        comment:'50',
        discount:'50%',
        description:
        {
             info_detail:
            {
                Thuong_hieu:'Ăn Cùng Bà Tuyết',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'100g',
                Thanh_phan:'Bột mì,bơ, đường, ớt, các loại gia vị tổng hợp cùng gia vị điều chỉnh hương vị',
                From:'Hà Nội',
            },
            describe: 'Combo Chiến Binh Tận Thế: 10 nem + 10 sashimi + 10 kobe + 3 gân rồng Ăn cùng bà Tuyết <br>  "Ăn vặt thì nhất định phải Ăn cùng bà Tuyết, bởi vì: <br> - Đồ ăn vặt bà Tuyết uy tín, chất lượng, đảm bảo an toàn vệ sinh, quy trình sản xuất rõ ràng minh bạch <br> - Đồ ăn vặt bà Tuyết mang hương vị đặc trưng của tuổi thơ, giá cả phải chăng, phù hợp với mọi lứa tuổi <br> - Đồ ăn vặt được làm chỉn chu từ hình thức bên ngoài đến chất lượng bên trong',
            rate: 'danh gia',
        }
    },
    {
        id: 98,
        name: "Combo doan dau mo",
        price: 123000,
        quantity: 2600,
        image: '../asset/tong_hop_do_an/combobatuyet/combodoandaumo.jpg',
        sale: 50,
        sold: 2.5,
        category:'Combo',
        rating:'4.7',
        comment:'50',
        discount:'50%',
        description:
        {
             info_detail:
            {
                Thuong_hieu:'Ăn Cùng Bà Tuyết',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'100g',
                Thanh_phan:'Bột mì,bơ, đường, ớt, các loại gia vị tổng hợp cùng gia vị điều chỉnh hương vị',
                From:'Hà Nội',
            },
            describe: 'Combo : Cát tông + nem nướng + bò kobe + gân rồng + cá cơm bà tuyết + snack sashimi <br>  "Ăn vặt thì nhất định phải Ăn cùng bà Tuyết, bởi vì: <br> - Đồ ăn vặt bà Tuyết uy tín, chất lượng, đảm bảo an toàn vệ sinh, quy trình sản xuất rõ ràng minh bạch <br> - Đồ ăn vặt bà Tuyết mang hương vị đặc trưng của tuổi thơ, giá cả phải chăng, phù hợp với mọi lứa tuổi <br> - Đồ ăn vặt được làm chỉn chu từ hình thức bên ngoài đến chất lượng bên trong',
            rate: 'danh gia',
        }
    },
    {
        id: 99,
        name: "Combo đùi gà rong biển và đùi gà bò sữa",
        price: 60000,
        quantity: 2000,
        image: '../asset/tong_hop_do_an/combobatuyet/comboduigarongbienvaduigabosua.png',
        sale: 50,
        sold: 2.6,
        category:'Combo',
        rating:'4.7',
        comment:'50',
        discount:'50%',
        description:
        {
             info_detail:
            {
                Thuong_hieu:'Ăn Cùng Bà Tuyết',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'100g',
                Thanh_phan:'Bột mì,bơ, đường, ớt, các loại gia vị tổng hợp cùng gia vị điều chỉnh hương vị <br>  "Ăn vặt thì nhất định phải Ăn cùng bà Tuyết, bởi vì: <br> - Đồ ăn vặt bà Tuyết uy tín, chất lượng, đảm bảo an toàn vệ sinh, quy trình sản xuất rõ ràng minh bạch <br> - Đồ ăn vặt bà Tuyết mang hương vị đặc trưng của tuổi thơ, giá cả phải chăng, phù hợp với mọi lứa tuổi <br> - Đồ ăn vặt được làm chỉn chu từ hình thức bên ngoài đến chất lượng bên trong',
                From:'Hà Nội',
            },
            describe: 'Bao gồm Hũ đùi gà rong biển và hũ dùi gà bò sữa',
            rate: 'danh gia',
        }
    },
    {
        id: 100,
        name: "Combo gia trưởng",
        price: 100000,
        quantity: 2000,
        image: '../asset/tong_hop_do_an/combobatuyet/combogiatruong.png',
        sale: 50,
        sold: 2.1,
        category:'Combo',
        rating:'4.7',
        comment:'50',
        discount:'50%',
        description:
        {
             info_detail:
            {
                Thuong_hieu:'Ăn Cùng Bà Tuyết',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'100g',
                Thanh_phan:'Bột mì,bơ, đường, ớt, các loại gia vị tổng hợp cùng gia vị điều chỉnh hương vị',
                From:'Hà Nội',
            },
            describe: 'Bao gồm : 10 gói cá cơm bà tuyết + 10 gói thạch nho <br>  "Ăn vặt thì nhất định phải Ăn cùng bà Tuyết, bởi vì: <br> - Đồ ăn vặt bà Tuyết uy tín, chất lượng, đảm bảo an toàn vệ sinh, quy trình sản xuất rõ ràng minh bạch <br> - Đồ ăn vặt bà Tuyết mang hương vị đặc trưng của tuổi thơ, giá cả phải chăng, phù hợp với mọi lứa tuổi <br> - Đồ ăn vặt được làm chỉn chu từ hình thức bên ngoài đến chất lượng bên trong',
            rate: 'danh gia',
        }
    },
    {
        id: 101,
        name: "Combo mix",
        price: 127000,
        quantity: 1800,
        image: '../asset/tong_hop_do_an/combobatuyet/combomix.png',
        sale: 50,
        sold: 2.1,
        category:'Combo',
        rating:'4.7',
        comment:'50',
        discount:'50%',
        description:
        {
             info_detail:
            {
                Thuong_hieu:'Ăn Cùng Bà Tuyết',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'100g',
                Thanh_phan:'Bột mì,bơ, đường, ớt, các loại gia vị tổng hợp cùng gia vị điều chỉnh hương vị',
                From:'Hà Nội',
            },
            describe: 'Mỳ sốt + tam thái tử + dải nướng + nem nướng phên + thịt non nướng + thịt nướng tảng <br>  "Ăn vặt thì nhất định phải Ăn cùng bà Tuyết, bởi vì: <br> - Đồ ăn vặt bà Tuyết uy tín, chất lượng, đảm bảo an toàn vệ sinh, quy trình sản xuất rõ ràng minh bạch <br> - Đồ ăn vặt bà Tuyết mang hương vị đặc trưng của tuổi thơ, giá cả phải chăng, phù hợp với mọi lứa tuổi <br> - Đồ ăn vặt được làm chỉn chu từ hình thức bên ngoài đến chất lượng bên trong',
            rate: 'danh gia',
        }
    },
    {
        id: 102,
        name: "Combo khổng lồ hóa",
        price: 100000,
        quantity: 2100,
        image: '../asset/tong_hop_do_an/combobatuyet/combokhonglohoa.jpg',
        sale: 50,
        sold: 2.3,
        category:'Combo',
        rating:'4.7',
        comment:'50',
        discount:'50%',
        description:
        {
             info_detail:
            {
                Thuong_hieu:'Ăn Cùng Bà Tuyết',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'100g',
                Thanh_phan:'Bột mì,bơ, đường, ớt, các loại gia vị tổng hợp cùng gia vị điều chỉnh hương vị <br>  "Ăn vặt thì nhất định phải Ăn cùng bà Tuyết, bởi vì: <br> - Đồ ăn vặt bà Tuyết uy tín, chất lượng, đảm bảo an toàn vệ sinh, quy trình sản xuất rõ ràng minh bạch <br> - Đồ ăn vặt bà Tuyết mang hương vị đặc trưng của tuổi thơ, giá cả phải chăng, phù hợp với mọi lứa tuổi <br> - Đồ ăn vặt được làm chỉn chu từ hình thức bên ngoài đến chất lượng bên trong',
                From:'Hà Nội',
            },
            describe: 'Combo gồm 4 hũ đùi gà',
            rate: 'danh gia',
        }
    },
    {
        id: 103,
        name: "Combo nem nướng phên",
        price: 55000,
        quantity: 2031,
        image: '../asset/tong_hop_do_an/combobatuyet/combonemnuongphen.jpg',
        sale: 50,
        sold: 2.1,
        category:'Combo',
        rating:'4.7',
        comment:'50',
        discount:'50%',
        description:
        {
             info_detail:
            {
                Thuong_hieu:'Ăn Cùng Bà Tuyết',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'100g',
                Thanh_phan:'Bột mì,bơ, đường, ớt, các loại gia vị tổng hợp cùng gia vị điều chỉnh hương vị <br>  "Ăn vặt thì nhất định phải Ăn cùng bà Tuyết, bởi vì: <br> - Đồ ăn vặt bà Tuyết uy tín, chất lượng, đảm bảo an toàn vệ sinh, quy trình sản xuất rõ ràng minh bạch <br> - Đồ ăn vặt bà Tuyết mang hương vị đặc trưng của tuổi thơ, giá cả phải chăng, phù hợp với mọi lứa tuổi <br> - Đồ ăn vặt được làm chỉn chu từ hình thức bên ngoài đến chất lượng bên trong',
                From:'Hà Nội',
            },
            describe: 'Combo bao gồm 20 gói nem nướng phên',
            rate: 'danh gia',
        }
    },
    {
        id: 104,
        name: "Combo nguyên shop",
        price: 75000,
        quantity: 2143,
        image: '../asset/tong_hop_do_an/combobatuyet/combonguyenshop.png',
        sale: 50,
        sold: 2.1,
        category:'Combo',
        rating:'4.7',
        comment:'50',
        discount:'50%',
        description:
        {
             info_detail:
            {
                Thuong_hieu:'Ăn Cùng Bà Tuyết',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'100g',
                Thanh_phan:'Bột mì,bơ, đường, ớt, các loại gia vị tổng hợp cùng gia vị điều chỉnh hương vị',
                From:'Hà Nội',
            },
            describe: '1 gói bim bim mái bờ lô • 1 gói bim bim mái ngói • 1 gói bim bim mái tôn • 1 gói đùi gà rong biển • 1 gói đùi gà phô mai • 1 gói đùi gà tê cay • 1 gói đùi gà bơ sữa 1 cá cơm 1 gói cột điện 1 chân gà rút xương • 1 gói bò kobe • 1 gói nem nướng phên • 1 gói snack sashimi • 1 gói gân rồng • 1 gói nho hóa thạch 1 sữa chua uống trái cây • 3 cái thạch healthy <br>  "Ăn vặt thì nhất định phải Ăn cùng bà Tuyết, bởi vì: <br> - Đồ ăn vặt bà Tuyết uy tín, chất lượng, đảm bảo an toàn vệ sinh, quy trình sản xuất rõ ràng minh bạch <br> - Đồ ăn vặt bà Tuyết mang hương vị đặc trưng của tuổi thơ, giá cả phải chăng, phù hợp với mọi lứa tuổi <br> - Đồ ăn vặt được làm chỉn chu từ hình thức bên ngoài đến chất lượng bên trong',
            rate: 'danh gia',
        }
    },
    {
        id: 105,
        name: "Combo nhất thống",
        price: 155000,
        quantity: 2013,
        image: '../asset/tong_hop_do_an/combobatuyet/combonhatthong.png',
        sale: 50,
        sold: 2.5,
        category:'Combo',
        rating:'4.7',
        comment:'50',
        discount:'50%',
        description:
        {
             info_detail:
            {
                Thuong_hieu:'Ăn Cùng Bà Tuyết',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'100g',
                Thanh_phan:'Bột mì,bơ, đường, ớt, các loại gia vị tổng hợp cùng gia vị điều chỉnh hương vị',
                From:'Hà Nội',
            },
            describe: '30 GÓI NEM NƯỚNG PHÊN B.T + 10 gói Snack SaShimi + Bim Bim Mái Tôn + 5 Túi Sữa Chua uống vị trái cây + Tặng 3 Bò kobe <br>  "Ăn vặt thì nhất định phải Ăn cùng bà Tuyết, bởi vì: <br> - Đồ ăn vặt bà Tuyết uy tín, chất lượng, đảm bảo an toàn vệ sinh, quy trình sản xuất rõ ràng minh bạch <br> - Đồ ăn vặt bà Tuyết mang hương vị đặc trưng của tuổi thơ, giá cả phải chăng, phù hợp với mọi lứa tuổi <br> - Đồ ăn vặt được làm chỉn chu từ hình thức bên ngoài đến chất lượng bên trong',
            rate: 'danh gia',
        }
    },
    {
        id: 106,
        name: "Combo phân chia thiên hạ",
        price: 150000,
        quantity: 2313,
        image: '../asset/tong_hop_do_an/combobatuyet/combophanchiathienha.png',
        sale: 50,
        sold: 2.2,
        category:'Combo',
        rating:'4.7',
        comment:'50',
        discount:'50%',
        description:
        {
             info_detail:
            {
                Thuong_hieu:'Ăn Cùng Bà Tuyết',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'100g',
                Thanh_phan:'Bột mì,bơ, đường, ớt, các loại gia vị tổng hợp cùng gia vị điều chỉnh hương vị',
                From:'Hà Nội',
            },
            describe: 'Đùi gà rong biển - Bimbim mái ngói - 10 nem nướng phên - 10 bò kobe <br>  "Ăn vặt thì nhất định phải Ăn cùng bà Tuyết, bởi vì: <br> - Đồ ăn vặt bà Tuyết uy tín, chất lượng, đảm bảo an toàn vệ sinh, quy trình sản xuất rõ ràng minh bạch <br> - Đồ ăn vặt bà Tuyết mang hương vị đặc trưng của tuổi thơ, giá cả phải chăng, phù hợp với mọi lứa tuổi <br> - Đồ ăn vặt được làm chỉn chu từ hình thức bên ngoài đến chất lượng bên trong',
            rate: 'danh gia',
        }
    },
    {
        id: 107,
        name: "Combo siêu đại tiệc",
        price: 200000,
        quantity: 2747,
        image: '../asset/tong_hop_do_an/combobatuyet/combosieudaitiec.png',
        sale: 50,
        sold: 2.13,
        category:'Combo',
        rating:'4.7',
        comment:'50',
        discount:'50%',
        description:
        {
             info_detail:
            {
                Thuong_hieu:'Ăn Cùng Bà Tuyết',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'100g',
                Thanh_phan:'Bột mì,bơ, đường, ớt, các loại gia vị tổng hợp cùng gia vị điều chỉnh hương vị',
                From:'Hà Nội',
            },
            describe: 'OMBO SIÊU ĐẠI TIỆC:  gồm có 6 hũ đồ ăn vặt + tặng thêm 3 gói nho hoá thạch <br> Bao gồm: Đùi Gà Rong Biển + Đùi Gà Phô Mai + Bim Mái Tôn + Bim Mái Ngói + Khô Bò + Khô Gà - Ăn Cùng Bà Tuyết <br>  "Ăn vặt thì nhất định phải Ăn cùng bà Tuyết, bởi vì: <br> - Đồ ăn vặt bà Tuyết uy tín, chất lượng, đảm bảo an toàn vệ sinh, quy trình sản xuất rõ ràng minh bạch <br> - Đồ ăn vặt bà Tuyết mang hương vị đặc trưng của tuổi thơ, giá cả phải chăng, phù hợp với mọi lứa tuổi <br> - Đồ ăn vặt được làm chỉn chu từ hình thức bên ngoài đến chất lượng bên trong',
            rate: 'danh gia',
        }
    },
    {
        id: 108,
        name: "Combo snack chịu",
        price: 60000,
        quantity: 2022,
        image: '../asset/tong_hop_do_an/combobatuyet/combosnackchiu.jpg',
        sale: 50,
        sold: 2.0,
        category:'Combo',
        rating:'4.7',
        comment:'50',
        discount:'50%',
        description:
        {
             info_detail:
            {
                Thuong_hieu:'Ăn Cùng Bà Tuyết',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'100g',
                Thanh_phan:'Bột mì,bơ, đường, ớt, các loại gia vị tổng hợp cùng gia vị điều chỉnh hương vị',
                From:'Hà Nội',
            },
            describe: 'Chịu là một loại bim bim có hình dáng rất đặc biệt <br> Chịu có vị đậm đà, cay mặn ngọt, ăn rất giòn và cuốn <br> Chịu rất phù hợp với những buổi liên hoan hay tụ tập bạn bè <br>  "Ăn vặt thì nhất định phải Ăn cùng bà Tuyết, bởi vì: <br> - Đồ ăn vặt bà Tuyết uy tín, chất lượng, đảm bảo an toàn vệ sinh, quy trình sản xuất rõ ràng minh bạch <br> - Đồ ăn vặt bà Tuyết mang hương vị đặc trưng của tuổi thơ, giá cả phải chăng, phù hợp với mọi lứa tuổi <br> - Đồ ăn vặt được làm chỉn chu từ hình thức bên ngoài đến chất lượng bên trong',
            rate: 'danh gia',
        }
    },
    {
        id: 109,
        name: "Combo snack sashimi",
        price: 70000,
        quantity: 2700,
        image: '../asset/tong_hop_do_an/combobatuyet/combosnacksashimi.jpg',
        sale: 50,
        sold: 2.6,
        category:'Combo',
        rating:'4.7',
        comment:'50',
        discount:'50%',
        description:
        {
             info_detail:
            {
                Thuong_hieu:'Ăn Cùng Bà Tuyết',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'100g',
                Thanh_phan:'Bột mì,bơ, đường, ớt, các loại gia vị tổng hợp cùng gia vị điều chỉnh hương vị <br>  "Ăn vặt thì nhất định phải Ăn cùng bà Tuyết, bởi vì: <br> - Đồ ăn vặt bà Tuyết uy tín, chất lượng, đảm bảo an toàn vệ sinh, quy trình sản xuất rõ ràng minh bạch <br> - Đồ ăn vặt bà Tuyết mang hương vị đặc trưng của tuổi thơ, giá cả phải chăng, phù hợp với mọi lứa tuổi <br> - Đồ ăn vặt được làm chỉn chu từ hình thức bên ngoài đến chất lượng bên trong',
                From:'Hà Nội',
            },
            describe: 'Combo bao gồm: 20 gói snack sashimi',
            rate: 'danh gia',
        }
    },
    {
        id: 110,
        name: "Combo thần rừng",
        price: 180000,
        quantity: 2458,
        image: '../asset/tong_hop_do_an/combobatuyet/combothanrung.png',
        sale: 50,
        sold: 2.4,
        category:'Combo',
        rating:'4.7',
        comment:'50',
        discount:'50%',
        description:
        {
             info_detail:
            {
                Thuong_hieu:'Ăn Cùng Bà Tuyết',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'100g',
                Thanh_phan:'Bột mì,bơ, đường, ớt, các loại gia vị tổng hợp cùng gia vị điều chỉnh hương vị',
                From:'Hà Nội',
            },
            describe: 'Combo Thần Rừng: 10 chân gà tê cay/sả tắc + 10 gân rồng hấp sả Ăn Cùng Bà Tuyết <br>  "Ăn vặt thì nhất định phải Ăn cùng bà Tuyết, bởi vì: <br> - Đồ ăn vặt bà Tuyết uy tín, chất lượng, đảm bảo an toàn vệ sinh, quy trình sản xuất rõ ràng minh bạch <br> - Đồ ăn vặt bà Tuyết mang hương vị đặc trưng của tuổi thơ, giá cả phải chăng, phù hợp với mọi lứa tuổi <br> - Đồ ăn vặt được làm chỉn chu từ hình thức bên ngoài đến chất lượng bên trong',
            rate: 'danh gia',
        }
    },
    {
        id: 111,
        name: "Combo tốc hành",
        price: 80000,
        quantity: 3000,
        image: '../asset/tong_hop_do_an/combobatuyet/combotochanh.png',
        sale: 50,
        sold: 2.3,
        category:'Combo',
        rating:'4.7',
        comment:'50',
        discount:'50%',
        description:
        {
             info_detail:
            {
                Thuong_hieu:'Ăn Cùng Bà Tuyết',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'100g',
                Thanh_phan:'Bột mì,bơ, đường, ớt, các loại gia vị tổng hợp cùng gia vị điều chỉnh hương vị',
                From:'Hà Nội',
            },
            describe: 'Combo Tốc Hành: 1 đùi gà phô mai + 10 nem nướng + 10 bò kobe Ăn Cùng Bà Tuyết <br>  "Ăn vặt thì nhất định phải Ăn cùng bà Tuyết, bởi vì: <br> - Đồ ăn vặt bà Tuyết uy tín, chất lượng, đảm bảo an toàn vệ sinh, quy trình sản xuất rõ ràng minh bạch <br> - Đồ ăn vặt bà Tuyết mang hương vị đặc trưng của tuổi thơ, giá cả phải chăng, phù hợp với mọi lứa tuổi <br> - Đồ ăn vặt được làm chỉn chu từ hình thức bên ngoài đến chất lượng bên trong',
            rate: 'danh gia',
        }
    },
    {
        id: 112,
        name: "Combo tung hoành vũ trụ",
        price: 110000,
        quantity: 2311,
        image: '../asset/tong_hop_do_an/combobatuyet/combotunghoanhvutru.png',
        sale: 50,
        sold: 2.2,
        category:'Combo',
        rating:'4.7',
        comment:'50',
        discount:'50%',
        description:
        {
             info_detail:
            {
                Thuong_hieu:'Ăn Cùng Bà Tuyết',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'100g',
                Thanh_phan:'Bột mì,bơ, đường, ớt, các loại gia vị tổng hợp cùng gia vị điều chỉnh hương vị',
                From:'Hà Nội',
            },
            describe: 'Bao gồm: Snack sashimi + nem nướng phên + mái ngói + snack bò kobe <br>  "Ăn vặt thì nhất định phải Ăn cùng bà Tuyết, bởi vì: <br> - Đồ ăn vặt bà Tuyết uy tín, chất lượng, đảm bảo an toàn vệ sinh, quy trình sản xuất rõ ràng minh bạch <br> - Đồ ăn vặt bà Tuyết mang hương vị đặc trưng của tuổi thơ, giá cả phải chăng, phù hợp với mọi lứa tuổi <br> - Đồ ăn vặt được làm chỉn chu từ hình thức bên ngoài đến chất lượng bên trong',
            rate: 'danh gia',
        }
    },
    {
        id: 113,
        name: "Combo hổ kaka",
        price: 50000,
        quantity: 4274,
        image: '../asset/tong_hop_do_an/combohokaka/hokaka.jpg',
        sale: 50,
        sold: 2.3,
        category:'Combo',
        rating:'4.7',
        comment:'50',
        discount:'50%',
        description:
        {
             info_detail:
            {
                Thuong_hieu:'Ăn Cùng Bà Tuyết',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'100g',
                Thanh_phan:'Bột mì,bơ, đường, ớt, các loại gia vị tổng hợp cùng gia vị điều chỉnh hương vị',
                From:'Hà Nội',
            },
            describe: 'Combo gồm 25 gói hổ kaka <br>  "Ăn vặt thì nhất định phải Ăn cùng bà Tuyết, bởi vì: <br> - Đồ ăn vặt bà Tuyết uy tín, chất lượng, đảm bảo an toàn vệ sinh, quy trình sản xuất rõ ràng minh bạch <br> - Đồ ăn vặt bà Tuyết mang hương vị đặc trưng của tuổi thơ, giá cả phải chăng, phù hợp với mọi lứa tuổi <br> - Đồ ăn vặt được làm chỉn chu từ hình thức bên ngoài đến chất lượng bên trong',
            rate: 'danh gia',
        }
    },


    //Cay cay
    
    {
        id: 114,
        name: "Dê nướng",
        price: 3000,
        quantity: 3400,
        image: '../asset/tong_hop_do_an/denuonghangdai/denuong.jpg',
        sale: 50,
        sold: 2.7,
        category:'Cay_cay',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
             info_detail:
            {
                Thuong_hieu:'Hằng Đại',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'80g',
                Thanh_phan:'Sản phẩm được làm từ bột mì, dầu thực vật, gia vị, chất điều vị, muối, đường và các nguyên liệu chất lượng khác.',
                From:'Hà Nội',
            },
            describe: 'Với gói dê nướng mang lại hương vị cay cay , gợi nhớ đến hương tuổi thơ từng ăn. <br> Mang đậm chất tuổi với món dê nướng khiến bao người đều cảm thấy nhớ hương vị mỗi lần ăn nó',
            rate: 'danh gia',
        }
    },
    
    
    {
        id: 115,
        name: "Hương bò thơm cay",
        price: 3000,
        quantity: 3700,
        image: '../asset/tong_hop_do_an/huongbothomcay/bothomcay.jpg',
        sale: 50,
        sold: 2.6,
        category:'Cay_cay',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
             info_detail:
            {
                Thuong_hieu:'Hằng Đại',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'70g',
                Thanh_phan:' bột mỳ, nước sạch, dầu thực vật, tinh bột khoai Tây, tinh bột ngô chất điều vị, mì chính, đường, muối, hương liệu thực phẩm, màu thực vật, ớt, hồi, quế',
                From:'Hà Nội',
            },
            describe: 'Hương bò thơm cay cùng thiết kế bắt mắt. <br> Cảm giác đai dai khi ăn , một chút vị cay , khiến nhớ lại cảm giác tuổi thơ. <br> Hương bò thơm cay siêu ngon khiến  bao người mê',
            rate: 'danh gia',
        }
    }, 
    
    {
        id: 116,
        name: "Miến cay ",
        price: 10000,
        quantity: 3400,
        image: '../asset/tong_hop_do_an/miencaytrungkhanh/mien.jpg',
        sale: 50,
        sold: 2.5,
        category:'Cay_cay',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
             info_detail:
            {
                Thuong_hieu:'Trùng Khánh',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'100g',
                Thanh_phan:'ớt khô, mè, dầu ớt, tỏi, rượu, nước tương, đậu đen lên men, hành lá, gừng…',
                From:'Hà Nội',
            },
            describe: 'Miến chua cay Trùng Khánh thương hiệu Bạch Gia với lượt mua trên chục vạn trang Trung thì không cần phải lo sợ với chất lượng sản phẩm. <br> Miến chua cay Trùng Khánh được làm từ bột khoai lang nấu cùng súp làm từ đậu nành,tương ớt,sa tế,dấm và dầu ớt. <br> Món miến này có thể ăn cùng đậu phộng,rau mùi thơm. Một gói miến 102g gồm 52g miến đóng túi hút chân không, túi rau khô, giấm và gia vị.n <br> Tất cả cùng tạo nên một bát miến rất ngon và lạ và cách nấu thì cực kì đơn giản luôn. <br> Đây là món mà nhiều khách du lịch khi đến đây thường mua mang về. Không chỉ riêng Trùng Khánh mà, miến chua cay là một đặc sản phổ biến khắp Trung Quốc được rất nhiều khách du lịch yêu thích. <br> Vị dai của miến, chua chua cay cay của các nguyên liệu tạo nên một tổng thể hài hòa, dễ ăn và cũng dễ nghiện. Là món ăn đường phố trứ danh của Trung Quốc',
            rate: 'danh gia',
        }
    },
    {
        id: 117,
        name: "Tăm cay đen",
        price: 2500,
        quantity: 3324,
        image: '../asset/tong_hop_do_an/tamcayden/tamden.jpg',
        sale: 50,
        sold: 2.2,
        category:'Cay_cay',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
             info_detail:
            {
                Thuong_hieu:'Aluowa',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'68g',
                Thanh_phan:'bột mì, bột năng, các gia vị đặc trưng như dầu, bột ớt… cùng với nhiều hương liệu phụ da',
                From:'Hà Nội',
            },
            describe: 'Tăm Cay Đen Cay Đặc Biệt ALUOWA - Bim bim cay nồng, hương vị độc đáo, thách thức vị giác của bạn! Với vị cay đậm đà cùng hương thơm hấp dẫn, đây là món ăn vặt không thể bỏ qua cho những ai yêu thích cảm giác mạnh. Vị cay xé lưỡi cực kì kích thích vị giác',
            rate: 'danh gia',
        }
    },
    {
        id: 118,
        name: "Thanh cua",
        price: 60000,
        quantity: 1475,
        image: '../asset/tong_hop_do_an/thanhcuaanlien/thanhcua.jpg',
        sale: 50,
        sold: 1.5,
        category:'Cay_cay',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
             info_detail:
            {
                Thuong_hieu:'China',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'68g',
                Thanh_phan:'Được làm từ surimi - thịt cá trắng nghiền mịn và tinh bột, sau đó nó được tạo hình nên',
                From:'Hà Nội',
            },
            describe: 'Với tạo hình độc đáo, món ăn được đón nhận vô cùng nồng nhiệt của nhiều khách hàng, với hương vị vô cùng thơm ngon và kích thích. <br> Đảm bảo sẽ là 1 món ăn mà mọi người phải thử qua',
            rate: 'danh gia',
        }
    },
    {
        id: 119,
        name: "Combo 5 món khô gà, khô bò, khô heo,cơm cháy, da heo",
        price: 209000,
        quantity: 1980,
        image: '../asset/BIG_COMBO/combodokho.webp',
        sale: 0,
        sold: 1.3,
        category:'combo',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
            info_detail:
            {
                Thuong_hieu:'China',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'68g',
                Thanh_phan:'Thành phần cơ bản của món thịt sấy gồm:<br>•Thịt bò tươi ngon<br>•Thịt gà tươi ngon<br>•Thịt heo tươi ngon<br>•Ngũ vị hương<br>•Ớt khô<br>•Sả, tỏi<br>•Hạt tiêu, muối, đường, dầu ăn',
                From:'Hà Nội',
            },
            describe: "Combo giá hủy diệt - sét 5 món đồ ăn vặt siêu ngon, khô gà, khô bò, khô heo,cơm cháy, da heo đồ ăn vặt Hà My Các loại thị sấy khô là món đồ ăn vặt khoái khẩu của rất nhiều gia đình Việt. Khô bò, khô gà, khô heo có mùi đặc trưng của thịt bò, thịt gà, thịt heo dai dai hòa quyện cùng hương thơm của các gia vị khác thấm trong từng thớ thịt thật hấp dẫn. Đồ ăn vặt Hà My được chế biến khá kỳ công để có được sản phẩm chất lượng nhất, ngon nhất, đảm bảo vệ sinh nhất để phục vụ người tiêu dùng.",

            rate: 'danh gia',
        }
    },
    
    
     //Sương sáo

    // {
    //     id: 120,
    //     name: "Sương sáo",
    //     price: 15000,
    //     quantity: 1863,
    //     image: '../asset/anhsuongsao/suongsao.jpg',
    //     sale: 50,
    //     sold: 1.9,
    //     category:'Suong_sao',
    //     rating:'4.7',
    //     comment:'50',
    //     discount:'0%',
    //     description:
    //     {
    //         info_detail: 'Hạn sử dụng: 6 tháng. Xuất xứ: Việt Nam. Loại thực phẩm: Truyền thống. Gửi từ: Hà Nội',
    //         describe: 'mo ta',
    //         rate: 'danh gia',
    //     }
    // },
    
    //Xúc xích

    {
        id: 121,
        name: "Xúc xích mini",
        price: 5000,
        quantity: 1874,
        image: '../asset/tong_hop_do_an/xucxichminiphap/xucxich.jpg',
        sale: 50,
        sold: 2.0,
        category:'Xuc_xich',
        rating:'4.7',
        comment:'50',
        discount:'0%',
        description:
        {
             info_detail:
            {
                Thuong_hieu:'Ponnie',
                Han_su_dung:'6 tháng',
                Xuat_su:'Việt Nam',
                Trong_luong:'68g',
                Thanh_phan:'Thịt mỡ lợn, thịt gà, thịt bò, muối, nước, đường, nitrit, protein đậu nành và sữa, polyphosphate, axit ascorbic, hương liệu, bột ngọt, màu thực phẩm...',
                From:'Hà Nội',
            },
            describe: 'Xúc xích được làm từ thịt dộng vật với hương vị và mùi thơm vô cùng kích thích . <br> Xúc xích có mùi thơm vô cùng bắt mắt tạo nên hương vị đặc trưng của riêng nó . <br> Không chỉ với lứa tuổi trẻ em mà bất cứ ai ăn thử xúc xích đều sẽ câm thấy ngon.',
            rate: 'danh gia',
        }
    },
    // {
    //     id: 122,
    //     name: "Chân gà heyyo cung đình",
    //     price: 10000,
    //     quantity: 3400,
    //     image: '../asset/tong_hop_do_an/changaheyyocungdinh/heyyocungdinh.jpg',
    //     sale: 50,
    //     sold: 2.5,
    //     category:'Chan_ga',
    //     rating:'4.7',
    //     comment:'50',
    //     discount:'0%',
    //     description:
    //     {
    //          info_detail:
    //         {
    //             Thuong_hieu:'Ăn Cùng Bà Tuyết',
    //             Han_su_dung:'6 tháng',
    //             Xuat_su:'Việt Nam',
    //             Trong_luong:'68g',
    //             Thanh_phan:'bột mỳ, đường, nước, ớt, v.v,',
    //             From:'Hà Nội',
    //         },
    //         describe: 'mo ta',
    //         rate: 'danh gia',
    //     }
    // },
    // {
    //     id: 123,
    //     name: "Chân gà heyyo cung đình",
    //     price: 10000,
    //     quantity: 3400,
    //     image: '../asset/tong_hop_do_an/changaheyyocungdinh/heyyocungdinh.jpg',
    //     sale: 50,
    //     sold: 2.5,
    //     category:'Chan_ga',
    //     rating:'4.7',
    //     comment:'50',
    //     discount:'0%',
    //     description:
    //     {
    //          info_detail:
    //         {
    //             Thuong_hieu:'Ăn Cùng Bà Tuyết',
    //             Han_su_dung:'6 tháng',
    //             Xuat_su:'Việt Nam',
    //             Trong_luong:'68g',
    //             Thanh_phan:'bột mỳ, đường, nước, ớt, v.v,',
    //             From:'Hà Nội',
    //         },
    //         describe: 'mo ta',
    //         rate: 'danh gia',
    //     }
    // },
    // {
    //     id: 124,
    //     name: "Chân gà heyyo cung đình",
    //     price: 10000,
    //     quantity: 3400,
    //     image: '../asset/tong_hop_do_an/changaheyyocungdinh/heyyocungdinh.jpg',
    //     sale: 50,
    //     sold: 2.5,
    //     category:'Chan_ga',
    //     rating:'4.7',
    //     comment:'50',
    //     discount:'0%',
    //     description:
    //     {
    //          info_detail:
    //         {
    //             Thuong_hieu:'Ăn Cùng Bà Tuyết',
    //             Han_su_dung:'6 tháng',
    //             Xuat_su:'Việt Nam',
    //             Trong_luong:'68g',
    //             Thanh_phan:'bột mỳ, đường, nước, ớt, v.v,',
    //             From:'Hà Nội',
    //         },
    //         describe: 'mo ta',
    //         rate: 'danh gia',
    //     }
    // },
    // {
    //     id: 125,
    //     name: "Chân gà heyyo cung đình",
    //     price: 10000,
    //     quantity: 3400,
    //     image: '../asset/tong_hop_do_an/changaheyyocungdinh/heyyocungdinh.jpg',
    //     sale: 50,
    //     sold: 2.5,
    //     category:'Chan_ga',
    //     rating:'4.7',
    //     comment:'50',
    //     discount:'0%',
    //     description:
    //     {
    //          info_detail:
    //         {
    //             Thuong_hieu:'Ăn Cùng Bà Tuyết',
    //             Han_su_dung:'6 tháng',
    //             Xuat_su:'Việt Nam',
    //             Trong_luong:'68g',
    //             Thanh_phan:'bột mỳ, đường, nước, ớt, v.v,',
    //             From:'Hà Nội',
    //         },
    //         describe: 'mo ta',
    //         rate: 'danh gia',
    //     }
    // },
    
];
