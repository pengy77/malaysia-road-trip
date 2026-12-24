/* The trip itself. Times are worked out by app.js from set-off time + drive time + minutes at each stop.
   Item: p place id ('@base' = tonight's stay), m minutes, at not before, by latest arrival, note = something to act on,
   name, what, cost, open = only when this visit differs from the place's own title, description, cost or hours, img = a photo for stops without one in gphotos.js, fest, opt optional, s short label for the overview and map ('Long|Short'),
   top = the overview's headline for that part of the day, when the longest stop is not the one to show. */
{
const home13={title:'Straight home, across by mid-afternoon',say:'Be past KL by 8am, before the return jam. Saturday afternoons are busy at the border, so you cross before 3pm.',img:'jb-city',base:null,start:'06:15',items:[
  {p:'rnr-dengkil',m:30,name:'Breakfast stop',cost:'RM5–15 each',s:'Breakfast'},
  {p:'rnr-pagoh',m:15,name:'Coffee stop',note:'Swap drivers here.',s:'Coffee'},
  {p:'yong-peng-breakfast',m:40,name:'Fishball noodle lunch',note:'Yong Peng sits right by the highway. Muar’s food street would add about 45 minutes.',s:'Lunch'},
  {p:'jb-sentral',m:50,by:'14:30',name:'Refuel and return the car',what:'Fill the tank nearby, then hand the car back at the rental desk.',note:'Drop the cases and parents at JB Sentral first. Film the car and get the return signed.',cost:'Petrol about RM100 (est.)',open:'Rental desk 7am–11pm',s:'Return car'},
  {p:'jb-sentral',m:10,name:'Cross at Woodlands',what:'The covered bridge from the station leads into Malaysian immigration.',cost:'Free',open:'Always open. Queues build from about 2pm',s:'Border'}]};
const pg8={title:'Lake walk, then Penang the back way',say:'Cross by the second bridge and come up the quiet west side.',img:'taiping-lake',base:'penang',start:'07:20',items:[
  {p:'taiping-lake-gardens',m:65,open:'Always open. Sunrise 7.33am'},
  {p:'sri-annapoorana',m:45},
  {p:'st-anne-bm',m:35},
  {p:'design-village',m:65,what:'Outlet mall beside the second bridge. A safe bet for lunch on a holiday.'},
  {p:'balik-pulau-town',m:25,what:'Small market town ringed by orchards. A short photo stop while many shops are shut.'},
  {p:'tropical-spice-garden',m:75},
  {p:'@base',m:40,what:'Drop the bags and change for the beach.'},
  {p:'batu-ferringhi-beach',m:75,what:'Parasailing for you two, a paddle for the parents.',cost:'Beach free, rides priced on the sand'},
  {p:'penang-dinner',m:75},
  {p:'ferringhi-night-market',m:45,opt:1}]};
const pg9={title:'Goats, Penang Hill, temple lights',say:'',img:'kek-lok-si',base:'penang',start:'08:45',items:[
  {p:'entopia',m:110},
  {p:'ghee-hup-nutmeg',m:20,opt:1},
  {p:'saanen-goat-farm',at:'11:40',m:60,note:'Milking is around noon. Phone +60 19-516 3017 the day before.'},
  {p:'balik-pulau-food-court',m:50},
  {p:'penang-hill-habitat',m:210,what:'Funicular to a cool hilltop, then a rainforest walk with a treetop bridge at The Habitat.',note:'Buy express tickets: holiday queues are long.'},
  {p:'penang-hill-dinner',m:55,note:'Start queueing for the train down by 6.15pm.'},
  {p:'kek-lok-si-lights',at:'19:15',m:90,note:'Leave by 9pm: the hotel is 25 minutes away.',open:'Lights 7.30pm–midnight',fest:1}],
  expect:[['Best view','The upper car park and Air Itam below. The halls shut about 5.30pm.'],['Tired?','Skip the hill’s treetop walk, not the ride up. Parents can also Grab straight back after dinner.'],['Walking','Slopes and steps. Grab can drop parents at the top.']]};
/* The quiet west side of Penang by boat and carriage. */
const westSide=[
  {p:'pantai-kerachut',m:120,note:'Take the boat both ways, not the trail.'},
  {p:'monkey-beach',m:75,name:'Picnic on Monkey Beach',note:'Pack lunch: the beach cafés may be shut by day. Use the same boatman for both beaches.',s:'Monkey Beach|Picnic'},
  {p:'@base',m:35,what:'Rinse off the salt and change.',s:'Hotel'},
  {p:'countryside-stables',m:60},
  {p:'balik-pulau-paddy',m:35},
  {p:'pantai-pasir-panjang',m:45,note:'Look, do not swim. Leave before dark: the road is narrow and unlit.'},
  {p:'gertak-sanggul',m:35}];
const hot={p:'lost-world-hot-springs',m:100,cost:'Free if you sleep at Sunway Lost World Hotel, or RM130, seniors RM105'};
/* A second day around Taiping: Kuala Kangsar in the morning, the mangrove coast until dark. */
const tp7={title:'Golden mosque, mangroves, fireflies',say:'A slow start after the late night on New Year’s Eve.',img:'ubudiah',base:'taiping',start:'10:00',items:[
  {p:'ubudiah-mosque',m:40},
  {p:'kk-laksa-river',m:50},
  {p:'ansari-cendol',m:25},
  {p:'@base',m:35,what:'Out of the midday heat for a bit.'},
  {p:'matang-museum',m:35,opt:1},
  {p:'matang-boardwalk',m:55},
  {p:'charcoal-factory',m:45},
  {p:'port-weld-sign',m:50},
  {p:'kuala-sepetang-seafood',at:'18:00',m:80},
  {p:'sepetang-fireflies',at:'19:45',m:60}]};
const pgWest={title:'Turtle Beach and the paddy fields',say:'A slow day on the side of Penang most visitors miss.',img:'pantai-kerachut',base:'penang',start:'08:15',items:[
  ...westSide,
  {p:'khunthai-seafood',at:'18:15',m:90,note:'Book a table by the water. Sunset is about 7.35pm.'}]};
const pgB10={title:'Turtle Beach, then midnight flames',img:'pantai-kerachut',base:'penang',start:'08:15',items:[
  ...westSide,
  {p:'khunthai-seafood',at:'18:15',m:90,note:'Book a table by the water. Sunset is about 7.35pm.'},
  {p:'queensbay-mall',m:105},
  {p:'snake-temple-flames',at:'22:15',m:105,what:'For you two: temple keepers read the year’s fortune from three bursts of flame.',note:'Parents Grab home from the mall. Go early: the courtyard fills up.',fest:1,opt:1}],
  expect:[['The ritual','One night a year, three bursts of flame tell the year’s fortune.'],['Timing','2026: 11.55pm, so bed at about 1am.']]};

/* Two new Penang days: the south side and a sunset cruise, then a hands-on day ending above George Town. */
const pg10={title:'War tunnels, sunset cruise, midnight flames',say:'The eve of Day 6: the Snake Temple reads the year’s fortune tonight.',img:'penang-sunset',base:'penang',start:'10:00',items:[
  {p:'penang-war-museum',m:90},
  {p:'george-town-lunch',m:60},
  {p:'khoo-kongsi',m:90,name:'Clan house, then the stilt village',what:'Carved roofs and gold leaf, then the wooden houses of Chew Jetty on stilts over the sea, 5 minutes’ walk away.',note:'Clan houses can shut for their own New Year rites: check the day before.',s:'Clan house|Clans'},
  {p:'penang-sunset-cruise',at:'15:45',m:255,open:'Check in 3.45pm, sails 4–8pm',note:'Book ahead and confirm it sails over New Year. Bring a light jacket for the wind.'},
  {p:'queensbay-mall',m:105},
  {p:'snake-temple-flames',at:'22:15',m:105,what:'For you two: temple keepers read the year’s fortune from three bursts of flame.',note:'Parents Grab home from the mall. Go early: the courtyard fills up.',fest:1,opt:1}],
  expect:[['On the boat','Sunset is about 7.35pm, with the bridge lit up behind you. Dinner is a buffet on board.'],['The ritual','One night a year, three bursts of flame tell the year’s fortune. 2026: 11.55pm, so bed at about 1am.']]};
const pg11={title:'Cook Malay, paint batik, race karts',say:'A hands-on day that ends 68 floors above George Town.',img:'george-town',base:'penang',start:'07:45',items:[
  {p:'nazlina-cooking',at:'08:00',m:300,note:'Book and pay ahead: holiday classes fill up. Ask for no beef, and for vegetarian dishes for whoever wants them.'},
  {p:'penang-batik-factory',m:105},
  {p:'@base',m:50,what:'Shower and rest before the evening.',s:'Hotel'},
  {p:'kart-hauz-gt',m:60},
  {p:'tek-sen',at:'18:00',m:75},
  {p:'the-top-penang',m:105}],
  expect:[['Cooking','You shop at the market, cook it yourselves, then eat it for lunch.'],['Evening','Karts, an early dinner, then the sunset and city lights from the glass skywalk.']]};

/* Kuala Kubu Bharu for the last night. From Penang by default; from Tambun, the Taiping option swaps the first stops for Bidor (see its patch). */
const kkb12={title:'Fly over KKB, then a dam lake',say:'Leave Penang at dawn. Morning is the dry half of the day here, so you fly before lunch.',img:'kkb-street',base:'kkb',start:'06:15',items:[
  {p:'rnr-gunung-semanggol',m:30,name:'Breakfast stop',s:'Breakfast',what:'Eat the hotel’s breakfast box here, among the paddy fields.',note:'Order the box the night before.'},
  {p:'rnr-tapah',m:15,name:'Coffee stop',cost:'RM5–15 each',s:'Coffee'},
  {p:'kkb-paragliding',m:100,by:'11:45',note:'Book at least 3 days ahead: +60 19-219 1144. They only fly in dry, calm weather.',opt:1},
  {p:'kkb-noodles',m:50,by:'13:40'},
  {p:'kkb-town',fest:1,img:'kkb-street',m:35},
  {p:'kkb-kaya-puffs',m:15},
  {p:'kkb-rainbow-temple',m:25,by:'16:30'},
  {p:'@base',m:35,note:'Check-in opens at 3pm at most stays here.'},
  {p:'kkb-dam',m:35},
  {p:'kkb-cascades',m:35,note:'Skip it after rain: rivers here rise fast.',opt:1},
  {p:'kkb-98-seafood',at:'18:15',m:80,top:'Yee sang dinner',what:'Day 7 is Everyone’s Birthday, the night for yee sang. The kitchen is known for steamed fish.',fest:1},
  {p:'kkb-hot-spring',m:45,opt:1}],
  expect:[['Everyone’s birthday','Day 7 counts as everybody’s birthday. Toss yee sang and eat noodles.'],['The town','Quiet shophouses under lanterns, with hills at the end of the street.'],['Waterfalls','Chiling, the famous one, opens on Saturday and Sunday only.']]};
/* Small towns on the way south, after three Penang nights: Kuala Kangsar and the tin country around Gopeng, hot springs, then two nights in KKB. */
const kinta10={title:'Pottery village, tin dredge, a half-abandoned town',say:'South through four small towns. No drive is longer than two hours.',img:'victoria-bridge',base:'gopeng',start:'07:30',items:[
  {p:'victoria-bridge',m:25},
  {p:'sayong-pottery',m:50,note:'Phone the workshop the day before: +60 12-561 5524.',opt:1},
  {p:'ubudiah-mosque',m:25},
  {p:'tualang-prawns',m:65},
  {p:'tt5-dredge',at:'14:20',m:85,note:'Book the 2.30pm tour online. No tickets are sold at the gate.'},
  {p:'papan-town',m:40},
  {p:'@base',m:45,what:'Check in and settle into the cabin before dinner.'},
  {p:'gopeng-dinner',m:65}],
  expect:[['Lunch','Malay stalls are shut by day for Ramadan. The prawn restaurants are Chinese and trade through New Year.'],['Tired?','Skip the pottery and leave Penang an hour later.'],['Rather sit down?','Swap Papan for Gaharu Tea Valley, 10 minutes from the cabin: a van ride through an agarwood farm, then tea. Last entry is 5pm.']]};
const cave11={title:'Wild cave, hot springs, lantern town',say:'A hard morning underground, then a soak on the way to KKB.',img:'kkb-street',base:'kkb',start:'07:45',items:[
  {p:'gua-kandu',at:'08:00',m:210,note:'Book it with the glamping park and say Gua Kandu, not Tempurung. Tell them your parents’ ages.'},
  {p:'gopeng-checkout',m:30},
  {p:'kampar-claypot',m:50},
  {p:'sungai-klah',m:110},
  {p:'@base',m:30},
  {p:'kkb-yogi',m:60,name:'Café dinner'},
  {p:'kkb-town',fest:1,img:'kkb-street',m:35,what:'New Year lanterns lit over 1920s shophouses after dark, with murals along the back lane.'}],
  expect:[['The cave','About three hours of scrambling by torchlight, with a guide. You come out dusty.'],['Too much?','Gua Tempurung next door has a lit walkway with stairs: about 1.5 hours, RM50 each.']]};
/* A whole day from KKB: fly in the dry morning, then an hour up to Fraser’s Hill for the cool afternoon. */
const hill12={title:'Fly over KKB, then Fraser’s Hill',say:'Morning is the dry half of the day, so you fly first. The afternoon is cool, up on the hill.',img:'fraser-clock',base:'kkb',start:'08:10',items:[
  {p:'kkb-rainbow-temple',m:25},
  {p:'kkb-paragliding',at:'09:00',m:100,note:'Book at least 3 days ahead: +60 19-219 1144. They only fly in dry, calm weather.',opt:1},
  {p:'kkb-kaya-puffs',m:15},
  {p:'kkb-noodles',m:50},
  {p:'kkb-dam',m:25},
  {p:'fraser-clock-tower',m:20,top:'Fraser’s Hill',note:'Fill the tank in KKB before you climb.'},
  {p:'hemmant-trail',m:50},
  {p:'fraser-paddock',m:40},
  {p:'fraser-glasshouse',m:45},
  {p:'@base',m:25},
  {p:'kkb-98-seafood',at:'18:15',m:80,top:'Yee sang dinner',what:'Day 7 is Everyone’s Birthday, the night for yee sang. The kitchen is known for steamed fish.',fest:1},
  {p:'kkb-hot-spring',m:45,opt:1}],
  expect:[['Everyone’s birthday','Day 7 counts as everybody’s birthday. Toss yee sang and eat noodles.'],['The hill road','About an hour of bends each way. The last 8 km are one-way: up by the old road, down by the new one.'],['Rain on the hill?','Showers and fog are common after lunch. Skip the trail and take a longer tea by the Smokehouse fireplace.']]};
/* Muar for the last night, after one night in KKB. Friday's drive passes KL at midday; Saturday's is 2.5 hours to JB. */
const muar12={title:'Fly over KKB, then yee sang in Muar',say:'You pass KL around noon, as the Friday jams start, so the drive is planned at four hours.',img:'muar-mosque',base:'muar',start:'08:10',items:[
  {p:'kkb-rainbow-temple',m:25},
  {p:'kkb-paragliding',at:'09:00',m:100,note:'Book at least 3 days ahead: +60 19-219 1144. They only fly in dry, calm weather.',opt:1},
  {p:'kkb-kaya-puffs',m:15},
  {p:'rnr-dengkil',m:40,name:'Lunch stop',note:'Pack something too: fewer Malay stalls serve by day.',cost:'RM5–15 each',s:'Lunch'},
  {p:'@base',m:30,what:'Drop the bags before the river boat.'},
  {p:'muar-river-cruise',m:45,by:'17:15',note:'The 5pm boat is about the last, and Ramadan may cut it. Ask your hotel.'},
  {p:'muar-bazaar',m:35,note:'Take it away: do not eat in the open before sunset.'},
  {p:'muar-dinner',at:'18:10',m:65,top:'Yee sang dinner',fest:1},
  {p:'muar-tanjung-emas',m:40},
  {p:'muar-uptown',m:60,opt:1}],
  expect:[['Everyone’s birthday','Day 7 counts as everybody’s birthday. Toss yee sang and eat noodles.'],['The toss','All stand, throw the salad high and shout wishes. Higher is luckier.'],['No flying today?','Leave KKB by 9am. You pass KL before the jam and reach Muar in time for its food street.']]};
const homeMuar13={title:'Muar morning, then a short drive home',say:'No dawn start: JB is two and a half hours away, not six.',img:'muar-murals',base:null,start:'08:00',items:[
  {p:'muar-sayang-noodles',m:45},
  {p:'muar-murals',m:30},
  {p:'muar-sai-kee-434',m:35},
  {p:'muar-otak-cheng-boi',m:10,what:'Muar’s best-known maker of spicy grilled fish paste, for the ride home.',note:'Check what fish products Singapore lets in.'},
  {p:'yong-peng-breakfast',m:40,name:'Fishball noodle lunch',note:'Missed the Fortune Dragon on the way up? It is 5 minutes from here.',s:'Lunch'},
  {p:'jb-sentral',m:50,by:'14:30',name:'Refuel and return the car',what:'Fill the tank nearby, then hand the car back at the rental desk.',note:'Drop the cases and parents at JB Sentral first. Film the car and get the return signed.',cost:'Petrol about RM100 (est.)',open:'Rental desk 7am–11pm',s:'Return car'},
  {p:'jb-sentral',m:10,name:'Cross at Woodlands',what:'The covered bridge from the station leads into Malaysian immigration.',cost:'Free',open:'Always open. Queues build from about 2pm',s:'Border'}]};
/* The same day when you wake up in Tambun: no dawn start, and breakfast in Bidor. */
const kkb12T={...kkb12,say:'Morning is the dry half of the day here, so you fly before lunch.',start:'08:00',items:[{p:'pun-chun-bidor',m:35,s:'Breakfast'},...kkb12.items.slice(2)]};
Object.assign(window.TRIP??={}, {
bases:{
 jb:{img:'jb-city',name:'Johor Bahru',lat:1.4627,lng:103.7633,stay:'Stay by JB Sentral, park in the hotel, empty the car.'},
 kl:{img:'kl-sky',name:'Kuala Lumpur',lat:3.1178,lng:101.6774,side:'l',stay:'Sleeping Lion is in the centre, about 15 minutes from Thean Hou and Mid Valley. Each stay here is rated well by thousands of guests.'},
 taiping:{img:'taiping-lake',name:'Taiping',lat:4.8502,lng:100.74,side:'l',fresh:true,thin:1,stay:'Only three stays here are both under the cap and well liked by many guests. Novotel, the best rated, is already full on 6 Feb. Book first.'},
 gopeng:{img:'gua-tempurung',name:'Gopeng',lat:4.43074,lng:101.17722,fresh:true,thin:1,stay:'Gopeng has one stay that many guests rate well, and it sells only on its own site. The other three are 25 to 30 minutes north, in Ipoh and Tambun.'},
 tambun:{img:'tambun',name:'Tambun',lat:4.62474,lng:101.15456,stay:'Hot-spring suburb 15 minutes from Ipoh.'},
 muar:{img:'muar-mosque',name:'Muar',lat:2.0475,lng:102.567,side:'l',fresh:true,stay:'Small old-town hotels, a walk or a short drive from the food street. Rooms are small and some have no window, so check before you pay.'},
 kkb:{img:'kkb-street',name:'Kuala Kubu Bharu',short:'KKB',lat:3.5636,lng:101.6593,fresh:true,thin:1,stay:'Sarang is the only stay here with hundreds of good reviews. The rest are homestays with a few dozen, so they are left out. Book it first.'},
 penang:{img:'batu-ferringhi',sea:true,name:'Tanjung Bungah, Penang',short:'Tanjung Bungah',lat:5.46652,lng:100.29211,side:'l',stay:'Quiet seafront between George Town, 20 minutes away, and Batu Ferringhi, 10. The best-reviewed hotels under S$160 are here and in George Town.'}},
home:'02-13', /* the day you drive back to Singapore */
stages:{
 cny:{dates:['02-04','02-05','02-06'],opts:['c-kl'],score:1},
 north:{dates:['02-07','02-08','02-09','02-10','02-11','02-12','02-13'],opts:['b-muar','b-towns','b-five','b-three']}},
plans:{
 B:{name:'Penang',stages:['cny','north'],shots:['kek-lok-si','entopia','batu-ferringhi','khoo-kongsi-2']}},
cnyScore:{cols:['Festive','Shops open','Easy traffic','New to you'],rows:[['KL and Klang Valley',5,5,3,4],['Malacca',4,3,4,2],['George Town',4,2,1,2],['Ipoh',2,1,2,2]]},

options:{
/* The drive up, New Year's Eve and Day 1. New Year's Eve stays in the city, so Day 1 can end in Taiping and everything north of KL starts a day early. */
'c-kl':{label:'Kuala Lumpur',head:'New Year in KL',img:'thean-hou',why:'Midnight temple countdown, roof lion dance, a pewter workshop and the New Year malls, all from one hotel. Then you drive north on the emptiest roads of the week.',catch:'The countdown ends after midnight, and you pack the car the next morning.',
 days:{
 '02-04':{title:'Drive up, then sunset over KL',say:'The long road is done by 4pm. The evening is on foot in Chinatown.',img:'merdeka-118',base:'kl',start:'06:30',items:[
  {p:'jb-sentral',m:45,note:'The desk opens at 7am. Film every side of the car before you sign.',open:'Rental desk 7am–11pm'},
  {p:'yong-peng-atap',m:40,s:'Breakfast'},
  {p:'fortune-dragon',m:40,note:'Slow at the border? Skip it, to keep the 6pm tower slot.'},
  {p:'rnr-ayer-keroh',m:30,name:'Lunch stop',what:'Food court, toilets and fuel south of Seremban.',cost:'RM5–15 each',s:'Lunch'},
  {p:'@base',m:30,what:'Drop the bags and leave the car. Use Grab tonight.'},
  {p:'kwai-chai-hong',m:45,fest:1},
  {p:'petaling-street',m:35,fest:1},
  {p:'view-at-118',at:'18:00',m:100,top:'Sunset from Merdeka 118',note:'Book the 6pm slot. The sun sets at about 7.25pm, then the city lights up.'},
  {p:'old-china-cafe',m:65,note:'Reserve for 8pm and order quickly: one listing gives last orders as 8.30pm.'}],
  expect:[['The lane','In 2026 its New Year art went up 18 days before the holiday, so it should be up by now.'],['Want giant lanterns instead?','Dong Zen Temple’s lantern hill is 50 minutes away. It opened 3 or 4 days before New Year in past years. Go after check-in and skip the tower.']]},
 '02-05':{title:'Pewter workshop, New Year malls, reunion dinner',say:'No early start. Leave the car at the hotel and take Grab all day.',img:'reunion',base:'kl',start:'09:55',items:[
  {p:'royal-selangor',at:'10:30',m:90,note:'Book the 10.30am workshop and ask for the factory tour after it.'},
  {p:'pavilion-kl',m:120,fest:1},
  {p:'exchange-trx',m:70},
  {p:'@base',m:60,what:'Cool off and dress for dinner.'},
  {p:'klcc-park',m:50},
  {p:'curate-four-seasons',at:'18:30',m:140,note:'Book now and ask for the first seating: +60 3-2382 8602.',img:'reunion',fest:1},
  {p:'klcc-fountain',at:'21:00',m:25},
  {p:'thean-hou-eve',at:'21:50',m:145,what:'For you two: the God of Wealth, a midnight show and fireworks over the city.',fest:1,opt:1}],
  expect:[['By 4pm','Shops shut and roads jam as everyone heads home for dinner.'],['Dinner','Yee sang toss, set courses, the God of Prosperity at your table.'],['Midnight','Bells, thick incense and fireworks all over the city.'],['Tired?','Skip the rooftop park and nap at the hotel instead.'],['Rather see animals?','KL Bird Park opens at 9am: hornbills and peacocks walk and fly loose around you. Swap it for the pewter workshop.']]},
 '02-06':{title:'Lion dances, then north on empty roads',say:'Breakfast at the hotel first, then pack the car before you go.',img:'thean-hou',base:'taiping',start:'09:40',items:[
  {p:'thean-hou-temple',at:'10:00',m:95,note:'Go early: the hill road jams until evening.',fest:1},
  {p:'mid-valley-lion-dance',m:90,name:'Lunch, then the mall lions',what:'Mall restaurants stay open today. The lions dance in the centre court at 12.30pm.',note:'Leave by 1.15pm.',img:'mid-valley-2',fest:1,s:'Mall lions|Lions'},
  {p:'rnr-tapah',m:15},
  {p:'@base',m:30,what:'Drop the bags before dinner.'},
  {p:'taiping-new-bee-guan',m:60,note:'Phone on 4 Feb: it may be shut on New Year’s Day. Taiping Mall next door or a Malay stall is the backup.'},
  {p:'taiping-old-town',m:35,what:'Shophouses, the clock tower and market halls from the tin-rush days, at dusk.',s:'Old town'},
  {p:'taiping-night-safari',at:'20:00',m:80,opt:1}],
  expect:[['Morning','Empty streets, packed temples, everyone in red.'],['Afternoon','Malls full of drums and lions. Most Chinese shops shut.'],['Say it','Gong xi fa cai, and an ang pow from married to unmarried.']]}}},

'b-muar':{label:'Small towns, then Muar',head:'Penang, small towns, last night in Muar',img:'muar-mosque',why:'Three Penang nights, then a pottery village, a tin dredge, a half-abandoned tin town and a wild cave around Gopeng, hot springs and a night in KKB. The last night is in Muar, a river town with its own food street, so the last drive to JB takes two and a half hours, not six.',catch:'No Fraser’s Hill. On Friday you pass KL at midday, as the jams start. One night all four share a cabin.',
 days:{'02-07':pg8,'02-08':pgWest,'02-09':pg9,'02-10':kinta10,'02-11':cave11,'02-12':muar12,'02-13':homeMuar13}},
'b-towns':{label:'Penang, then small towns',head:'Penang, then small towns south',img:'victoria-bridge',why:'Three Penang nights keep the far-side beaches, Penang Hill and the temple lights. Then a pottery village, a tin dredge, a half-abandoned tin town and a wild cave around Gopeng, hot springs, and two KKB nights with a day on Fraser’s Hill.',catch:'No sunset cruise, cooking class or Snake Temple flames. All four share one cabin in Gopeng. The last day is still the long drive home.',
 days:{'02-07':pg8,'02-08':pgWest,'02-09':pg9,'02-10':kinta10,'02-11':cave11,'02-12':hill12,'02-13':home13}},
'b-five':{label:'5 nights in Penang',head:'Five nights on Penang',img:'khoo-kongsi-2',why:'One hotel for five nights: far-side beaches, Penang Hill, a hilltop war fort, a sunset cruise, the Snake Temple flames, a cooking class and go-karts. Then one night in KKB.',catch:'One late night for the flames, and a dawn start for the five-hour drive to KKB. No small towns on the way south.',
 days:{'02-07':pg8,'02-08':pgWest,'02-09':pg9,'02-10':pg10,'02-11':pg11,'02-12':kkb12,'02-13':home13}},
'b-three':{label:'Taiping, Penang, Tambun',head:'Taiping, then far-side Penang',img:'pantai-kerachut',why:'A slow day of mangroves and fireflies, the Snake Temple flames on their one night of the year, a cliff climb near Ipoh, then one night in KKB.',catch:'Five hotel moves in a row. No cruise, cooking class, tin dredge or wild cave.',
 days:{'02-07':tp7,'02-08':pg8,'02-09':pg9,'02-10':pgB10,
 '02-11':{title:'Hidden lake, cliff climb, hot springs',img:'tambun',base:'tambun',start:'09:00',items:[
  {p:'snake-temple-birthday',m:35,fest:1},
  {p:'design-village',at:'11:00',m:60,name:'Early lunch and outlets'},
  {p:'tasik-cermin',m:60,by:'15:00'},
  {p:'lost-world-climb',m:120,by:'16:15',note:'Phone ahead for a slot. Not running? See Kek Lok Tong cave temple before 4pm.'},
  {p:'@base',m:25,what:'Shower, and pack swimwear for the hot springs.'},
  {p:'tambun-weng-kee',m:65},hot]},
 '02-12':kkb12T,'02-13':home13}}},

/* Fixed or special legs. mode: train, ferry, boat. cny = minutes to expect on that date. */
legs:{
 'tambun|pun-chun-bidor':{r:{'02-12':3}},'pun-chun-bidor|kkb-paragliding':{r:{'02-12':3}},'kkb|rnr-dengkil':{r:{'02-13':3}},
 /* early starts that beat the day's jam, and roads the router underrates */
 'entopia|ghee-hup-nutmeg':{n:22},'kkb-dam|fraser-clock-tower':{n:44},'hemmant-trail|fraser-paddock':{n:5},'fraser-paddock|fraser-glasshouse':{n:4},'fraser-glasshouse|kkb':{n:55},
 'penang|rnr-gunung-semanggol':{cny:{'02-12':75},r:{'02-12':2}},'rnr-gunung-semanggol|rnr-tapah':{cny:{'02-12':115},r:{'02-12':3}},'rnr-tapah|kkb-paragliding':{cny:{'02-12':85},r:{'02-12':3}},
 'penang|pantai-kerachut':{mode:'boat',n:40,name:'20 min drive, then the park boat'},'pantai-kerachut|monkey-beach':{mode:'boat',n:15},'monkey-beach|penang':{mode:'boat',n:35,name:'Park boat, then 20 min drive'},
 'sg|jb-sentral':{n:40,cny:{'02-04':90},r:{'02-04':4},name:'Woodlands checkpoint and the causeway'},'jb-sentral|sg':{n:40,cny:{'02-13':100},r:{'02-13':5},name:'The causeway and Woodlands checkpoint'}},
budget:{
 B:[{item:'Hotels, 9 nights',hotel:1,basis:'Your picks on the Stays page'},
  {item:'Car, cover and drivers',lo:3600,hi:4460,basis:'Innova Crysta to Serena with zero excess, 9 days'},
  {item:'Food',lo:2000,hi:3600,basis:'RM55–100 each a day'},
  {item:'Reunion dinner',lo:680,hi:1200,basis:'Set for four to hotel buffet'},
  {item:'Tickets and boats',lo:3750,hi:5350,basis:'Paragliding RM1,000, cave trip RM380, tin dredge RM150, Penang Hill, The View at 118, pewter workshop, Entopia, hot springs'},
  {item:'Petrol and tolls',lo:700,hi:815,basis:'About 2,150 km, RON95 at RM3.37'},
  {item:'Room tax, insurance, data',lo:500,hi:1020,basis:'RM10 a room a night, 4 adults'}]}
});
}
