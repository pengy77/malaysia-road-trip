/* The trip itself. Times are worked out by app.js from set-off time + drive time + minutes at each stop.
   Item: p place id ('@base' = tonight's stay), m minutes, at not before, by latest arrival, note, name, img, fest, opt optional, s short label for the chart and map ('Long|Short'). */
{
const back14={title:'Home by mid-afternoon',img:'jb-city',base:null,start:'07:25',items:[
  {p:'muar-otak-cheng-boi',m:10,note:'Buy otak-otak and coffee for the ride. Check what fish products Singapore lets in.'},
  {p:'rnr-machap',m:30,name:'Breakfast at Machap rest stop',s:'Breakfast'},
  {p:'jb-sentral',m:50,by:'11:30',name:'Refuel and return the car',s:'Return car',note:'Drop the cases and parents at JB Sentral first. Film the car again and get the return signed.'},
  {p:'jb-city-square',m:55,name:'Valentine’s lunch by the station',note:'Two malls joined to JB Sentral, so the cases stay with you.'},
  {p:'jb-sentral',at:'13:35',m:25,name:'2.00pm shuttle train',s:'Train',note:'Gates shut at 1.50pm. The 12.45 also works if you skip lunch.'},
  {p:'woodlands',m:15,name:'Woodlands',note:'You cleared Singapore immigration here before 2.30pm.'}]};
back14.items[5].note='Singapore immigration, then a taxi home.';
const muar13={title:'A slow day around Muar',img:'muar-river',base:'muar',start:'08:30',items:[
  {p:'muar-sayang-noodles',m:45},
  {p:'ledang-puteri-falls',m:80,opt:1,note:'Call first: one guide lists it as closed. Steep steps, and only look, don’t swim.'},
  {p:'tangkak-kuang-fei',m:50,name:'Lunch: Tangkak beef noodles'},
  {p:'@base',m:150},
  {p:'muar-river-cruise',at:'16:00',m:45,note:'The 5pm boat is about the last, and Ramadan may cut it. Ask your hotel.'},
  {p:'muar-dinner',at:'18:00',m:60,name:'Early dinner in the old town',note:'Hokkien families close early tonight to pray.'},
  {p:'muar-tanjung-emas',at:'19:05',m:50},
  {p:'muar-nan-hai',at:'22:45',m:45,opt:1}]};
const lgk9={title:'Cable car, then a sunset cruise',say:'Tuesday is the safe SkyCab day: some Wednesdays it opens only at noon.',img:'skybridge',base:'langkawi',start:'08:45',items:[
  {p:'lgk-skycab',at:'09:15',m:180,name:'SkyCab and Sky Bridge',img:'skybridge',note:'Take the first cabin. Parents ride the SkyGlide lift to the bridge. If wind stops it, swap with Wednesday.'},
  {p:'lgk-oriental',m:55},
  {p:'@base',m:75},
  {p:'lgk-sunset-cruise',at:'15:30',m:265,note:'Buffet dinner on a catamaran, back at the pier by 8pm. Confirm it sails in Ramadan. If not, sunset and dinner at Cenang.'}]};
const lgk10={title:'Mangrove boat and beach time',img:'kilim',base:'langkawi',start:'08:50',items:[
  {p:'lgk-kilim',at:'09:30',m:180,note:'Private boat for four: gorges, bat cave, open sea.'},
  {p:'lgk-cenang',m:75,name:'Lunch on the Cenang strip',s:'Lunch'},
  {p:'@base',m:215},
  {p:'lgk-tengah',at:'18:10',m:80,name:'Sunset on Pantai Tengah'},
  {p:'lgk-cenang',m:75,name:'Dinner on the Cenang strip',s:'Dinner',note:'Tourist restaurants here serve through Ramadan.'}]};
const fly8={title:'Fly to Langkawi before lunch',say:'You land at 10.15am, over four hours ahead of the ferry.',img:'cenang',base:'langkawi',start:'06:15',items:[
  {p:'pen-airport',m:75,by:'08:40',name:'Breakfast and 9.40am flight, Penang Airport',note:'RM401 each on 21 Dec, bags extra. Check the cases in: never leave them in a parked car.'},
  {p:'lgk-airport',m:40,name:'Land, collect the island car',s:'Car'},
  {p:'@base',m:30,name:'Drop bags'},
  {p:'lgk-cenang',m:75,name:'Lunch on the Cenang strip',s:'Lunch',note:'Tourist restaurants here serve through Ramadan.'},
  {p:'@base',m:225},
  {p:'lgk-tanjung-rhu',at:'17:00',m:80},
  {p:'lgk-orkid-ria',m:75}]};
const pg8={title:'Lake walk, then Penang the back way',say:'Cross by the second bridge and come up the quiet west side.',img:'taiping-lake',base:'penang',start:'07:20',items:[
  {p:'taiping-lake-gardens',m:65,note:'Sunrise at 7.33am under century-old rain trees.'},
  {p:'sri-annapoorana',m:45},
  {p:'st-anne-bm',m:40},
  {p:'design-village',m:70,note:'The safest open lunch on the first fasting day.'},
  {p:'balik-pulau-town',m:25,name:'Drive up through Balik Pulau',note:'Short photo stop. Many shops are still shut.'},
  {p:'@base',m:130},
  {p:'batu-ferringhi-beach',m:80},
  {p:'penang-dinner',m:75}]};
const pg9={title:'Butterflies, goats, temple lights',say:'Year of the Goat, so you go and feed some.',img:'kek-lok-si',base:'penang',fest:1,start:'08:50',items:[
  {p:'entopia',m:120},
  {p:'saanen-goat-farm',at:'11:40',m:60,note:'Milking is around noon. Phone the day before.'},
  {p:'balik-pulau-food-court',m:50},
  {p:'@base',m:270,name:'Pool and early dinner at the hotel',s:'Pool and dinner|Pool'},
  {p:'kek-lok-si-lights',at:'19:15',m:90,fest:1,note:'Lights from 7.30pm. Come over the hill from Balik Pulau and leave by 8.45pm.'}],
  expect:[['Best view','The upper car park and Air Itam below. The halls shut about 5.30pm.'],['Crowds','Tuesday is calmer than Monday’s holiday.'],['Walking','Slopes and steps. Grab can drop parents at the top.']]};
const hot={p:'lost-world-hot-springs',at:'18:15',m:150,name:'Hot springs, then dinner at the hotel',note:'Free if you sleep at Sunway Lost World Hotel. Open 6 to 11pm.'};
const south12={title:'Past KL before the jam, lunch in Muar',say:'Leave in the dark. By lunch the long driving is over.',img:'muar-mosque',base:'muar',fest:1,start:'06:30',items:[
  {p:'rnr-tapah',m:15,note:'Toilets and coffee. Ask the hotel for boxed breakfasts.'},
  {p:'rnr-dengkil',m:35,name:'Second breakfast at Dengkil',s:'Breakfast',note:'By now you are south of KL.'},
  {p:'muar-glutton-street',m:75,name:'Lunch on glutton street',by:'16:30'},
  {p:'muar-sai-kee-434',m:30,by:'17:00'},
  {p:'muar-murals',m:25},
  {p:'@base',m:135},
  {p:'muar-dinner',at:'18:30',m:90,fest:1}],
  expect:[['Everyone’s birthday','Day 7 counts as everybody’s birthday. Toss yee sang and eat noodles.'],['The toss','All stand, throw the salad high and shout wishes. Higher is luckier.']]};
const cam10={title:'Tea country by lunchtime',say:'Up by the wider Simpang Pulai road, before the midday crawl.',img:'boh',base:'cameron',start:'07:15',items:[
  {p:'rnr-gunung-semanggol',m:20,note:'Eat the hotel’s breakfast box here.'},
  {p:'simpang-pulai',m:45,name:'Early lunch and fuel, Simpang Pulai'},
  {p:'boh-sungei-palas',m:75,by:'15:30'},
  {p:'@base',m:185},
  {p:'tanah-rata-dinner',at:'18:15',m:75}]};
const cam11={title:'Tea terraces, a hike and scones',img:'cameron-tea',base:'cameron',start:'08:20',items:[
  {p:'cameron-valley-tea-house',m:70,name:'Breakfast above the tea'},
  {p:'coral-hill',m:120,name:'You two hike, parents pick strawberries',note:'Coral Hill needs a guide and dry weather. Big Red Strawberry Farm is 5 minutes away.'},
  {p:'sam-poh-temple',m:35},
  {p:'@base',m:85,name:'Lunch and a rest in Tanah Rata',s:'Lunch'},
  {p:'lakehouse-tea',at:'14:30',m:90},
  {p:'cameron-centrum-market',at:'16:45',m:60,opt:1},
  {p:'mayflower-steamboat',at:'18:15',m:80}]};
const E11={title:'North coast loop',say:'If Tuesday was too windy, take the cable car today instead.',img:'tanjung-rhu',base:'langkawi',start:'09:00',items:[
  {p:'lgk-temurun',m:40},{p:'lgk-blacksand',m:20},{p:'lgk-tanjung-rhu',m:130,name:'Picnic at Tanjung Rhu',s:'Beach picnic|Picnic',note:'Bring lunch: beach stalls likely shut by day in Ramadan.'},{p:'lgk-craft',m:50},{p:'@base',m:150},{p:'lgk-temoyong',at:'18:15',m:75}]};
const pgB10={title:'Turtle Beach, then midnight flames',img:'pantai-kerachut',base:'penang',fest:1,start:'08:15',items:[
  {p:'pantai-kerachut',m:150,note:'Boat both ways. Turtle centre opens at 10am.'},
  {p:'@base',m:280,name:'Lunch and pool',s:'Lunch and pool|Pool'},
  {p:'balik-pulau-paddy',at:'17:00',m:35},
  {p:'gertak-sanggul',at:'18:45',m:45},
  {p:'khunthai-seafood',m:75},
  {p:'@base',m:60,name:'Parents turn in'},
  {p:'snake-temple-flames',at:'23:15',m:50,fest:1,opt:1,name:'You two: Snake Temple flames'}],
  expect:[['The ritual','One night a year, three bursts of flame tell the year’s fortune.'],['Timing','2026: 11.55pm, so bed at about 1am.']]};
const pen13={title:'Penang’s biggest night',say:'The Hokkien new year, on the water.',img:'chew-jetty',base:'penang',fest:1,start:'09:00',items:[
  {p:'tropical-spice-garden',m:90},{p:'@base',m:360,name:'Lunch, pool and nap',s:'Lunch, pool, nap|Pool'},{p:'penang-lunch',m:60,name:'Early dinner at Gurney',s:'Dinner'},{p:'chew-jetty-thnee-kong',at:'18:30',m:180,fest:1,note:'Park at a mall and walk or take Grab. The jetty road closes.'}],
  expect:[['Sights','Long altar tables, sugar cane, roast pigs, paper gold stacked high.'],['Midnight','Prayers and fireworks peak at 12. Parents can leave by 9.30pm.']]};
const pen14={title:'Street fair, then fly home',say:'Miaohui opens at 4pm, so book a flight after 7.30pm.',img:'george-town',base:null,fest:1,start:'12:00',items:[
  {p:'floating-mosque',m:20},{p:'penang-lunch',m:135},{p:'penang-miaohui-2027',at:'15:45',m:75,fest:1},{p:'pen-airport',m:135,by:'18:00',name:'Drop the car, flight at about 7.45pm'}],
  expect:[['The fair','17 stages across 26 clan houses and temples, 4 to 11pm in past years.'],['Roads','The heritage zone closes to cars. Park outside it.']]};

/* Kuala Kubu Bharu for one night, then Muar. Works from Tambun or Cameron: both roads meet at Bidor. */
const kkb12={title:'Fly over KKB, then a dam lake',say:'Morning is the dry half of the day here, so you fly before lunch.',img:'kkb-street',base:'kkb',fest:1,start:'08:00',items:[
  {p:'pun-chun-bidor',m:35,name:'Duck noodle breakfast, Bidor',s:'Breakfast',note:'Phone first. If it is shut, eat at your hotel and drive straight through.'},
  {p:'kkb-paragliding',m:100,opt:1,by:'11:45',note:'Book at least 3 days ahead: +60 19-219 1144. The landing field is beside a lake park, so anyone not flying can watch from there.'},
  {p:'kkb-noodles',m:50,by:'13:40'},
  {p:'kkb-town',m:35},
  {p:'kkb-kaya-puffs',m:15},
  {p:'kkb-rainbow-temple',m:25,by:'16:30'},
  {p:'@base',m:35,note:'Check-in opens at 3pm at most stays here.'},
  {p:'kkb-dam',m:45},
  {p:'kkb-cascades',m:45,opt:1,note:'Skip it after rain.'},
  {p:'kkb-98-seafood',at:'18:15',m:80,fest:1},
  {p:'kkb-hot-spring',m:45,opt:1}],
  expect:[['Everyone’s birthday','Day 7 counts as everybody’s birthday. Toss yee sang and eat noodles.'],['The town','Quiet shophouses under lanterns, with hills at the end of the street.'],['Waterfalls','Chiling, the famous one, opens on Saturday and Sunday only.']]};
const kkb13={title:'Past KL at dawn, then Muar by teatime',say:'Be past KL by 8am. The big jam today is people driving back into it.',img:'muar-river',base:'muar',start:'06:30',items:[
  {p:'rnr-dengkil',m:35,name:'Breakfast at Dengkil',s:'Breakfast',note:'By now you are south of KL.'},
  {p:'tangkak-kuang-fei',m:50,name:'Lunch: Tangkak beef noodles'},
  {p:'tangkak-fabric',m:45},
  {p:'parit-jawa-jetty',m:55},
  {p:'muar-sai-kee-434',m:30,by:'16:30'},
  {p:'@base',m:35},
  {p:'muar-river-cruise',m:45,by:'17:15',note:'Runs Friday to Sunday. The 5pm boat is about the last, and Ramadan may cut it. Ask your hotel.'},
  {p:'muar-bazaar',m:45},
  {p:'muar-dinner',at:'18:00',m:60,name:'Early dinner in the old town',note:'Hokkien families close early tonight to pray.'},
  {p:'muar-tanjung-emas',at:'19:05',m:50},
  {p:'muar-uptown',m:80,opt:1},
  {p:'@base',m:45,name:'Parents turn in',s:'Hotel'},
  {p:'muar-nan-hai',at:'22:45',m:45,opt:1}]};

Object.assign(window.TRIP??={}, {
bases:{
 jb:{img:'jb-city',name:'Johor Bahru',lat:1.4627,lng:103.7633,stay:'Stay by JB Sentral, park in the hotel, empty the car. Prices are CNY estimates from December rates.'},
 kl:{img:'kl-sky',name:'Kuala Lumpur',lat:3.1178,lng:101.6774,stay:'Mid Valley puts malls, food and lion dance downstairs. Prices are CNY estimates from December rates.'},
 taiping:{img:'taiping-lake',name:'Taiping',lat:4.8502,lng:100.74,side:'l',fresh:true,stay:'Live rates for 7 Feb, checked 21 Dec. Small town, few good rooms: book first.'},
 langkawi:{img:'cenang',sea:true,name:'Langkawi',lat:6.2851,lng:99.7323,side:'l',fresh:true,stay:'Live rates for your dates, checked 21 Dec. All on the Cenang and Tengah side, where food stays open in Ramadan.'},
 tambun:{img:'tambun',name:'Tambun',lat:4.62474,lng:101.15456,stay:'Hot-spring suburb 15 minutes from Ipoh. Prices are CNY estimates.'},
 muar:{img:'muar-mosque',name:'Muar',lat:2.0475,lng:102.567,side:'l',fresh:true,stay:'Muo Boutique if it confirms two rooms with windows. Otherwise voco, on a refundable rate. Prices are CNY estimates.'},
 penang:{img:'batu-ferringhi',sea:true,name:'Teluk Bahang, Penang',short:'Teluk Bahang',lat:5.462,lng:100.2196,side:'l',stay:'The far corner of the island, about 45 minutes from George Town. Prices are CNY estimates.'},
 kkb:{img:'kkb-street',name:'Kuala Kubu Bharu',short:'KKB',lat:3.5636,lng:101.6593,fresh:true,stay:'Live rates for 12 Feb, checked 21 Dec. Mostly whole houses, so tell the host what time you arrive.'},
 cameron:{img:'cameron-tea',hill:true,name:'Cameron Highlands',lat:4.4748,lng:101.3795,fresh:true,stay:'Tanah Rata or the golf course, south of the jams. Prices are CNY estimates.'},
 melaka:{img:'melaka-river',name:'Malacca',lat:2.2005,lng:102.2522,side:'l',stay:'Prices are CNY estimates from December rates.'}},
stages:{
 start:{dates:['02-04'],opts:['s-night','s-morning','s-taxi']},
 cny:{dates:['02-05','02-06'],opts:['c-kl','c-mlk'],score:1},
 coast:{dates:['02-07'],opts:['co-mirror','co-kk']},
 northA:{dates:['02-08','02-09','02-10','02-11'],opts:['a-ferry','a-fly','a-four']},
 southA:{dates:['02-12','02-13','02-14'],opts:['so-kkb','so-muar','so-mlk','so-four']},
 northB:{dates:['02-08','02-09','02-10','02-11'],opts:['b-cam','b-three','b-fin']},
 southB:{dates:['02-12','02-13','02-14'],opts:['so-kkb','so-muar','so-mlk','so-fin']}},
plans:{
 A:{name:'Langkawi',stages:['start','cny','coast','northA','southA'],shots:['skybridge','kilim','cenang','tanjung-rhu']},
 B:{name:'Penang',stages:['start','cny','coast','northB','southB'],shots:['kek-lok-si','boh','entopia','batu-ferringhi']}},
cnyScore:{cols:['Festive','Shops open','Easy traffic','New to you'],rows:[['KL and Klang Valley',5,5,3,4],['Malacca',4,3,4,2],['George Town',4,2,1,2],['Ipoh',2,1,2,2]]},

options:{
's-night':{label:'Train, car tonight',head:'Cross to JB',img:'tebrau',why:'5 minutes by train while the causeway jams for up to 3 hours. With the car ready, you leave at 6.30am.',catch:'The rental desk closes at 11pm, so catch the 8pm or 9.15pm train.',
 days:{'02-04':{title:'Train to JB, collect the car',say:'Eat before you leave home.',img:'tebrau',base:'jb',start:'18:30',items:[
  {p:'woodlands',m:55,by:'19:35'},{p:'jb-sentral',at:'20:05',m:60,name:'Collect the car',by:'22:15',note:'Wahdah’s shuttle picks you up at JB Sentral for a 5-minute ride to the car. Get the meeting point in writing.'},{p:'@base',m:20},{p:'jb-woon-kiang',m:45,opt:1}]}}},
's-morning':{label:'Train, car on Friday',head:'Cross to JB',img:'tebrau',why:'Nothing breaks if you catch a late train, and you check the car in daylight.',catch:'You leave JB about 8am, into heavier traffic. Lunch is at a rest stop and the lantern lane goes.',
 patch:{'02-05':{start:'06:50',drop:['kwai-chai-hong','mid-valley-lion-dance'],set:{'rnr-seremban':{m:45,name:'Lunch at Seremban rest stop'}},add:[{p:'jb-sentral',at:'07:00',m:50,name:'Collect the car',note:'The Wahdah desk opens at 7am. Be first in line.'}]}},
 days:{'02-04':{title:'Train to JB, walk to the hotel',say:'Eat before you leave home.',img:'tebrau',base:'jb',start:'18:30',items:[
  {p:'woodlands',m:55,by:'19:35'},{p:'jb-sentral',at:'20:05',m:5,name:'Arrive at JB Sentral',note:'Walk or take a short Grab to the hotel.'},{p:'@base',m:30},{p:'jb-reaz-corner',m:40,opt:1}]}}},
's-taxi':{label:'Taxi to the door',head:'Cross to JB',img:'causeway',why:'One licensed six-seater takes everyone and all four cases to the hotel for S$200.',catch:'It sits in the same jam, 2 to 3.5 hours at the 2026 peak. Leave after 9pm. Friday then loses the mall lunch and the lantern lane.',
 patch:{'02-05':{start:'06:50',drop:['kwai-chai-hong','mid-valley-lion-dance'],set:{'rnr-seremban':{m:45,name:'Lunch at Seremban rest stop'}},add:[{p:'jb-sentral',at:'07:00',m:50,name:'Collect the car',note:'The Wahdah desk opens at 7am. Be first in line.'}]}},
 days:{'02-04':{title:'Late taxi to JB',say:'Dinner at home, then cross once the queue eases.',img:'causeway',base:'jb',start:'21:00',items:[{p:'@base',m:20}]}}},

'c-kl':{label:'Kuala Lumpur',head:'New Year in KL',img:'thean-hou',why:'Midnight temple countdown, roof lion dance, then a hillside of giant lanterns outside the city. Food stays open.',catch:'5 to 6.5 hours on the road on New Year’s Eve.',
 days:{
 '02-05':{title:'Reunion dinner in KL',img:'four-seasons-kl',base:'kl',fest:1,start:'06:30',items:[
  {p:'yong-peng-breakfast',m:40,note:'Hockchew town 7 minutes off the highway. If all is shut, Pagoh rest stop is 35 minutes on.'},
  {p:'rnr-ayer-keroh',m:10},
  {p:'rnr-seremban',m:15},
  {p:'mid-valley-lion-dance',m:60,by:'14:45',name:'Lunch in Mid Valley mall',s:'Lunch'},
  {p:'@base',m:150},
  {p:'kwai-chai-hong',m:45,fest:1,note:'Take Grab from here on, so nobody drives tonight.'},
  {p:'curate-four-seasons',at:'18:30',m:140,fest:1,img:'reunion'},
  {p:'thean-hou-eve',at:'21:50',m:145,fest:1,opt:1,name:'You two: Thean Hou countdown'}],
  expect:[['By 4pm','Shops shut and roads jam as everyone heads home for dinner.'],['Dinner','Yee sang toss, set courses, the God of Prosperity at your table.'],['Midnight','Bells, thick incense and fireworks all over the city.']]},
 '02-06':{title:'Lion dance and a hill of lanterns',say:'Breakfast at the hotel first.',img:'dong-zen',base:'kl',fest:1,start:'09:40',items:[
  {p:'thean-hou-temple',at:'10:00',m:110,fest:1,note:'Go by Grab. Lion dance on the roof at 10.30am, then leave by noon.'},
  {p:'mid-valley-lion-dance',m:90,fest:1},
  {p:'@base',m:140},
  {p:'dong-zen-temple',at:'17:00',m:195,fest:1,note:'Early vegetarian dinner there. Lights from about 7.30pm. Leave by 8.30pm.'}],
  expect:[['Morning','Empty streets, packed temples, everyone in red.'],['Afternoon','Malls full of drums and lions. Most Chinese shops shut.'],['Evening','Giant lantern sets, flowers and a light fountain 53 km south of KL.'],['Say it','Gong xi fa cai, and an ang pow from married to unmarried.']]}}},
'c-mlk':{label:'Malacca, then KL',head:'New Year’s Eve in Malacca',img:'jonker',why:'Half the driving on the Eve, and a street countdown you can walk to.',catch:'You know Malacca already, and you skip the Thean Hou lion dance.',
 days:{
 '02-05':{title:'Street countdown at Jonker',img:'jonker',base:'melaka',fest:1,start:'08:00',items:[
  {p:'yong-peng-breakfast',m:40},
  {p:'@base',m:270,name:'Lunch, check in and rest',s:'Lunch and rest|Lunch'},
  {p:'cheng-hoon-teng',m:45,at:'17:00',fest:1,note:'Malaysia’s oldest working Chinese temple, dressed for the night.'},
  {p:'melaka-reunion',at:'18:30',m:120,fest:1,img:'reunion'},
  {p:'jonker-walk-cny',at:'21:00',m:190,fest:1,note:'Parents see the lights and walk back by 10pm. The countdown is for you two.'}],
  expect:[['Lights','Over 2,000 lanterns along the street in 2026.'],['Crowds','Over 10,000 people were expected. Hold on to bags.'],['Midnight','Stage show, countdown, firecrackers.']]},
 '02-06':{title:'From Malacca to the lanterns',img:'dong-zen',base:'kl',fest:1,start:'09:30',items:[
  {p:'cheng-hoon-teng',m:60,fest:1,name:'New Year prayers at Cheng Hoon Teng'},
  {p:'dataran-pahlawan',at:'10:45',m:55,name:'Early lunch at Dataran Pahlawan'},
  {p:'mah-meri-carey-island',m:50},
  {p:'istana-bandar',m:35},
  {p:'bukit-jugra',m:35},
  {p:'dong-zen-temple',m:200,fest:1,note:'Early vegetarian dinner there. Lights from about 7.30pm. Leave by 8.30pm.'}],
  expect:[['Morning','Families in red, thick incense, quiet streets.'],['Evening','Giant lantern sets, flowers and a light fountain.'],['Say it','Gong xi fa cai, and an ang pow from married to unmarried.']]}}},

'co-mirror':{label:'Sky Mirror coast',head:'Up the coast to Taiping',img:'sky-mirror',why:'The tide is right for the Sky Mirror on 7 Feb. Then small coast towns instead of the expressway.',catch:'Over 5 hours of driving, 3 hours with no toilet on the boat trip, and bare brown paddy in February.',
 days:{'02-07':{title:'Walk on a mirror, sleep in Taiping',img:'sky-mirror',base:'taiping',start:'07:15',items:[
  {p:'sky-mirror',by:'08:50',m:200,note:'Eat breakfast in the car. Check in by 8.45am, boat at 9.15am, back about noon. Toilets first, then hats and spare shorts.'},
  {p:'sekinchan-lunch',m:60},
  {p:'teluk-intan-tower',m:25},
  {p:'@base',m:50},
  {p:'taiping-new-bee-guan',m:60},
  {p:'taiping-night-safari',m:80,at:'20:00',opt:1}]}}},
'co-kk':{label:'Royal town and fireflies',head:'Expressway to Taiping',img:'ubudiah',why:'Golden mosque, river laksa and a firefly boat on the darkest night of the month. No mud, no tide, no booking.',catch:'As much driving as the coast, on the expressway with the holiday traffic.',
 days:{'02-07':{title:'Golden mosque, then fireflies',img:'ubudiah',base:'taiping',start:'07:30',items:[
  {p:'rnr-tapah',m:20},
  {p:'ubudiah-mosque',m:40,by:'12:45'},
  {p:'kk-laksa-river',m:50},
  {p:'ansari-cendol',m:25},
  {p:'@base',m:120},
  {p:'port-weld-sign',m:20},
  {p:'kuala-sepetang-seafood',m:75},
  {p:'sepetang-fireflies',at:'19:45',m:60}]}}},

'a-ferry':{label:'Ferry, 3 nights',head:'Langkawi by ferry',img:'skybridge',why:'Three nights on the island for RM360 in ferry tickets.',catch:'Boats follow the tide, and February times come out in January. The way back takes all of Thursday.',
 days:{
 '02-08':{title:'Rain trees, then the island ferry',say:'Aim for the 1.30pm boat.',img:'ferry-lgk',base:'langkawi',start:'07:15',items:[
  {p:'taiping-lake-gardens',m:25,note:'Sunrise at 7.33am under century-old rain trees.'},
  {p:'sri-annapoorana',m:35,note:'Buy lunch to take along. Eateries at the jetty will likely be shut.'},
  {p:'rnr-gurun',m:15,note:'Fill the tank.'},
  {p:'lgk-kperlis-jetty',m:60,by:'12:30',at:'12:30',name:'Packed lunch and check-in, Kuala Perlis',note:'Take every bag on the boat and leave the car empty. Projected later boats: 3.00 and 4.30pm.'},
  {p:'lgk-kuah-jetty',m:40,name:'Collect the island car, Kuah'},
  {p:'lgk-eagle-square',m:20},
  {p:'@base',m:75},
  {p:'lgk-cenang',at:'18:20',m:70,name:'Sunset on Pantai Cenang',s:'Sunset'},
  {p:'lgk-orkid-ria',m:75}]},
 '02-09':lgk9,'02-10':lgk10,
 '02-11':{title:'Ferry back, end in hot springs',say:'A travel day with a reward: hot pools under limestone cliffs.',img:'tambun',base:'tambun',start:'09:00',items:[
  {p:'lgk-cenang',m:85,name:'Brunch and a last walk on the beach'},
  {p:'lgk-kuah-jetty',at:'11:00',m:90,by:'11:20',name:'Return the car, check in for the ferry',note:'Aim for the 12.30pm boat. The projected 2pm one gets you to the hotel after 8pm.'},
  {p:'lgk-kperlis-jetty',m:20,name:'Back to your car'},
  {p:'aman-central',m:45},
  {p:'rnr-gunung-semanggol',m:10},
  {p:'@base',m:80,name:'Check in, dinner at the hotel',s:'Dinner'},
  {...hot,at:'20:45',m:70,opt:1,name:'Hot springs under the cliffs',note:'Free if you sleep at Sunway Lost World Hotel. Open to 11pm.'}]}}},
'a-fly':{label:'Fly, 3 nights',head:'Langkawi by air',img:'cenang',why:'A 35-minute hop from Penang gives you an extra half-day on the island and a full evening in the hot springs.',catch:'About RM2,450 for four plus bags, against RM360 by ferry. Thursday’s flight time is unchecked.',
 days:{'02-08':fly8,'02-09':lgk9,'02-10':lgk10,
 '02-11':{title:'Fly back, soak by sunset',say:'On the road from Penang by noon.',img:'tambun',base:'tambun',start:'08:40',items:[
  {p:'lgk-airport',m:90,name:'Return the car, morning flight',note:'10.40am runs on Friday. Thursday’s times were not checked.'},
  {p:'pen-airport',m:30,name:'Land, pick up your car',note:'Airport parking price not found.'},
  {p:'design-village',m:75},
  {p:'@base',m:165},hot]}}},
'a-four':{label:'Fly, 4 nights',group:'four',head:'Four nights on Langkawi',img:'tanjung-rhu',why:'A spare day for the north coast, or for the cable car if Tuesday is windy.',catch:'Needs four flights home from Penang, not priced yet. Changes 12 to 14 Feb too.',
 days:{'02-08':fly8,'02-09':lgk9,'02-10':lgk10,'02-11':E11}},

'b-cam':{label:'Penang and Cameron',head:'Far-side Penang, then tea hills',img:'kek-lok-si',why:'Beach and temple lights first, then cool air midweek, when the hill roads are quietest.',catch:'Only two nights in Penang, and the Mossy Forest is likely still shut.',
 patch:{'02-12':{only:['so-muar','so-mlk'],title:'Tea hills to the coast in three hops',say:'The longest drive of this plan.',start:'07:15',drop:['rnr-tapah','rnr-dengkil','muar-glutton-street','dataran-pahlawan'],add:[{p:'pun-chun-bidor',m:35,name:'Duck noodle breakfast, Bidor',s:'Breakfast'},{p:'rnr-dengkil',m:45,name:'Lunch at Dengkil rest stop',s:'Lunch',note:'Pack something too: fewer Malay stalls serve by day.'}]}},
 days:{'02-08':pg8,'02-09':pg9,'02-10':cam10,'02-11':cam11}},
'b-three':{label:'3 nights Penang',head:'Three nights in far-side Penang',img:'pantai-kerachut',why:'One more beach day, and the Snake Temple flames on their one night of the year. No hill roads.',catch:'No tea hills, and warm evenings all week.',
 days:{'02-08':pg8,'02-09':pg9,'02-10':pgB10,
 '02-11':{title:'Cave temple and hot springs',img:'tambun',base:'tambun',start:'09:00',items:[
  {p:'snake-temple-birthday',m:35,fest:1},
  {p:'design-village',m:60,name:'Early lunch at Design Village',at:'11:00'},
  {p:'kek-lok-tong',m:55},
  {p:'@base',m:90},hot]}}},
'b-fin':{label:'Finish in Penang',group:'fin',head:'Tea hills first',img:'cameron-tea',why:'You end on Penang’s biggest night of the new year, then fly home.',catch:'RM1,032 to drop the car in Penang plus four flights. Cameron is busier early in the week. Changes 12 to 14 Feb too.',
 days:{
 '02-08':{title:'From rain trees to tea hills',img:'taiping-lake',base:'cameron',start:'07:20',items:[
  {p:'taiping-lake-gardens',m:60},{p:'sri-annapoorana',m:45},{p:'simpang-pulai',m:45,name:'Early lunch and fuel, Simpang Pulai'},{p:'cameron-valley-tea-house',m:60,name:'Tea above the terraces'},{p:'@base',m:180},{p:'mayflower-steamboat',at:'18:00',m:80}]},
 '02-09':{title:'BOH at opening time',say:'Tuesday is the first day BOH reopens after its Monday rest.',img:'boh',base:'cameron',start:'08:00',items:[
  {p:'boh-sungei-palas',at:'08:30',m:80},{p:'coral-hill',m:120,name:'You two hike, parents pick strawberries',note:'Coral Hill needs a guide and dry weather. Big Red Strawberry Farm is 5 minutes away.'},{p:'@base',m:90,name:'Lunch and a rest in Tanah Rata',s:'Lunch'},{p:'lakehouse-tea',at:'14:30',m:90},{p:'cameron-centrum-market',at:'16:45',m:60,opt:1},{p:'tanah-rata-dinner',at:'18:15',m:75}]},
 '02-10':{title:'Down to the sea, midnight flames',img:'batu-ferringhi',base:'penang',fest:1,start:'07:30',items:[
  {p:'simpang-pulai',m:40,name:'Breakfast, Simpang Pulai'},{p:'design-village',m:60},{p:'@base',m:190},{p:'batu-ferringhi-beach',at:'17:45',m:75},{p:'penang-dinner',m:75},{p:'@base',m:60,name:'Parents turn in'},{p:'snake-temple-flames',at:'23:15',m:50,fest:1,opt:1,name:'You two: Snake Temple flames'}],
  expect:[['The ritual','One night a year, three bursts of flame tell the year’s fortune.'],['Timing','2026: 11.55pm, so bed at about 1am.']]},
 '02-11':pg9}},

'so-muar':{label:'Muar, 2 nights',head:'Muar and home',img:'muar-mosque',why:'You cross KL early on Friday, before the big return. Then two calm nights and one check-in.',catch:'A 6.30am start on Friday, 7.15am from Cameron.',
 days:{'02-12':south12,'02-13':muar13,'02-14':back14}},
'so-kkb':{label:'KKB, then Muar',head:'Kuala Kubu Bharu, Muar and home',img:'kkb-street',why:'A small town below the hills, with paragliding and a dam lake. It splits the longest drive, so Friday starts at 8am instead of 6.30am.',catch:'A 6.30am start on Saturday to beat the KL jam, and one more hotel move. Chiling waterfall is shut on Fridays.',
 days:{'02-12':kkb12,'02-13':kkb13,'02-14':back14}},
'so-mlk':{label:'Malacca and Muar',head:'Malacca, Muar and home',img:'melaka-river',why:'Jonker’s night market runs Friday to Sunday, and Muar is an hour away next day.',catch:'You know Malacca, and it means one more hotel move.',
 days:{'02-12':{title:'Past KL before the jam, night market in Malacca',say:'Leave in the dark. By lunch the long driving is over.',img:'melaka-river',base:'melaka',fest:1,start:'06:30',items:[
  {p:'rnr-tapah',m:15,note:'Toilets and coffee. Ask the hotel for boxed breakfasts.'},
  {p:'rnr-dengkil',m:35,name:'Second breakfast at Dengkil',s:'Breakfast',note:'By now you are south of KL.'},
  {p:'dataran-pahlawan',m:75,name:'Lunch at Dataran Pahlawan',note:'Large mall by the heritage zone.'},
  {p:'melaka-klebang',m:90,by:'17:15',name:'Coconut shakes and a submarine at Klebang'},
  {p:'@base',m:150},
  {p:'jonker-walk-cny',at:'19:00',m:150,fest:1,name:'Jonker night market',s:'Jonker night market|Jonker',note:'Fri to Sun evenings, with New Year stages.'}],
  expect:[['Everyone’s birthday','Day 7 counts as everybody’s birthday. Toss yee sang and eat noodles.'],['Jonker','Stalls, songs on stage and lanterns overhead.']]},
 '02-13':{title:'Down the coast to Muar',say:'Everyone else drives to KL. You go the other way.',img:'muar-river',base:'muar',start:'09:30',items:[
  {p:'cheng-hoon-teng',m:45},{p:'melaka-straits-mosque',m:30},{p:'melaka-st-pauls',m:45},{p:'melaka-river-cruise',m:45},{p:'melaka-portuguese',m:70,at:'13:00',name:'Seafood lunch, Portuguese Settlement'},{p:'muar-sai-kee-434',m:25,by:'16:30'},{p:'@base',m:25},{p:'muar-river-cruise',m:40,by:'17:00',note:'The 5pm boat is about the last, and Ramadan may cut it. Ask your hotel.'},{p:'muar-bazaar',m:40},{p:'muar-dinner',at:'18:00',m:60,name:'Early dinner in the old town',note:'Hokkien families close early tonight to pray.'},{p:'muar-tanjung-emas',at:'19:05',m:50},{p:'muar-uptown',m:80,opt:1},{p:'@base',m:45,name:'Parents turn in',s:'Hotel'},{p:'muar-nan-hai',at:'22:45',m:45,opt:1}]},
 '02-14':back14}},
'so-four':{label:'Penang finale',group:'four',head:'Penang’s biggest night, then fly home',img:'chew-jetty',why:'No long drive south in the worst traffic. You end with the Jade Emperor’s night on the jetty.',catch:'RM1,032 to drop the car in Penang, plus the flights. Ask about dropping it on 8 Feb: six fewer rental days could cover the fee.',
 days:{'02-12':{title:'Fly to Penang, beach afternoon',img:'batu-ferringhi',base:'penang',fest:1,start:'08:40',items:[
  {p:'lgk-airport',m:95,name:'Return the car, 10.40am flight',note:'RM288 each on 21 Dec, bags extra.'},{p:'pen-airport',m:30,name:'Land, pick up your car'},{p:'penang-lunch',m:75},{p:'@base',m:180},{p:'batu-ferringhi-beach',at:'17:45',m:75},{p:'penang-dinner',m:75,fest:1}],
  expect:[['Everyone’s birthday','Day 7 counts as everybody’s birthday. Toss yee sang and eat noodles.'],['The toss','All stand, throw the salad high and shout wishes. Higher is luckier.']]},
 '02-13':pen13,'02-14':pen14}},
'so-fin':{label:'Penang finale',group:'fin',head:'Jade Emperor’s night, then fly home',img:'chew-jetty',why:'About 40,000 people came to the jetty prayers in 2026. Few visitors plan for it.',catch:'Evening flights on 14 Feb were not priced or checked.',
 days:{
 '02-12':{title:'Turtle Beach and a fishing-village sunset',img:'pantai-kerachut',base:'penang',start:'08:15',items:[
  {p:'pantai-kerachut',m:150},{p:'@base',m:330,name:'Lunch and pool',s:'Lunch and pool|Pool'},{p:'balik-pulau-paddy',at:'17:00',m:35},{p:'gertak-sanggul',at:'18:45',m:45},{p:'hai-boey-seafood',m:75}]},
 '02-13':pen13,'02-14':pen14}}},

/* Fixed or special legs. mode: train, ferry, fly. cny = minutes to expect on that date. */
legs:{
 /* early starts that beat the day's jam, and roads the router underrates */
 'jb|yong-peng-breakfast':{cny:{'02-05':90},r:{'02-05':3}},
 'yong-peng-breakfast|rnr-ayer-keroh':{cny:{'02-05':115}},'rnr-ayer-keroh|rnr-seremban':{cny:{'02-05':75}},
 'kl|dong-zen-temple':{cny:{'02-06':75},r:{'02-06':3}},'dong-zen-temple|kl':{cny:{'02-06':75},r:{'02-06':3}},'rnr-seremban|mid-valley-lion-dance':{cny:{'02-05':75}},
 'sekinchan-lunch|teluk-intan-tower':{cny:{'02-07':80}},'teluk-intan-tower|taiping':{cny:{'02-07':130}},
 'tambun|pun-chun-bidor':{r:{'02-12':3}},'pun-chun-bidor|kkb-paragliding':{r:{'02-12':3}},'kkb|rnr-dengkil':{r:{'02-13':3}},
 'tambun|rnr-tapah':{cny:{'02-12':50},r:{'02-12':2}},'rnr-tapah|rnr-dengkil':{cny:{'02-12':150},r:{'02-12':3}},'rnr-dengkil|muar-glutton-street':{cny:{'02-12':145}},'rnr-dengkil|dataran-pahlawan':{cny:{'02-12':110}},
 'cameron|pun-chun-bidor':{cny:{'02-12':80},r:{'02-12':2}},'pun-chun-bidor|rnr-dengkil':{cny:{'02-12':155}},
 'woodlands|jb-sentral':{mode:'train',n:5,name:'Shuttle Tebrau, 8.00pm'},
 'jb-sentral|woodlands':{mode:'train',n:5,name:'Shuttle Tebrau, 2.00pm'},
 'lgk-kperlis-jetty|lgk-kuah-jetty':{mode:'ferry',n:75,via:[[6.36,100.05],[6.27,99.9]]},
 'lgk-kuah-jetty|lgk-kperlis-jetty':{mode:'ferry',n:75,via:[[6.27,99.9],[6.36,100.05]]},
 'pen-airport|lgk-airport':{mode:'fly',n:35},'lgk-airport|pen-airport':{mode:'fly',n:35},
 'pen-airport|sg':{mode:'fly',n:90},
 'sg|jb':{n:40,cny:{'02-04':135},r:{'02-04':5},name:'Causeway by licensed taxi'}},
budget:{
 A:[{item:'Hotels, 10 nights',hotel:1,basis:'Your picks on the Stays page'},
  {item:'Car, cover and drivers',lo:4000,hi:4960,basis:'Innova Crysta to Serena with zero excess'},
  {item:'Food',lo:2200,hi:4000,basis:'RM55–100 each a day'},
  {item:'Reunion dinner',lo:680,hi:1200,basis:'Set for four to hotel buffet'},
  {item:'Tickets and boats',lo:1100,hi:3320,basis:'Sky Mirror, SkyCab, Kilim, sunset cruise. High end adds KKB paragliding for four'},
  {item:'Ferry and island car',lo:1000,hi:1250,basis:'4 returns, jetty parking, 3 days’ hire'},
  {item:'Petrol and tolls',lo:735,hi:860,basis:'About 2,200 km, RON95 at RM3.37'},
  {item:'Room tax, insurance, data',lo:520,hi:1040,basis:'RM10 a room a night, 4 adults'}],
 B:[{item:'Hotels, 10 nights',hotel:1,basis:'Your picks on the Stays page'},
  {item:'Car, cover and drivers',lo:4000,hi:4960,basis:'Innova Crysta to Serena with zero excess'},
  {item:'Food',lo:2200,hi:4000,basis:'RM55–100 each a day'},
  {item:'Reunion dinner',lo:680,hi:1200,basis:'Set for four to hotel buffet'},
  {item:'Tickets and boats',lo:900,hi:2820,basis:'Sky Mirror, Entopia, guide, afternoon tea. High end adds KKB paragliding for four'},
  {item:'Petrol and tolls',lo:715,hi:835,basis:'About 2,200 km, RON95 at RM3.37'},
  {item:'Room tax, insurance, data',lo:520,hi:1040,basis:'RM10 a room a night, 4 adults'}]}
});
}
