const songs = {
  "classical": {
    "id": "classical",
    "name": "古典乐",
    "en": "Classical",
    "title": "金色回廊",
    "style": "弦乐四重奏",
    "cat": 1,
    "color": "#ffb765",
    "seconds": 34.69,
    "bpm": 116,
    "meter": "4/4",
    "note": "两把小提琴分列左右，先后回答同一个短句。中提琴填充和声，大提琴以根音和五度支撑节拍。",
    "intro": "十八世纪的欧洲，海顿和莫扎特把弦乐四重奏写得像四个人在交谈。两把小提琴、一把中提琴和一把大提琴，各自负责一个声部。",
    "listen": "戴上耳机，听两把小提琴怎样一左一右地接话。它们奏出的前两句有多像，结尾又差了几个音？",
    "tags": [
      "弦乐四重奏",
      "乐句对答",
      "室内乐"
    ],
    "related": [
      "baroque",
      "jiangnan"
    ],
    "source": "林肯中心室内乐协会",
    "url": "https://www.chambermusicsociety.org/about-the-music/appreciation/the-string-quartet"
  },
  "electronic": {
    "id": "electronic",
    "name": "电子乐",
    "en": "Electronic",
    "title": "蓝色脉冲",
    "style": "渐进浩室",
    "cat": 4,
    "color": "#4ebeff",
    "seconds": 32.38,
    "bpm": 126,
    "meter": "4/4",
    "note": "底鼓稳稳踩在四拍上，贝斯填在两脚之间。锯齿波和弦随鼓点一起一伏，后半段加入叠奏主旋律。",
    "intro": "渐进浩室在上世纪九十年代的英国舞池里兴起。底鼓稳稳地踩着每一拍，制作人把低音、和弦和旋律逐层叠上去，让期待慢慢累积。",
    "listen": "一边数四拍，一边听合成器和弦。底鼓每敲一下，和弦就退后一点，接着又涨回来，像在呼吸。",
    "tags": [
      "四拍底鼓",
      "侧链压缩",
      "反拍低音"
    ],
    "related": [
      "techno",
      "synthwave"
    ],
    "source": "Splice",
    "url": "https://splice.com/sounds/packs/parallax/astra-cosmos-progressive-house/story"
  },
  "rock": {
    "id": "rock",
    "name": "摇滚乐",
    "en": "Rock",
    "title": "赤色引擎",
    "style": "吉他摇滚",
    "cat": 2,
    "color": "#fb634d",
    "seconds": 30.34,
    "bpm": 136,
    "meter": "4/4",
    "note": "左右失真吉他用根音和五度组成强力和弦。大鼓和电贝司同进，小鼓在第二、四拍落下，主音吉他以长音和推弦回答。",
    "intro": "早期摇滚乐在美国吸收了节奏布鲁斯、乡村音乐等传统。后来，吉他手把音箱推到失真，让音色变粗糙，也让简单的和弦有了厚度。",
    "listen": "数到第二、第四拍时，听听小鼓怎样落下。再听左右两把吉他的厚重和弦，和主音吉他拉长的音。",
    "tags": [
      "失真",
      "强力和弦",
      "电吉他"
    ],
    "related": [
      "blues",
      "funk"
    ],
    "source": "LibreTexts 流行音乐",
    "url": "https://human.libretexts.org/Courses/Western_Washington_University/Popular_Music_%28Smith%29/01%3A_Readings/1.15%3A_Hard_Rock_and_Heavy_Metal"
  },
  "lofi": {
    "id": "lofi",
    "name": "低保真",
    "en": "Lo-Fi",
    "title": "窗边日落",
    "style": "低保真嘻哈",
    "cat": 5,
    "color": "#f498ce",
    "seconds": 27.16,
    "bpm": 76,
    "meter": "4/4",
    "note": "略晚落下的军鼓、随着摇摆节奏轻晃的踩镲，配合电钢琴的柔和和弦。留意底噪里的细小噼啪声。",
    "intro": "学习直播和网络电台让低保真嘻哈走进了许多人的耳机。制作人常给舒缓的节拍添上唱片杂音，让新写的和弦也带一点旧录音的质感。",
    "listen": "试着跟着踩镲轻轻点头，听军鼓是不是来得稍迟一些。电钢琴渐弱时，背景里还有细小的噼啪声。",
    "tags": [
      "摇摆节奏",
      "电钢琴",
      "唱片底噪"
    ],
    "related": [
      "hiphop",
      "vaporwave"
    ],
    "source": "Native Instruments",
    "url": "https://www.native-instruments.com/blogs/blog/lo-fi-hip-hop-beats"
  },
  "guqin": {
    "id": "guqin",
    "name": "古琴",
    "en": "Guqin",
    "title": "山间月",
    "style": "古琴独奏",
    "cat": 1,
    "color": "#52ded0",
    "seconds": 32.0,
    "bpm": 66,
    "meter": "4/4",
    "note": "自建物理近似音色。低弦散音、中段按音的滑移和高处的模拟泛音轮流出现，留出较长的自然衰减。",
    "intro": "古琴有七根弦，古人常独奏自娱，也为知音而弹。拨响空弦得到浑厚的散音，轻触特定位置再拨，能听到清亮的泛音，按弦滑动则可改变音高。",
    "listen": "这段用合成音色模拟古琴。跟着一次拨弦听到尾，辨认音高的滑动，再找找像铃声一样的泛音。",
    "tags": [
      "散音",
      "泛音",
      "滑音"
    ],
    "related": [
      "jiangnan",
      "ambient"
    ],
    "source": "中国非物质文化遗产网",
    "url": "https://www.ihchina.cn/project_details/11704/"
  },
  "hiphop": {
    "id": "hiphop",
    "name": "嘻哈",
    "en": "Hip Hop",
    "title": "街角采样",
    "style": "Boom Bap",
    "cat": 2,
    "color": "#ff9e44",
    "seconds": 33.9,
    "bpm": 90,
    "meter": "4/4",
    "note": "低沉的底鼓和靠后的军鼓一问一答，切片感的电钢琴和弦与低音错开落点。",
    "intro": "纽约嘻哈里突出的底鼓和军鼓，给了这个流派一个拟声的名字，Boom Bap。制作人常把旧唱片里的几个音切开重排，拼成新伴奏。",
    "listen": "跟着底鼓和军鼓念「咚、啪」。再听电钢琴和弦，哪些音突然收住，像一小段录音被剪断了？",
    "tags": [
      "采样切片",
      "底鼓",
      "军鼓"
    ],
    "related": [
      "funk",
      "lofi"
    ],
    "source": "BandLab",
    "url": "https://blog.bandlab.com/how-to-make-a-boom-bap-beat-on-bandlab/"
  },
  "pop": {
    "id": "pop",
    "name": "流行乐",
    "en": "Pop",
    "title": "心跳频率",
    "style": "合成器流行",
    "cat": 2,
    "color": "#ff78aa",
    "seconds": 36.19,
    "bpm": 112,
    "meter": "4/4",
    "note": "明亮的拨弦节奏上方，合成器唱出反复出现的副歌旋律。拍手声落在第二和第四拍。",
    "intro": "从电台到短视频，流行歌抓住耳朵的办法之一，是让一句容易哼唱的旋律反复回来。它常出现在副歌里，短短几个音就能让人记住整首歌。",
    "listen": "跟着第二拍和第四拍的掌声打拍子。听清合成器的旋律后，试试能不能抢在它前面哼出下一句。",
    "tags": [
      "副歌",
      "旋律动机",
      "拍手声"
    ],
    "related": [
      "hyperpop",
      "folk"
    ],
    "source": "Open Music Theory",
    "url": "https://human.libretexts.org/Bookshelves/Music/Music_Theory/Open_Music_Theory_2e_%28Gotham_et_al.%29/07%3A_Popular_Music/7.06%3A_Verse-Chorus_Form"
  },
  "jazz": {
    "id": "jazz",
    "name": "爵士乐",
    "en": "Jazz",
    "title": "午夜漫步",
    "style": "摇摆爵士",
    "cat": 3,
    "color": "#bd90ff",
    "seconds": 34.04,
    "bpm": 124,
    "meter": "4/4",
    "note": "左侧钢琴在拍缝里补和弦，右侧中音萨克斯吹出长短相间的八分音符。走动低音每拍一步，叮叮镲隔拍多响一下。",
    "intro": "摇摆既是一种节奏感，也指上世纪三四十年代风靡美国舞厅的爵士风格。乐手常把一拍里的两个音处理得前长后短，让稳定的拍子有了弹性。",
    "listen": "跟着低音提琴每拍点一次头。再听萨克斯和铜镲，哪些音落在拍上，哪些音挤在下一拍之前？",
    "tags": [
      "摇摆节奏",
      "行走低音",
      "切分音"
    ],
    "related": [
      "blues",
      "funk"
    ],
    "source": "Jazz in America",
    "url": "https://www.jazzinamerica.org/lessonplan/8/2/202"
  },
  "folk": {
    "id": "folk",
    "name": "民谣",
    "en": "Folk",
    "title": "去远方",
    "style": "原声民谣",
    "cat": 2,
    "color": "#f6ac71",
    "seconds": 33.34,
    "bpm": 94,
    "meter": "4/4",
    "note": "钢弦吉他先弹出低音，再用手指轮流拨响高弦。口琴在右侧留出换气的空隙，后半段加入轻扫弦。",
    "intro": "各地的民谣都有自己的唱法。这段取材于上世纪五六十年代美国民歌复兴时期常见的弹唱风格，木吉他伴着歌者讲日常生活和社会变迁。",
    "listen": "把口琴当作歌声，跟着它换气。木吉他把和弦拆成一颗颗音，留意低弦和高弦怎样交替响起。",
    "tags": [
      "指弹",
      "分解和弦",
      "口琴"
    ],
    "related": [
      "blues",
      "pop"
    ],
    "source": "美国国会图书馆",
    "url": "https://blogs.loc.gov/folklife/2016/08/more-treasures-from-the-izzy-young-collection/"
  },
  "vaporwave": {
    "id": "vaporwave",
    "name": "蒸汽波",
    "en": "Vaporwave",
    "title": "昨日商场",
    "style": "蒸汽波",
    "cat": 5,
    "color": "#f68efd",
    "seconds": 28.57,
    "bpm": 72,
    "meter": "4/4",
    "note": "电钢琴和音垫的音高像旧磁带一样轻微游移，合成铃声落下后，军鼓拖着宽大的混响。",
    "intro": "2010 年代初，蒸汽波从网络社区兴起。创作者常把旧流行歌曲或商场背景音乐切成片段，放慢再循环，让熟悉的声音变得遥远又陌生。",
    "listen": "留意长音里轻微的音高变化，像旧磁带忽快忽慢。再听军鼓敲过之后，混响拖了多远才消散？",
    "tags": [
      "变速",
      "音高漂移",
      "混响"
    ],
    "related": [
      "synthwave",
      "lofi"
    ],
    "source": "弗吉尼亚大学",
    "url": "https://libraetd.lib.virginia.edu/public_view/q811kk637"
  },
  "ambient": {
    "id": "ambient",
    "name": "氛围音乐",
    "en": "Ambient",
    "title": "极光以北",
    "style": "环境音乐",
    "cat": 4,
    "color": "#68dace",
    "seconds": 32.9,
    "bpm": 64,
    "meter": "4/4",
    "note": "长音垫缓缓起伏，钟声在两耳之间回响。配器省略了鼓点，速度留在换和弦的间隔里。",
    "intro": "上世纪七十年代，布赖恩·伊诺等音乐人探索让音乐成为环境的一部分。缓慢变化的音色和空间感，能让人专注细听，也能退到注意力边缘。",
    "listen": "戴上耳机，追踪一声钟响在两耳之间的回声。没有鼓点时，试着用背景和弦的更替感受时间。",
    "tags": [
      "持续音",
      "回声",
      "空间感"
    ],
    "related": [
      "guqin",
      "vaporwave"
    ],
    "source": "埃默里大学",
    "url": "https://news.emory.edu/stories/2019/01/philosophy-professors-new-book-explores-brian-enos-music-airports"
  },
  "blues": {
    "id": "blues",
    "name": "布鲁斯",
    "en": "Blues",
    "title": "蓝调街灯",
    "style": "十二小节布鲁斯",
    "cat": 3,
    "color": "#4b9beb",
    "seconds": 36.19,
    "bpm": 88,
    "meter": "4/4",
    "note": "十二小节的 I、IV、V 级和声。贝司弹长短交替的 shuffle，电吉他把小三度轻轻推高，钢琴留出空隙再回答。",
    "intro": "布鲁斯扎根于美国南部的非裔社区。一种常见曲式用十二小节讲完一轮，前两句可以重复同一个念头，第三句再给出回应。",
    "listen": "试着每数四拍就记一小节。到第五小节，伴奏和弦变了颜色，吉他的短句又是怎样接上去的？",
    "tags": [
      "十二小节",
      "和弦进行",
      "推弦"
    ],
    "related": [
      "jazz",
      "rock"
    ],
    "source": "LibreTexts 乐理教材",
    "url": "https://human.libretexts.org/Bookshelves/Music/Music_Theory/Music_Theory_for_the_21st-Century_Classroom_%28Hutchinson%29/12%3A_Form_in_Popular_Music/12.04%3A_The_12-Bar_Blues"
  },
  "jiangnan": {
    "id": "jiangnan",
    "name": "江南丝竹",
    "en": "Jiangnan Sizhu",
    "title": "水巷春早",
    "style": "丝竹合奏",
    "cat": 1,
    "color": "#77e1d6",
    "seconds": 32.1,
    "bpm": 96,
    "meter": "2/4",
    "note": "合成笛声和弓弦声走在同一条骨干旋律上，各自增加不同的经过音和小装饰，弹拨声在中间点出节拍。",
    "intro": "江南茶楼里常有乐友围坐合奏。「丝」指弦乐，「竹」指管乐。几件乐器沿着同一支曲调，各自增减装饰音，有时齐声，有时轻轻分开。",
    "listen": "在模拟合奏里先跟着明亮的笛声，再听二胡的长音。它们在哪儿分出小岔路，又在哪儿碰头？",
    "tags": [
      "支声复调",
      "加花",
      "民乐合奏"
    ],
    "related": [
      "guqin",
      "classical"
    ],
    "source": "中央音乐学院",
    "url": "https://www.ccom.edu.cn/info/2641/33471.htm"
  },
  "funk": {
    "id": "funk",
    "name": "放克",
    "en": "Funk",
    "title": "橘子汽水",
    "style": "放克律动",
    "cat": 3,
    "color": "#fdaf43",
    "seconds": 37.19,
    "bpm": 106,
    "meter": "4/4",
    "note": "电贝司在十六分音符的网格里不停换重音，闷音吉他穿插其间。铜管组在节奏空隙里用短和弦回答。",
    "intro": "上世纪六十年代，詹姆斯·布朗等非裔美国音乐人把放克带上舞台。贝司、吉他和铜管都参与打节奏，各自只奏几下，拼起来就很满。",
    "listen": "一遍只听贝司短句，一遍只听吉他闷音。试着拍出两者合在一起的节奏，注意中间留白的位置。",
    "tags": [
      "切分音",
      "闷音",
      "电贝司"
    ],
    "related": [
      "hiphop",
      "reggae"
    ],
    "source": "Splice",
    "url": "https://splice.com/blog/what-is-funk-music/"
  },
  "baroque": {
    "id": "baroque",
    "name": "巴洛克",
    "en": "Baroque",
    "title": "镜厅舞步",
    "style": "巴洛克室内乐",
    "cat": 1,
    "color": "#ff8c4f",
    "seconds": 34.32,
    "bpm": 108,
    "meter": "4/4",
    "note": "羽管键琴的分解和弦连续铺开，长笛与小提琴在不同音高上重述短句，大提琴勾出低音轮廓。",
    "intro": "在十七世纪至十八世纪中叶的欧洲，乐手常根据低音线和数字提示即兴配和弦，这叫通奏低音。上方的旋律可以彼此追逐、模仿。",
    "listen": "听羽管键琴清脆的拨弦声，再追踪上方的短句。整串音换了高度，走向却很相似，这就叫模进。",
    "tags": [
      "通奏低音",
      "模进",
      "羽管键琴"
    ],
    "related": [
      "classical",
      "romantic"
    ],
    "source": "Music of the Baroque",
    "url": "https://www.baroque.org/baroque/whatis"
  },
  "phonk": {
    "id": "phonk",
    "name": "漂移冯克",
    "en": "Drift Phonk",
    "title": "午夜弯道",
    "style": "漂移冯克",
    "cat": 5,
    "color": "#ef7aba",
    "seconds": 27.16,
    "bpm": 152,
    "meter": "4/4",
    "note": "带金属棱角的牛铃音色奏出短旋律，失真 808 低音在乐句末尾滑向下一个音。",
    "intro": "Phonk 从美国孟菲斯说唱中汲取灵感。后来流行于汽车漂移视频的这一支，用金属感强烈的电子牛铃演奏旋律，再配上粗粝的失真低音。",
    "listen": "先哼出牛铃的短句，再把注意力放到更低处。留意乐句收尾时，低音怎样滑向下一个音。",
    "tags": [
      "电子牛铃",
      "失真",
      "滑音低音"
    ],
    "related": [
      "hiphop",
      "hyperpop"
    ],
    "source": "Splice",
    "url": "https://splice.com/blog/what-is-phonk-music/"
  },
  "techno": {
    "id": "techno",
    "name": "科技舞曲",
    "en": "Techno",
    "title": "白色回环",
    "style": "底特律科技舞曲",
    "cat": 4,
    "color": "#bcbed7",
    "seconds": 30.56,
    "bpm": 134,
    "meter": "4/4",
    "note": "四拍底鼓和短促低音不断重复，低音上的共振峰移动，金属敲击逐层叠加。",
    "intro": "上世纪八十年代，底特律的非裔美国音乐人用鼓机和合成器探索未来的舞曲。短小的节奏不断循环，音色一点点改变，也能推动整首曲子。",
    "listen": "先锁定每拍都响的底鼓，再跟着反复出现的低音。节奏没怎么变，音色却在哪里开始变亮了？",
    "tags": [
      "鼓机",
      "循环",
      "滤波器"
    ],
    "related": [
      "electronic",
      "dnb"
    ],
    "source": "Native Instruments",
    "url": "https://www.native-instruments.com/blogs/blog/how-to-make-techno"
  },
  "romantic": {
    "id": "romantic",
    "name": "浪漫主义",
    "en": "Romanticism",
    "title": "雨的来信",
    "style": "浪漫主义钢琴",
    "cat": 1,
    "color": "#ffb669",
    "seconds": 38.03,
    "bpm": 78,
    "meter": "3/4",
    "note": "左手在低音和分解和弦间来回，右手把较长的旋律音放在伴奏上方。三拍子的第一拍较沉，句末稍稍延长。",
    "intro": "十九世纪，钢琴的音域更广，强弱变化也更丰富。浪漫主义作曲家常用一首小品捕捉片刻心情，让高音区的旋律像独唱一样起伏。",
    "listen": "数着「一、二、三」，听低音在哪一拍落下。左手把和弦里的音依次弹开，右手旋律却一直连着。",
    "tags": [
      "钢琴小品",
      "三拍子",
      "分解和弦"
    ],
    "related": [
      "classical",
      "folk"
    ],
    "source": "LibreTexts 音乐史",
    "url": "https://human.libretexts.org/Courses/Los_Angeles_City_College/Music_History_Sequence_LACC/12%3A_Nineteenth-Century_Music_and_Romanticism/12.05%3A_Romantic_Piano_Music"
  },
  "synthwave": {
    "id": "synthwave",
    "name": "合成器浪潮",
    "en": "Synthwave",
    "title": "落日高速",
    "style": "合成器浪潮",
    "cat": 5,
    "color": "#f868ae",
    "seconds": 36.81,
    "bpm": 110,
    "meter": "4/4",
    "note": "八分音符低音反复推进，左右声道散开的合成弦乐上方有细密的琶音。",
    "intro": "合成器浪潮兴起于二十一世纪初，灵感却来自上世纪八十年代的电子乐和电影配乐。鼓机、脉动的低音和宽广的和弦让人联想到夜车。",
    "listen": "听低音在一拍之内跳动两次。上方一连串快速的高音把和弦拆开来奏，这种奏法叫作琶音。",
    "tags": [
      "琶音",
      "合成弦乐",
      "脉冲低音"
    ],
    "related": [
      "vaporwave",
      "electronic"
    ],
    "source": "Native Instruments",
    "url": "https://www.native-instruments.com/blogs/blog/synthwave"
  },
  "bossa": {
    "id": "bossa",
    "name": "波萨诺瓦",
    "en": "Bossa Nova",
    "title": "海风假日",
    "style": "波萨诺瓦",
    "cat": 3,
    "color": "#fcaf50",
    "seconds": 35.1,
    "bpm": 120,
    "meter": "4/4",
    "note": "尼龙弦吉他错开低音与高音和弦，贝司在根音和五度间摇摆。长笛拉出连贯旋律，鼓边击穿过拍缝。",
    "intro": "二十世纪五十年代末，里约热内卢的音乐人把桑巴的节奏浓缩到一把吉他上，再配上色彩丰富的和弦，波萨诺瓦由此兴起。",
    "listen": "跟着低音匀速打拍，听吉他和弦怎样抢在拍子前面或落在两拍之间。长笛又把哪些音拉长了？",
    "tags": [
      "桑巴",
      "切分音",
      "尼龙弦吉他"
    ],
    "related": [
      "jazz",
      "reggae"
    ],
    "source": "美国国会图书馆",
    "url": "https://blogs.loc.gov/nls-music-notes/2019/11/the-blog-from-ipanema/"
  },
  "chiptune": {
    "id": "chiptune",
    "name": "芯片音乐",
    "en": "Chiptune",
    "title": "像素岛",
    "style": "芯片音乐",
    "cat": 5,
    "color": "#63ccff",
    "seconds": 27.85,
    "bpm": 148,
    "meter": "4/4",
    "note": "方波主旋律、快速分解和弦、三角波低音和短促的噪声鼓，模拟早期游戏机的音色。",
    "intro": "早期游戏机能同时发出的声音很有限，作曲家就把和弦拆成飞快轮换的单音。后来人们用原机或软件重现这些音色，发展出芯片音乐。",
    "listen": "找出三种声音。明亮的方波唱旋律，圆润的三角波奏低音，短促的沙沙声则用噪声模仿鼓点。",
    "tags": [
      "方波",
      "三角波",
      "快速琶音"
    ],
    "related": [
      "synthwave",
      "hyperpop"
    ],
    "source": "Atomic Creations",
    "url": "https://atomiccreations.co/blogs/news/how-to-make-chiptune"
  },
  "reggae": {
    "id": "reggae",
    "name": "雷鬼",
    "en": "Reggae",
    "title": "慢半拍",
    "style": "雷鬼律动",
    "cat": 3,
    "color": "#f9c846",
    "seconds": 38.25,
    "bpm": 78,
    "meter": "4/4",
    "note": "吉他把短和弦落在每拍的后半拍，风琴在空当里接应。贝司有长有短，大鼓和鼓边击一起强调第三拍。",
    "intro": "雷鬼在上世纪六十年代末的牙买加兴起，承接斯卡等本土音乐的传统。厚实的贝司常唱出独立旋律，吉他则在拍子之间短促地扫弦。",
    "listen": "试着数「一哒二哒三哒四哒」，吉他常在「哒」上响。这段鼓的重音落在「三」，听出来了吗？",
    "tags": [
      "反拍",
      "贝司线",
      "扫弦"
    ],
    "related": [
      "funk",
      "bossa"
    ],
    "source": "Splice",
    "url": "https://splice.com/blog/reggae-chord-progressions/"
  },
  "dnb": {
    "id": "dnb",
    "name": "鼓打贝斯",
    "en": "Drum & Bass",
    "title": "超速隧道",
    "style": "鼓打贝斯",
    "cat": 4,
    "color": "#ff906c",
    "seconds": 35.0,
    "bpm": 174,
    "meter": "4/4",
    "note": "切分底鼓、密集踩镲和轻重不同的军鼓搭出高速碎拍。两组略微失谐的锯齿波合成摆动的 Reese 贝斯。",
    "intro": "鼓打贝斯在上世纪九十年代初的英国与丛林舞曲一同发展。制作人把鼓手演奏的间奏切碎重排，让高速的碎拍和绵长的低音同时前进。",
    "listen": "试着每隔一拍点一次头，让急促的鼓声从中间穿过。再听低音，长长的一声里面也有细密的起伏。",
    "tags": [
      "碎拍",
      "切分音",
      "失谐低音"
    ],
    "related": [
      "techno",
      "hiphop"
    ],
    "source": "Splice",
    "url": "https://splice.com/blog/what-is-drum-and-bass-music/"
  },
  "hyperpop": {
    "id": "hyperpop",
    "name": "超流行",
    "en": "Hyperpop",
    "title": "糖果碎片",
    "style": "超流行",
    "cat": 5,
    "color": "#ff81f3",
    "seconds": 31.17,
    "bpm": 164,
    "meter": "4/4",
    "note": "锯齿和弦配切分鼓，主旋律在两个八度间跳跃，偶尔突然切成碎片又接起来。",
    "intro": "网络社群和流媒体歌单让各种夸张的流行实验聚到这个标签下。有人把人声调得又高又亮，有人把甜美的旋律切碎，再塞进密集的鼓点里。",
    "listen": "这里由合成器唱主角。听旋律突然跳高八度，再试着跟唱，那些断断续续的音还拼得成一句吗？",
    "tags": [
      "八度跳进",
      "切分音",
      "锯齿波"
    ],
    "related": [
      "pop",
      "chiptune"
    ],
    "source": "Splice",
    "url": "https://splice.com/blog/look-at-hyperpop-production/"
  }
};
