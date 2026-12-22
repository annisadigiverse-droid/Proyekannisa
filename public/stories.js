// Kumpulan dongeng bahasa Indonesia. Tambah dongeng baru di array ini.
const STORIES = [
  {
    id: "malin-kundang",
    title: "Malin Kundang",
    origin: "Sumatera Barat",
    minutes: 3,
    paragraphs: [
      "Di sebuah kampung nelayan, hiduplah seorang janda miskin bernama Mande Rubayah dan anaknya, Malin Kundang. Mereka hidup sederhana dari hasil laut.",
      "Malin ingin mengubah nasib. Ia meminta izin merantau ke negeri seberang. Ibunya melepasnya dengan doa dan tangis, lalu menunggu bertahun-tahun tanpa kabar.",
      "Suatu hari kapal besar berlabuh di pantai. Malin pulang sebagai saudagar kaya bersama seorang istri. Ibunya berlari memeluknya, tetapi Malin malu mengakui ibunya yang berpakaian lusuh. Ia menolak dan mengusirnya.",
      "Langit pun mendung. Badai datang, dan kapal Malin pecah dihantam ombak. Tubuhnya terlempar ke pantai dan berubah menjadi batu. Sampai kini, batu itu dikenang sebagai pengingat untuk menghormati orang tua."
    ]
  },
  {
    id: "danau-toba",
    title: "Asal-Usul Danau Toba",
    origin: "Sumatera Utara",
    minutes: 3,
    paragraphs: [
      "Seorang petani bernama Toba menolong seekor ikan besar yang tersangkut di jaringnya. Ikan itu ternyata berubah menjadi perempuan cantik bernama Dewi.",
      "Mereka menikah dengan satu janji: Toba tidak boleh menyebut asal-usul istrinya. Mereka hidup bahagia dan dikaruniai seorang anak bernama Samosir.",
      "Samosir tumbuh menjadi anak yang nakal. Suatu hari ia menghabiskan bekal ayahnya. Toba marah besar dan tanpa sadar berteriak bahwa anak itu lahir dari seekor ikan.",
      "Saat itu langit gelap dan hujan turun sangat lebat. Dewi berubah kembali menjadi ikan dan menghilang. Air merendam lembah sampai membentuk sebuah danau besar, dengan pulau di tengahnya yang diberi nama Samosir."
    ]
  },
  {
    id: "sangkuriang",
    title: "Tangkuban Perahu",
    origin: "Jawa Barat",
    minutes: 3,
    paragraphs: [
      "Dahulu kala, seorang perempuan cantik bernama Dayang Sumbi tinggal bersama putranya, Sangkuriang. Karena kecantikannya yang tak menua, takdir membawa Sangkuriang kembali setelah bertahun-tahun merantau.",
      "Sangkuriang tidak tahu bahwa perempuan yang ingin ia nikahi adalah ibunya sendiri. Dayang Sumbi terkejut dan mencari cara untuk membatalkan pernikahan itu.",
      "Ia meminta Sangkuriang membuat danau dan sebuah perahu dalam satu malam. Dengan kekuatannya, Sangkuriang hampir menyelesaikannya. Lalu Dayang Sumbi menyalakan lentera di ufuk timur agar ayam berkokok dan fajar seolah tiba.",
      "Merasa gagal, Sangkuriang menendang perahunya hingga terbalik. Perahu itu berubah menjadi gunung yang kini dikenal sebagai Tangkuban Perahu."
    ]
  },
  {
    id: "keong-mas",
    title: "Keong Mas",
    origin: "Jawa Timur",
    minutes: 3,
    paragraphs: [
      "Seorang putri bernama Candra Kirana dikutuk menjadi seekor keong mas oleh saudara perempuannya yang iri. Ia hanyut di sungai sampai ditemukan seorang nenek tua yang menjadikannya teman di rumah.",
      "Setiap hari, ketika nenek itu pergi ke sawah, rumahnya menjadi rapi dan makanan sudah tersedia. Nenek penasaran dan mengintip dari balik pintu.",
      "Ia melihat keong mas berubah menjadi perempuan cantik. Keong itu pun tak lagi bisa kembali ke bentuk aslinya, dan Candra Kirana menceritakan kutukan yang menimpanya.",
      "Berita itu sampai ke pangeran yang sedang mencari tunangannya. Ia menemukan Candra Kirana, dan kutukan itu akhirnya patah. Mereka hidup bahagia bersama sang nenek."
    ]
  },
  {
    id: "timun-mas",
    title: "Timun Mas",
    origin: "Jawa Tengah",
    minutes: 3,
    paragraphs: [
      "Sepasang petani yang sudah tua mendambakan anak. Suatu hari seorang raksasa memberinya sebutir biji mentimun dengan syarat anak yang lahir nanti harus diserahkan kepadanya.",
      "Biji itu berbuah mentimun emas, dan dari dalamnya keluarlah bayi perempuan yang mereka beri nama Timun Mas. Ia tumbuh menjadi anak yang cerdas dan pemberani.",
      "Ketika genap dewasa, raksasa datang menagih janji. Ibunya membekali Timun Mas dengan biji, jarum, garam, dan terasi. Setiap kali raksasa hampir menangkapnya, ia melempar satu benda itu.",
      "Biji itu menjadi hutan, jarum menjadi bambu yang rapat, garam menjadi lautan, dan terasi menjadi lumpur hisap. Raksasa tenggelam di dalamnya, dan Timun Mas kembali pulang dengan selamat."
    ]
  },
  {
    id: "bawang-merah-bawang-putih",
    title: "Bawang Merah dan Bawang Putih",
    origin: "Riau",
    minutes: 3,
    paragraphs: [
      "Di sebuah desa tinggallah Bawang Putih yang rajin dan penyabar bersama ibu tiri dan saudara tirinya, Bawang Merah, yang pemalas dan suka memerintah.",
      "Suatu hari Bawang Putih menghanyutkan kain ibunya ke sungai. Ia mencarinya sampai bertemu seorang nenek di tepi sungai. Nenek itu mengembalikan kain yang hilang dan memberinya hadiah.",
      "Bawang Putih pulang membawa labu yang ternyata berisi perhiasan emas. Bawang Merah menjadi iri dan sengaja meniru perbuatan itu, tetapi ia mengambil labu dengan tergesa-gesa.",
      "Labu milik Bawang Merah berisi binatang berbahaya. Sejak itu, mereka mengakui kesalahan. Bawang Putih tetap memaafkan, dan hidup tenteram dengan kesabaran yang berbuah manis."
    ]
  },
  {
    id: "lutung-kasarung",
    title: "Lutung Kasarung",
    origin: "Jawa Barat",
    minutes: 4,
    paragraphs: [
      "Dahulu kala di Tanah Pasundan hiduplah Prabu Tapak Agung dengan dua putrinya. Purbararang cantik namun angkuh, sedangkan Purbasari lembut hati dan disayangi rakyat.",
      "Purbararang iri ketika ayahnya memilih Purbasari sebagai penerus takhta. Ia menyuruh seorang dukun menaburkan racun ke wajah adiknya, sampai Purbasari jatuh sakit dan kulitnya menjadi belang.",
      "Purbasari diusir ke dalam hutan. Di sana ia ditolong para monyet, dan seekor lutung hitam berwajah jelek setia menemaninya. Lutung itu ternyata seorang bidadara dari kahyangan yang terkutuk.",
      "Ketika Purbararang datang hendak menghina, wajah lutung berubah menjadi tampan dan rambut Purbasari ikut memanjang. Purbararang mengaku kalah. Purbasari memerintah dan hidup bahagia bersama lutung yang kemudian kembali ke wujud aslinya."
    ]
  },
  {
    id: "roro-jonggrang",
    title: "Roro Jonggrang",
    origin: "DI Yogyakarta",
    minutes: 4,
    paragraphs: [
      "Alkisah, Prabu Baka raja raksasa tewas dalam pertempuran melawan Bandung Bondowoso. Bandung Bondowoso lalu jatuh cinta kepada putri Prabu Baka, Roro Jonggrang.",
      "Roro Jonggrang tidak ingin menikah dengan pembunuh ayahnya. Ia menyanggupi asalkan Bondowoso membangun seribu candi dalam satu malam.",
      "Dengan kekuatan gaib, Bondowoso memanggil para jin dan hampir menyelesaikan tugasnya sebelum fajar. Melihat itu, Roro Jonggrang membangunkan warga untuk menumbuk padi dan menyalakan api di ufuk timur agar ayam berkokok seolah pagi sudah tiba.",
      "Para jin mengira fajar telah datang dan meninggalkan pekerjaan. Bondowoso murka, lalu mengutuk Roro Jonggrang menjadi arca batu. Arca itu melengkapi seribu candi, yang kini dikenal sebagai Candi Prambanan."
    ]
  },
  {
    id: "jaka-tarub",
    title: "Jaka Tarub dan Tujuh Bidadari",
    origin: "Jawa Tengah",
    minutes: 4,
    paragraphs: [
      "Di sebuah desa tepi hutan, seorang pemuda yatim bernama Jaka Tarub gemar berburu. Suatu hari ia mengintip tujuh bidadari yang sedang mandi di sebuah telaga.",
      "Jaka Tarub mengambil satu selendang. Karena tidak bisa kembali ke kahyangan, bidadari itu, Dewi Nawangwulan, tinggal di desa dan menikah dengannya.",
      "Nawangwulan memasak nasi dengan sebutir beras ajaib dan berpesan agar Jaka Tarub tidak membuka dandang pengukusnya. Karena penasaran, ia membukanya juga. Rahasia itu terbongkar dan masakan ajaib tak lagi bekerja.",
      "Dewi Nawangwulan akhirnya menemukan selendangnya yang disembunyikan Jaka Tarub, lalu kembali ke kahyangan. Jaka Tarub menyesal seumur hidup. Putri mereka, Nawangsih, kelak tumbuh menjadi anak yang berbakti."
    ]
  },
  {
    id: "batu-menangis",
    title: "Legenda Batu Menangis",
    origin: "Kalimantan Barat",
    minutes: 3,
    paragraphs: [
      "Di sebuah bukit di Kalimantan Barat hiduplah seorang janda miskin bersama anak perempuannya yang sangat cantik. Gadis itu selalu dimanja dan ingin dipuji semua orang.",
      "Suatu hari mereka pergi ke pasar. Gadis itu berjalan di depan dan malu melihat ibunya yang tua serta berpakaian lusuh. Ketika orang bertanya, ia berkata bahwa perempuan di belakang itu hanya pembantunya.",
      "Ibu yang mendengar perkataan itu sangat sedih. Ia berdoa agar anaknya mendapat pelajaran. Tiba-tiba langit menjadi gelap, angin berembus kencang, dan tubuh gadis itu perlahan berubah menjadi batu.",
      "Hingga kini batu di bukit itu dikenal sebagai Batu Menangis. Cerita ini menjadi pengingat agar anak selalu menghormati orang tua."
    ]
  },
  {
    id: "cindelaras",
    title: "Cindelaras",
    origin: "Jawa Timur",
    minutes: 4,
    paragraphs: [
      "Raden Cindelaras tinggal bersama ibunya di tepi hutan. Ia memelihara seekor anak ayam yang tumbuh menjadi ayam jago ajaib. Suatu hari ayam itu berkokok, 'Cindelaras, ayam jagomu akan mengalahkan ayam raja.'",
      "Kabar tentang ayam sakti itu sampai ke istana. Raja yang ayam jagonya tak pernah kalah menjadi penasaran dan memanggil Cindelaras untuk mengadu ayam.",
      "Ayam Cindelaras ternyata benar-benar menang. Raja marah dan hendak menghukumnya, tetapi Cindelaras menceritakan bahwa ibunya, Cempaka, pernah diusir dari istana. Mendengar nama itu, raja terkejut.",
      "Raja menyadari Cindelaras adalah anaknya yang hilang. Ia meminta maaf dan mengakui Cindelaras sebagai pangeran. Sejak itu, mereka hidup bahagia di istana."
    ]
  },
  {
    id: "kancil-dan-buaya",
    title: "Si Kancil dan Buaya",
    origin: "Jawa Tengah",
    minutes: 3,
    paragraphs: [
      "Suatu hari Si Kancil lapar dan ingin menyeberangi sungai untuk mencari mentimun. Masalahnya, di sungai itu ada kawanan buaya yang siap menyantapnya.",
      "Kancil tidak kehabisan akal. Ia berteriak bahwa raja memerintahkan untuk menghitung jumlah buaya. Semua buaya diminta berbaris dari tepi ke tepi agar mudah dihitung.",
      "Buaya pun berbaris rapi. Kancil melompat dari punggung ke punggung sambil menghitung dengan suara lantang, satu, dua, tiga, sampai tiba di seberang.",
      "Kancil tertawa dan berkata bahwa ia cuma butuh jembatan. Para buaya pun tertipu. Kancil makan mentimun dengan lahap, lalu pulang dengan selamat."
    ]
  }
];
