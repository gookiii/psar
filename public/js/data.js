// Psar sample catalogue. who: m=me p=partner f=friend k=kid h=host. mood: unwind, move, make, dress, sort
const DEPTS=[
 {id:'fashion',name:'Fashion',img:'knit',line:'Knitwear, trainers and hats worth reaching for twice.'},
 {id:'electronics',name:'Electronics',img:'headphones',line:'Sound and wearables, kept to the ones we rate.'},
 {id:'home',name:'Home',img:'armchair',line:'Seating, light and small things that change a room.'},
 {id:'beauty',name:'Beauty',img:'serum',line:'Skincare and colour with short ingredient lists.'},
 {id:'accessories',name:'Accessories',img:'tote',line:'Bags, frames and rings that finish the outfit.'},
 {id:'hobbies',name:'Hobbies',img:'camera',line:'Things to play, shoot, lift and cuddle.'},
 {id:'essentials',name:'Everyday',img:'bottle',line:'The things you use before nine every morning.'}];
const RAW=[
['knit','Merino knit trio','fashion',128,4.8,412,'mph','dress unwind','Three fine-gauge merino jumpers in oat, cobalt and rose.','XS S M L XL','100% merino wool|Machine wash cool|Ribbed cuff and hem','Knitted as a set from one dye lot, so the three colours layer without clashing. Wear one, pack two.'],
['sneaker','Relay court trainers','fashion',94,4.7,968,'mpf','move dress','Low-profile trainers with a cushioned cup sole.','38 39 40 41 42 43 44','Recycled mesh upper|Cup sole, 26 mm heel|Wipe clean','The side stripes are structural: they carry the lace tension down to the sole, so the mesh can stay light.'],
['hat','Tideline bucket hat','fashion',32,4.5,203,'mfk','dress move','A packable cotton bucket hat with a stitched brim.','S/M L/XL','Washed cotton twill|Folds flat|Four-row stitched brim','Four rows of stitching keep the brim up in wind and let the rest fold into a coat pocket.'],
['beanie','Cloudrib beanie','fashion',28,4.8,537,'mpfk','dress unwind','Chunky ribbed beanie with a faux-fur pompom.','One size','Wool and recycled nylon|Double-layer cuff|Pompom unclips for washing','The pompom is on a press stud. Take it off, wash the hat, clip it back.'],
['headphones','Hush noise-cancelling headphones','electronics',179,4.8,1840,'mpf','unwind sort','Over-ear headphones with 40-hour battery life.','','40-hour battery|Bluetooth and 3.5 mm|254 g','Cushions and battery both come out without tools, because those are the two parts that wear out first.'],
['watch','Orbit fitness watch','electronics',149,4.6,1126,'mp','move sort','Tracks three goals and stays readable in sunlight.','','7-day battery|Water resistant to 50 m|Swappable strap','Three rings, three goals, chosen by you. There is no feed, no badges and nothing to scroll.'],
['earbuds','Pebble wireless earbuds','electronics',89,4.5,2210,'mpfk','move unwind','Pocket-size buds with a wireless charging case.','','6 hours, 24 with case|Sweat resistant|Three tip sizes','The case is weighted to stand upright, so you can drop a bud in without looking.'],
['speaker','Boom portable speaker','electronics',60,4.6,884,'mfh','move unwind','Splash-proof speaker that fills a garden.','','14-hour battery|IPX7 splash-proof|Pairs in stereo','Two drivers fire out of the ends rather than the front, so it sounds the same wherever you sit.'],
['armchair','Harbour armchair','home',420,4.9,318,'mph','unwind','A deep, rounded chair in cobalt wool blend.','','82 × 78 × 84 cm|Solid oak legs|Removable covers','The arms are angled four degrees outwards. It is enough room to sit sideways with a book.'],
['lamp','Mushroom table lamp','home',76,4.7,645,'mph','unwind sort','Warm, dimmable light under a soft dome.','','Three-step touch dimmer|2700 K bulb included|32 cm tall','Light only leaves from below the dome, so it brightens the table and never your eyes.'],
['candle','Fig + cedar candle','home',34,4.9,1502,'pfh','unwind','Soy wax candle in reusable violet glass.','','220 g soy wax|About 45 hours|Oak lid','The oak lid does two jobs. It snuffs the flame without smoke, and it is a coaster once the wax is gone.'],
['vases','Dune vase pair','home',58,4.6,276,'mph','make unwind','One tall, one small, made to sit together.','','Hand-glazed stoneware|24 cm and 12 cm|Watertight','The small one is thrown from the clay trimmed off the tall one, so every pair is a true pair.'],
['serum','Dew vitamin C serum','beauty',29,4.7,3120,'mpf','unwind dress','A light daily serum with 10% vitamin C.','','30 ml|Fragrance free|Refill available','Eight ingredients, listed on the front in the order they weigh.'],
['lipstick','Signal red lipstick','beauty',22,4.6,1433,'mpf','dress','A satin red that stays put through lunch.','','3.5 g|Refillable case|Vegan','The case clicks shut with a magnet and takes refills, so you buy the metal once.'],
['palette','Dusk eye palette','beauty',38,4.5,792,'mpf','dress make','Six shades from bare rose to deep indigo.','','Six 1.5 g pans|Full-width mirror|Vegan','Three mattes, three shimmers, arranged so any neighbouring pair works together.'],
['cream','Overnight balm','beauty',42,4.8,1108,'mpf','unwind','A whipped balm for dry winter skin.','','50 ml|Oat and shea|Fragrance free','Whipped rather than set, which is why a little covers more than you expect.'],
['sunglasses','Poolside sunglasses','accessories',64,4.4,389,'mpf','dress move','Chunky coral frames with full UV protection.','','UV400 lenses|Bio-acetate frame|Case included','The hinge is oversized on purpose. It is the part of a cheap pair that always goes.'],
['tote','Everyday leather tote','accessories',145,4.8,721,'mp','dress sort','Structured leather tote that fits a 14-inch laptop.','','Vegetable-tanned leather|38 × 29 × 14 cm|Inner zip pocket','It stands up by itself. That was the whole brief, and it took eleven samples.'],
['backpack','Field 18 backpack','accessories',88,4.7,1290,'mfk','move sort','An 18-litre daypack in bright recycled canvas.','','18 litres|15-inch laptop sleeve|Recycled canvas','Yellow on the outside, pale on the inside, so you can actually find your keys.'],
['rings','Prism stacking rings','accessories',72,4.6,254,'mp','dress','Three gold-tone rings with coloured stones.','5 6 7 8 9','Gold vermeil on silver|Lab-grown stones|Set of three','Each band is a slightly different height, so the stones sit beside each other rather than on top.'],
['camera','Snap instant camera','hobbies',99,4.7,1675,'mpfk','make','Point, press, and hold the photo a minute later.','','Credit-card size prints|Auto exposure|10 shots included','One button and one dial. The dial says how sunny it is.'],
['ukulele','Mango wood ukulele','hobbies',115,4.8,467,'mfk','make unwind','A concert-size uke with a warm, round tone.','','Concert size, 60 cm|Nylon strings|Tuner and bag included','Mango trees stop fruiting after a few decades. These bodies are cut from orchard trees that were coming down anyway.'],
['teddy','Barnaby bear','hobbies',36,4.9,2054,'k','unwind','A soft, properly huggable bear with a knitted scarf.','','30 cm seated|Machine washable|Scarf included','Weighted in the seat and feet, so he sits up on a shelf instead of slumping.'],
['dumbbells','Hex dumbbell pair','hobbies',54,4.7,836,'mp','move','Soft-touch weights that do not roll away.','2 kg 4 kg 6 kg','Sold as a pair|Neoprene coated|Steel handle','Six flat sides and a coating that is quiet on a wooden floor at six in the morning.'],
['bottle','Trail insulated bottle','essentials',35,4.8,2874,'mpfk','move sort','Keeps water cold all day and coffee hot till lunch.','','750 ml|Double-wall steel|Dishwasher-safe lid','The lid comes apart into two pieces, not five, so it gets cleaned.'],
['mug','Stripe stoneware mug','essentials',18,4.6,1190,'mpfh','unwind sort','A generous mug with room for all four fingers.','','380 ml|Stoneware|Dishwasher and microwave safe','The unglazed stripe sits exactly where your other hand goes.'],
['notebook','Plain good notebooks','essentials',26,4.7,942,'mfkh','make sort','Two lay-flat notebooks and a weighted pen.','','2 × 160 pages, A5|Lay-flat binding|Pen included','Dot-grid in the red one, blank in the blue one. No prompts, no trackers.'],
['soap','Sea salt hand wash','essentials',16,4.7,1318,'mfh','sort unwind','A gentle, sage-scented wash in a refillable bottle.','','400 ml|Plant-based|Refills from $9','The bottle is thick enough to keep. The refill pouch uses far less plastic than buying it again.']];
const P=RAW.map(([id,name,dept,price,rating,count,who,mood,desc,sizes,specs,story])=>({id,name,dept,base:price,rating,count,who,mood:mood.split(' '),desc,sizes:sizes==='One size'?[]:/kg/.test(sizes)?['2 kg','4 kg','6 kg']:sizes?sizes.split(' '):[],specs:specs.split('|'),story}));
const COLS=[
 {id:'desk',name:'A desk you like sitting at',items:['lamp','headphones','notebook','mug'],line:'Good light, quiet ears, somewhere to write.'},
 {id:'sunday',name:'Slow Sunday',items:['armchair','candle','vases','knit'],line:'One chair, one candle, no plans.'},
 {id:'outdoor',name:'Out the door in five',items:['backpack','bottle','sneaker','earbuds'],line:'Everything that lives by the front door.'},
 {id:'shelf',name:'Four-step bathroom shelf',items:['serum','soap','cream','lipstick'],line:'A whole routine that fits on one shelf.'}];
const CAMPS=[
 {id:'giving',tab:'Gift season',when:'1 to 25 December',from:[12,1],to:[12,25],head:'Gifts for the people still on your list',line:'Eight presents under $100 that need no size and no guesswork.',cta:'Shop the gift edit',items:['teddy','candle','beanie','camera','notebook','lamp','mug','speaker'],ink:'#2a0b2c'},
 {id:'newyear',tab:'New year reset',when:'26 December to 31 January',from:[12,26],to:[1,31],head:'Start the year with less, but better',line:'Move a little, write it down, drink some water. Seven things that help.',cta:'Shop the reset',items:['bottle','watch','dumbbells','notebook','mug','earbuds','sneaker'],ink:'#0d1a4d'},
 {id:'sun',tab:'Sun season',when:'1 June to 31 August',from:[6,1],to:[8,31],head:'Pack light and follow the sun',line:'A hat, some shade, a loud speaker and a bag to carry it all.',cta:'Shop sun season',items:['tote','hat','sunglasses','speaker','camera','bottle'],ink:'#3a1c05'}];
const FLASH=[['speaker','candle','backpack'],['watch','cream','mug'],['camera','knit','bottle']];
const REVIEWS=[
 ['headphones','Jessica M.',5,'Wore them for a whole flight and forgot they were on. The spare cushions were a nice surprise.'],
 ['armchair','Daniel K.',5,'The cat and I have an agreement about who gets it before noon. Covers washed well.'],
 ['serum','Priya S.',4,'Light, no scent, sits fine under sunscreen. I wish the bottle were a little bigger.'],
 ['backpack','Tom A.',5,'The pale lining is such a small idea and I now resent every other bag I own.'],
 ['ukulele','Mei L.',5,'Bought for my son, borrowed nightly by me. Holds its tuning after the first week.'],
 ['bottle','Omar R.',4,'Coffee was still hot at lunch. The lid is stiff for the first few days.']];
