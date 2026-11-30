/*
  BINGO BAHASA: TOPIC LISTS
  ---------------------------------------------------------------
  Each topic has:
    id    short code used in links (letters and hyphens, no spaces)
    name  Indonesian title shown on screen
    en    English title
    words list of pairs: ['Indonesian on the card', 'English the caller shows']

  To add a word: copy a line like  ['kucing', 'cat'],  and change it.
  To add a topic: copy a whole { ... }, block and give it a new id.
  Every English entry in a topic must be different.
*/
window.BINGO_TOPICS = [

{id:'penting', name:'Kata-kata penting', en:'Key words (Fi\'s list)', words:[
['anak','child'],['akan','will'],['atau','or'],['bisa','can'],['dan','and'],['dia','he / she'],
['dengan','with'],['di dekat','near'],['di dalam','inside'],['di bawah','under'],['di belakang','behind'],['di samping','beside'],
['di luar','outside'],['di sebelah kanan','on the right of'],['di sebelah kiri','on the left of'],['di atas','on top of'],['di depan','in front of'],['guru','teacher'],
['harus','must'],['juga','also'],['kamu','you'],['karena','because'],['kita / kami','we'],['mau','want'],
['mereka','they'],['orang tua','parents'],['saya','I'],['sebelum','before'],['sesudah','after'],['suka','like'],
['teman','friend'],['tetapi','but'],['tidak akan','will not'],['tidak bisa','cannot'],['tidak mau','do not want'],['tidak suka','do not like']]},

{id:'angka', name:'Angka', en:'Numbers', words:[
['nol','0'],['satu','1'],['dua','2'],['tiga','3'],['empat','4'],['lima','5'],['enam','6'],['tujuh','7'],
['delapan','8'],['sembilan','9'],['sepuluh','10'],['sebelas','11'],['dua belas','12'],['tiga belas','13'],
['lima belas','15'],['sembilan belas','19'],['dua puluh','20'],['dua puluh satu','21'],['tiga puluh','30'],
['empat puluh lima','45'],['lima puluh','50'],['tujuh puluh delapan','78'],['sembilan puluh sembilan','99'],
['seratus','100'],['dua ratus','200'],['lima ratus','500'],['seribu','1,000'],['sepuluh ribu','10,000'],['seratus ribu','100,000']]},

{id:'salam', name:'Salam', en:'Greetings & phrases', words:[
['halo','hello'],['selamat pagi','good morning'],['selamat siang','good afternoon (11am–3pm)'],['selamat sore','good afternoon (3pm–6pm)'],
['selamat malam','good evening'],['selamat tidur','good night (sleep well)'],['selamat datang','welcome'],
['selamat jalan','goodbye (to someone leaving)'],['selamat tinggal','goodbye (to someone staying)'],
['apa kabar?','how are you?'],['kabar baik','I\'m well'],['terima kasih','thank you'],['terima kasih banyak','thanks a lot'],
['sama-sama','you\'re welcome'],['permisi','excuse me'],['maaf','sorry'],['tidak apa-apa','that\'s okay'],
['silakan','please (go ahead)'],['tolong','please (help me)'],['sampai jumpa','see you'],['sampai besok','see you tomorrow'],
['selamat ulang tahun','happy birthday'],['selamat makan','enjoy your meal'],['siapa nama kamu?','what\'s your name?'],
['nama saya ...','my name is ...'],['senang berkenalan','nice to meet you']]},

{id:'kata-hubung', name:'Kata hubung & kata bantu', en:'Connectives & helper words', words:[
['dan','and'],['atau','or'],['tetapi','but'],['karena','because'],['juga','also'],['dengan','with'],
['jadi','so'],['kalau','if'],['lalu','then'],['kemudian','afterwards'],['sebelum','before'],['sesudah','after'],
['akan','will'],['bisa','can'],['harus','must'],['mau','want'],['ingin','would like'],['boleh','may / allowed to'],
['perlu','need to'],['sudah','already'],['belum','not yet'],['sedang','in the middle of (-ing)'],['pernah','have ever'],
['tidak','not (verbs & adjectives)'],['bukan','not (nouns)'],['sangat','very']]},

{id:'kata-depan', name:'Di mana?', en:'Prepositions (location)', words:[
['di','at / in'],['ke','to (a place)'],['dari','from'],['di atas','on top of'],['di bawah','under'],['di dalam','inside'],
['di luar','outside'],['di depan','in front of'],['di belakang','behind'],['di samping','beside'],
['di sebelah kanan','on the right of'],['di sebelah kiri','on the left of'],['di dekat','near'],['jauh dari','far from'],
['di antara','between'],['di tengah','in the middle of'],['di seberang','across from'],['di sini','here'],['di sana','over there'],['di situ','there (near you)'],['ke kiri','to the left'],['ke kanan','to the right'],['jalan lurus','go straight ahead'],['di pojok','in the corner'],['di ujung','at the end of']]},

{id:'tanya', name:'Kata tanya', en:'Question words & questions', words:[
['apa','what'],['siapa','who'],['di mana','where'],['ke mana','where to'],['dari mana','where from'],
['kapan','when'],['mengapa','why'],['bagaimana','how'],['berapa','how many / how much'],['yang mana','which'],['Apa ini?','What is this?'],['Siapa itu?','Who is that?'],['Berapa umur kamu?','How old are you?'],['Kapan ulang tahun kamu?','When is your birthday?'],['Kamu tinggal di mana?','Where do you live?'],['Jam berapa?','What time is it?'],['Hari apa?','What day is it?'],['Berapa harganya?','How much is it?'],['Apa hobi kamu?','What is your hobby?'],['Kamu suka apa?','What do you like?'],['Naik apa ke sekolah?','How do you get to school?'],['Bagaimana cuacanya?','What is the weather like?'],['Mengapa kamu sedih?','Why are you sad?'],['Kamu dari mana?','Where are you from?'],['Berapa orang?','How many people?']]},

{id:'orang', name:'Orang', en:'People & pronouns', words:[
['saya','I'],['aku','I (casual)'],['kamu','you'],['Anda','you (polite)'],['dia','he / she'],
['kami','we (not including you)'],['kita','we (including you)'],['mereka','they'],['guru','teacher'],['murid','student'],
['teman','friend'],['sahabat','best friend'],['orang','person'],['anak','child'],['bayi','baby'],
['laki-laki','boy / male'],['perempuan','girl / female'],['polisi','police officer'],['petani','farmer'],['penjual','seller'],
['pelayan','waiter'],['koki','chef'],['perawat','nurse'],['sopir','driver']]},

{id:'keluarga', name:'Keluarga', en:'Family', words:[
['keluarga','family'],['ibu','mother'],['ayah','father'],['orang tua','parents'],['kakak','older sibling'],['adik','younger sibling'],
['kakak laki-laki','older brother'],['kakak perempuan','older sister'],['adik laki-laki','younger brother'],['adik perempuan','younger sister'],
['nenek','grandmother'],['kakek','grandfather'],['paman','uncle'],['bibi','aunt'],['sepupu','cousin'],
['suami','husband'],['istri','wife'],['anak laki-laki','son'],['anak perempuan','daughter'],['cucu','grandchild'],['saudara','relative'],['anak tunggal','only child'],['kembar','twins'],['keponakan','niece / nephew'],['mertua','parents-in-law']]},

{id:'tempat', name:'Tempat di kota', en:'Places around town', words:[
['sekolah','school'],['rumah','house'],['rumah sakit','hospital'],['pasar','market'],['perpustakaan','library'],
['kantor pos','post office'],['kantor','office'],['toko','shop'],['toko buku','bookshop'],['mal','shopping centre'],
['masjid','mosque'],['gereja','church'],['pura','Hindu temple'],['taman','park'],['pantai','beach'],['bioskop','cinema'],
['bandara','airport'],['stasiun kereta','train station'],['kolam renang','swimming pool'],['apotek','pharmacy'],
['kebun binatang','zoo'],['kantor polisi','police station'],['warung','food stall'],['pom bensin','petrol station'],
['lapangan','sports field'],['kota','city / town'],['desa','village']]},

{id:'pelajaran', name:'Pelajaran sekolah', en:'School subjects', words:[
['Matematika','Maths'],['Bahasa Inggris','English'],['Bahasa Indonesia','Indonesian'],['IPA','Science'],
['Biologi','Biology'],['Kimia','Chemistry'],['Fisika','Physics'],['Sejarah','History'],['Geografi','Geography'],
['Ekonomi','Economics'],['Olahraga','PE / Sport'],['Seni rupa','Art'],['Musik','Music'],['Agama','Religion'],
['Informatika','Computing'],['Tata boga','Food technology'],['Teknologi','Technology'],['Bahasa Jepang','Japanese'],['Bahasa Prancis','French'],['Bahasa Mandarin','Mandarin'],['Bahasa Jerman','German'],['IPS','Humanities (social studies)'],['Kesehatan','Health'],['Tari','Dance'],['Kewarganegaraan','Civics']]},

{id:'alat-tulis', name:'Alat tulis & kelas', en:'Stationery & classroom', words:[
['pensil','pencil'],['pulpen','pen'],['penghapus','eraser'],['penggaris','ruler'],['rautan','sharpener'],
['buku','book'],['buku tulis','exercise book'],['kertas','paper'],['gunting','scissors'],['lem','glue'],
['spidol','marker'],['pensil warna','coloured pencils'],['tempat pensil','pencil case'],['tas','bag'],['kamus','dictionary'],
['map','folder'],['kalkulator','calculator'],['papan tulis','whiteboard'],['meja','desk'],['kursi','chair'],['jam dinding','wall clock'],['kapur','chalk'],['stabilo','highlighter'],['lembar kerja','worksheet'],['tempat sampah','rubbish bin']]},

{id:'badan', name:'Bagian tubuh', en:'Body parts', words:[
['kepala','head'],['rambut','hair'],['mata','eye'],['telinga','ear'],['hidung','nose'],['mulut','mouth'],
['gigi','teeth'],['bibir','lips'],['pipi','cheek'],['dagu','chin'],['leher','neck'],['bahu','shoulder'],
['dada','chest'],['perut','stomach'],['punggung','back'],['lengan','arm'],['tangan','hand'],['jari','finger'],
['lutut','knee'],['kaki','leg / foot'],['muka','face'],['lidah','tongue'],['alis','eyebrow'],['siku','elbow'],['kuku','fingernail']]},

{id:'binatang', name:'Binatang', en:'Animals', words:[
['anjing','dog'],['kucing','cat'],['burung','bird'],['ikan','fish'],['kelinci','rabbit'],['tikus','mouse'],
['kuda','horse'],['sapi','cow'],['babi','pig'],['kambing','goat'],['domba','sheep'],['ayam','chicken'],['bebek','duck'],
['ular','snake'],['katak','frog'],['kura-kura','turtle'],['buaya','crocodile'],['cicak','gecko'],
['harimau','tiger'],['singa','lion'],['gajah','elephant'],['monyet','monkey'],['beruang','bear'],['jerapah','giraffe'],
['kupu-kupu','butterfly'],['semut','ant'],['nyamuk','mosquito'],['laba-laba','spider']]},

{id:'makanan', name:'Makanan & minuman', en:'Indonesian food & drink', words:[
['nasi','rice (cooked)'],['nasi goreng','fried rice'],['mi goreng','fried noodles'],['ayam goreng','fried chicken'],
['sate','satay'],['rendang','slow-cooked spicy beef'],['gado-gado','vegetable salad with peanut sauce'],['bakso','meatball soup'],
['soto ayam','chicken soup'],['nasi kuning','yellow rice'],['tempe','fermented soybean cake'],['tahu','tofu'],
['kerupuk','crackers'],['sambal','chilli paste'],['kecap manis','sweet soy sauce'],['martabak','stuffed pancake'],
['pisang goreng','fried banana'],['es campur','mixed ice dessert'],['telur','egg'],['roti','bread'],['sayur','vegetables'],
['buah','fruit'],['air','water'],['teh','tea'],['es teh','iced tea'],['kopi','coffee'],['jus alpukat','avocado juice']]},

{id:'pasar', name:'Di pasar', en:'Market, prices & classifiers', words:[
['Berapa harganya?','How much is it?'],['Boleh kurang?','Can you lower the price?'],['Saya mau beli ...','I want to buy ...'],
['mahal','expensive'],['murah','cheap'],['uang','money'],['ini','this'],['itu','that'],
['seorang','one person (classifier)'],['seekor','one animal (classifier)'],['sebuah','one thing / fruit (classifier)'],
['selembar','one sheet (flat things)'],['sebiji','one small item (seed, egg)'],['sebatang','one long thing (pencil, stick)'],
['sepotong','one slice / piece'],['sebotol','a bottle of'],['segelas','a glass of'],['sepiring','a plate of'],
['sebungkus','a packet of'],['sekilo','a kilo of'],['seikat','a bunch of'],['menawar','to bargain'],['kembalian','change (money back)'],['pembeli','buyer']]},

{id:'jam', name:'Jam berapa?', en:'Telling the time', words:[
['jam satu','1:00'],['jam tujuh','7:00'],['jam sebelas','11:00'],['jam dua belas','12:00'],
['jam dua lewat lima','2:05'],['jam sembilan lewat lima','9:05'],['jam tiga lewat sepuluh','3:10'],
['jam empat lewat seperempat','4:15'],['jam enam lewat seperempat','6:15'],['jam lima lewat dua puluh','5:20'],
['jam sepuluh lewat dua puluh lima','10:25'],['jam setengah dua','1:30'],['jam setengah tujuh','6:30'],
['jam setengah sebelas','10:30'],['jam empat kurang dua puluh','3:40'],['jam tiga kurang seperempat','2:45'],
['jam delapan kurang seperempat','7:45'],['jam sembilan kurang sepuluh','8:50'],['jam lima kurang lima','4:55'],
['jam sepuluh kurang lima','9:55'],['jam tiga','3:00'],['jam setengah empat','3:30'],['jam setengah sembilan','8:30'],['jam dua belas lewat seperempat','12:15'],['jam sebelas kurang dua puluh lima','10:35']]},

{id:'hari', name:'Hari, bulan & waktu', en:'Days, months & time words', words:[
['Senin','Monday'],['Selasa','Tuesday'],['Rabu','Wednesday'],['Kamis','Thursday'],['Jumat','Friday'],['Sabtu','Saturday'],['Minggu','Sunday'],
['Januari','January'],['Februari','February'],['Maret','March'],['Mei','May'],['Juni','June'],['Juli','July'],
['Agustus','August'],['Oktober','October'],['Desember','December'],
['hari ini','today'],['besok','tomorrow'],['kemarin','yesterday'],['pagi','morning'],['siang','midday'],
['sore','late afternoon'],['malam','night'],['akhir pekan','weekend'],['minggu depan','next week'],['minggu lalu','last week'],
['tahun','year'],['bulan','month']]},

{id:'warna', name:'Warna', en:'Colours', words:[
['merah','red'],['biru','blue'],['hijau','green'],['kuning','yellow'],['hitam','black'],['putih','white'],
['ungu','purple'],['oranye','orange'],['cokelat','brown'],['merah muda','pink'],['abu-abu','grey'],
['emas','gold'],['perak','silver'],['biru muda','light blue'],['hijau tua','dark green'],['krem','cream'],['biru tua','dark blue'],['hijau muda','light green'],['merah tua','dark red'],['cokelat muda','light brown'],['biru toska','turquoise'],['marun','maroon'],['warna-warni','colourful'],['pelangi','rainbow']]},

{id:'kegiatan', name:'Kegiatan & hobi', en:'Verbs & hobbies', words:[
['makan','to eat'],['minum','to drink'],['tidur','to sleep'],['bangun','to wake up'],['mandi','to shower'],
['berenang','to swim'],['membaca','to read'],['menulis','to write'],['bermain','to play'],['belajar','to study'],
['menonton','to watch'],['mendengarkan','to listen'],['memasak','to cook'],['berjalan kaki','to walk'],
['berbelanja','to go shopping'],['menari','to dance'],['menyanyi','to sing'],['bekerja','to work'],['pergi','to go'],
['datang','to come'],['duduk','to sit'],['berlari','to run'],['membeli','to buy'],['bersepeda','to cycle'],['menggambar','to draw']]},

{id:'sifat', name:'Kata sifat & perasaan', en:'Describing words & feelings', words:[
['besar','big'],['kecil','small'],['tinggi','tall'],['pendek','short'],['panjang','long'],['baru','new'],
['tua','old'],['muda','young'],['cantik','pretty'],['ganteng','handsome'],['pintar','clever'],['rajin','hardworking'],
['malas','lazy'],['lucu','funny / cute'],['baik','kind'],['enak','delicious'],['senang','happy'],['sedih','sad'],
['marah','angry'],['capek','tired'],['lapar','hungry'],['haus','thirsty'],['takut','scared'],['bosan','bored']]},

{id:'cuaca', name:'Cuaca', en:'Weather', words:[
['cerah','sunny'],['hujan','rain'],['berawan','cloudy'],['mendung','overcast'],['berangin','windy'],['panas','hot'],
['dingin','cold'],['sejuk','cool'],['petir','lightning'],['banjir','flood'],['musim hujan','wet season'],['musim kemarau','dry season'],['salju','snow'],['kabut','fog'],['angin','wind'],['matahari','sun'],['awan','cloud'],['badai','storm'],['gerimis','drizzle'],['lembap','humid'],['hangat','warm'],['suhu','temperature'],['musim panas','summer'],['musim dingin','winter'],['musim semi','spring'],['musim gugur','autumn']]},

{id:'transportasi', name:'Transportasi', en:'Transport', words:[
['mobil','car'],['sepeda','bicycle'],['sepeda motor','motorbike'],['bus','bus'],['kereta api','train'],['pesawat','plane'],
['kapal','ship'],['perahu','boat'],['becak','pedicab'],['angkot','minibus'],['ojek','motorbike taxi'],['jalan kaki','on foot'],['truk','truck'],['bajaj','three-wheeled auto rickshaw'],['jalan','street'],['lampu lalu lintas','traffic lights'],['halte bus','bus stop'],['tiket','ticket'],['macet','traffic jam'],['penumpang','passenger'],['pelabuhan','harbour'],['naik','to get on / ride'],['turun','to get off'],['menyetir','to drive']]},

{id:'pakaian', name:'Pakaian', en:'Clothes', words:[
['baju','shirt / top'],['kaus','T-shirt'],['celana','pants'],['celana pendek','shorts'],['rok','skirt'],['gaun','dress'],
['seragam','uniform'],['sepatu','shoes'],['sandal','sandals'],['kaus kaki','socks'],['topi','hat'],['kacamata','glasses'],['jam tangan','watch'],['jaket','jacket'],['kemeja','collared shirt'],['jilbab','headscarf (hijab)'],['dasi','tie'],['ikat pinggang','belt'],['syal','scarf'],['sarung tangan','gloves'],['piyama','pyjamas'],['baju renang','swimsuit'],['kalung','necklace'],['anting','earrings'],['sepatu olahraga','runners / sneakers']]},

{id:'rumah', name:'Di rumah', en:'House & rooms', words:[
['kamar tidur','bedroom'],['kamar mandi','bathroom'],['dapur','kitchen'],['ruang tamu','living room'],['ruang makan','dining room'],
['kebun','garden'],['pintu','door'],['jendela','window'],['tempat tidur','bed'],['lemari','cupboard'],['kulkas','fridge'],
['lantai','floor'],['atap','roof'],['tangga','stairs'],['kamar','room'],['meja makan','dining table'],['kompor','stove'],['cermin','mirror'],['lampu','lamp / light'],['kipas angin','fan'],['bantal','pillow'],['selimut','blanket'],['halaman','yard'],['pagar','fence'],['rak buku','bookshelf']]},

{id:'kota', name:'Kota & pulau', en:'Indonesian cities & islands (clues)', words:[
['Jakarta','capital city of Indonesia'],['Bali','Island of the Gods'],['Denpasar','capital city of Bali'],
['Yogyakarta','city ruled by a Sultan'],['Bandung','"Paris of Java", in the mountains'],['Surabaya','"City of Heroes", East Java'],
['Semarang','capital of Central Java'],['Medan','biggest city on Sumatera'],['Makassar','biggest city on Sulawesi'],
['Jawa','Java: the most crowded island'],['Sumatera','Sumatra: long island west of Java'],['Kalimantan','Indonesian part of Borneo'],
['Sulawesi','K-shaped island'],['Papua','Indonesian half of New Guinea'],['Maluku','the Spice Islands'],
['Lombok','island just east of Bali'],['Komodo','island of giant lizards'],['Nusa Tenggara','island chain from Lombok to Timor'],['Solo','Surakarta: royal city in Central Java'],['Bogor',"\"City of Rain\", famous botanical gardens"],['Malang','cool hill city in East Java, famous for apples'],['Palembang','city on the Musi River, home of pempek'],['Banda Aceh','city at the northern tip of Sumatera'],['Pontianak','city on the equator in Kalimantan']]},

{id:'negara', name:'Negara', en:'Countries', words:[
['Jepang','Japan'],['Cina','China'],['Korea Selatan','South Korea'],['Amerika Serikat','United States'],['Inggris','England'],
['Jerman','Germany'],['Prancis','France'],['Belanda','the Netherlands'],['Italia','Italy'],['Spanyol','Spain'],
['Yunani','Greece'],['Turki','Turkey'],['Mesir','Egypt'],['Arab Saudi','Saudi Arabia'],['Rusia','Russia'],
['Selandia Baru','New Zealand'],['Filipina','the Philippines'],['Singapura','Singapore'],['Kanada','Canada'],
['Meksiko','Mexico'],['Brasil','Brazil'],['Afrika Selatan','South Africa'],['Irlandia','Ireland'],['Swedia','Sweden'],['Norwegia','Norway'],['Swiss','Switzerland']]}

];
