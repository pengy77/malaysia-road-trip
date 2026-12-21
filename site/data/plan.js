/* The trip itself. Times are worked out by app.js from set-off time + drive time + minutes at each stop.
   Item: p place id ('@base' = tonight's stay), m minutes, at not before, by latest arrival, note = something to act on,
   name, what, cost, open = only when this visit differs from the place's own title, description, cost or hours, img = a photo for stops without one in gphotos.js, fest, opt optional, s short label for the overview and map ('Long|Short'),
   top = the overview's headline for that part of the day, when the longest stop is not the one to show. */
{
const back14={title:'Home by mid-afternoon',img:'jb-city',base:null,start:'07:25',items:[
  {p:'muar-otak-cheng-boi',m:10,what:'Muar’s best-known maker of spicy grilled fish paste, for the ride home.',note:'Check what fish products Singapore lets in.'},
  {p:'rnr-machap',m:30,name:'Breakfast stop',cost:'RM5–15 each',s:'Breakfast'},
  {p:'jb-sentral',m:50,by:'11:30',name:'Refuel and return the car',what:'Fill the tank nearby, then hand the car back at the rental desk.',note:'Drop the cases and parents at JB Sentral first. Film the car and get the return signed.',cost:'Petrol about RM100 (est.)',open:'Rental desk 7am–11pm',s:'Return car'},
  {p:'jb-city-square',m:55,top:'Valentine’s lunch',name:'Valentine’s lunch by the station'},
  {p:'jb-sentral',m:10,name:'Cross at Woodlands',what:'The covered bridge from the station leads into Malaysian immigration.',cost:'Free',open:'Always open. Queues build from about 2pm',s:'Border'}]};
const muar13={title:'Waterfall, fabric town, fishing village',img:'muar-river',base:'muar',start:'08:30',items:[
  {p:'muar-sayang-noodles',m:45},
  {p:'ledang-puteri-falls',m:80,note:'Call first: one guide lists it as closed. Steep steps, and only look, don’t swim.',opt:1},
  {p:'tangkak-kuang-fei',m:50},
  {p:'tangkak-fabric',m:50},
  {p:'parit-jawa-jetty',m:65},
  {p:'@base',m:40,what:'Cool off before the bazaar opens.'},
  {p:'muar-bazaar',at:'16:30',m:50,note:'Take it away: do not eat in the open before sunset.'},
  {p:'muar-dinner',at:'18:00',m:60,name:'Early dinner in the old town',img:'butter-prawns',what:'Old-town Chinese restaurant. Many close early tonight, when Hokkien families pray.',open:'5.30–9pm. Not booked yet'},
  {p:'muar-tanjung-emas',at:'19:05',m:50},
  {p:'muar-uptown',m:80,opt:1},
  {p:'@base',m:45,name:'Drop the parents off',what:'They turn in. The late prayers are for whoever is still awake.',s:'Hotel'},
  {p:'muar-nan-hai',at:'22:45',m:45,fest:1,opt:1}]};
const lgk9={title:'Cable car, waterfall, sunset cruise',say:'Tuesday is the safe SkyCab day: some weeks it opens late on Wednesday.',img:'skybridge',base:'langkawi',start:'08:45',items:[
  {p:'lgk-skycab',at:'09:15',m:180,note:'Parents ride the SkyGlide lift to the bridge. Too windy? Do the waterfall first and try again after lunch.',open:'From 9am in school holidays',img:'skybridge'},
  {p:'lgk-oriental',m:55},
  {p:'lgk-seven-wells',m:70,note:'Next door to the cable car. Parents stop at the base pool. Bring a change of clothes for the cruise.'},
  {p:'lgk-sunset-cruise',at:'15:30',m:265,note:'Confirm it sails in Ramadan. If not, do sunset and dinner at Cenang.',open:'Check-in 3.30pm, sails 4–8pm'}]};
const lgk8={title:'Jet skis by day, glowing water by night',say:'Almost no moon tonight, which helps the plankton show.',img:'dayang',base:'langkawi',start:'08:30',items:[
  {p:'lgk-jetski-tour',at:'08:45',m:255,note:'Two double jet skis: one drives, one rides behind, 180 kg a pair at most. A private boat to the same islands is about RM350.'},
  {p:'lgk-cenang',m:70,top:'Lunch on the beach',name:'Lunch by the beach',what:'Tourist restaurants here serve through Ramadan.',cost:'RM30–60 each',open:'Restaurants serve all day',s:'Lunch'},
  {p:'@base',m:50,what:'Shower before the evening boat.',s:'Hotel'},
  {p:'lgk-night-mangrove',at:'15:45',m:285,note:'Ask if it sails in Ramadan, and for a hotel pickup. If not, do the Rainforest After Dark walk.'}]};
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
const pg9={title:'Goats, Penang Hill, temple lights',say:'',img:'kek-lok-si',base:'penang',start:'09:00',items:[
  {p:'entopia',m:110},
  {p:'ghee-hup-nutmeg',m:20,opt:1},
  {p:'saanen-goat-farm',at:'11:40',m:60,note:'Milking is around noon. Phone +60 19-516 3017 the day before.'},
  {p:'balik-pulau-food-court',m:50},
  {p:'penang-hill-habitat',m:205,what:'Funicular to a cool hilltop, then a rainforest walk with a treetop bridge at The Habitat.',note:'Buy express tickets: holiday queues are long.'},
  {p:'penang-hill-dinner',m:55,note:'Start queueing for the train down by 6.15pm.'},
  {p:'kek-lok-si-lights',at:'19:15',m:90,note:'Leave by 8.45pm and drive back over the hill via Balik Pulau.',open:'Lights 7.30pm–midnight',fest:1}],
  expect:[['Best view','The upper car park and Air Itam below. The halls shut about 5.30pm.'],['Tired?','Skip the hill’s treetop walk, not the ride up. Parents can also Grab straight back after dinner.'],['Walking','Slopes and steps. Grab can drop parents at the top.']]};
/* The quiet west side of Penang by boat and carriage. */
const westSide=[
  {p:'pantai-kerachut',m:140,note:'Take the boat both ways, not the trail.'},
  {p:'monkey-beach',m:85,name:'Picnic on Monkey Beach',note:'Pack lunch: the beach cafés may be shut by day. Use the same boatman for both beaches.',s:'Monkey Beach|Picnic'},
  {p:'@base',m:45,what:'Rinse off the salt and change.',s:'Hotel'},
  {p:'countryside-stables',m:60},
  {p:'balik-pulau-paddy',m:35},
  {p:'pantai-pasir-panjang',m:45,note:'Look, do not swim. Leave before dark: the road is narrow and unlit.'},
  {p:'gertak-sanggul',m:35}];
const hot={p:'lost-world-hot-springs',m:100,cost:'Free if you sleep at Sunway Lost World Hotel, or RM130, seniors RM105'};
/* The boat out, and picking the car up again on the way back. */
const ferryOut={title:'Rain trees, then the island ferry',say:'Aim for the 1.30pm boat.',img:'ferry-lgk',base:'langkawi',start:'07:15',items:[
  {p:'taiping-lake-gardens',m:25,open:'Always open. Sunrise 7.33am'},
  {p:'sri-annapoorana',m:35,note:'Buy lunch to take along, in case the stalls by the jetty are shut for the holiday.'},
  {p:'rnr-gurun',m:15,note:'Fill the tank: petrol is hard to find near the jetty.'},
  {p:'lgk-kperlis-jetty',at:'12:15',m:75,by:'12:30',note:'Eat your packed lunch while you wait. Take every bag on the boat and leave the car empty. On the same tide in January, later boats left at 2, 3 and 4pm.',open:'Boats follow the tide. Times come out in January'},
  {p:'lgk-kuah-jetty',m:40},
  {p:'lgk-eagle-square',m:20},
  {p:'@base',m:35,what:'Drop the bags and change for the beach.'},
  {p:'lgk-cenang',m:150,name:'Parasailing and beach sunset',what:'Parasailing, jet skis and banana boats until about 6pm, then sunset at about 7.30pm.',note:'Swim only near lifeguards, in a stinger suit: jellyfish.',cost:'Beach free. Rides about RM100–300 (est.)',s:'Cenang beach|Beach'},
  {p:'lgk-orkid-ria',m:75}]};
const back={p:'lgk-kperlis-jetty',m:20,name:'Pick up your car',what:'Back on the mainland. The car is in the paid car park beside the terminal.',cost:'Parking RM10–15 a day',open:'',tip:''};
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
const south12={title:'River boat and yee sang night in Muar',say:'Leave in the dark. By lunch the long driving is over.',img:'muar-mosque',base:'muar',start:'06:30',items:[
  {p:'rnr-tapah',m:15,name:'Coffee stop',note:'Eat the hotel’s breakfast box here. Order it the night before.',cost:'RM5–15 each'},
  {p:'rnr-dengkil',m:35,name:'Second breakfast stop',cost:'RM5–15 each',s:'Breakfast'},
  {p:'muar-glutton-street',m:75,by:'16:30',name:'Glutton street lunch'},
  {p:'muar-sai-kee-434',m:30,by:'17:00'},
  {p:'muar-murals',m:25},
  {p:'@base',m:35,what:'Drop the bags before the river boat.'},
  {p:'muar-river-cruise',m:45,by:'17:15',note:'The 5pm boat is about the last, and Ramadan may cut it. Ask your hotel.'},
  {p:'muar-bazaar',m:40,note:'Take it away: do not eat in the open before sunset.'},
  {p:'muar-dinner',at:'18:30',m:90,top:'Yee sang dinner',fest:1}],
  expect:[['Everyone’s birthday','Day 7 counts as everybody’s birthday. Toss yee sang and eat noodles.'],['The toss','All stand, throw the salad high and shout wishes. Higher is luckier.']]};
const cam10={title:'Boat to a hidden lake, then the hills',say:'Be at the lake by 10.30am, before the tour buses.',img:'tasik-cermin',base:'cameron',start:'07:15',items:[
  {p:'rnr-gunung-semanggol',m:15,name:'Breakfast stop',s:'Breakfast',what:'Eat the hotel’s breakfast box here, among the paddy fields.'},
  {p:'tasik-cermin-2',m:120,by:'11:00',note:'Phone the day before: the boat stops when the water is too high or too low. Buy tickets at the counter and bring cash.'},
  {p:'simpang-pulai',m:45,name:'Lunch and fuel',s:'Lunch',note:'Fill the tank: there is little fuel on the climb.'},
  {p:'lavender-garden',m:50},
  {p:'cameron-valley-tea-house',m:50,name:'Tea above the terraces',what:'Roadside café over tea terraces, minutes from town.'},
  {p:'@base',m:35,what:'Drop the bags and find a jacket. It cools down fast.'},
  {p:'tanah-rata-dinner',at:'17:45',m:80,top:'Indian dinner'}]};
const cam11={title:'BOH tea, a mossy hike, scones',img:'boh',base:'cameron',start:'08:00',items:[
  {p:'boh-sungei-palas',at:'08:30',m:80,name:'Breakfast above the tea'},
  {p:'coral-hill',m:120,top:'Mossy forest hike',what:'Short, steep trail through mossy jungle with a guide.',note:'Dry weather only. Anyone who would rather not can pick strawberries 5 minutes away.'},
  {p:'tanah-rata-lunch',m:55},
  {p:'mardi-park',m:50},
  {p:'lakehouse-tea',at:'14:30',m:90,note:'Reserve a table.'},
  {p:'cameron-centrum-market',at:'16:45',m:60,opt:1},
  {p:'mayflower-steamboat',at:'18:15',m:80}]};
const pgB10={title:'Turtle Beach, then midnight flames',img:'pantai-kerachut',base:'penang',start:'08:15',items:[
  ...westSide,
  {p:'khunthai-seafood',at:'18:15',m:90,note:'Book a table by the water. Sunset is about 7.35pm.'},
  {p:'queensbay-mall',m:105},
  {p:'snake-temple-flames',at:'22:15',m:105,what:'For you two: temple keepers read the year’s fortune from three bursts of flame.',note:'Parents Grab home from the mall. Go early: the courtyard fills up.',fest:1,opt:1}],
  expect:[['The ritual','One night a year, three bursts of flame tell the year’s fortune.'],['Timing','2026: 11.55pm, so bed at about 1am.']]};

/* Kuala Kubu Bharu for one night, then Muar. Works from Tambun or Cameron: both roads meet at Bidor. */
const kkb12={title:'Fly over KKB, then a dam lake',say:'Morning is the dry half of the day here, so you fly before lunch.',img:'kkb-street',base:'kkb',start:'08:00',items:[
  {p:'pun-chun-bidor',m:35,s:'Breakfast'},
  {p:'kkb-paragliding',m:100,by:'11:45',note:'Book at least 3 days ahead: +60 19-219 1144. They only fly in dry, calm weather.',opt:1},
  {p:'kkb-noodles',m:50,by:'13:40'},
  {p:'kkb-town',fest:1,img:'kkb-street',m:35},
  {p:'kkb-kaya-puffs',m:15},
  {p:'kkb-rainbow-temple',m:25,by:'16:30'},
  {p:'@base',m:35,note:'Check-in opens at 3pm at most stays here.'},
  {p:'kkb-dam',m:45},
  {p:'kkb-cascades',m:45,note:'Skip it after rain: rivers here rise fast.',opt:1},
  {p:'kkb-98-seafood',at:'18:15',m:80,top:'Yee sang dinner',what:'Day 7 is Everyone’s Birthday, the night for yee sang. The kitchen is known for steamed fish.',fest:1},
  {p:'kkb-hot-spring',m:45,opt:1}],
  expect:[['Everyone’s birthday','Day 7 counts as everybody’s birthday. Toss yee sang and eat noodles.'],['The town','Quiet shophouses under lanterns, with hills at the end of the street.'],['Waterfalls','Chiling, the famous one, opens on Saturday and Sunday only.']]};
const kkb13={title:'River cruise, sunset and temple prayers in Muar',say:'Be past KL by 8am. The big jam today is people driving back into it.',img:'muar-river',base:'muar',start:'06:30',items:[
  {p:'rnr-dengkil',m:35,name:'Breakfast stop',cost:'RM5–15 each',s:'Breakfast'},
  {p:'tangkak-kuang-fei',m:50},
  {p:'tangkak-fabric',m:45},
  {p:'parit-jawa-jetty',m:55},
  {p:'muar-sai-kee-434',m:30,by:'16:30'},
  {p:'@base',m:35,what:'Drop the bags before the river boat.'},
  {p:'muar-river-cruise',m:45,top:'River cruise',by:'17:15',note:'The 5pm boat is about the last, and Ramadan may cut it. Ask your hotel.'},
  {p:'muar-bazaar',m:45,note:'Take it away: do not eat in the open before sunset.'},
  {p:'muar-dinner',at:'18:00',m:60,name:'Early dinner in the old town',img:'butter-prawns',what:'Old-town Chinese restaurant. Many close early tonight, when Hokkien families pray.',open:'5.30–9pm. Not booked yet'},
  {p:'muar-tanjung-emas',at:'19:05',m:50},
  {p:'muar-uptown',m:80,opt:1},
  {p:'@base',m:45,name:'Drop the parents off',what:'They turn in. The late prayers are for whoever is still awake.',s:'Hotel'},
  {p:'muar-nan-hai',at:'22:45',m:45,fest:1,opt:1}]};

Object.assign(window.TRIP??={}, {
bases:{
 jb:{img:'jb-city',name:'Johor Bahru',lat:1.4627,lng:103.7633,stay:'Stay by JB Sentral, park in the hotel, empty the car.'},
 kl:{img:'kl-sky',name:'Kuala Lumpur',lat:3.1178,lng:101.6774,side:'l',stay:'Bangsar South is closest to Mid Valley and Thean Hou. Cititel, inside Mid Valley, was S$163/night for 4, just over the cap.'},
 taiping:{img:'taiping-lake',name:'Taiping',lat:4.8502,lng:100.74,side:'l',fresh:true,stay:'Small town, few good rooms: book first.'},
 langkawi:{img:'cenang',sea:true,name:'Langkawi',lat:6.2851,lng:99.7323,side:'l',fresh:true,stay:'Cenang and Tengah are where food stays open in Ramadan. Eagleye’s tents are on the quiet north-west side.'},
 tambun:{img:'tambun',name:'Tambun',lat:4.62474,lng:101.15456,stay:'Hot-spring suburb 15 minutes from Ipoh.'},
 muar:{img:'muar-mosque',name:'Muar',lat:2.0475,lng:102.567,side:'l',fresh:true,stay:'Small old-town hotels. Check that both rooms have a window before you pay.'},
 kkb:{img:'kkb-street',name:'Kuala Kubu Bharu',short:'KKB',lat:3.5636,lng:101.6593,fresh:true,stay:'Mostly whole houses, so tell the host what time you arrive.'},
 penang:{img:'batu-ferringhi',sea:true,name:'Teluk Bahang, Penang',short:'Teluk Bahang',lat:5.462,lng:100.2196,side:'l',stay:'The far corner of the island, about 45 minutes from George Town. Batu Ferringhi is 8 minutes closer.'},
 cameron:{img:'cameron-tea',hill:true,name:'Cameron Highlands',lat:4.4748,lng:101.3795,fresh:true,stay:'Tanah Rata is south of the jams.'},
 melaka:{img:'melaka-river',name:'Malacca',lat:2.2005,lng:102.2522,side:'l',stay:'New Year’s Eve costs more: Swiss-Inn was S$114 for 4 that night.'}},
stages:{
 cny:{dates:['02-04','02-05','02-06'],opts:['c-kl'],score:1},
 northA:{dates:['02-07','02-08','02-09','02-10','02-11'],opts:['a-ferry','a-four']},
 southA:{dates:['02-12','02-13','02-14'],opts:['so-kkb','so-muar','so-mlk']},
 northB:{dates:['02-07','02-08','02-09','02-10','02-11'],opts:['b-cam','b-three']},
 southB:{dates:['02-12','02-13','02-14'],opts:['so-kkb','so-muar','so-mlk']}},
plans:{
 A:{name:'Langkawi',stages:['cny','northA','southA'],shots:['skybridge','kilim','cenang','seven-wells']},
 B:{name:'Penang',stages:['cny','northB','southB'],shots:['kek-lok-si','boh','entopia','batu-ferringhi']}},
cnyScore:{cols:['Festive','Shops open','Easy traffic','New to you'],rows:[['KL and Klang Valley',5,5,3,4],['Malacca',4,3,4,2],['George Town',4,2,1,2],['Ipoh',2,1,2,2]]},

options:{
/* The drive up, New Year's Eve and Day 1. The Sky Mirror boat fits Eve morning, so Day 1 can end in Taiping and everything north of KL starts a day early. */
'c-kl':{label:'Kuala Lumpur',head:'New Year in KL',img:'thean-hou',why:'Midnight temple countdown, roof lion dance, a cave temple and the Sky Mirror, all from one hotel. Then you drive north on the emptiest roads of the week.',catch:'Two early starts in a row, and the countdown ends after midnight on the second day.',
 days:{
 '02-04':{title:'Drive up, then sunset over KL',say:'The long road is all before 3pm. The evening is on foot in Chinatown.',img:'merdeka-118',base:'kl',start:'06:30',items:[
  {p:'jb-sentral',m:45,note:'The desk opens at 7am. Film every side of the car before you sign.',open:'Rental desk 7am–11pm'},
  {p:'yong-peng-breakfast',m:35,s:'Breakfast'},
  {p:'rnr-ayer-keroh',m:40,name:'Lunch stop',what:'Food court, toilets and fuel south of Seremban.',cost:'RM5–15 each',s:'Lunch'},
  {p:'@base',m:40,what:'Drop the bags and leave the car. Use Grab tonight.'},
  {p:'kwai-chai-hong',m:45,fest:1},
  {p:'petaling-street',m:45,fest:1},
  {p:'view-at-118',at:'18:00',m:100,top:'Sunset from Merdeka 118',note:'Book the 6pm slot. The sun sets at about 7.25pm, then the city lights up.'},
  {p:'old-china-cafe',m:65,note:'Reserve for 8pm and order quickly: one listing gives last orders as 8.30pm.'}],
  expect:[['The lane','In 2026 its New Year art went up 18 days before the holiday, so it should be up by now.'],['Want giant lanterns instead?','Dong Zen Temple’s lantern hill is 50 minutes away. It opened 3 or 4 days before New Year in past years. Go after check-in and skip the tower.']]},
 '02-05':{title:'Sky Mirror, cave temple, reunion dinner',img:'sky-mirror',base:'kl',start:'06:45',items:[
  {p:'sky-mirror',at:'08:15',m:200,by:'08:15',note:'Eat in the car. Check in by 8.15am, boat at 8.30am, back about 11.40am. Toilets first, then hats and spare shorts.'},
  {p:'kuala-selangor-seafood',m:60,note:'Phone in January to ask if it opens for lunch on New Year’s Eve.'},
  {p:'batu-caves',m:105,note:'Change into dry clothes that cover your knees first. Parents can stay in the square: there are 272 steps.'},
  {p:'@base',m:60,what:'Shower off the sand and dress for dinner.'},
  {p:'klcc-park',m:50,note:'Take Grab from here on, so nobody drives tonight.'},
  {p:'curate-four-seasons',at:'18:30',m:140,note:'Book now and ask for the first seating: +60 3-2382 8602.',img:'reunion',fest:1},
  {p:'klcc-fountain',at:'21:00',m:25},
  {p:'thean-hou-eve',at:'21:50',m:145,what:'For you two: the God of Wealth, a midnight show and fireworks over the city.',fest:1,opt:1}],
  expect:[['By 4pm','Shops shut and roads jam as everyone heads home for dinner.'],['Dinner','Yee sang toss, set courses, the God of Prosperity at your table.'],['Midnight','Bells, thick incense and fireworks all over the city.'],['Tired?','Skip the cave temple and nap at the hotel instead.']]},
 '02-06':{title:'Lion dances, then north on empty roads',say:'Breakfast at the hotel first, then pack the car before you go.',img:'thean-hou',base:'taiping',start:'09:40',items:[
  {p:'thean-hou-temple',at:'10:00',m:95,note:'Go early: the hill road jams until evening.',fest:1},
  {p:'mid-valley-lion-dance',m:90,name:'Lunch, then the mall lions',what:'Mall restaurants stay open today. The lions dance in the centre court at 12.30pm.',note:'Leave by 1.15pm.',img:'mid-valley-2',fest:1,s:'Mall lions|Lions'},
  {p:'rnr-tapah',m:15},
  {p:'@base',m:30,what:'Drop the bags before dinner.'},
  {p:'taiping-new-bee-guan',m:60,note:'Phone on 4 Feb: it may be shut on New Year’s Day. Taiping Mall next door or a Malay stall is the backup.'},
  {p:'taiping-old-town',m:35,what:'Shophouses, the clock tower and market halls from the tin-rush days, at dusk.',s:'Old town'},
  {p:'taiping-night-safari',at:'20:00',m:80,opt:1}],
  expect:[['Morning','Empty streets, packed temples, everyone in red.'],['Afternoon','Malls full of drums and lions. Most Chinese shops shut.'],['Say it','Gong xi fa cai, and an ang pow from married to unmarried.']]}}},

'a-ferry':{label:'3 nights, then Tambun',head:'Langkawi, then cliffs and caves',img:'skybridge',why:'Three nights on the island, an earlier boat back on the calmest road day of the week, and a full day of caves, cliffs and hot springs.',catch:'Boats follow the tide, and February times come out in January.',
 days:{
 '02-07':ferryOut,'02-08':lgk8,'02-09':lgk9,
 '02-10':{title:'Ferry back, sleep under the cliffs',say:'The calmest long-drive day of the week.',img:'tambun',base:'tambun',start:'09:00',items:[
  {p:'lgk-cenang',m:60,top:'Breakfast by the beach',name:'Breakfast by the beach',what:'Beach strip lined with cafés and restaurants.',cost:'RM20–40 each',open:'Tourist restaurants serve all day'},
  {p:'lgk-kuah-jetty',at:'10:45',m:105,by:'11:00',name:'Return the car, eat, board the ferry',what:'Hand back the island car, have lunch in the jetty mall, then check in 60 minutes before the boat.',note:'On the same tide in January, boats left at noon, 12.30, 1.30 and 2pm.',cost:'RM45 each',open:'Boats follow the tide',tip:'',s:'Ferry and lunch|Ferry'},
  back,
  {p:'rnr-gunung-semanggol',m:10},
  {p:'@base',m:25,what:'Drop the bags before dinner.'},
  {p:'tambun-dinner',m:70}]},
 '02-11':{title:'Cave boat, cliff climb, hot springs',say:'Everything today is within 40 minutes of your bed.',img:'tasik-cermin',base:'tambun',start:'08:30',items:[
  {p:'kek-lok-tong',m:50},
  {p:'tasik-cermin-2',m:120,by:'10:30',note:'Phone the day before: the boat stops when the water is too high or too low. Buy tickets at the counter and bring cash.'},
  {p:'simpang-pulai',m:45,name:'Lunch',s:'Lunch'},
  {p:'kellies-castle',m:55},
  {p:'lost-world-climb',m:150,by:'16:15',note:'Phone ahead for a slot. The same ticket covers the park’s slides and rides, for time left over or if the climb is not running.'},
  {p:'@base',m:50,what:'Shower, and pack swimwear for the hot springs.'},
  {p:'tambun-weng-kee',at:'18:00',m:65},hot]}}},
'a-four':{label:'4 nights on the island',head:'Four nights on Langkawi',img:'tanjung-rhu',why:'One more island day: batik, the long north beach and a night walk in the rainforest.',catch:'The way back takes all of Thursday, on a boat at about 1pm, and the caves and cliffs near Ipoh drop out.',
 days:{
 '02-07':ferryOut,'02-08':lgk8,'02-09':lgk9,
 '02-10':{title:'Batik, a north beach, a night walk',img:'tanjung-rhu',base:'langkawi',start:'09:50',items:[
  {p:'lgk-batik',m:75},
  {p:'lgk-craft',m:35},
  {p:'lgk-tanjung-rhu',m:75},
  {p:'lgk-deli-bee',m:55},
  {p:'lgk-wildlife',m:75,note:'Pelicans are fed at 4pm.',tip:''},
  {p:'@base',m:40,what:'Shower off the sand.'},
  {p:'lgk-cenang',at:'18:00',m:100,top:'Dinner on the sand',name:'Sunset dinner on the beach',what:'Tables on the sand as the sun goes down at about 7.30pm.',cost:'RM30–60 each',open:'Tourist restaurants serve all day',s:'Beach dinner'},
  {p:'lgk-after-dark',m:90,opt:1}]},
 '02-11':{title:'Ferry back, end in hot springs',say:'A travel day with a reward: hot pools under limestone cliffs.',img:'tambun',base:'tambun',start:'09:30',items:[
  {p:'lgk-cenang',m:75,top:'Beach brunch',name:'Brunch by the beach',what:'Beach strip lined with cafés and restaurants.',cost:'RM30–60 each',open:'Tourist restaurants serve all day'},
  {p:'lgk-kuah-jetty',at:'11:15',m:105,by:'11:45',name:'Return the car, eat, board the ferry',what:'Hand back the island car, have lunch in the jetty mall, then check in 60 minutes before the boat.',note:'On the same tide in January, boats left at 12.30 or 1pm. The next one gets you in after 8pm.',cost:'RM45 each',open:'Boats follow the tide',tip:'',s:'Ferry and lunch|Ferry'},
  back,
  {p:'rnr-gunung-semanggol',m:10,note:'It is about three hours from the jetty, so swap drivers at an earlier rest stop too.'},
  {p:'@base',m:20,what:'Drop the bags before dinner.'},
  {p:'tambun-dinner',m:60},
  {...hot,m:60,opt:1,name:'Hot springs under the cliffs',note:'Skip it if your suite has its own hot-spring pool. Open to 11pm.'}]}}},

'b-cam':{label:'3 nights Penang, 2 Cameron',head:'Far-side Penang, then tea hills',img:'kek-lok-si',why:'Three nights on Penang’s quiet west side, then cool air midweek, when the hill roads are calmest.',catch:'The Mossy Forest is likely still shut.',
 patch:{'02-12':{only:['so-muar','so-mlk'],title:'Tea hills to the coast in three hops',say:'The longest drive of this plan.',start:'07:15',drop:['rnr-tapah','rnr-dengkil','muar-glutton-street','dataran-pahlawan'],add:[{p:'pun-chun-bidor',m:35,s:'Breakfast'},{p:'rnr-dengkil',m:45,name:'Lunch stop',note:'Pack something too: fewer Malay stalls serve by day.',cost:'RM5–15 each',s:'Lunch'}]}},
 days:{'02-07':pg8,'02-08':pgWest,'02-09':pg9,'02-10':cam10,'02-11':cam11}},
'b-three':{label:'2 nights Taiping, 3 Penang',head:'Taiping, then far-side Penang',img:'pantai-kerachut',why:'A slow day of mangroves and fireflies, the Snake Temple flames on their one night of the year, then a cliff climb. No hill roads.',catch:'No tea hills, and warm evenings all week.',
 days:{'02-07':tp7,'02-08':pg8,'02-09':pg9,'02-10':pgB10,
 '02-11':{title:'Hidden lake, cliff climb, hot springs',img:'tambun',base:'tambun',start:'09:00',items:[
  {p:'snake-temple-birthday',m:35,fest:1},
  {p:'design-village',at:'11:00',m:60,name:'Early lunch and outlets'},
  {p:'tasik-cermin',m:60,by:'15:00'},
  {p:'lost-world-climb',m:120,by:'16:15',note:'Phone ahead for a slot. Not running? See Kek Lok Tong cave temple before 4pm.'},
  {p:'@base',m:25,what:'Shower, and pack swimwear for the hot springs.'},
  {p:'tambun-weng-kee',m:65},hot]}}},

'so-muar':{label:'Muar, 2 nights',head:'Muar and home',img:'muar-mosque',why:'You cross KL early on Friday, before the big return. Then two calm nights and one check-in.',catch:'A 6.30am start on Friday, 7.15am from Cameron.',
 days:{'02-12':south12,'02-13':muar13,'02-14':back14}},
'so-kkb':{label:'KKB, then Muar',head:'Kuala Kubu Bharu, Muar and home',img:'kkb-street',why:'A small town below the hills, with paragliding and a dam lake. It splits the longest drive, so Friday starts at 8am instead of 6.30am.',catch:'A 6.30am start on Saturday to beat the KL jam, and one more hotel move. Chiling waterfall is shut on Fridays.',
 days:{'02-12':kkb12,'02-13':kkb13,'02-14':back14}},
'so-mlk':{label:'Malacca and Muar',head:'Malacca, Muar and home',img:'melaka-river',why:'Jonker’s night market runs Friday to Sunday, and Muar is an hour away next day.',catch:'You know Malacca, and it means one more hotel move.',
 days:{'02-12':{title:'Night market in Malacca',say:'Leave in the dark. By lunch the long driving is over.',img:'melaka-river',base:'melaka',start:'06:30',items:[
  {p:'rnr-tapah',m:15,name:'Coffee stop',note:'Eat the hotel’s breakfast box here. Order it the night before.',cost:'RM5–15 each'},
  {p:'rnr-dengkil',m:35,name:'Second breakfast stop',cost:'RM5–15 each',s:'Breakfast'},
  {p:'dataran-pahlawan',m:75},
  {p:'@base',m:30,what:'Drop the bags and leave the car. The old town is on foot from here.'},
  {p:'melaka-baba-nyonya',m:65,by:'16:10'},
  {p:'melaka-klebang',m:95,by:'17:15'},
  {p:'melaka-nyonya-dinner',at:'18:00',m:75},
  {p:'jonker-walk-cny',m:130,open:'Fri to Sun, 6pm–midnight',s:'Jonker night market|Jonker',fest:1}],
  expect:[['Everyone’s birthday','Day 7 counts as everybody’s birthday. Toss yee sang and eat noodles.'],['Jonker','Stalls, songs on stage and lanterns overhead.']]},
 '02-13':{title:'Down the coast to Muar',say:'Everyone else drives to KL. You go the other way.',img:'muar-river',base:'muar',start:'09:30',items:[
  {p:'cheng-hoon-teng',m:45,name:'Visit the oldest temple'},{p:'melaka-straits-mosque',m:30},{p:'melaka-st-pauls',m:45},{p:'melaka-river-cruise',m:45},{p:'melaka-portuguese',at:'13:00',m:70},{p:'muar-sai-kee-434',m:25,by:'16:30'},{p:'@base',m:25,what:'Drop the bags before the river boat.'},{p:'muar-river-cruise',m:40,by:'17:00',note:'The 5pm boat is about the last, and Ramadan may cut it. Ask your hotel.'},{p:'muar-bazaar',m:40,note:'Take it away: do not eat in the open before sunset.'},{p:'muar-dinner',at:'18:00',m:60,name:'Early dinner in the old town',img:'butter-prawns',what:'Old-town Chinese restaurant. Many close early tonight, when Hokkien families pray.',open:'5.30–9pm. Not booked yet'},{p:'muar-tanjung-emas',at:'19:05',m:50},{p:'muar-uptown',m:80,opt:1},{p:'@base',m:45,name:'Drop the parents off',what:'They turn in. The late prayers are for whoever is still awake.',s:'Hotel'},{p:'muar-nan-hai',at:'22:45',m:45,fest:1,opt:1}]},
 '02-14':back14}}},

/* Fixed or special legs. mode: train, ferry, boat. cny = minutes to expect on that date. */
legs:{
 'tambun|pun-chun-bidor':{r:{'02-12':3}},'pun-chun-bidor|kkb-paragliding':{r:{'02-12':3}},'kkb|rnr-dengkil':{r:{'02-13':3}},
 /* early starts that beat the day's jam, and roads the router underrates */
 'kl|sky-mirror':{cny:{'02-05':80},r:{'02-05':3}},'kuala-selangor-seafood|batu-caves':{cny:{'02-05':65},r:{'02-05':3}},
 'kek-lok-si-lights|penang':{n:45},'entopia|ghee-hup-nutmeg':{n:22},
 'tambun|rnr-tapah':{cny:{'02-12':50},r:{'02-12':2}},'rnr-tapah|rnr-dengkil':{cny:{'02-12':150},r:{'02-12':3}},'rnr-dengkil|muar-glutton-street':{cny:{'02-12':145}},'rnr-dengkil|dataran-pahlawan':{cny:{'02-12':110}},
 'cameron|pun-chun-bidor':{cny:{'02-12':80},r:{'02-12':2}},'pun-chun-bidor|rnr-dengkil':{cny:{'02-12':155}},
 'lgk-kperlis-jetty|lgk-kuah-jetty':{mode:'ferry',n:75,via:[[6.36,100.05],[6.27,99.9]]},
 'lgk-kuah-jetty|lgk-kperlis-jetty':{mode:'ferry',n:75,via:[[6.27,99.9],[6.36,100.05]]},
 'penang|pantai-kerachut':{mode:'boat',n:25,name:'3 min drive, then the park boat'},'pantai-kerachut|monkey-beach':{mode:'boat',n:15},'monkey-beach|penang':{mode:'boat',n:20,name:'Park boat, then 3 min drive'},
 'sg|jb-sentral':{n:40,cny:{'02-04':90},r:{'02-04':4},name:'Woodlands checkpoint and the causeway'},'jb-sentral|sg':{n:40,cny:{'02-14':100},r:{'02-14':5},name:'The causeway and Woodlands checkpoint'}},
budget:{
 A:[{item:'Hotels, 10 nights',hotel:1,basis:'Your picks on the Stays page'},
  {item:'Car, cover and drivers',lo:4000,hi:4960,basis:'Innova Crysta to Serena with zero excess'},
  {item:'Food',lo:2200,hi:4000,basis:'RM55–100 each a day'},
  {item:'Reunion dinner',lo:680,hi:1200,basis:'Set for four to hotel buffet'},
  {item:'Tickets and boats',lo:5000,hi:6700,basis:'Two jet skis RM2,000–2,400, paragliding RM1,000, night boat, cruise, SkyCab, Sky Mirror, The View at 118'},
  {item:'Ferry and island car',lo:1000,hi:1250,basis:'4 returns, jetty parking, 3 days’ hire'},
  {item:'Petrol and tolls',lo:735,hi:860,basis:'About 2,200 km, RON95 at RM3.37'},
  {item:'Room tax, insurance, data',lo:520,hi:1040,basis:'RM10 a room a night, 4 adults'}],
 B:[{item:'Hotels, 10 nights',hotel:1,basis:'Your picks on the Stays page'},
  {item:'Car, cover and drivers',lo:4000,hi:4960,basis:'Innova Crysta to Serena with zero excess'},
  {item:'Food',lo:2200,hi:4000,basis:'RM55–100 each a day'},
  {item:'Reunion dinner',lo:680,hi:1200,basis:'Set for four to hotel buffet'},
  {item:'Tickets and boats',lo:3050,hi:4300,basis:'Paragliding RM1,000, hidden lake boat, Penang Hill, The View at 118, Sky Mirror, Entopia'},
  {item:'Petrol and tolls',lo:715,hi:835,basis:'About 2,200 km, RON95 at RM3.37'},
  {item:'Room tax, insurance, data',lo:520,hi:1040,basis:'RM10 a room a night, 4 adults'}]}
});
}
