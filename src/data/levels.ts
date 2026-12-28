import type { LevelData } from '@/types/game';

export const levels: LevelData[] = [
  {
    id: 'explorers-elephant', ageGroup: 'explorers', order: 1,
    title: { en: 'The Gentle Giants', bm: 'Gergasi yang Lembut' },
    subtitle: { en: 'A tiny bird, a big lesson', bm: 'Burung kecil, pengajaran besar' },
    surahRef: 'Surah Al-Fil', illustration: 'elephant', xpReward: 50,
    storyIntro: {
      en: 'An army came with mighty elephants. Allah protected the Kaabah with small birds carrying little stones.',
      bm: 'Sebuah tentera datang bersama gajah yang besar. Allah melindungi Kaabah dengan burung kecil yang membawa batu-batu kecil.',
    },
    questions: [
      { id: 'ee-1', prompt: { en: 'Which big animal came with the army?', bm: 'Haiwan besar apa yang datang bersama tentera?' }, options: [{ en: 'Elephant', bm: 'Gajah' }, { en: 'Fish', bm: 'Ikan' }, { en: 'Cat', bm: 'Kucing' }], correctIndex: 0, hint: { en: 'It has a long trunk.', bm: 'Ia mempunyai belalai yang panjang.' }, funFact: { en: 'Al-Fil means “The Elephant”.', bm: 'Al-Fil bermaksud “Gajah”.' } },
      { id: 'ee-2', prompt: { en: 'Who protected the Kaabah?', bm: 'Siapakah yang melindungi Kaabah?' }, options: [{ en: 'The army', bm: 'Tentera' }, { en: 'Allah', bm: 'Allah' }, { en: 'A king', bm: 'Seorang raja' }], correctIndex: 1, hint: { en: 'The One who created everything.', bm: 'Yang mencipta segala-galanya.' }, funFact: { en: 'The Kaabah is in Makkah.', bm: 'Kaabah terletak di Makkah.' } },
      { id: 'ee-3', prompt: { en: 'What did the little birds carry?', bm: 'Apakah yang dibawa oleh burung-burung kecil?' }, options: [{ en: 'Flowers', bm: 'Bunga' }, { en: 'Leaves', bm: 'Daun' }, { en: 'Little stones', bm: 'Batu-batu kecil' }], correctIndex: 2, hint: { en: 'They were small and hard.', bm: 'Ia kecil dan keras.' }, funFact: { en: 'Small helpers can do important things.', bm: 'Pembantu kecil boleh melakukan perkara penting.' } },
    ],
  },
  {
    id: 'explorers-whale', ageGroup: 'explorers', order: 2,
    title: { en: 'The Whale in the Deep', bm: 'Ikan Besar di Laut Dalam' },
    subtitle: { en: 'A prayer in the darkness', bm: 'Doa dalam kegelapan' },
    surahRef: 'Surah Al-Anbiya 21:87', illustration: 'whale', xpReward: 50,
    storyIntro: {
      en: 'Prophet Yunus was safe inside a great sea creature. He remembered Allah and made a sincere prayer.',
      bm: 'Nabi Yunus selamat di dalam perut seekor makhluk laut yang besar. Baginda mengingati Allah dan berdoa dengan ikhlas.',
    },
    questions: [
      { id: 'ew-1', prompt: { en: 'Where was Prophet Yunus?', bm: 'Di manakah Nabi Yunus berada?' }, options: [{ en: 'In a cave', bm: 'Di dalam gua' }, { en: 'In a great fish', bm: 'Di dalam ikan besar' }, { en: 'On a hill', bm: 'Di atas bukit' }], correctIndex: 1, hint: { en: 'It swims in the sea.', bm: 'Ia berenang di laut.' }, funFact: { en: 'Yunus is also called Dhun-Nun, companion of the fish.', bm: 'Yunus juga digelar Dhun-Nun, sahabat ikan.' } },
      { id: 'ew-2', prompt: { en: 'What did Yunus do in the darkness?', bm: 'Apakah yang dilakukan oleh Yunus dalam kegelapan?' }, options: [{ en: 'He prayed', bm: 'Baginda berdoa' }, { en: 'He played', bm: 'Baginda bermain' }, { en: 'He slept', bm: 'Baginda tidur' }], correctIndex: 0, hint: { en: 'He spoke to Allah.', bm: 'Baginda berbicara kepada Allah.' }, funFact: { en: 'We can pray wherever we are.', bm: 'Kita boleh berdoa di mana sahaja.' } },
      { id: 'ew-3', prompt: { en: 'Allah is always…', bm: 'Allah sentiasa…' }, options: [{ en: 'Near', bm: 'Dekat' }, { en: 'Tired', bm: 'Penat' }, { en: 'Lost', bm: 'Sesat' }], correctIndex: 0, hint: { en: 'Allah hears every prayer.', bm: 'Allah mendengar setiap doa.' }, funFact: { en: 'No darkness can hide a sincere prayer.', bm: 'Kegelapan tidak dapat menyembunyikan doa yang ikhlas.' } },
    ],
  },
  {
    id: 'explorers-ark', ageGroup: 'explorers', order: 3,
    title: { en: 'The Ark and the Rain', bm: 'Bahtera dan Hujan' },
    subtitle: { en: 'Trust through every wave', bm: 'Percaya mengharungi ombak' },
    surahRef: 'Surah Hud 11:37', illustration: 'ark', xpReward: 50,
    storyIntro: {
      en: 'Allah guided Prophet Nuh to build a strong ark. The believers and animals travelled safely over the waves.',
      bm: 'Allah membimbing Nabi Nuh membina sebuah bahtera yang kukuh. Orang beriman dan haiwan belayar dengan selamat di atas ombak.',
    },
    questions: [
      { id: 'ea-1', prompt: { en: 'What did Prophet Nuh build?', bm: 'Apakah yang dibina oleh Nabi Nuh?' }, options: [{ en: 'An ark', bm: 'Sebuah bahtera' }, { en: 'A tower', bm: 'Sebuah menara' }, { en: 'A road', bm: 'Sebuah jalan' }], correctIndex: 0, hint: { en: 'It floats on water.', bm: 'Ia terapung di atas air.' }, funFact: { en: 'An ark is a very large boat.', bm: 'Bahtera ialah kapal yang sangat besar.' } },
      { id: 'ea-2', prompt: { en: 'What fell from the sky?', bm: 'Apakah yang turun dari langit?' }, options: [{ en: 'Sand', bm: 'Pasir' }, { en: 'Rain', bm: 'Hujan' }, { en: 'Leaves', bm: 'Daun' }], correctIndex: 1, hint: { en: 'It makes puddles.', bm: 'Ia membuat lopak.' }, funFact: { en: 'Rain is a blessing that helps plants grow.', bm: 'Hujan ialah rahmat yang membantu tumbuhan hidup.' } },
      { id: 'ea-3', prompt: { en: 'The animals entered the ark in…', bm: 'Haiwan memasuki bahtera secara…' }, options: [{ en: 'Pairs', bm: 'Berpasangan' }, { en: 'Circles', bm: 'Bulatan' }, { en: 'Teams of ten', bm: 'Kumpulan sepuluh' }], correctIndex: 0, hint: { en: 'Two together.', bm: 'Dua bersama.' }, funFact: { en: 'The Quran tells us the ark sailed under Allah’s care.', bm: 'Al-Quran menceritakan bahtera itu belayar dalam jagaan Allah.' } },
    ],
  },
  {
    id: 'explorers-stars', ageGroup: 'explorers', order: 4,
    title: { en: 'The Sky Full of Signs', bm: 'Langit Penuh Tanda' },
    subtitle: { en: 'Look, wonder, remember', bm: 'Lihat, kagum, ingat' },
    surahRef: 'Surah Al-Anam 6:97', illustration: 'stars', xpReward: 50,
    storyIntro: {
      en: 'Allah made the sun, moon and sparkling stars. They help us notice the beauty and order of creation.',
      bm: 'Allah mencipta matahari, bulan dan bintang yang berkelipan. Semuanya membantu kita melihat keindahan dan aturan ciptaan.',
    },
    questions: [
      { id: 'es-1', prompt: { en: 'What twinkles at night?', bm: 'Apakah yang berkelipan pada waktu malam?' }, options: [{ en: 'Stars', bm: 'Bintang' }, { en: 'Shoes', bm: 'Kasut' }, { en: 'Books', bm: 'Buku' }], correctIndex: 0, hint: { en: 'Look high in the sky.', bm: 'Lihat tinggi di langit.' }, funFact: { en: 'Travellers once used stars to find their way.', bm: 'Pengembara dahulu menggunakan bintang untuk mencari arah.' } },
      { id: 'es-2', prompt: { en: 'Who created the sky?', bm: 'Siapakah yang mencipta langit?' }, options: [{ en: 'People', bm: 'Manusia' }, { en: 'Allah', bm: 'Allah' }, { en: 'Birds', bm: 'Burung' }], correctIndex: 1, hint: { en: 'The Creator of all things.', bm: 'Pencipta segala sesuatu.' }, funFact: { en: 'The sky is one of Allah’s many signs.', bm: 'Langit ialah salah satu daripada banyak tanda kebesaran Allah.' } },
      { id: 'es-3', prompt: { en: 'We see the crescent…', bm: 'Kita melihat anak bulan di…' }, options: [{ en: 'In the ocean', bm: 'Dalam laut' }, { en: 'Underground', bm: 'Bawah tanah' }, { en: 'In the sky', bm: 'Di langit' }], correctIndex: 2, hint: { en: 'It appears above us.', bm: 'Ia kelihatan di atas kita.' }, funFact: { en: 'The Islamic calendar follows the moon.', bm: 'Takwim Islam mengikut peredaran bulan.' } },
    ],
  },
  {
    id: 'explorers-lantern', ageGroup: 'explorers', order: 5,
    title: { en: 'The Little Lantern', bm: 'Tanglung Kecil' },
    subtitle: { en: 'Good words glow', bm: 'Kata-kata baik bersinar' },
    surahRef: 'Surah Ibrahim 14:24', illustration: 'lantern', xpReward: 50,
    storyIntro: {
      en: 'A good word is like a healthy tree with strong roots and high branches. Kind words bring light to others.',
      bm: 'Kata yang baik seperti pokok yang subur, akarnya kuat dan dahannya tinggi. Kata-kata baik membawa cahaya kepada orang lain.',
    },
    questions: [
      { id: 'el-1', prompt: { en: 'Which is a good word?', bm: 'Yang manakah kata yang baik?' }, options: [{ en: 'Thank you', bm: 'Terima kasih' }, { en: 'Go away', bm: 'Pergi sana' }, { en: 'I will not share', bm: 'Saya tidak mahu berkongsi' }], correctIndex: 0, hint: { en: 'It shows gratitude.', bm: 'Ia menunjukkan rasa syukur.' }, funFact: { en: 'Saying “Alhamdulillah” is a beautiful way to give thanks.', bm: 'Menyebut “Alhamdulillah” ialah cara yang indah untuk bersyukur.' } },
      { id: 'el-2', prompt: { en: 'Kind words make hearts feel…', bm: 'Kata-kata baik membuat hati berasa…' }, options: [{ en: 'Happy', bm: 'Gembira' }, { en: 'Heavy', bm: 'Berat' }, { en: 'Lost', bm: 'Sesat' }], correctIndex: 0, hint: { en: 'Think of a warm smile.', bm: 'Fikirkan senyuman yang mesra.' }, funFact: { en: 'A smile is also a charity.', bm: 'Senyuman juga satu sedekah.' } },
      { id: 'el-3', prompt: { en: 'A good word is compared to a…', bm: 'Kata yang baik diumpamakan seperti…' }, options: [{ en: 'Stone', bm: 'Batu' }, { en: 'Good tree', bm: 'Pokok yang baik' }, { en: 'Cloud', bm: 'Awan' }], correctIndex: 1, hint: { en: 'It has roots and branches.', bm: 'Ia mempunyai akar dan dahan.' }, funFact: { en: 'Good deeds can keep growing, like a tree.', bm: 'Amalan baik boleh terus berkembang seperti pokok.' } },
    ],
  },
  {
    id: 'seekers-cave', ageGroup: 'seekers', order: 1,
    title: { en: 'Guardians of the Cave', bm: 'Penghuni Gua' },
    subtitle: { en: 'Courage, faith and a long sleep', bm: 'Keberanian, iman dan tidur yang panjang' },
    surahRef: 'Surah Al-Kahf 18:9–26', illustration: 'cave', xpReward: 70,
    storyIntro: {
      en: 'A group of faithful youths sought safety in a cave. Allah sheltered them and made their story a sign for generations.',
      bm: 'Sekumpulan pemuda beriman berlindung di dalam gua. Allah memelihara mereka dan menjadikan kisah mereka tanda untuk generasi seterusnya.',
    },
    questions: [
      { id: 'sc-1', prompt: { en: 'Why did the youths enter the cave?', bm: 'Mengapakah para pemuda memasuki gua?' }, options: [{ en: 'To protect their faith', bm: 'Untuk melindungi iman' }, { en: 'To find gold', bm: 'Untuk mencari emas' }, { en: 'To race', bm: 'Untuk berlumba' }, { en: 'To paint', bm: 'Untuk melukis' }], correctIndex: 0, hint: { en: 'They wanted to worship Allah safely.', bm: 'Mereka mahu menyembah Allah dengan selamat.' }, funFact: { en: 'Al-Kahf means “The Cave”.', bm: 'Al-Kahf bermaksud “Gua”.' } },
      { id: 'sc-2', prompt: { en: 'What happened inside the cave?', bm: 'Apakah yang berlaku di dalam gua?' }, options: [{ en: 'They built a palace', bm: 'Mereka membina istana' }, { en: 'They slept for many years', bm: 'Mereka tidur bertahun-tahun' }, { en: 'They sailed away', bm: 'Mereka belayar pergi' }, { en: 'They planted a farm', bm: 'Mereka menanam kebun' }], correctIndex: 1, hint: { en: 'Allah gave them a very long rest.', bm: 'Allah memberi mereka rehat yang sangat panjang.' }, funFact: { en: 'Their story teaches that Allah has power over time.', bm: 'Kisah mereka mengajar bahawa Allah berkuasa atas masa.' } },
      { id: 'sc-3', prompt: { en: 'Which quality did the youths show?', bm: 'Sifat apakah yang ditunjukkan para pemuda?' }, options: [{ en: 'Greed', bm: 'Tamak' }, { en: 'Carelessness', bm: 'Cuai' }, { en: 'Courage', bm: 'Berani' }, { en: 'Pride', bm: 'Sombong' }], correctIndex: 2, hint: { en: 'They stood firm for what was right.', bm: 'Mereka teguh mempertahankan kebenaran.' }, funFact: { en: 'Young people can be strong examples of faith.', bm: 'Orang muda boleh menjadi contoh iman yang kuat.' } },
    ],
  },
  {
    id: 'seekers-hoopoe', ageGroup: 'seekers', order: 2,
    title: { en: 'The Hoopoe’s Message', bm: 'Pesanan Burung Hudhud' },
    subtitle: { en: 'A small scout with important news', bm: 'Peninjau kecil membawa berita penting' },
    surahRef: 'Surah An-Naml 27:20–28', illustration: 'hoopoe', xpReward: 70,
    storyIntro: {
      en: 'A hoopoe bird brought Prophet Sulayman important news from a distant land. The wise king checked the report before acting.',
      bm: 'Burung hudhud membawa berita penting dari negeri yang jauh kepada Nabi Sulaiman. Raja yang bijaksana itu menyemak berita sebelum bertindak.',
    },
    questions: [
      { id: 'sh-1', prompt: { en: 'Which bird carried the news?', bm: 'Burung apakah yang membawa berita?' }, options: [{ en: 'Hoopoe', bm: 'Hudhud' }, { en: 'Penguin', bm: 'Penguin' }, { en: 'Swan', bm: 'Angsa' }, { en: 'Duck', bm: 'Itik' }], correctIndex: 0, hint: { en: 'It has a crown-like crest.', bm: 'Ia mempunyai jambul seperti mahkota.' }, funFact: { en: 'Hoopoes have striking black-and-white wings.', bm: 'Burung hudhud mempunyai sayap berjalur hitam putih.' } },
      { id: 'sh-2', prompt: { en: 'Who received the hoopoe’s message?', bm: 'Siapakah yang menerima berita hudhud?' }, options: [{ en: 'Prophet Nuh', bm: 'Nabi Nuh' }, { en: 'Prophet Sulayman', bm: 'Nabi Sulaiman' }, { en: 'Prophet Yunus', bm: 'Nabi Yunus' }, { en: 'Prophet Yusuf', bm: 'Nabi Yusuf' }], correctIndex: 1, hint: { en: 'He was a prophet and a king.', bm: 'Baginda seorang nabi dan raja.' }, funFact: { en: 'Allah gave Sulayman understanding of birds.', bm: 'Allah mengurniakan Nabi Sulaiman kefahaman bahasa burung.' } },
      { id: 'sh-3', prompt: { en: 'What is wise when we hear big news?', bm: 'Apakah tindakan bijak apabila menerima berita besar?' }, options: [{ en: 'Share it instantly', bm: 'Sebarkan segera' }, { en: 'Ignore everyone', bm: 'Abaikan semua orang' }, { en: 'Check if it is true', bm: 'Semak kebenarannya' }, { en: 'Make it more exciting', bm: 'Jadikannya lebih sensasi' }], correctIndex: 2, hint: { en: 'Sulayman investigated first.', bm: 'Nabi Sulaiman menyiasat dahulu.' }, funFact: { en: 'Checking facts is an important Quranic value.', bm: 'Menyemak fakta ialah nilai penting dalam Al-Quran.' } },
    ],
  },
  {
    id: 'seekers-staff', ageGroup: 'seekers', order: 3,
    title: { en: 'The Path Through the Sea', bm: 'Jalan Merentasi Laut' },
    subtitle: { en: 'Hope when no path is visible', bm: 'Harapan ketika jalan tidak kelihatan' },
    surahRef: 'Surah Ash-Shuara 26:60–68', illustration: 'staff', xpReward: 70,
    storyIntro: {
      en: 'At the sea, Prophet Musa trusted Allah’s guidance. By Allah’s permission, a safe path opened through the water.',
      bm: 'Di tepi laut, Nabi Musa mempercayai petunjuk Allah. Dengan izin Allah, jalan yang selamat terbuka merentasi air.',
    },
    questions: [
      { id: 'ss-1', prompt: { en: 'What stood in front of Musa’s people?', bm: 'Apakah yang berada di hadapan kaum Nabi Musa?' }, options: [{ en: 'A sea', bm: 'Laut' }, { en: 'A forest', bm: 'Hutan' }, { en: 'A city', bm: 'Bandar' }, { en: 'A garden', bm: 'Taman' }], correctIndex: 0, hint: { en: 'It was deep water.', bm: 'Ia air yang dalam.' }, funFact: { en: 'Allah can make a way when none seems possible.', bm: 'Allah boleh membuka jalan ketika ia kelihatan mustahil.' } },
      { id: 'ss-2', prompt: { en: 'Musa said, “My Lord is with me; He will…”', bm: 'Nabi Musa berkata, “Tuhanku bersamaku; Dia akan…”' }, options: [{ en: 'Leave me', bm: 'Meninggalkanku' }, { en: 'Guide me', bm: 'Memberiku petunjuk' }, { en: 'Hide from me', bm: 'Bersembunyi daripadaku' }, { en: 'Forget me', bm: 'Melupakanku' }], correctIndex: 1, hint: { en: 'Allah shows the right way.', bm: 'Allah menunjukkan jalan yang benar.' }, funFact: { en: 'Tawakkul means trusting Allah while doing our best.', bm: 'Tawakal bermaksud mempercayai Allah sambil berusaha sebaiknya.' } },
      { id: 'ss-3', prompt: { en: 'The sea opened by whose permission?', bm: 'Laut terbelah dengan izin siapa?' }, options: [{ en: 'The people', bm: 'Orang ramai' }, { en: 'The wind alone', bm: 'Angin sahaja' }, { en: 'Allah', bm: 'Allah' }, { en: 'The army', bm: 'Tentera' }], correctIndex: 2, hint: { en: 'The Creator controls all creation.', bm: 'Pencipta menguasai seluruh ciptaan.' }, funFact: { en: 'Miracles happen only by Allah’s permission.', bm: 'Mukjizat berlaku hanya dengan izin Allah.' } },
    ],
  },
  {
    id: 'seekers-camel', ageGroup: 'seekers', order: 4,
    title: { en: 'The Camel and Creation', bm: 'Unta dan Penciptaan' },
    subtitle: { en: 'Observe the world closely', bm: 'Perhatikan alam dengan teliti' },
    surahRef: 'Surah Al-Ghashiyah 88:17', illustration: 'camel', xpReward: 70,
    storyIntro: {
      en: 'The Quran invites us to look at the camel and wonder how it was created. Careful observation can grow gratitude.',
      bm: 'Al-Quran mengajak kita melihat unta dan merenung cara ia dicipta. Pemerhatian yang teliti dapat menumbuhkan rasa syukur.',
    },
    questions: [
      { id: 'sm-1', prompt: { en: 'Which animal are we invited to observe?', bm: 'Haiwan apakah yang kita diajak perhatikan?' }, options: [{ en: 'Camel', bm: 'Unta' }, { en: 'Dolphin', bm: 'Lumba-lumba' }, { en: 'Rabbit', bm: 'Arnab' }, { en: 'Frog', bm: 'Katak' }], correctIndex: 0, hint: { en: 'It is well suited to the desert.', bm: 'Ia sangat sesuai hidup di padang pasir.' }, funFact: { en: 'Camels can close their nostrils during sandstorms.', bm: 'Unta boleh menutup lubang hidung ketika ribut pasir.' } },
      { id: 'sm-2', prompt: { en: 'Observing creation can grow our…', bm: 'Memerhati ciptaan dapat menambah rasa…' }, options: [{ en: 'Boredom', bm: 'Bosan' }, { en: 'Gratitude', bm: 'Syukur' }, { en: 'Jealousy', bm: 'Cemburu' }, { en: 'Anger', bm: 'Marah' }], correctIndex: 1, hint: { en: 'It means being thankful.', bm: 'Ia bermaksud berterima kasih.' }, funFact: { en: 'The Quran often asks us to think and reflect.', bm: 'Al-Quran sering mengajak kita berfikir dan merenung.' } },
      { id: 'sm-3', prompt: { en: 'Which place suits a camel?', bm: 'Tempat manakah sesuai untuk unta?' }, options: [{ en: 'Deep ocean', bm: 'Laut dalam' }, { en: 'Icy lake', bm: 'Tasik berais' }, { en: 'Desert', bm: 'Padang pasir' }, { en: 'Tree branch', bm: 'Dahan pokok' }], correctIndex: 2, hint: { en: 'It is hot and sandy.', bm: 'Ia panas dan berpasir.' }, funFact: { en: 'Wide camel feet help them walk on sand.', bm: 'Tapak kaki unta yang lebar membantunya berjalan di atas pasir.' } },
    ],
  },
  {
    id: 'seekers-quran', ageGroup: 'seekers', order: 5,
    title: { en: 'The Book of Light', bm: 'Kitab Cahaya' },
    subtitle: { en: 'Guidance for growing hearts', bm: 'Petunjuk untuk hati yang berkembang' },
    surahRef: 'Surah Al-Baqarah 2:2', illustration: 'quran', xpReward: 70,
    storyIntro: {
      en: 'The Quran is guidance for people who are mindful of Allah. We approach it with clean hands, careful listening and respect.',
      bm: 'Al-Quran ialah petunjuk bagi orang yang bertakwa. Kita mendekatinya dengan tangan yang bersih, mendengar dengan teliti dan penuh hormat.',
    },
    questions: [
      { id: 'sq-1', prompt: { en: 'The Quran is a book of…', bm: 'Al-Quran ialah kitab…' }, options: [{ en: 'Guidance', bm: 'Petunjuk' }, { en: 'Riddles only', bm: 'Teka-teki sahaja' }, { en: 'Maps only', bm: 'Peta sahaja' }, { en: 'Recipes', bm: 'Resipi' }], correctIndex: 0, hint: { en: 'It shows us the right path.', bm: 'Ia menunjukkan jalan yang benar.' }, funFact: { en: 'The Quran has 114 surahs.', bm: 'Al-Quran mempunyai 114 surah.' } },
      { id: 'sq-2', prompt: { en: 'How should we listen to Quran recitation?', bm: 'Bagaimanakah kita patut mendengar bacaan Al-Quran?' }, options: [{ en: 'While shouting', bm: 'Sambil menjerit' }, { en: 'Carefully and respectfully', bm: 'Dengan teliti dan hormat' }, { en: 'Without caring', bm: 'Tanpa peduli' }, { en: 'While interrupting', bm: 'Sambil mencelah' }], correctIndex: 1, hint: { en: 'Give it your calm attention.', bm: 'Berikan perhatian dengan tenang.' }, funFact: { en: 'Listening is one way to connect with the Quran.', bm: 'Mendengar ialah salah satu cara mendekati Al-Quran.' } },
      { id: 'sq-3', prompt: { en: 'What can we do after learning a good teaching?', bm: 'Apakah yang boleh kita lakukan selepas mempelajari ajaran baik?' }, options: [{ en: 'Forget it', bm: 'Melupakannya' }, { en: 'Hide it', bm: 'Menyembunyikannya' }, { en: 'Practise it', bm: 'Mengamalkannya' }, { en: 'Laugh at it', bm: 'Mentertawakannya' }], correctIndex: 2, hint: { en: 'Turn knowledge into action.', bm: 'Jadikan ilmu sebagai amalan.' }, funFact: { en: 'Small good actions can become strong habits.', bm: 'Amalan baik yang kecil boleh menjadi tabiat yang kukuh.' } },
    ],
  },
  {
    id: 'knights-ark', ageGroup: 'knights', order: 1,
    title: { en: 'Blueprint of Trust', bm: 'Pelan Sebuah Kepercayaan' },
    subtitle: { en: 'Nuh, perseverance and the ark', bm: 'Nuh, ketabahan dan bahtera' },
    surahRef: 'Surah Hud 11:25–49', illustration: 'ark', xpReward: 90,
    storyIntro: {
      en: 'Prophet Nuh called his people patiently and built the ark under divine guidance. His story teaches perseverance, responsibility and trust in Allah.',
      bm: 'Nabi Nuh menyeru kaumnya dengan sabar dan membina bahtera menurut petunjuk Ilahi. Kisahnya mengajar ketabahan, tanggungjawab dan tawakal kepada Allah.',
    },
    questions: [
      { id: 'ka-1', prompt: { en: 'What quality best describes Nuh’s long mission?', bm: 'Sifat apakah yang paling tepat menggambarkan dakwah panjang Nabi Nuh?' }, options: [{ en: 'Perseverance', bm: 'Ketabahan' }, { en: 'Impatience', bm: 'Tidak sabar' }, { en: 'Pride', bm: 'Sombong' }, { en: 'Indifference', bm: 'Tidak peduli' }], correctIndex: 0, hint: { en: 'He continued despite rejection.', bm: 'Baginda terus berusaha walaupun ditolak.' }, funFact: { en: 'Surah Nuh describes how he called his people night and day.', bm: 'Surah Nuh menerangkan bagaimana baginda menyeru kaumnya siang dan malam.' } },
      { id: 'ka-2', prompt: { en: 'Building the ark showed trust plus…', bm: 'Pembinaan bahtera menunjukkan tawakal serta…' }, options: [{ en: 'No effort', bm: 'Tanpa usaha' }, { en: 'Practical action', bm: 'Tindakan praktikal' }, { en: 'Guesswork', bm: 'Teka-teki' }, { en: 'Competition', bm: 'Persaingan' }], correctIndex: 1, hint: { en: 'Faith was paired with careful work.', bm: 'Iman disertai usaha yang teliti.' }, funFact: { en: 'Tawakkul includes taking responsible action.', bm: 'Tawakal merangkumi usaha yang bertanggungjawab.' } },
      { id: 'ka-3', prompt: { en: 'The ark sailed “in the name of…”', bm: 'Bahtera belayar “dengan nama…”' }, options: [{ en: 'The wind', bm: 'Angin' }, { en: 'The captain', bm: 'Kapten' }, { en: 'Allah', bm: 'Allah' }, { en: 'The stars', bm: 'Bintang' }], correctIndex: 2, hint: { en: 'See Surah Hud 11:41.', bm: 'Rujuk Surah Hud 11:41.' }, funFact: { en: 'Bismillah reminds us to begin purposeful acts with Allah’s name.', bm: 'Bismillah mengingatkan kita memulakan perbuatan baik dengan nama Allah.' } },
    ],
  },
  {
    id: 'knights-hoopoe', ageGroup: 'knights', order: 2,
    title: { en: 'The Ethics of Information', bm: 'Etika Maklumat' },
    subtitle: { en: 'Sulayman, the hoopoe and verification', bm: 'Sulaiman, hudhud dan semakan' },
    surahRef: 'Surah An-Naml 27:20–44', illustration: 'hoopoe', xpReward: 90,
    storyIntro: {
      en: 'The hoopoe presented significant news, but Prophet Sulayman did not accept it blindly. He chose verification, clear communication and wise diplomacy.',
      bm: 'Burung hudhud membawa berita penting, namun Nabi Sulaiman tidak menerimanya secara membuta tuli. Baginda memilih semakan, komunikasi jelas dan diplomasi bijaksana.',
    },
    questions: [
      { id: 'kh-1', prompt: { en: 'What did Sulayman do with the hoopoe’s claim?', bm: 'Apakah tindakan Nabi Sulaiman terhadap dakwaan hudhud?' }, options: [{ en: 'Verified it', bm: 'Menyemaknya' }, { en: 'Published it instantly', bm: 'Menerbitkannya segera' }, { en: 'Changed the story', bm: 'Mengubah ceritanya' }, { en: 'Ignored all evidence', bm: 'Mengabaikan semua bukti' }], correctIndex: 0, hint: { en: 'He said they would see whether it was truthful.', bm: 'Baginda berkata akan melihat sama ada berita itu benar.' }, funFact: { en: 'Verification is vital in today’s fast-moving media.', bm: 'Semakan amat penting dalam media pantas hari ini.' } },
      { id: 'kh-2', prompt: { en: 'Which modern habit matches this lesson?', bm: 'Tabiat moden manakah selari dengan pengajaran ini?' }, options: [{ en: 'Forward every message', bm: 'Majukan semua mesej' }, { en: 'Check reliable sources', bm: 'Semak sumber yang boleh dipercayai' }, { en: 'Trust every headline', bm: 'Percaya semua tajuk' }, { en: 'Remove context', bm: 'Buang konteks' }], correctIndex: 1, hint: { en: 'Evidence matters before sharing.', bm: 'Bukti penting sebelum berkongsi.' }, funFact: { en: 'Responsible sharing protects communities from harm.', bm: 'Perkongsian bertanggungjawab melindungi masyarakat daripada mudarat.' } },
      { id: 'kh-3', prompt: { en: 'Sulayman’s letter began by invoking…', bm: 'Surat Nabi Sulaiman bermula dengan menyebut…' }, options: [{ en: 'His army', bm: 'Tenteranya' }, { en: 'His wealth', bm: 'Kekayaannya' }, { en: 'Allah, the Most Merciful', bm: 'Allah Yang Maha Pemurah' }, { en: 'The hoopoe', bm: 'Burung hudhud' }], correctIndex: 2, hint: { en: 'It began with Bismillah.', bm: 'Ia bermula dengan Bismillah.' }, funFact: { en: 'Surah An-Naml contains the full Bismillah within a verse.', bm: 'Surah An-Naml mengandungi Bismillah lengkap di dalam satu ayat.' } },
    ],
  },
  {
    id: 'knights-cave', ageGroup: 'knights', order: 3,
    title: { en: 'Time in the Cave', bm: 'Masa di Dalam Gua' },
    subtitle: { en: 'Conviction, knowledge and humility', bm: 'Keyakinan, ilmu dan kerendahan hati' },
    surahRef: 'Surah Al-Kahf 18:9–26', illustration: 'cave', xpReward: 90,
    storyIntro: {
      en: 'The companions of the cave chose conviction over social pressure. The Quran also teaches humility about details known fully only to Allah.',
      bm: 'Ashabul Kahfi memilih keyakinan berbanding tekanan masyarakat. Al-Quran turut mengajar kerendahan hati tentang perkara yang hanya diketahui sepenuhnya oleh Allah.',
    },
    questions: [
      { id: 'kc-1', prompt: { en: 'What social pressure did the youths resist?', bm: 'Tekanan sosial apakah yang ditentang para pemuda?' }, options: [{ en: 'Abandoning their faith', bm: 'Meninggalkan iman' }, { en: 'Learning a craft', bm: 'Mempelajari kemahiran' }, { en: 'Helping neighbours', bm: 'Membantu jiran' }, { en: 'Travelling safely', bm: 'Mengembara dengan selamat' }], correctIndex: 0, hint: { en: 'They stood for worshipping Allah alone.', bm: 'Mereka teguh menyembah Allah sahaja.' }, funFact: { en: 'Moral courage can mean standing apart from a crowd.', bm: 'Keberanian moral boleh bermaksud berbeza daripada orang ramai.' } },
      { id: 'kc-2', prompt: { en: 'Why does the Quran discourage arguing over their number?', bm: 'Mengapa Al-Quran tidak menggalakkan perdebatan tentang bilangan mereka?' }, options: [{ en: 'Numbers never matter', bm: 'Angka tidak pernah penting' }, { en: 'The lesson matters more than speculation', bm: 'Pengajaran lebih penting daripada tekaan' }, { en: 'History has no value', bm: 'Sejarah tiada nilai' }, { en: 'Questions are forbidden', bm: 'Soalan dilarang' }], correctIndex: 1, hint: { en: 'Focus on useful knowledge.', bm: 'Fokus pada ilmu yang bermanfaat.' }, funFact: { en: 'Intellectual humility means knowing the limits of our knowledge.', bm: 'Rendah hati dalam ilmu bermaksud mengetahui batas pengetahuan kita.' } },
      { id: 'kc-3', prompt: { en: 'What phrase should accompany plans for tomorrow?', bm: 'Apakah frasa yang patut disertakan pada rancangan masa depan?' }, options: [{ en: 'I know everything', bm: 'Saya tahu semuanya' }, { en: 'It must happen', bm: 'Ia mesti berlaku' }, { en: 'In sha Allah', bm: 'Insya-Allah' }, { en: 'No one can change it', bm: 'Tiada siapa boleh mengubahnya' }], correctIndex: 2, hint: { en: 'It means “if Allah wills”.', bm: 'Ia bermaksud “jika Allah menghendaki”.' }, funFact: { en: 'This reminder appears in Surah Al-Kahf 18:23–24.', bm: 'Peringatan ini terdapat dalam Surah Al-Kahf 18:23–24.' } },
    ],
  },
  {
    id: 'knights-stars', ageGroup: 'knights', order: 4,
    title: { en: 'Signs on the Horizon', bm: 'Tanda di Ufuk' },
    subtitle: { en: 'Reason, reflection and creation', bm: 'Akal, renungan dan ciptaan' },
    surahRef: 'Surah Ali Imran 3:190–191', illustration: 'stars', xpReward: 90,
    storyIntro: {
      en: 'The alternation of night and day invites thoughtful reflection. Faith and reason work together when we study creation with humility.',
      bm: 'Pergantian malam dan siang mengajak kita merenung. Iman dan akal saling melengkapi ketika kita mengkaji ciptaan dengan rendah hati.',
    },
    questions: [
      { id: 'ks-1', prompt: { en: 'What does the alternation of night and day invite?', bm: 'Pergantian malam dan siang mengajak kita untuk…' }, options: [{ en: 'Reflect', bm: 'Merenung' }, { en: 'Waste time', bm: 'Membuang masa' }, { en: 'Avoid learning', bm: 'Mengelak pembelajaran' }, { en: 'Boast', bm: 'Bermegah' }], correctIndex: 0, hint: { en: 'Use both heart and mind.', bm: 'Gunakan hati dan akal.' }, funFact: { en: 'Many Quranic verses invite observation of nature.', bm: 'Banyak ayat Al-Quran mengajak pemerhatian alam.' } },
      { id: 'ks-2', prompt: { en: 'A balanced learner combines remembrance with…', bm: 'Pelajar yang seimbang menggabungkan zikir dengan…' }, options: [{ en: 'Carelessness', bm: 'Kecuaian' }, { en: 'Thoughtful reflection', bm: 'Renungan mendalam' }, { en: 'Arrogance', bm: 'Kesombongan' }, { en: 'Rumour', bm: 'Khabar angin' }], correctIndex: 1, hint: { en: 'The verses mention remembering and thinking.', bm: 'Ayat tersebut menyebut zikir dan fikir.' }, funFact: { en: 'Tafakkur means deep, purposeful reflection.', bm: 'Tafakur bermaksud renungan yang mendalam dan bertujuan.' } },
      { id: 'ks-3', prompt: { en: 'Studying creation should lead to…', bm: 'Mengkaji ciptaan sepatutnya membawa kepada…' }, options: [{ en: 'Self-importance', bm: 'Rasa diri penting' }, { en: 'Confusion only', bm: 'Kekeliruan sahaja' }, { en: 'Humility and gratitude', bm: 'Rendah hati dan syukur' }, { en: 'Ignoring ethics', bm: 'Mengabaikan etika' }], correctIndex: 2, hint: { en: 'Knowledge should soften the heart.', bm: 'Ilmu sepatutnya melembutkan hati.' }, funFact: { en: 'Wonder can be a doorway to gratitude.', bm: 'Rasa kagum boleh menjadi pintu kepada syukur.' } },
    ],
  },
  {
    id: 'knights-quran', ageGroup: 'knights', order: 5,
    title: { en: 'Knowledge into Action', bm: 'Ilmu Menjadi Amalan' },
    subtitle: { en: 'Read, understand, live', bm: 'Baca, faham, amal' },
    surahRef: 'Surah Al-Asr 103:1–3', illustration: 'quran', xpReward: 90,
    storyIntro: {
      en: 'Surah Al-Asr presents a compact map for a meaningful life: faith, good action, truth and patient perseverance.',
      bm: 'Surah Al-Asr memberi peta ringkas untuk kehidupan bermakna: iman, amal soleh, kebenaran dan kesabaran.',
    },
    questions: [
      { id: 'kq-1', prompt: { en: 'Which is the first foundation named in Surah Al-Asr?', bm: 'Apakah asas pertama yang disebut dalam Surah Al-Asr?' }, options: [{ en: 'Faith', bm: 'Iman' }, { en: 'Fame', bm: 'Kemasyhuran' }, { en: 'Wealth', bm: 'Kekayaan' }, { en: 'Speed', bm: 'Kepantasan' }], correctIndex: 0, hint: { en: 'It begins with believing.', bm: 'Ia bermula dengan beriman.' }, funFact: { en: 'Al-Asr means “Time”.', bm: 'Al-Asr bermaksud “Masa”.' } },
      { id: 'kq-2', prompt: { en: 'Faith is paired with which practical quality?', bm: 'Iman digandingkan dengan sifat praktikal yang mana?' }, options: [{ en: 'Endless discussion', bm: 'Perbincangan tanpa henti' }, { en: 'Good actions', bm: 'Amal soleh' }, { en: 'Private pride', bm: 'Rasa bangga diri' }, { en: 'Avoiding responsibility', bm: 'Mengelak tanggungjawab' }], correctIndex: 1, hint: { en: 'Belief should shape what we do.', bm: 'Kepercayaan harus membentuk tindakan.' }, funFact: { en: 'The Quran repeatedly connects iman with good deeds.', bm: 'Al-Quran berulang kali menghubungkan iman dengan amal soleh.' } },
      { id: 'kq-3', prompt: { en: 'What two things should people encourage in one another?', bm: 'Apakah dua perkara yang harus saling dinasihati?' }, options: [{ en: 'Winning and fame', bm: 'Kemenangan dan kemasyhuran' }, { en: 'Silence and comfort', bm: 'Diam dan keselesaan' }, { en: 'Truth and patience', bm: 'Kebenaran dan kesabaran' }, { en: 'Money and status', bm: 'Wang dan kedudukan' }], correctIndex: 2, hint: { en: 'One is honest; the other is steadfast.', bm: 'Satu berkaitan jujur; satu lagi berkaitan keteguhan.' }, funFact: { en: 'Strong communities support truth with compassion and patience.', bm: 'Masyarakat yang kuat menyokong kebenaran dengan belas kasihan dan sabar.' } },
    ],
  },
];

export function getLevelsForAgeGroup(ageGroup: LevelData['ageGroup']): LevelData[] {
  return levels.filter((level) => level.ageGroup === ageGroup).sort((a, b) => a.order - b.order);
}
