/* Data layer: replace the methods of DB with fetch()/Firebase calls to add a shared backend */
/* ---- Data layer: swap these methods for REST/Firebase calls later ---- */
const DB={key:'careconnect_v1',
 seed:()=>({user:null,pts:40,vol:false,notif:[{t:'Welcome to CareConnect 🎉',r:0}],notifOn:true,
 requests:[
 {id:1,title:'Rice & groceries for family of 5',cat:'Food',loc:'Gandhipuram',urg:'High',desc:'Daily-wage family needs groceries for two weeks.',by:'Meena S.',status:'Open'},
 {id:2,title:'Winter clothes for children',cat:'Clothes',loc:'Peelamedu',urg:'Medium',desc:'Three kids aged 4–10 need warm clothes and sweaters.',by:'Arjun K.',status:'Open'},
 {id:3,title:'Class 10 maths & science books',cat:'Books',loc:'RS Puram',urg:'Low',desc:'Government school student needs NCERT books.',by:'Divya R.',status:'Open'},
 {id:4,title:'Diabetes medicines for elderly',cat:'Medicines',loc:'Saibaba Colony',urg:'High',desc:'Monthly insulin & tablets for a senior citizen. Prescription available.',by:'Kumar P.',status:'In Progress'},
 {id:5,title:'Stationery kit for 10 students',cat:'Education',loc:'Singanallur',urg:'Medium',desc:'Notebooks, pens and geometry boxes for an evening class.',by:'Lakshmi N.',status:'Open'},
 {id:6,title:'Hot meals for night shelter',cat:'Food',loc:'Gandhipuram',urg:'Medium',desc:'Dinner for 25 people this weekend.',by:'Shelter Care',status:'Completed'}],
 resources:[
 {id:1,name:'Rice & dal packs',cat:'Food',qty:12,loc:'Gandhipuram',desc:'Sealed 5kg grocery packs ready for pickup.',by:'Rahul M.'},
 {id:2,name:'Sweaters (kids)',cat:'Clothes',qty:8,loc:'RS Puram',desc:'Clean, gently used, sizes 4–12.',by:'Anita V.'},
 {id:3,name:'Class 9–10 textbook set',cat:'Books',qty:3,loc:'RS Puram',desc:'Complete NCERT set in great condition.',by:'Suresh B.'},
 {id:4,name:'Notebook & pen bundle',cat:'Education',qty:20,loc:'Singanallur',desc:'Fresh stationery bundles.',by:'Fatima Z.'},
 {id:5,name:'Basic first-aid medicines',cat:'Medicines',qty:5,loc:'Peelamedu',desc:'Unopened, in-date OTC supplies.',by:'Dr. Nisha'}],
 volunteers:[
 {n:'Aarav Menon',sk:['Delivery','Logistics'],av:'Weekends',loc:'RS Puram',h:48},{n:'Sneha Iyer',sk:['Teaching','Books'],av:'Evenings',loc:'Peelamedu',h:72},
 {n:'Imran Khan',sk:['Food drives','Driving'],av:'Daily',loc:'Gandhipuram',h:95},{n:'Kavya Nair',sk:['Medical aid','Counselling'],av:'Weekdays',loc:'Saibaba Colony',h:36},
 {n:'Vikram Rao',sk:['Clothing','Sorting'],av:'Weekends',loc:'Singanallur',h:29},{n:'Pooja Das',sk:['Fundraising','Design'],av:'Evenings',loc:'Gandhipuram',h:54}],
 deals:[],reviews:[],badges:[],redeemed:[]}),
 load(){try{return JSON.parse(localStorage.getItem(this.key))||this.seed()}catch(e){return this.seed()}},
 save(){try{localStorage.setItem(this.key,JSON.stringify(S))}catch(e){}},
 reset(){try{localStorage.removeItem(this.key)}catch(e){}}};
