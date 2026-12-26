import campus from '@/assets/campus.asset.json';
import research from '@/assets/research.asset.json';
import students from '@/assets/students.asset.json';
export const images = { campus: campus.url, research: research.url, students: students.url };
export const categories = [
  {name:'University News',slug:'university-news',topics:['General news','University developments','Achievements']},
  {name:'Education',slug:'education',topics:['Academic updates','Examinations','Programs']},
  {name:'Research',slug:'research',topics:['Research publications','Innovations','Projects']},
  {name:'Campus Life',slug:'campus-life',topics:['Student activities','Clubs','Student experiences']},
  {name:'Events',slug:'events',topics:['Conferences','Workshops','Celebrations']},
  {name:'Sports',slug:'sports',topics:['Competitions','Sports news','Achievements']},
  {name:'Announcements',slug:'announcements',topics:['Official notices','Deadlines','Opportunities']},
];
export type Article = {slug:string; title:string; category:string; topic:string; summary:string; author:string; department:string; date:string; type:string; image:string; minutes:number};
export const articles: Article[] = [
  {slug:'a-new-chapter',title:'A new chapter in learning, discovery, and community',category:'University News',topic:'University developments',summary:'Looking ahead to a connected campus, where bold ideas and shared ambition shape the future of higher education.',author:'Editorial Team',department:'University Communications',date:'2026-12-25',type:'News',image:images.campus,minutes:5},
  {slug:'sustainable-agriculture',title:'Growing ideas: research for a more sustainable tomorrow',category:'Research',topic:'Projects',summary:'Discover how collaborative agricultural research can bring practical solutions from the laboratory to the field.',author:'Hana Bekele',department:'Agriculture',date:'2026-12-24',type:'Feature',image:images.research,minutes:4},
  {slug:'student-connections',title:'Finding your community, one conversation at a time',category:'Campus Life',topic:'Student experiences',summary:'Student clubs, shared spaces, and everyday connections make campus feel like home.',author:'Abel Tesfaye',department:'Student Affairs',date:'2026-12-23',type:'Feature',image:images.students,minutes:3},
  {slug:'academic-calendar',title:'Your guide to the upcoming academic semester',category:'Education',topic:'Academic updates',summary:'A practical introduction to semester planning, academic resources, and getting ready for a fresh start.',author:'Editorial Team',department:'Academic Affairs',date:'2026-12-22',type:'News',image:images.students,minutes:4},
  {slug:'research-forum',title:'Bringing bright minds together at the research forum',category:'Events',topic:'Conferences',summary:'An example conference story exploring collaboration across disciplines and the exchange of new ideas.',author:'Hana Bekele',department:'Agriculture',date:'2026-12-21',type:'Event',image:images.research,minutes:3},
  {slug:'sports-community',title:'Team spirit takes center stage on campus',category:'Sports',topic:'Competitions',summary:'Celebrating participation, healthy competition, and the friendships built through university sport.',author:'Abel Tesfaye',department:'Student Affairs',date:'2026-12-20',type:'News',image:images.campus,minutes:3},
  {slug:'registration-notice',title:'Semester registration: what students need to know',category:'Announcements',topic:'Deadlines',summary:'Sample notice: review the registration checklist and confirm actual dates with the registrar before taking action.',author:'Editorial Team',department:'Academic Affairs',date:'2026-12-25',type:'Notice',image:images.campus,minutes:2},
  {slug:'scholarship-opportunities',title:'Exploring scholarship and student support opportunities',category:'Announcements',topic:'Opportunities',summary:'Sample opportunity notice explaining how to look for verified funding and support information.',author:'Editorial Team',department:'Student Affairs',date:'2026-12-24',type:'Notice',image:images.students,minutes:2},
  {slug:'library-notice',title:'Library services and study spaces: a student guide',category:'Announcements',topic:'Official notices',summary:'A sample guide to finding learning resources. Verify actual library hours with the university.',author:'Editorial Team',department:'Academic Affairs',date:'2026-12-23',type:'Notice',image:images.campus,minutes:2},
  {slug:'innovation-lab',title:'Small ideas, big possibilities: inside student innovation',category:'Research',topic:'Innovations',summary:'Exploring how student-led projects can connect information science with real community needs.',author:'Hana Bekele',department:'Computing and Informatics',date:'2026-12-18',type:'Feature',image:images.research,minutes:5},
  {slug:'student-clubs',title:'Make room for curiosity: discovering campus clubs',category:'Campus Life',topic:'Clubs',summary:'From debate to technology, clubs offer a place to learn something new and meet people who share your interests.',author:'Abel Tesfaye',department:'Student Affairs',date:'2026-12-17',type:'Feature',image:images.students,minutes:3},
  {slug:'information-workshop',title:'A hands-on introduction to information architecture',category:'Events',topic:'Workshops',summary:'An example workshop introducing clear labels, useful categories, and user-centered navigation.',author:'Editorial Team',department:'Computing and Informatics',date:'2026-12-16',type:'Event',image:images.students,minutes:4},
];
export type Filters = {q?:string|undefined;category?:string|undefined;date?:string|undefined;author?:string|undefined;department?:string|undefined;type?:string|undefined;topic?:string|undefined};
export function filterArticles(filters:Filters) {
 return articles.filter(a => (!filters.q || `${a.title} ${a.summary} ${a.category} ${a.topic}`.toLowerCase().includes(filters.q.trim().toLowerCase())) && (!filters.category || a.category===filters.category) && (!filters.author || a.author===filters.author) && (!filters.department || a.department===filters.department) && (!filters.type || a.type===filters.type) && (!filters.topic || a.topic===filters.topic) && (!filters.date || a.date>=filters.date)).sort((a,b)=>b.date.localeCompare(a.date));
}
export function dateLabel(date:string) { return new Date(date+'T12:00:00Z').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'}); }
export function pageHead(title:string,description:string) {return {meta:[{title:`${title} | Haramaya University Digital Newspaper`},{name:'description',content:description},{property:'og:title',content:title},{property:'og:description',content:description},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]};}
