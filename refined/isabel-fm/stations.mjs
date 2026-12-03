// Demo music is procedural and original. It is not Spotify audio or an artist recording.
export const DEMO_STATIONS=[
 {id:'pink-hour',name:'pink hour',description:'warm keys & a little disco pulse',bpm:108,wave:'triangle',color:'#f66a9f',tracks:[{name:'bubblegum after dark',root:261.63,steps:[0,7,12,10,3,7,15,12],duration:48000},{name:'rose-tinted',root:293.66,steps:[0,4,7,11,7,4,12,9],duration:48000},{name:'golden little thing',root:349.23,steps:[0,7,9,12,4,7,11,7],duration:48000}]},
 {id:'blue-hour',name:'blue hour',description:'slow chords & dreamy little echoes',bpm:74,wave:'sine',color:'#c39bdf',tracks:[{name:'blue velvet sky',root:220,steps:[0,7,10,3,12,7,5,3],duration:48000},{name:'window seat',root:196,steps:[0,3,7,10,5,7,12,10],duration:48000},{name:'a softer ending',root:246.94,steps:[0,7,3,10,12,10,7,5],duration:48000}]},
 {id:'amp-glow',name:'amp glow',description:'bright riffs & a steady backbeat',bpm:124,wave:'sawtooth',color:'#f19b78',tracks:[{name:'chrome daydream',root:164.81,steps:[0,0,7,10,12,7,5,3],duration:48000},{name:'little electric heart',root:146.83,steps:[0,7,12,10,7,5,3,7],duration:48000},{name:'last song, lights on',root:196,steps:[0,3,5,7,10,7,5,3],duration:48000}]}
];
export const DEFAULT_STATIONS=[
 {id:'37i9dQZF1DWTJ7xPn4vNaz',name:'’70s mix',playlistName:'All Out 70s',description:'a playlist of the decade’s big songs'},
 {id:'37i9dQZF1DZ06evNZVVBPG',name:'Lana Del Rey',playlistName:'This Is Lana Del Rey',description:'Spotify’s artist playlist · not generated radio'},
 {id:'37i9dQZF1DWXRqgorJj26U',name:'classic rock',playlistName:'Rock Classics',description:'guitars turned all the way up'}
].map(p=>({...p,uri:'spotify:playlist:'+p.id,url:'https://open.spotify.com/playlist/'+p.id}));
export function playlistId(value){
 if(typeof value!=='string')return null;let id;
 if(value.startsWith('spotify:playlist:'))id=value.split(':')[2];
 else{try{const u=new URL(value);if(u.protocol!=='https:'||u.hostname!=='open.spotify.com')return null;id=u.pathname.match(/(?:^|\/)playlist\/([A-Za-z0-9]{22})(?:\/|$)/)?.[1]}catch{return null}}
 return /^[A-Za-z0-9]{22}$/.test(id||'')?id:null;
}
export function capability(state,key){return !state?.actions?.disallows?.[key]&&!state?.actions?.[key]}
export function formatTime(ms){const sec=Math.max(0,Math.floor((Number(ms)||0)/1000));return Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0')}
export function mergedStations(curated=[],custom=[]){const seen=new Set();return [...curated,...custom].flatMap(p=>{if(!p||typeof p!=='object')return[];const id=playlistId(p.uri||p.url);if(!id||seen.has(id))return[];seen.add(id);return[{...p,id,uri:'spotify:playlist:'+id,url:'https://open.spotify.com/playlist/'+id,name:String(p.name||p.playlistName||'playlist station'),playlistName:String(p.playlistName||p.name||'Playlist station')}];})}
