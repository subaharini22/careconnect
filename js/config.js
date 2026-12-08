/* Shared constants & helpers */
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const CATS={Food:'🍲',Clothes:'👕',Books:'📚',Medicines:'💊',Education:'✏️'};
const AREAS=['RS Puram','Gandhipuram','Peelamedu','Saibaba Colony','Singanallur'];
const COL=['#0FA895','#103B40','#f5a524','#6366f1','#e5484d','#0ea5e9'];
const ICO={Overview:'M3 12l9-9 9 9M5 10v10h5v-6h4v6h5V10',Requests:'M12 21s-7-4.5-7-10a4 4 0 017-2.6A4 4 0 0119 11c0 5.5-7 10-7 10z','Offer':'M20 12v9H4v-9M2 7h20v5H2zM12 21V7','Matches':'M13 2L4 14h7l-1 8 9-12h-7z','Volunteers':'M17 21v-2a4 4 0 00-4-4H7a4 4 0 00-4 4v2M10 11a4 4 0 100-8 4 4 0 000 8M21 21v-2a4 4 0 00-3-3.9','Impact':'M3 3v18h18M7 14l4-4 3 3 5-6',Settings:'M12 15a3 3 0 100-6 3 3 0 000 6M19 12a7 7 0 00-.1-1.2l2-1.5-2-3.4-2.4 1a7 7 0 00-2-1.2L14 3h-4l-.4 2.7a7 7 0 00-2 1.2l-2.4-1-2 3.4 2 1.5a7 7 0 000 2.4l-2 1.5 2 3.4 2.4-1a7 7 0 002 1.2L10 21h4l.4-2.7a7 7 0 002-1.2l2.4 1 2-3.4-2-1.5c.1-.4.2-.8.2-1.2z'};
const PAGES=[['overview','Overview','Overview'],['requests','Help Requests','Requests'],['offers','Offer Resources','Offer'],['matches','Smart Matches','Matches'],['volunteers','Volunteer Network','Volunteers'],['impact','Community Impact','Impact'],['settings','Settings','Settings']];


