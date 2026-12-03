import{DEMO_STATIONS,DEFAULT_STATIONS,playlistId,mergedStations,capability,formatTime}from'./stations.mjs?v=stereo-1';
import{DemoAudio}from'./audio.mjs?v=stereo-1';
import{SpotifyRemote,storage}from'./spotify.mjs?v=spotify-connect-2';
import{CLIENT_ID,CURATED_STATIONS}from'./config.mjs?v=stereo-1';
const $=id=>document.getElementById(id),local=storage('localStorage'),audio=new DemoAudio();
const redirect=location.origin+location.pathname;
const remote=new SpotifyRemote({clientId:local.get('client',CLIENT_ID),redirect});
let custom=local.get('stations',[]);if(!Array.isArray(custom))custom=[];
let spotifyStations=mergedStations([...DEFAULT_STATIONS,...CURATED_STATIONS],custom);
let mode='demo',demoIndex=0,spotifyIndex=0,trackIndex=0,playing=false,position=0,stamp=performance.now(),duration=48000,volume=.35,muted=false,repeat=false,version=0,busy=false,remoteState=null,queue=[],pollTimer,volumeTimer,syncing=false,pollCount=0,stationDirty=false,seekDragging=false;
let hearts=local.get('hearts',{});if(!hearts||typeof hearts!=='object'||Array.isArray(hearts))hearts={};
const playSVG='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 5 12 7-12 7Z"/></svg>',pauseSVG='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14" fill="none" stroke-width="3"/></svg>';
const station=()=>mode==='demo'?DEMO_STATIONS[demoIndex]:spotifyStations[spotifyIndex];
const demoTrack=()=>DEMO_STATIONS[demoIndex].tracks[trackIndex];
const track=()=>mode==='demo'?demoTrack():remoteState?.item;
const pendingStation=()=>mode==='spotify'&&station()?.uri!==remoteState?.context?.uri;
const heartKey=()=>mode==='demo'?'demo:'+station().id+':'+trackIndex:track()?.uri;
const progress=()=>Math.max(0,Math.min(duration,position+(playing?performance.now()-stamp:0)));
function status(message,error=false){$('status').textContent=message;$('status').classList.toggle('error',error)}
function showError(e){status(e?.message||'Something did not respond. Please try again.',true);if(['SESSION','STATE','AUTH'].includes(e?.code)){$('authError').textContent=e.message}renderControls()}
function make(tag,text){const el=document.createElement(tag);if(text!==undefined)el.textContent=text;return el}
function artistLabel(item){return item?.artists?.map(a=>a.name).join(', ')||item?.show?.name||'Open Spotify and start a song.'}
function renderTracks(){
 const list=$('tracks');list.replaceChildren();
 $('tracklistTitle').textContent=mode==='demo'?'on this station':'up next on Spotify';
 $('tracklistNote').textContent=mode==='demo'?'three original synth sketches':remote.connected?'queue order from your active device':'connect to see your queue';
 const tracks=mode==='demo'?station().tracks:queue;
 if(!tracks.length){const li=make('li',mode==='demo'?'Original demo ready.':remote.connected?'Start Spotify on a device to see what’s up next.':'Choose a preset, then connect Spotify or open its playlist below.');li.className='tracklist-message';list.append(li);return}
 for(const[i,t]of tracks.slice(0,6).entries()){
  const li=make('li'),b=make('button');b.className='track-row'+(mode==='demo'&&i===trackIndex?' active':'');b.append(make('span',String(i+1).padStart(2,'0')),make('span',t.name),make('span',formatTime(t.duration||t.duration_ms)));if(mode==='demo'){b.onclick=()=>selectDemoTrack(i,true);b.setAttribute('aria-label','Play '+t.name)}else{b.disabled=true;b.title='Upcoming songs are listed in Spotify queue order'}li.append(b);list.append(li);
 }
}
function renderTuner(){
 const stations=mode==='demo'?DEMO_STATIONS:spotifyStations,index=mode==='demo'?demoIndex:spotifyIndex,s=station();
 $('stationName').textContent=s?.name||'your playlists';$('stationDescription').textContent=s?.description||'Choose a station.';
 $('stationPosition').textContent=String(index+1).padStart(2,'0')+' / '+String(stations.length).padStart(2,'0');
 $('tuner').max=Math.max(0,stations.length-1);$('tuner').value=index;$('tuner').disabled=stations.length<2;$('tuner').setAttribute('aria-valuetext',s?.name||'');
 $('tunerPointer').style.left=(stations.length>1?index/(stations.length-1)*100:0)+'%';
 const ticks=$('tunerTicks');ticks.replaceChildren();for(let i=0;i<Math.min(7,stations.length);i++)ticks.append(make('span',String(Math.round(i*Math.max(1,stations.length-1)/Math.max(1,Math.min(6,stations.length-1)))+1).padStart(2,'0')));
 const presets=$('presets');presets.replaceChildren();
 for(const[i,p]of stations.entries()){const b=make('button');b.className='preset';b.append(make('b',String(i+1).padStart(2,'0')),make('span',p.name));b.setAttribute('aria-pressed',String(i===index));b.title=p.playlistName||p.description;b.onclick=()=>tune(i);presets.append(b)}
 $('tunerHint').textContent=mode==='demo'?'Original demos, not recordings from Spotify. Tune, then press play.':remote.connected?'Playlists are stations. Tune one, then press play.':'Choose a station. Connect to control it, or open its playlist in Spotify.';
}
function renderControls(){
 const active=!!remoteState?.device,canPlay=!playing||(mode==='spotify'&&pendingStation());
 $('play').innerHTML=canPlay?playSVG:pauseSVG;$('play').setAttribute('aria-label',busy?'Please wait':canPlay?(pendingStation()?'Play selected station':'Play'):'Pause');$('play').disabled=busy;
 $('previous').disabled=mode==='spotify'&&(!active||!capability(remoteState,'skipping_prev'));
 $('next').disabled=mode==='spotify'&&(!active||!capability(remoteState,'skipping_next'));
 if(mode==='spotify'&&active&&!pendingStation())$('play').disabled=busy||!capability(remoteState,playing?'pausing':'resuming');
 $('seek').disabled=mode==='spotify'&&(!active||!duration||!capability(remoteState,'seeking'));
 $('volume').disabled=mode==='spotify'&&(!active||remoteState.device?.supports_volume!==true);
 $('mute').disabled=$('volume').disabled;$('volume').title=$('volume').disabled?'Volume control is unavailable for this Spotify device. Adjust it in Spotify.':'Playback volume';
 $('repeat').disabled=mode==='spotify'&&(!active||!capability(remoteState,'toggling_repeat_track'));
 $('repeat').setAttribute('aria-pressed',String(repeat));$('mute').setAttribute('aria-pressed',String(muted));$('mute').textContent=muted?'unmute':'mute';
 const saved=!!hearts[heartKey()];$('bookmark').disabled=!heartKey();$('bookmark').setAttribute('aria-pressed',String(saved));$('bookmark').textContent=saved?'♥':'♡';
 $('volume').value=Math.round(volume*100);$('volumeValue').textContent=muted?'MUTE':String(Math.round(volume*100));
 $('seek').max=duration||1;$('duration').textContent=duration?formatTime(duration):'—';
 document.body.classList.toggle('is-playing',playing);document.body.classList.toggle('is-busy',busy);
 $('playState').textContent=busy?'PLEASE WAIT':mode==='spotify'&&!remote.connected?'NOT CONNECTED':playing?'PLAYING':'PAUSED';
 $('connection').textContent=remote.connected?'Spotify settings':'connect Spotify';
}
function render(){
 document.body.classList.toggle('is-demo',mode==='demo');document.body.classList.toggle('is-spotify',mode==='spotify');
 $('demoMode').setAttribute('aria-pressed',String(mode==='demo'));$('spotifyMode').setAttribute('aria-pressed',String(mode==='spotify'));
 $('modeLabel').textContent=mode==='demo'?'DEMO / STEREO':'SPOTIFY / REMOTE';
 $('sourceCaption').textContent=mode==='demo'?'original synth sketches · no login needed':remote.connected?'connected to your Spotify device':'your playlists · Spotify connection optional';
 const t=track();$('trackTitle').textContent=t?.name||(remote.connected?'nothing playing yet':'choose a station');
 $('trackTitle').title=t?.name||'';
 $('artist').textContent=mode==='demo'?'isabel.fm · original synth sketch':remote.connected?artistLabel(t):'Connect Spotify, or open the playlist.';
 $('albumName').textContent=mode==='demo'?station().name:t?.album?.name||station()?.playlistName||'';
 $('trackNumber').textContent=mode==='demo'?'TRACK '+String(trackIndex+1).padStart(2,'0')+' / 03':'NOW PLAYING';
 $('discStation').textContent=mode==='demo'?String(demoIndex+1).padStart(2,'0'):'FM';
 document.documentElement.style.setProperty('--station-color',mode==='demo'?station().color:'#b18ba8');
 $('discCaption').textContent=mode==='demo'?'a tiny original demo, on repeat':'Spotify remote · disc stays still';
 $('disc').setAttribute('aria-label',mode==='demo'?'Decorative rotating demo disc':'Decorative stationary disc');
 const artwork=mode==='spotify'&&(t?.album?.images?.[0]?.url||t?.images?.[0]?.url);
 $('albumArtWrap').hidden=!artwork;if(artwork){$('albumArt').src=artwork;$('albumArt').alt=(t?.album?.name||t?.name||'Current Spotify item')+' artwork'}else $('albumArt').removeAttribute('src');
 $('meterLabel').textContent=mode==='demo'?'DEMO AUDIO LEVEL':'SPOTIFY REMOTE';$('meterNote').textContent=mode==='demo'?'Responds to the demo sound you hear.':'Audio level is unavailable in remote mode.';
 $('vu').setAttribute('aria-label',mode==='demo'?'Real audio level of the generated demo':'Inactive meter: Spotify audio is not analyzed');
 $('spotifyAttribution').hidden=mode!=='spotify';$('manageStations').hidden=mode!=='spotify';
 $('spotifyLink').href=t?.external_urls?.spotify||station()?.url||'https://open.spotify.com/';
 $('deviceName').textContent=mode==='spotify'&&remoteState?.device?'on '+remoteState.device.name:'';
 renderTuner();renderControls();renderTracks();
}
async function selectDemoTrack(i,start=false){
 version++;audio.pause();const v=version;busy=false;playing=false;trackIndex=(i+station().tracks.length)%station().tracks.length;duration=demoTrack().duration;position=0;stamp=performance.now();render();
 if(start){busy=true;renderControls();try{const ok=await audio.play(station(),demoTrack());if(v!==version||!ok)return;playing=true;stamp=performance.now();status('Demo playing · original synth audio.')}catch(e){showError(e)}finally{if(v===version){busy=false;renderControls()}}}else status('Station tuned. Press play when you’re ready.');
}
function tune(index){
 if(busy&&mode==='spotify')return;
 if(mode==='demo'){demoIndex=index;selectDemoTrack(0,false)}else{spotifyIndex=index;stationDirty=true;render();status('Selected '+station().name+'. Press play to tune your Spotify device.');}
}
function setMode(next){
 if(mode===next)return;version++;busy=false;clearTimeout(pollTimer);clearTimeout(volumeTimer);audio.pause();playing=false;position=0;stamp=performance.now();mode=next;
 if(mode==='demo'){duration=demoTrack().duration;repeat=false;audio.setVolume(volume,muted);render();status('Demo ready. Three stations, no Spotify account needed.');}
 else{remoteState=null;queue=[];duration=0;repeat=false;render();status(remote.connected?'Finding your Spotify device…':'Spotify stations ready. Connect to play, or open a playlist in Spotify.');if(remote.connected){sync();loadPlaylists();}}
}
async function loadPlaylists(){const v=version;try{const list=await remote.playlists();if(mode!=='spotify'||v!==version)return;spotifyStations=mergedStations([...DEFAULT_STATIONS,...CURATED_STATIONS,...list],custom);renderTuner()}catch{/* Curated stations and manual playlist links remain available if playlist listing is restricted. */}}
async function sync(){
 if(mode!=='spotify'||!remote.connected||syncing||document.hidden)return;syncing=true;const v=version;
 try{
  const data=await remote.api('me/player');if(mode!=='spotify'||v!==version)return;
  remoteState=data;playing=!!data?.is_playing;position=data?.progress_ms||0;stamp=performance.now();duration=data?.item?.duration_ms||0;repeat=data?.repeat_state==='track';
  if(typeof data?.device?.volume_percent==='number'){const incoming=data.device.volume_percent/100;muted=incoming===0;if(incoming>0)volume=incoming;}
  if(!stationDirty&&data?.context?.uri){const i=spotifyStations.findIndex(s=>s.uri===data.context.uri);if(i>=0)spotifyIndex=i;}
  if(pollCount++%3===0){try{const q=await remote.api('me/player/queue');if(v!==version||mode!=='spotify')return;queue=q?.queue||[]}catch{queue=[]}}
  render();status(data?.device?(playing?'Playing':'Paused')+' on '+data.device.name+'.':'Connected. Open Spotify and start a song on a device.');
 }catch(e){if(v===version&&mode==='spotify'){playing=false;render();showError(e)}}
 finally{syncing=false;if(mode==='spotify'&&remote.connected)scheduleSync(Math.max(8000,remote.blockedUntil-Date.now()+500))}
}
function scheduleSync(delay=8000){clearTimeout(pollTimer);if(!document.hidden&&mode==='spotify'&&remote.connected)pollTimer=setTimeout(sync,Math.max(500,delay));}
async function command(path,method='PUT',body){
 if(busy)return;const v=version;busy=true;renderControls();status('Sending to Spotify…');
 try{await remote.api('me/player/'+path,method,body);if(mode!=='spotify'||v!==version)return;status('Sent to Spotify. Updating playback…');scheduleSync(700)}catch(e){if(v===version)showError(e)}finally{if(v===version){busy=false;renderControls()}}
}
async function togglePlay(){
 if(mode==='spotify'){if(!remote.connected){openSetup();return}if(pendingStation()||!playing){stationDirty=true;await command('play','PUT',pendingStation()?{context_uri:station().uri}:undefined)}else await command('pause');return}
 if(playing){position=progress();playing=false;audio.pause();renderControls();status('Demo paused.');return}
 const v=version;busy=true;renderControls();try{const ok=await audio.play(station(),demoTrack(),position);if(v!==version||mode!=='demo'||!ok)return;playing=true;stamp=performance.now();status('Demo playing · original synth audio.')}catch(e){showError(e)}finally{if(v===version){busy=false;renderControls()}}
}
function openSetup(){$('clientId').value=remote.clientId;$('redirectURI').value=redirect;$('authError').textContent='';$('disconnect').hidden=!remote.connected;if(!$('setup').open)$('setup').showModal()}
$('demoMode').onclick=()=>setMode('demo');$('spotifyMode').onclick=()=>setMode('spotify');$('connection').onclick=openSetup;
$('play').onclick=()=>togglePlay().catch(showError);
$('previous').onclick=()=>mode==='demo'?selectDemoTrack(trackIndex-1,playing):command('previous','POST');$('next').onclick=()=>mode==='demo'?selectDemoTrack(trackIndex+1,playing):command('next','POST');
$('tuner').oninput=()=>{const list=mode==='demo'?DEMO_STATIONS:spotifyStations;const i=Number($('tuner').value);$('stationName').textContent=list[i]?.name||'';$('tuner').setAttribute('aria-valuetext',list[i]?.name||'');$('tunerPointer').style.left=(list.length>1?i/(list.length-1)*100:0)+'%'};
$('tuner').onchange=()=>tune(Number($('tuner').value));
$('seek').oninput=()=>{seekDragging=true;$('elapsed').textContent=formatTime($('seek').value)};
$('seek').onchange=async()=>{const v=Number($('seek').value);seekDragging=false;if(mode==='demo'){position=v;stamp=performance.now();if(playing){try{await audio.play(station(),demoTrack(),position)}catch(e){playing=false;showError(e)}}}else await command('seek?position_ms='+Math.round(v))};
$('volume').oninput=()=>{volume=Number($('volume').value)/100;muted=false;$('volumeValue').textContent=String(Math.round(volume*100));$('mute').setAttribute('aria-pressed','false');$('mute').textContent='mute';if(mode==='demo')audio.setVolume(volume,false)};
$('volume').onchange=()=>{if(mode==='spotify'){clearTimeout(volumeTimer);volumeTimer=setTimeout(()=>command('volume?volume_percent='+Math.round(volume*100)),200)}};
$('mute').onclick=()=>{muted=!muted;if(mode==='demo'){audio.setVolume(volume,muted);renderControls()}else{command('volume?volume_percent='+(muted?0:Math.round(volume*100)));renderControls()}};
$('repeat').onclick=()=>{if(mode==='demo'){repeat=!repeat;renderControls()}else command('repeat?state='+(repeat?'off':'track'))};
$('bookmark').onclick=()=>{const k=heartKey();if(!k)return;const next={...hearts,[k]:!hearts[k]};if(local.set('hearts',next)){hearts=next;status(hearts[k]?'Saved on this browser. This does not change your Spotify library.':'Local bookmark removed.');renderControls()}else status('This browser cannot save bookmarks. Playback is still available.',true)};
$('help').onclick=()=>$('about').showModal();
for(const button of document.querySelectorAll('.dialog-close'))button.onclick=()=>button.closest('dialog').close();
$('returnDemo').onclick=()=>{$('setup').close();setMode('demo')};
$('copyRedirect').onclick=async()=>{try{await navigator.clipboard.writeText(redirect);$('copyRedirect').textContent='copied'}catch{$('redirectURI').select();$('copyRedirect').textContent='select and copy address'}};
$('connectForm').onsubmit=async e=>{e.preventDefault();const button=$('authorize');button.disabled=true;$('authError').textContent='Preparing Spotify sign-in…';try{const client=$('clientId').value.trim();const url=await remote.authorize(client);local.set('client',client);location.assign(url)}catch(err){$('authError').textContent=err.message;button.disabled=false}};
$('disconnect').onclick=()=>{remote.disconnect();$('setup').close();version++;clearTimeout(pollTimer);clearTimeout(volumeTimer);busy=false;mode='spotify';setMode('demo');status('Disconnected from Spotify. Demo stations are ready.');};
$('manageStations').onclick=()=>{$('stationError').textContent='';$('stationSetup').showModal()};
$('stationForm').onsubmit=async e=>{
 e.preventDefault();const id=playlistId($('playlistURL').value.trim());if(!id){$('stationError').textContent='Use a Spotify playlist URL or spotify:playlist: URI.';return}
 let p={id,uri:'spotify:playlist:'+id,url:'https://open.spotify.com/playlist/'+id,name:'playlist station',playlistName:'Playlist station',description:'a station you added'};
 if(remote.connected){try{const data=await remote.api('playlists/'+id);if(data?.name)p={...p,name:data.name,playlistName:data.name}}catch{/* The link can still be opened in Spotify if metadata is unavailable. */}}
 custom=mergedStations([],custom.filter(x=>x.id!==id).concat(p));const saved=local.set('stations',custom);spotifyStations=mergedStations([...spotifyStations,p],custom);spotifyIndex=spotifyStations.findIndex(x=>x.id===id);$('stationSetup').close();$('stationForm').reset();stationDirty=true;render();status(saved?'Playlist station added. Press play to tune in.':'Station added for this visit. This browser cannot save it.');
};
document.addEventListener('visibilitychange',()=>{clearTimeout(pollTimer);if(!document.hidden&&mode==='spotify')sync()});
window.addEventListener('pagehide',()=>{position=progress();stamp=performance.now();playing=false;busy=false;audio.pause();clearTimeout(pollTimer);clearTimeout(volumeTimer);renderControls()});
window.addEventListener('pageshow',event=>{if(event.persisted){$('authorize').disabled=false;render();if(mode==='spotify')sync();else status('Demo paused. Press play to listen again.')}});
let smoothLevel=0;
function animate(){
 const p=progress();if(!seekDragging){$('seek').value=p;$('elapsed').textContent=duration?formatTime(p):'0:00'}
 const level=mode==='demo'&&playing?audio.level():0;smoothLevel+=((level||0)-smoothLevel)*(level>smoothLevel?.4:.045);$('needle').style.transform='rotate('+(-55+Math.min(1,smoothLevel)*100)+'deg)';
 if(mode==='demo'&&playing&&p>=duration){if(repeat){position=0;stamp=performance.now();audio.play(station(),demoTrack()).catch(showError)}else selectDemoTrack(trackIndex+1,true)}
 requestAnimationFrame(animate);
}
async function initialize(){
 const params=new URLSearchParams(location.search);const callback=params.has('code')||params.has('error');
 if(callback){history.replaceState(null,'',location.pathname);status('Finishing Spotify connection…');try{await remote.callback(params)}catch(e){showError(e);render();return}}
 if(remote.connected){mode='spotify';duration=0;render();status('Finding your Spotify device…');await sync();loadPlaylists()}else render();
}
render();requestAnimationFrame(animate);initialize().catch(showError);
