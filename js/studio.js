const SEEDS={"AchievementsConfig": 92, "AdFreeCardConfig": 99, "AdsConfig": 178, "AlmanacConfig": 139, "BattleRewardsConfig": 10, "BiomeConfig": 124, "BoardMechanicsDatabase": 48, "ChestRewardsConfig": 55, "ChoiceRewardsConfig": 25, "ClientBattlePassV2Config": 72, "ClientCommunityConfig": 216, "ClientFeatureUnlockConfig": 235, "ClientPlayerAvatarConfig": 0, "ClientPlayerPlotConfig": 91, "ClientStoreDef": 137, "ClientVisitActivityPlayerDonationConfig": 16, "CombatDatabase": 99, "CommunityLanguageConfig": 79, "CommunityMeterConfig": 34, "CommunityRaidsConfig": 118, "DailyChallengeConfig": 130, "DailyLoginConfig": 130, "DailyMeterConfig": 86, "DynamicDifficultyConfig": 248, "EaLoginPromptConfig": 237, "EventConfigV2": 56, "EventHubConfig": 125, "InboxConfig": 152, "ItemConfig": 231, "ItemPreviewConfig": 201, "LeaderboardColorPoolTemplateConfig": 194, "LeaderboardConfig": 175, "LeaderboardRewardPoolConfig": 106, "LevelGenerationConfig": 192, "LevelLayoutDatabase": 225, "LevelTeamSelectionFilterConfig": 253, "LevelTypeDatabase": 107, "LivesConfig": 99, "LmtMessaging": 63, "LoadingScreensConfig": 71, "LocalNotificationConfig": 88, "MetaNarrativeConfig": 135, "MicroGamesConfigV3": 244, "ObjectPoolSizesDatabase": 122, "PerksAndHazardsConfig": 141, "PlantSelectionConfig": 217, "PopupLimiterConfig": 34, "PortraitCollectionsConfig": 24, "ProfileCustomizationsConfig": 211, "ProfilePortraitConfig": 86, "RateMyAppConfig": 13, "RewardItemSourcesConfig": 6, "RewardPoolConfig": 17, "RoadTripConfig": 57, "RoadTripCutscenesDatabase": 125, "RoguelikeDatabase": 26, "RoguelikeEventModule": 67, "StoreConfig": 85, "SurveyPromptConfig": 108, "TrackDatabase": 72, "TutorialConfig": 246, "WaveDatabase": 126, "WinStreakModuleConfig": 152, "ZenGardenConfig": 120};
const $=id=>document.getElementById(id), te=new TextEncoder(),td=new TextDecoder('utf-8',{fatal:true});
const lawnGrid=document.getElementById('lawnGrid');const lawnCells=[];
let knownIdentifiers=[];let gameCatalog={plants:[],zombies:[],hazards:[],stages:[],all:[]};
let chosenObject='sunflower';let chosenWaveZombie='';let catalogPurpose='tile';let pickerCallback=null;
const STANDARD=false; const UI={};
const excludedUpcoming=new Set(`bungeezombie weatherwoman swissstallion diverpult doubleagentimp handlergarg surveillancezombie droneimp snowmachineimp snowfortgarg iceclimberzombie strongmanzombie flyfisherzombie cellphonezombie firewallzombie sunbatherzombie snowmanimp snowmanimps agentzombie agentconehead agentbuckethead snowybasics snowyconehead snowybuckethead snowyflagzombie junglebasiczombie junglezombie hedgezombie hedgezombies electrician electricianzombie hazmatfoil hazmatfoilzombie brieologist rollingcheeseimp tirezombie hypnoshroom chilibean cherrybomb jalapeno chillypepper squash aloe celerystalker threepeater cinderwood torchwood scorchwood firepeashooter cattail frostroot cactus thunderchoy keylyepie yuzookatree flambeleaf fireweed flamethrower blazeleaf lavaleek inferno sulfurshroom fourleafblover 4leafblover 56leafblover windchiller cowbell alarmbells slaybells echopea clapchoy bassbristle sonicshroom snapperpult waveshooter sonicpult boomboxwood puffpult seashroom primalsunflower primalwallnut primalpotatomine greenshadow solarflare kernelcorn kalestorm puffpunk`.split(/\s+/));
// Candidate entries have documented animated sprites/textures on the wiki.
// This is an asset-evidence shortlist, NOT a guarantee that gameplay will load.
const trustedUpcomingPlants=new Set(`cobralily screambeans arrowheads jalapeno chillypepper squash torchwood scorchwood firepeashooter fireweed flamethrower inferno blover echopea clapchoy puffpult`.split(/\s+/));
const trustedUpcomingZombies=new Set(`bungeezombie strongmanzombie handlergarg hedgezombie hedgezombies surveillancezombie droneimp snowfortgarg iceclimberzombie snowmanimp snowmanimps`.split(/\s+/));
const normalizeId=n=>String(n).toLowerCase().replace(/[^a-z0-9]/g,'');
const trustedUpcoming=new Set([...trustedUpcomingPlants,...trustedUpcomingZombies]);
const knownUnverified=new Set(['lilypad']);const blockedIds=new Set(['silversword']);
function riskLabel(n){const k=normalizeId(n);if(gameCatalog.experimentalPlants?.includes(n))return ' [GUESSED ID · UNTESTED]';return trustedUpcoming.has(k)?' [UNTESTED · GRAPHICS FOUND]':knownUnverified.has(k)?' [EXPERIMENTAL]':''}
const confirmedExceptions=new Set(['balloonatic','trouthouse','trout-house','snowbellista','snow-bellista','lilypad']);
function eligible(n){const normalized=n.toLowerCase().replace(/[^a-z0-9]/g,'');if(blockedIds.has(normalized))return false;return confirmedExceptions.has(n.toLowerCase())||confirmedExceptions.has(normalized)||trustedUpcoming.has(normalized)||!excludedUpcoming.has(normalized)}
function updateObjectButton(){const sel=$('tileTool');const opt=sel.options[sel.selectedIndex];$('pickObject').textContent='🔎 Choose object: '+(opt?.textContent||chosenObject||'None')}
function openCatalog(category='plants'){ $('catalogCategory').disabled=false;for(const o of $('catalogCategory').options)o.hidden=(catalogPurpose==='wave'&&!['zombies','upcomingZombies'].includes(o.value))||(STANDARD&&['experimentalPlants','all'].includes(o.value));$('catalogCategory').value=category;$('catalogModal').classList.add('open');$('catalogSearch').value='';drawCatalog();$('catalogSearch').focus() }
const releases={"snowbellista":{"name":"Snow-Bellista","date":"2026-11-25T17:00:00Z","functional":true,"type":"plants"},"balloonatic":{"name":"Balloonatic","date":"2026-11-25T17:00:00Z","functional":true,"type":"zombies"},"trouthouse":{"name":"Trout-house","date":"2026-11-25T17:00:00Z","functional":true,"type":"zombies"},"frostroot":{"name":"Frost Root","month":"December 2026","date":null,"functional":false,"type":"plants"},"swissstallion":{"name":"Swiss Stallion","month":"December 2026","date":null,"functional":false,"type":"zombies"},"thunderchoy":{"name":"Thunder Choy","date":null,"functional":false,"type":"plants"},"strongmanzombie":{"name":"Strongman Zombie","date":null,"functional":false,"type":"zombies"},"cinderwood":{"name":"Cinderwood","date":null,"functional":false,"type":"plants"},"torchwood":{"name":"Torchwood","date":null,"functional":false,"type":"plants"},"scorchwood":{"name":"Scorchwood","date":null,"functional":false,"type":"plants"},"cowbell":{"name":"Cowbell","date":null,"functional":false,"type":"plants"},"alarmbells":{"name":"Alarm Bells","date":null,"functional":false,"type":"plants"},"slaybells":{"name":"Slay Bells","date":null,"functional":false,"type":"plants"},"fourleafblover":{"name":"4-Leaf Blover","date":null,"functional":false,"type":"plants"},"56leafblover":{"name":"56-Leaf Blover","date":null,"functional":false,"type":"plants"},"echopea":{"name":"Echo Pea","date":null,"functional":false,"type":"plants"},"lilypad":{"name":"Lily Pad","date":null,"functional":false,"type":"plants"},"chomper":{"name":"Chomper","date":null,"functional":false,"type":"plants"},"cherrybomb":{"name":"Cherry Bomb","date":null,"functional":false,"type":"plants"},"jalapeno":{"name":"Jalapeno","date":null,"functional":false,"type":"plants"},"chillypepper":{"name":"Chilly Pepper","date":null,"functional":false,"type":"plants"},"firepeashooter":{"name":"Fire Peashooter","date":null,"functional":false,"type":"plants"},"cattail":{"name":"Cattail","date":null,"functional":false,"type":"plants"},"cactus":{"name":"Cactus","date":null,"functional":false,"type":"plants"},"keylyepie":{"name":"Key Lye Pie","date":null,"functional":false,"type":"plants"},"yuzookatree":{"name":"Yuzooka Tree","date":null,"functional":false,"type":"plants"},"flambeleaf":{"name":"Flamb\u00e9 Leaf","date":null,"functional":false,"type":"plants"},"fireweed":{"name":"Fireweed","date":null,"functional":false,"type":"plants"},"flamethrower":{"name":"Flame Thrower","date":null,"functional":false,"type":"plants"},"blazeleaf":{"name":"Blaze Leaf","date":null,"functional":false,"type":"plants"},"lavaleek":{"name":"Lavaleek","date":null,"functional":false,"type":"plants"},"inferno":{"name":"Inferno","date":null,"functional":false,"type":"plants"},"sulfurshroom":{"name":"Sulfur-Shroom","date":null,"functional":false,"type":"plants"},"blover":{"name":"Blover","date":null,"functional":false,"type":"plants"},"windchiller":{"name":"Wind Chiller","date":null,"functional":false,"type":"plants"},"clapchoy":{"name":"Clap Choy","date":null,"functional":false,"type":"plants"},"bassbristle":{"name":"Bass Bristle","date":null,"functional":false,"type":"plants"},"sonicshroom":{"name":"Sonic-Shroom","date":null,"functional":false,"type":"plants"},"snapperpult":{"name":"Snapper-pult","date":null,"functional":false,"type":"plants"},"waveshooter":{"name":"Waveshooter","date":null,"functional":false,"type":"plants"},"sonicpult":{"name":"Sonic-pult","date":null,"functional":false,"type":"plants"},"boomboxwood":{"name":"Boombox Wood","date":null,"functional":false,"type":"plants"},"puffpult":{"name":"Puff-pult","date":null,"functional":false,"type":"plants"},"seashroom":{"name":"Sea-Shroom","date":null,"functional":false,"type":"plants"},"primalsunflower":{"name":"Primal Sunflower","date":null,"functional":false,"type":"plants"},"primalwallnut":{"name":"Primal Wall-nut","date":null,"functional":false,"type":"plants"},"primalpotatomine":{"name":"Primal Potato Mine","date":null,"functional":false,"type":"plants"},"greenshadow":{"name":"Green Shadow","date":null,"functional":false,"type":"plants"},"solarflare":{"name":"Solar Flare","date":null,"functional":false,"type":"plants"},"kernelcorn":{"name":"Kernel Corn","date":null,"functional":false,"type":"plants"},"kalestorm":{"name":"Kalestorm","date":null,"functional":false,"type":"plants"},"aloevera":{"name":"Aloe Vera","date":null,"functional":false,"type":"plants"},"arrowheads":{"name":"Arrowheads","date":null,"functional":false,"type":"plants"},"blastchoy":{"name":"Blast Choy","date":null,"functional":false,"type":"plants"},"burstthistle":{"name":"Burst Thistle","date":null,"functional":false,"type":"plants"},"canopea":{"name":"Canopea","date":null,"functional":false,"type":"plants"},"celerystalker":{"name":"Celery Stalker","date":null,"functional":false,"type":"plants"},"chardguard":{"name":"Chard Guard","date":null,"functional":false,"type":"plants"},"cobralily":{"name":"Cobra Lily","date":null,"functional":false,"type":"plants"},"conductnut":{"name":"Conduct-nut","date":null,"functional":false,"type":"plants"},"explodeonut":{"name":"Explode-o-nut","date":null,"functional":false,"type":"plants"},"grapesofwrath":{"name":"Grapes of Wrath","date":null,"functional":false,"type":"plants"},"hypnoshroom":{"name":"Hypno-shroom","date":null,"functional":false,"type":"plants"},"plantern":{"name":"Plantern","date":null,"functional":false,"type":"plants"},"screambeans":{"name":"Scream Beans","date":null,"functional":false,"type":"plants"},"tazelnut":{"name":"Tazelnut","date":null,"functional":false,"type":"plants"},"umbrellamine":{"name":"Umbrella Mine","date":null,"functional":false,"type":"plants"},"waterchestnut":{"name":"Water Chestnut","date":null,"functional":false,"type":"plants"},"chilibean":{"name":"Chili Bean","date":null,"functional":false,"type":"plants"},"melonpult":{"name":"Melon-pult","date":null,"functional":false,"type":"plants"},"silversword":{"name":"Silversword","date":null,"functional":false,"type":"plants"},"snapdragon":{"name":"Snapdragon","date":null,"functional":false,"type":"plants"},"squash":{"name":"Squash","date":null,"functional":false,"type":"plants"},"sweetpotato":{"name":"Sweet Potato","date":null,"functional":false,"type":"plants"},"threepeater":{"name":"Threepeater","date":null,"functional":false,"type":"plants"},"bungeezombie":{"name":"Bungee Zombie","date":null,"functional":false,"type":"zombies"},"weatherwoman":{"name":"Weather Woman","date":null,"functional":false,"type":"zombies"},"electrician":{"name":"Electrician","date":null,"functional":false,"type":"zombies"},"hazmatfoilzombie":{"name":"Hazmatfoil Zombie","date":null,"functional":false,"type":"zombies"},"brieologist":{"name":"Brieologist","date":null,"functional":false,"type":"zombies"},"rollingcheeseimp":{"name":"Rolling Cheese Imp","date":null,"functional":false,"type":"zombies"},"diverpult":{"name":"Diverpult","date":null,"functional":false,"type":"zombies"},"tirezombie":{"name":"Tire Zombie","date":null,"functional":false,"type":"zombies"},"junglezombiemale":{"name":"Jungle Zombie (Male)","date":null,"functional":false,"type":"zombies"},"junglezombiefemale":{"name":"Jungle Zombie (Female)","date":null,"functional":false,"type":"zombies"},"agentbrowncoat":{"name":"Agent Browncoat","date":null,"functional":false,"type":"zombies"},"agentbuckethead":{"name":"Agent Buckethead","date":null,"functional":false,"type":"zombies"},"agentconehead":{"name":"Agent Conehead","date":null,"functional":false,"type":"zombies"},"doubleagentimp":{"name":"Double Agent Imp","date":null,"functional":false,"type":"zombies"},"handlergarg":{"name":"Handler Garg","date":null,"functional":false,"type":"zombies"},"hedgezombies":{"name":"Hedge Zombies","date":null,"functional":false,"type":"zombies"},"surveillancezombie":{"name":"Surveillance Zombie","date":null,"functional":false,"type":"zombies"},"droneimp":{"name":"Drone Imp","date":null,"functional":false,"type":"zombies"},"snowybrowncoat":{"name":"Snowy Browncoat","date":null,"functional":false,"type":"zombies"},"snowybuckethead":{"name":"Snowy Buckethead","date":null,"functional":false,"type":"zombies"},"snowyconehead":{"name":"Snowy Conehead","date":null,"functional":false,"type":"zombies"},"snowyflagzombie":{"name":"Snowy Flag Zombie","date":null,"functional":false,"type":"zombies"},"snowmachineimp":{"name":"Snow Machine Imp","date":null,"functional":false,"type":"zombies"},"snowmanimps":{"name":"Snowman Imps","date":null,"functional":false,"type":"zombies"},"snowfortgarg":{"name":"Snow Fort Garg","date":null,"functional":false,"type":"zombies"},"iceclimberzombie":{"name":"Ice Climber Zombie","date":null,"functional":false,"type":"zombies"},"flyfisherzombie":{"name":"Fly Fisher Zombie","date":null,"functional":false,"type":"zombies"},"tugboat":{"name":"Tugboat","date":null,"functional":false,"type":"zombies"},"cellphonezombie":{"name":"Cell Phone Zombie","date":null,"functional":false,"type":"zombies"},"firewallzombie":{"name":"Firewall Zombie","date":null,"functional":false,"type":"zombies"},"sunbatherzombie":{"name":"Sunbather Zombie","date":null,"functional":false,"type":"zombies"}};
function releaseRecord(n){return releases[normalizeId(n)]||releases[normalizeId(n).replace(/female$/,'')]}function released(n){const r=releaseRecord(n);return !!(r?.date && Date.now()>=new Date(r.date).getTime())}function releaseLocked(n){const r=releaseRecord(n);return !!r&&(!r.functional||(STANDARD&&(!released(n)||pendingRelease.has(normalizeId(n)))))}
function friendly(n){const k=normalizeId(n);return releases[k]?.name||({chestnut2:'Chestnut',browncoat:'Basic Zombie',wallnut:'Wall-nut',peashooter:'Peashooter',sunflower:'Sunflower',potatomine:'Potato Mine',electricpeashooter:'Electric Peashooter',coconutcannon:'Coconut Cannon',quillerqueen:'Quiller Queen',bopchoy:'Bop Choy',bonkchoy:'Bonk Choy'})[k]||String(n).replace(/_/g,' ').replace(/([a-z])([A-Z])/g,'$1 $2').replace(/\b\w/g,c=>c.toUpperCase())}function shown(n){return STANDARD?friendly(n):n}const adventureUsed=new Set(), almanacListed=new Set();
function standardAllowed(n){const k=normalizeId(n);return !/attack|^snowy|^snowmanimp|^snowmachineimp|^snowfortgarg|^iceclimberzombie/.test(k)&&!blockedIds.has(k)&&!releaseLocked(n)&&(adventureUsed.has(k)||((almanacListed.has(k)||confirmedExceptions.has(k))&&!knownUnverified.has(k)&&!trustedUpcoming.has(k)&&(!excludedUpcoming.has(k)||confirmedExceptions.has(k))))}
function drawCatalog(){const cat=$('catalogCategory').value,q=$('catalogSearch').value.toLowerCase().trim(),up=cat.startsWith('upcoming'),kind=up?(cat==='upcomingPlants'?'plants':'zombies'):cat;const list=up?Object.keys(releases).filter(k=>releases[k].type===kind).map(k=>(gameCatalog[kind]||[]).find(n=>normalizeId(n)===k)||k):(gameCatalog[cat]||[]).filter(n=>!releaseRecord(n)||released(n));const area=$('catalogResults');area.replaceChildren();const hits=[...new Set(list)].filter(n=>(!STANDARD||up||standardAllowed(n))&&(catalogPurpose!=='wave'||kind==='zombies')&&(shown(n).toLowerCase().includes(q)||(!STANDARD&&n.toLowerCase().includes(q))));for(const name of hits.slice(0,350)){const b=document.createElement('button');const r=releases[normalizeId(name)];b.type='button';if(r){b.classList.add('releaseCard');const art=document.createElement('span');art.className='releaseArt';addPortrait(art,name,kind==='hazards'?'gimmicks':kind);const icon=document.createElement('img');icon.className='releaseIcon';icon.src=UI[pendingRelease.has(normalizeId(name))?'unlock':releaseLocked(name)||!released(name)?'lock':'unlock'];icon.alt=releaseLocked(name)?'Locked':released(name)?'Released':'Upcoming';art.append(icon);const label=document.createElement('span');label.className='releaseName';label.textContent=r.name||shown(name);const date=document.createElement('span');date.className='releaseDate';date.textContent=released(name)?'Released':(r.date?new Date(r.date).toLocaleString(undefined,{dateStyle:'medium',timeStyle:'short'}):r.month?r.month+' · Exact date TBA':'Release date unknown');b.append(art,label,date);if(r.date&&(!released(name)||pendingRelease.has(normalizeId(name)))){const timer=document.createElement("span");timer.className="releaseCountdown";timer.dataset.release=name;timer.textContent=countdown(name);b.append(timer);}if(!STANDARD){const id=document.createElement('span');id.className='releaseDate';id.textContent=name;b.append(id)}}else{b.textContent=shown(name)+(STANDARD?'':riskLabel(name));addPortrait(b,name,kind==='hazards'?'gimmicks':kind);}b.disabled=releaseLocked(name)&&!pendingRelease.has(normalizeId(name));b.onclick=()=>{if(pendingRelease.has(normalizeId(name))){claimRelease(name);drawCatalog();return;}if(releaseLocked(name))return;if(!STANDARD&&cat==='experimentalPlants'&&!confirm('Unverified identifier. Continue?'))return;if(pickerCallback){const cb=pickerCallback;pickerCallback=null;cb(name);$('catalogModal').classList.remove('open');return;}chosenObject=name;let sel=$('tileTool');if(catalogPurpose==='wave'){chosenWaveZombie=name;$('waveTo').textContent='Replacement: '+shown(name)}else{if(![...sel.options].some(o=>o.value===name))sel.add(new Option(shown(name),name));sel.value=name;updateObjectButton()}$('catalogModal').classList.remove('open')};area.append(b)}if(!hits.length)area.textContent='No matching objects.'}
function countdown(n){if(pendingRelease.has(normalizeId(n)))return 'Click The portrait!';const r=releases[normalizeId(n)];if(!r?.date)return '';let t=Math.max(0,Math.ceil((new Date(r.date).getTime()-Date.now())/1000));const d=Math.floor(t/86400);t%=86400;return (d?d+'d ':'')+String(Math.floor(t/3600)).padStart(2,'0')+'h '+String(Math.floor(t%3600/60)).padStart(2,'0')+'m '+String(t%60).padStart(2,'0')+'s';}const pendingRelease=new Set(), initialRelease=new Set(Object.keys(releases).filter(k=>!released(k)&&releases[k].date));function claimRelease(n){pendingRelease.delete(normalizeId(n));initialRelease.delete(normalizeId(n));}let releaseSnapshot='';setInterval(()=>{document.querySelectorAll(".releaseCountdown").forEach(e=>e.textContent=countdown(e.dataset.release));for(const k of initialRelease)if(released(k))pendingRelease.add(k);const state=Object.keys(releases).map(released).join();if(state!==releaseSnapshot){releaseSnapshot=state;if($('catalogModal').classList.contains('open'))drawCatalog();}},1000);
$('pickObject').onclick=()=>{catalogPurpose='tile';openCatalog('plants')};$('wavePick').onclick=()=>{catalogPurpose='wave';openCatalog('zombies')};$('closeCatalog').onclick=()=>{pickerCallback=null;$('catalogModal').classList.remove('open')};$('catalogCategory').onchange=drawCatalog;$('catalogSearch').oninput=drawCatalog;
$('tileTool').onchange=()=>{chosenObject=$('tileTool').value;updateObjectButton()};
async function buildCatalog(){
// Classify entities by CombatDatabase's explicit entity type (field 3) and
// prefab path (field 4), not by substrings in their names.
const combat=await cachedDb('CombatDatabase');
const almanac=await cachedDb('AlmanacConfig');
const wave=await cachedDb('WaveDatabase');
const plants=new Set(),zombies=new Set(),all=new Set(),hazards=new Set(),stages=new Set();
const add=(set,n)=>{if(n&&/^[a-z][a-z0-9_]{1,90}$/.test(n)){set.add(n);all.add(n)}};
const prefabId=s=>{const m=/^prefab\.lvl_(plant|zombie)_([a-z0-9_]+)$/i.exec(s||'');return m?{type:m[1].toLowerCase(),id:m[2].toLowerCase()}:null};
if(combat)for(const rec of combat.tree.filter(f=>f.num===2&&f.children)){
 const f=rec.children;const type=Number(f.find(x=>x.num===3&&x.wire===0)?.value||0);
 const paths=f.filter(x=>(x.num===4||x.num===5)&&x.text).map(x=>prefabId(x.text)).filter(Boolean);
 for(const x of paths){if(type===1&&x.type==='plant')add(plants,x.id);if(type===2&&x.type==='zombie')add(zombies,x.id)}
}
// AlmanacConfig's actual structure: root field 4 is the plant roster,
// root field 5 is the zombie roster. Each entry's name is child field 2.
// Root field 2 contains a small separate collection (18 entries), not the
// full character roster; root field 7 contains categories, not characters.
if(almanac)for(const rec of almanac.tree){
 if(!rec.children)continue;
 if(rec.num===4||rec.num===5){
  const n=rec.children.find(x=>x.num===2&&x.text)?.text;
  if(n)almanacListed.add(normalizeId(n));if(rec.num===4)add(plants,n);else add(zombies,n);
 }else if(rec.num===2){
  const f=rec.children,n=f.find(x=>x.num===1&&x.text)?.text;
  const t=Number(f.find(x=>x.num===2&&x.wire===0)?.value||0);
  if(t===2||t===4)add(plants,n);else if(t===3)add(zombies,n);
 }
}
// Add real level-used entity identifiers, but only when already validated by
// CombatDatabase / Almanac. Never classify based on a name regex.
if(wave){for(const {rec,label} of waveRecords(wave.tree)){if(/^Arc\d+_Issue_/i.test(label)){walkText(rec.children,f=>{if(plants.has(f.text)||zombies.has(f.text))adventureUsed.add(normalizeId(f.text))});}
 for(const f of rec.children){if(f.num===61&&f.text)hazards.add(f.text);if(f.num===10&&f.children){const name=f.children.find(x=>x.num===7&&x.text)?.text;if(name)all.add(name)}}
}}
const board=await cachedDb('BoardMechanicsDatabase');if(board){function visit(fs){for(const f of fs){if(f.text)all.add(f.text);if(f.children)visit(f.children)}}visit(board.tree)}
plants.add('chestnut2');zombies.add('trouthouse');gameCatalog.experimentalPlants=portraitCandidateIds.filter(n=>!plants.has(n)&&!releaseLocked(n));gameCatalog.plants=[...plants].sort();gameCatalog.zombies=[...zombies].sort();gameCatalog.hazards=[...hazards].sort();gameCatalog.stages=[...stages].sort();gameCatalog.all=[...all].sort();
$('catalogStatus').textContent='Catalog from actual CombatDatabase prefab/entity types and AlmanacConfig entries: '+gameCatalog.plants.length+' plants, '+gameCatalog.zombies.length+' zombies. Hazard names from actual WaveDatabase records. No name-guessing regex.';
updateObjectButton();
}
const lawnEmoji={sunflower:'🌻',peashooter:'🌱',wallnut:'🧱',potatomine:'🥔',conehead:'🧟',browncoat:'🧟',barrensoil:'🟫'};
function levelRecord(){if(!selected||!root||!current?.includes('WaveDatabase'))return null;const f=atPath(root,selected.path);return f?.children?f:null}
function getPlacement(f,n){const v=f.children?.find(x=>x.num===n);return v?(n===7?v.text:Number(v.value)):n===7?'':0}
function fieldVar(n,v){const head=varBytes(BigInt(n*8));const bytes=Uint8Array.from([...head,...varBytes(BigInt(v))]);return {num:n,wire:0,value:BigInt(v),text:null,children:null,raw:bytes,changed:true}}
function fieldText(n,t){const v=te.encode(t),head=varBytes(BigInt(n*8+2));return {num:n,wire:2,value:v,text:t,children:null,raw:concat([Uint8Array.from([...head,...varBytes(v.length)]),v]),changed:true}}
function setPlacement(f,n,value){let fld=f.children.find(x=>x.num===n);if(fld){fld.value=n===7?te.encode(value):BigInt(value);fld.text=n===7?value:null;fld.changed=true}else if(value!==0&&value!==''){f.children.push(n===7?fieldText(n,value):fieldVar(n,value))}f.changed=true}
function renderLawn(){for(const b of lawnCells){b.textContent='';b.title='Empty';b.dataset.objects=''}const record=levelRecord();if(!record){$('lawnStatus').textContent='Select a playable WaveDatabase level (Adventure 1 uses the _CU45R record).' ;return}let placements=record.children.filter(f=>f.num===10&&f.children?.some(g=>g.num===7));let visible=0;for(const f of placements){let row=getPlacement(f,2),col=getPlacement(f,3),name=getPlacement(f,7);if(row<0||row>=5||col<0||col>=12)continue;const b=lawnCells[row*12+col];b.dataset.objects=(b.dataset.objects?b.dataset.objects+', ':'')+name;b.textContent=(lawnEmoji[name]||'◆')+(b.dataset.objects.includes(', ')?' ×'+b.dataset.objects.split(', ').length:'');b.title='Row '+(row+1)+', column '+(col+1)+': '+b.dataset.objects;visible++}$('lawnStatus').textContent=visible+' original placed objects on the 5×12 lawn; '+(placements.length-visible)+' objects beyond column 12 (including scripted zombie positions). Read directly from WaveDatabase field 10. Edits export to WaveDatabase.'}
function editTile(index){if(releaseLocked(chosenObject))return alert('Upcoming entity is locked.');const record=levelRecord();if(!record){alert('Select a level in WaveDatabase first.');return}const row=Math.floor(index/12),col=index%12,name=chosenObject;const matches=record.children.filter(f=>f.num===10&&f.children?.some(g=>g.num===7)&&getPlacement(f,2)===row&&getPlacement(f,3)===col);if(name===''){for(const f of matches){record.children.splice(record.children.indexOf(f),1)}record.changed=true}else if(matches.length&&!$('stackMode').checked){setPlacement(matches[0],7,name)}else{const entry={num:10,wire:2,children:[],value:new Uint8Array(),text:null,changed:true,raw:new Uint8Array()};setPlacement(entry,2,row);setPlacement(entry,3,col);setPlacement(entry,7,name);record.children.push(entry);record.changed=true}updateDirty();renderLawn();renderEasy();$('syncStatus').textContent='Starting placement edited in WaveDatabase. No matching cross-file placement schema confirmed; other files preserved.';}
for(let i=0;i<60;i++){const b=document.createElement('button');b.className='lawnTile';b.type='button';b.onclick=()=>editTile(i);lawnGrid.append(b);lawnCells.push(b)}
document.getElementById('clearLawn').textContent='Remove visible objects';document.getElementById('clearLawn').onclick=()=>{const r=levelRecord();if(!r)return;if(!confirm('Remove all starting objects inside the 5×12 grid?'))return;r.children=r.children.filter(f=>!(f.num===10&&f.children?.some(g=>g.num===7)&&getPlacement(f,2)<5&&getPlacement(f,3)<12));r.changed=true;updateDirty();renderLawn();$('syncStatus').textContent='Removed visible placements in WaveDatabase; other files preserved.'};
const knownList=document.createElement('datalist');knownList.id='knownNames';document.body.append(knownList);
let zip=null, entries=[], current=null, selected=null, root=null, matches=[], dirty=new Map(), originals=new Map(), cache=new Map();
const MAX_DEPTH=13;
function fail(msg){$('loadStatus').textContent=msg;$('loadStatus').className='status error';}
function readVar(buf,p){let n=0n,shift=0n;for(let i=0;i<10;i++){if(p>=buf.length)throw Error('Truncated varint');let b=buf[p++];n|=BigInt(b&127)<<shift;if(!(b&128))return [n,p];shift+=7n}throw Error('Varint too long')}
function varBytes(v){let n=BigInt(v),a=[];if(n<0n)n=BigInt.asUintN(64,n);do{let b=Number(n&127n);n>>=7n;a.push(n?b|128:b)}while(n);return a}
function concat(arr){let len=arr.reduce((s,x)=>s+x.length,0),o=new Uint8Array(len),p=0;for(let x of arr){o.set(x,p);p+=x.length}return o}
function decodeText(b){try{let s=td.decode(b);if(!s||s.length>5000||/[\u0000-\u0008\u000e-\u001f]/.test(s))return null;let visible=[...s].filter(c=>c>=' '||c==='\n'||c==='\t').length;if(visible/[...s].length<.92)return null;return s}catch{return null}}
function parse(buf,depth=0){let out=[],p=0,count=0;while(p<buf.length){if(++count>200000)throw Error('Too many fields');let start=p,[tag,np]=readVar(buf,p);p=np;let num=Number(tag>>3n),wire=Number(tag&7n);if(num<1||num>536870911||![0,1,2,5].includes(wire))throw Error('Invalid protobuf tag');let f={num,wire,raw:null,value:null,children:null,text:null,changed:false};if(wire===0){[f.value,p]=readVar(buf,p)}else if(wire===1||wire===5){let size=wire===1?8:4;if(p+size>buf.length)throw Error('Truncated fixed field');f.value=buf.slice(p,p+size);p+=size}else{let len;[len,p]=readVar(buf,p);if(len>BigInt(buf.length-p))throw Error('Invalid length');f.value=buf.slice(p,p+Number(len));p+=Number(len);f.text=decodeText(f.value);if(f.text===null&&depth<MAX_DEPTH&&f.value.length>1){try{let child=parse(f.value,depth+1);if(child.length)f.children=child}catch{}}}f.raw=buf.slice(start,p);out.push(f)}return out}
function serialize(fields){return concat(fields.map(f=>{if(!f.changed&&!f.children?.some(isDirty))return f.raw;let head=varBytes(BigInt(f.num*8+f.wire));if(f.wire===0)return Uint8Array.from([...head,...varBytes(f.value)]);if(f.wire===1||f.wire===5)return concat([Uint8Array.from(head),f.value]);let val=f.children?serialize(f.children):f.value;return concat([Uint8Array.from([...head,...varBytes(val.length)]),val])}))}
function isDirty(f){return f.changed||!!f.children?.some(isDirty)}
function seedFor(path){let name=path.split('/').pop().split('-')[0];return SEEDS[name]}
function decodeFile(path,bytes){let seed=seedFor(path);if(seed===undefined)throw Error('Unknown XOR seed for '+path);if(bytes.length<4||bytes[0]!==0xbf||bytes[1]!==0xad||bytes[2]!==0x87||bytes[3]!==0xbb)throw Error('Unrecognized binary header: '+path);let out=new Uint8Array(bytes.length-4);for(let i=0;i<out.length;i++)out[i]=bytes[i+4]^((i+seed)&255);return out}
function encodeFile(path,plain){let seed=seedFor(path),out=new Uint8Array(plain.length+4);out.set([0xbf,0xad,0x87,0xbb]);for(let i=0;i<plain.length;i++)out[i+4]=plain[i]^((i+seed)&255);return out}
function findLevels(fields,path=[],out=[],depth=0){if(depth>MAX_DEPTH)return out;let labels=[];for(let i=0;i<fields.length;i++){let f=fields[i];if(f.text&&/(?:Arc\d+_Issue_|LawnPatrol_|Expedition|WinStreak|Roguelike|Level\d{2,})/i.test(f.text)&&f.text.length<180)labels.push({label:f.text,path:[...path,i]})}if(labels.length){for(let a of labels)out.push({label:a.label,path:[...path],labelPath:a.path})}for(let i=0;i<fields.length;i++)if(fields[i].children)findLevels(fields[i].children,[...path,i],out,depth+1);return out}
function atPath(tree,path){let f=null,a=tree;for(let i of path){f=a[i];a=f.children||[]}return f}
function setStatus(s){$('loadStatus').textContent=s;$('loadStatus').className='status good'}
async function loadDatabase(path){if(current===path&&root)return;current=path;let bytes=originals.get(path);if(!bytes){bytes=new Uint8Array(await zip.file(path).async('uint8array'));originals.set(path,bytes)}let obj=cache.get(path);if(!obj){let plain=decodeFile(path,bytes);obj=parse(plain);cache.set(path,obj)}root=obj;matches=findLevels(root);rebuildAdventureSequence();refreshIdentifiers();$('levelCount').textContent=matches.length+' level references found';$('levelSearch').value='';selected=null;renderLawn();populateLevels();if(path.includes('WaveDatabase'))refreshStagePicker().catch(console.error);$('showAllBtn').disabled=false;$('showLevelBtn').disabled=true;$('editorTitle').textContent=path.split('/').pop().split('-')[0];$('info').textContent='Parsed '+root.length+' top-level protobuf fields; '+matches.length+' matching level references.';render(root,4);renderEasy();updateDirty()}
function renderEasy(){
const area=$('easyEntries');area.replaceChildren();if(!selected){$('easyStatus').textContent='Choose a level from the list.';return}
let node=selected.path.length?atPath(root,selected.path):null, arr=node?.children||root, found=[];
function walk(fs,depth){if(depth>12)return;for(const f of fs){if(f.text!==null&&f.text.length<100&&/^[a-zA-Z][a-zA-Z0-9_ .-]*$/.test(f.text)&&f.text!==selected.label)found.push(f);if(f.children)walk(f.children,depth+1)}}
walk(arr,0);
let unique=[];const seen=new Set();for(const f of found){if(seen.has(f.text))continue;seen.add(f.text);unique.push(f)}
$('easyStatus').textContent=unique.length+' editable names found in this level. Changes apply to the selected record only.';
if(!unique.length){area.textContent='No recognizable text fields in this record. Try a different level or use Advanced.';return}
for(const f of unique.slice(0,100)){
const div=document.createElement('div');div.className='easyItem';
const label=document.createElement('label');label.textContent=f.text;div.append(label);
const inp=document.createElement('input');inp.value=f.text;inp.setAttribute('aria-label','Replace '+f.text);
const hint=document.createElement('div');hint.className='hint';hint.textContent='Replace this value (use the game’s internal identifier).';div.append(inp);const choose=document.createElement('button');choose.type='button';choose.textContent='🔎 Search & choose';choose.onclick=()=>{catalogPurpose='easy';const val=inp.value.toLowerCase();const cat=gameCatalog.zombies.includes(val)?'zombies':gameCatalog.plants.includes(val)?'plants':gameCatalog.hazards.includes(val)?'hazards':gameCatalog.stages.includes(val)?'stages':'all';pickerCallback=name=>{inp.value=name;inp.dispatchEvent(new Event('change'))};openCatalog(cat)};div.append(choose,hint);
inp.onchange=()=>{f.text=inp.value;f.value=te.encode(inp.value);f.changed=true;label.textContent=inp.value;updateDirty();$('easyStatus').textContent='Saved your edit in memory. Tap Export to make the ZIP.'};
area.append(div)
}
if(unique.length>100){const note=document.createElement('p');note.textContent='Showing first 100 names. Advanced editor contains the rest.';area.append(note)}
}
function refreshIdentifiers(){
const names=new Set();function walk(fs,depth){if(depth>11)return;for(const f of fs){if(f.text&&/^[a-z][a-z0-9_]{2,50}$/.test(f.text))names.add(f.text);if(f.children)walk(f.children,depth+1)}}walk(root,0);
knownIdentifiers=[...names].sort();const list=$('knownNames');list.replaceChildren();for(const n of knownIdentifiers){const o=document.createElement('option');o.value=n;list.append(o)}

}
// Adventure mapping based on inspected WaveDatabase identifiers and user-verified gameplay.
// The early R-suffixed records are playable level variants, NOT disposable duplicates.
const verifiedAdventureMap=new Map([
 [1,'Arc01_Issue_01_Level0001_CU45R'],
 [5,'Arc01_Issue_01_Level0005_TU105R'],
 [96,'Arc01_Issue_01_Level0194']
]);
const inferredAdventureMap=new Map([
 [2,'Arc01_Issue_01_Level0002_CU45R'],
 [3,'Arc01_Issue_01_Level0003_TU20R'],
 [4,'Arc01_Issue_01_Level0004_TU20R'],
 [6,'Arc01_Issue_01_Level0006_TU20R'],
 [7,'Arc01_Issue_01_Level0007_TU20R'],
 [97,'Arc01_Issue_01_Level0195'],
 [98,'Arc01_Issue_01_Level0197'],
 [99,'Arc01_Issue_01_Level0199']
]);
// Automatically fill a *local* consecutive segment starting at the confirmed 96=194.
// Only existing actual record identifiers are accepted; absent numbers are never fabricated.
function rebuildAdventureSequence(){
 for(const [n] of [...inferredAdventureMap])if(n>=100)inferredAdventureMap.delete(n);
 if(!matches.length||!current?.includes('WaveDatabase'))return;
 const actual=new Set(matches.map(m=>m.label));
 // 100 is supported by the in-game boss preview and the Level0200 Zombomination wave.
 if(actual.has('Arc01_Issue_01_Level0200'))inferredAdventureMap.set(100,'Arc01_Issue_01_Level0200');
 // Research-only sequence: sorted existing, unsuffixed Arc01 records AFTER Level0200.
 // The game's progression order has not been independently verified for these.
 const candidates=[...actual].filter(id=>/^Arc01_Issue_01_Level\d{4}$/.test(id))
  .map(id=>({id,n:Number(id.match(/Level(\d+)/)[1])}))
  .filter(x=>x.n>200).sort((a,b)=>a.n-b.n);
 candidates.forEach((x,i)=>{if(i<225)inferredAdventureMap.set(101+i,x.id)});
}
function adventureNumberFor(id){for(const [n,v] of verifiedAdventureMap)if(v===id)return n;for(const [n,v] of inferredAdventureMap)if(v===id)return n;return null}
function adventureDisplay(m){const n=adventureNumberFor(m.label);if(n===null)return m.label;return 'Adventure '+n+(verifiedAdventureMap.get(n)===m.label?' ✓':' ~')+' — '+m.label}
function adventureStatus(){const el=$('mapStatus');if(el)el.textContent=verifiedAdventureMap.size+' confirmed + '+inferredAdventureMap.size+' sequence-based Adventure mappings. ✓ = confirmed; ~ = inferred from matching records. Missing/gapped levels are not guessed. Mappings change labels only.'}
function assignAdventure(){if(!selected){$('mapStatus').textContent='Select a WaveDatabase record first.';return}const n=Number($('mapDisplayNumber').value);if(!Number.isInteger(n)||n<1||n>9999){$('mapStatus').textContent='Enter a valid Adventure level number.';return}for(const [k,v] of verifiedAdventureMap)if(v===selected.label&&k!==n)verifiedAdventureMap.delete(k);verifiedAdventureMap.set(n,selected.label);inferredAdventureMap.delete(n);rebuildAdventureSequence();populateLevels();adventureStatus()}
function exportAdventureMap(){const data=JSON.stringify({format:'PvZ3AdventureMappingV1',levels:Object.fromEntries(verifiedAdventureMap)},null,2);const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:'application/json'}));a.download='PvZ3_Adventure_Mapping.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
async function importAdventureMap(file){try{const data=JSON.parse(await file.text());if(data.format!=='PvZ3AdventureMappingV1'||!data.levels||typeof data.levels!=='object')throw Error('Invalid mapping format');let count=0;for(const [n,id] of Object.entries(data.levels)){if(Number.isInteger(+n)&&+n>0&&+n<=9999&&typeof id==='string'&&/^Arc\d+_Issue_/.test(id)){verifiedAdventureMap.set(+n,id);count++}}rebuildAdventureSequence();populateLevels();adventureStatus();$('mapStatus').textContent+=' Imported '+count+' mappings.'}catch(e){$('mapStatus').textContent='Import failed: '+e.message}}
$('mapAssign').onclick=assignAdventure;$('mapExport').onclick=exportAdventureMap;$('mapImport').onchange=e=>{if(e.target.files[0])importAdventureMap(e.target.files[0])};
function chooseLevel(m){selected=m||null;if(!selected){$('lawnStatus').textContent='No matching level selected.';return}const f=atPath(root,selected.path),arr=f?.children||root;$('editorTitle').textContent=adventureDisplay(selected);$('info').textContent='Editing original record: '+selected.label+' | '+arr.length+' fields.';$('showLevelBtn').disabled=false;render(arr);renderEasy();renderLawn();refreshStagePicker().catch(console.error);renderWaveChoices();renderGroups();renderSpawns();renderLoadedRoster();$('syncStatus').textContent='Sync ready for '+selected.label+'. Placement changes stay in WaveDatabase; zombie name replacements will check RoadTripConfig.'}
function walkText(fields,fn,depth=0){if(depth>14)return;for(const f of fields){if(f.text!==null)fn(f);if(f.children)walkText(f.children,fn,depth+1)}}
function renderWaveChoices(){const sel=$('waveFrom');sel.replaceChildren(new Option('Choose existing zombie',''));const rec=levelRecord();if(!rec)return;const names=new Set();walkText(rec.children,f=>{if(gameCatalog.zombies.includes(f.text))names.add(f.text)});for(const n of [...names].sort())sel.add(new Option(shown(n),n));$('waveStatus').textContent=names.size+' known zombie identifiers found in this level.'}
async function synchronizeRoadTrip(levelName,oldName,newName){const path=entries.find(p=>p.split('/').pop().startsWith('RoadTripConfig-'));if(!path)return 'RoadTripConfig missing; no cross-file changes';let tree=cache.get(path);if(!tree){const bytes=new Uint8Array(await zip.file(path).async('uint8array'));originals.set(path,bytes);tree=parse(decodeFile(path,bytes));cache.set(path,tree)}let touched=0,levelHits=0;
function scan(fields,depth=0){if(depth>15)return;const levelHere=fields.some(f=>f.text===levelName);if(levelHere){levelHits++;walkText(fields,f=>{if(f.text===oldName){f.text=newName;f.value=te.encode(newName);f.changed=true;touched++}});return}for(const f of fields)if(f.children)scan(f.children,depth+1)}scan(tree);return touched?'Updated '+touched+' matching RoadTrip reference(s) in '+levelHits+' level record(s).': 'No exact RoadTrip references found for this level and zombie; nothing was changed there.'}
$('waveApply').onclick=async()=>{const old=$('waveFrom').value,neo=chosenWaveZombie,rec=levelRecord();if(!rec||!old||!neo||!gameCatalog.zombies.includes(neo)){alert('Select an existing zombie and a valid zombie replacement first.');return}if(!released(neo)&&trustedUpcoming.has(normalizeId(neo))&&!confirm('UNTESTED UPCOMING ZOMBIE: '+neo+' has documented graphics but may white-screen the level. Have you backed up your original ZIP?'))return;if(old===neo)return;let count=0;walkText(rec.children,f=>{if(f.text===old){f.text=neo;f.value=te.encode(neo);f.changed=true;count++}});if(!count){$('waveStatus').textContent='No exact references changed.';return}const msg=await synchronizeRoadTrip(selected.label,old,neo);updateDirty();renderLawn();renderEasy();renderWaveChoices();$('syncStatus').textContent='WaveDatabase: '+count+' references updated. '+msg;$('waveStatus').textContent=old+' → '+neo+' ('+count+' matches).'};

let selectedGroupIndex=0;
function groupRecords(){const rec=levelRecord();return rec?rec.children.filter(f=>f.num===2&&f.wire===2):[]}
function renderGroups(){const area=$('groupList');area.replaceChildren();const groups=groupRecords();$('groupStatus').textContent=groups.length+' original group records in this level. Basic Group semantics and the spawn grammar inside group field 4 remain unverified.';if(selectedGroupIndex>=groups.length)selectedGroupIndex=Math.max(0,groups.length-1);groups.forEach((g,i)=>{const b=document.createElement('button');b.type='button';b.className='catalogItem';b.textContent=(i===selectedGroupIndex?'● ':'○ ')+'Group '+(i+1)+' · '+(g.children?.length||0)+' fields · '+g.value.length+' bytes';b.onclick=()=>{selectedGroupIndex=i;renderGroups()};area.append(b)})}
function cloneField(f){return {num:f.num,wire:f.wire,value:f.value instanceof Uint8Array?f.value.slice():f.value,text:f.text,raw:f.raw.slice(),children:f.children?f.children.map(cloneField):null,changed:f.changed}}
$('groupRefresh').onclick=renderGroups;
$('groupDuplicate').onclick=()=>{const rec=levelRecord(),groups=groupRecords();if(!rec||!groups.length)return;const original=groups[selectedGroupIndex],idx=rec.children.indexOf(original);rec.children.splice(idx+1,0,cloneField(original));rec.changed=true;selectedGroupIndex++;updateDirty();renderGroups();render(selected.path.length?rec.children:root);$('groupStatus').textContent='Copied group '+(selectedGroupIndex)+' (original bytes preserved). In-game wave scheduling not yet verified.'};
$('groupRemove').onclick=()=>{const rec=levelRecord(),groups=groupRecords();if(!rec||!groups.length)return;if(!confirm('Remove selected group? This changes the level wave/group structure and may make it unplayable.'))return;rec.children.splice(rec.children.indexOf(groups[selectedGroupIndex]),1);rec.changed=true;updateDirty();renderGroups();render(rec.children)};
function placedZombies(){const rec=levelRecord();return rec?rec.children.filter(f=>f.num===10&&f.children?.some(g=>g.num===7&&gameCatalog.zombies.includes(g.text))):[]}
function renderSpawns(){const area=$('spawnList');area.replaceChildren();const list=placedZombies();$('spawnStatus').textContent=list.length+' zombie starting placements found (field 10).';list.forEach((f,i)=>{const n=getPlacement(f,7),r=getPlacement(f,2),c=getPlacement(f,3);const line=document.createElement('div');line.className='catalogItem';line.style.display='flex';line.style.justifyContent='space-between';const txt=document.createElement('span');txt.textContent=shown(n)+' · row '+(r+1)+' col '+(c+1);addPortrait(txt,n,'zombies');const del=document.createElement('button');del.textContent='Remove';del.onclick=()=>{const rec=levelRecord();rec.children.splice(rec.children.indexOf(f),1);rec.changed=true;updateDirty();renderSpawns();renderLawn()};line.append(txt,del);area.append(line)})}
$('spawnChoose').onclick=()=>{catalogPurpose='wave';openCatalog('zombies')};$('spawnAdd').onclick=()=>{const rec=levelRecord(),n=chosenWaveZombie,r=Number($('spawnRow').value)-1,c=Number($('spawnCol').value)-1;if(!rec)return alert('Choose a WaveDatabase level.');if(releaseLocked(n)||!gameCatalog.zombies.includes(n))return alert('First choose a zombie using the searchable zombie picker in the wave editor.');if(!Number.isInteger(r)||r<0||r>4||!Number.isInteger(c)||c<0||c>19)return alert('Row 1–5, column 1–20.');if(!released(n)&&trustedUpcoming.has(normalizeId(n))&&!confirm('UNTESTED zombie may white-screen this level. Continue?'))return;const f={num:10,wire:2,children:[],value:new Uint8Array(),text:null,changed:true,raw:new Uint8Array()};setPlacement(f,2,r);setPlacement(f,3,c);setPlacement(f,7,n);rec.children.push(f);rec.changed=true;updateDirty();renderSpawns();renderLawn();$('spawnStatus').textContent='Added '+n+' as a starting placement. This is NOT a timed wave spawn.'};
async function exploreDb(name){if(!zip)return alert('Import your ZIP first.');const path=entries.find(p=>p.split('/').pop().startsWith(name+'-'));if(!path)return $('exploreStatus').textContent=name+' not found in ZIP.';let tree=cache.get(path);if(!tree){const bytes=new Uint8Array(await zip.file(path).async('uint8array'));tree=parse(decodeFile(path,bytes));cache.set(path,tree)}const names=new Set();walkText(tree,f=>{if(f.text&&f.text.length<100&&/^[\w .'-]{3,100}$/.test(f.text))names.add(f.text)});const area=$('exploreResults');area.replaceChildren();for(const n of [...names].sort().slice(0,220)){const div=document.createElement('div');div.className='catalogItem';div.textContent=n;area.append(div)}$('exploreStatus').textContent=name+': '+names.size+' text identifiers found; first 220 shown. To edit raw fields, select this database from the main database selector.'}
for(const [id,name] of Object.entries({exploreHazards:'PerksAndHazardsConfig',exploreLayouts:'LevelLayoutDatabase',exploreTypes:'LevelTypeDatabase',exploreRewards:'BattleRewardsConfig',exploreCombat:'CombatDatabase'}))$(id).onclick=()=>exploreDb(name);

function populateLevels(){let filter=$('levelSearch').value.toLowerCase();let sel=$('levelSelect');sel.innerHTML='';let items=matches.filter(x=>adventureDisplay(x).toLowerCase().includes(filter));for(let m of items.slice(0,1500)){let o=document.createElement('option');o.value=String(matches.indexOf(m));o.textContent=adventureDisplay(m);sel.appendChild(o)}sel.disabled=!items.length;$('levelCount').textContent=items.length+' matching references (showing first 1500)';if(!items.length){chooseLevel(null);return}let choice=items.includes(selected)?selected:(items.find(m=>m.label==='Arc01_Issue_01_Level0001_CU45R')||items[0]);sel.value=String(matches.indexOf(choice));chooseLevel(choice)}
function updateDirty(){let n=0;for(let [p,obj] of cache)if(obj.some(isDirty))n++;$('dirtyBadge').textContent=n?n+' modified database(s)':'No edits';$('exportBtn').disabled=!zip;$('resetBtn').disabled=!zip}
function render(fields,depth=7){let container=$('fields');container.replaceChildren();let count=0;function renderFields(arr,holder,level){for(let f of arr){if(++count>4000){let p=document.createElement('p');p.textContent='Large record: showing first 4000 fields.';holder.append(p);return}if(f.children){let det=document.createElement('details');det.open=level<2;let summary=document.createElement('summary');summary.textContent='Field '+f.num+' · nested message ('+f.children.length+' fields)';det.append(summary);let inner=document.createElement('div');inner.className='sub';det.append(inner);holder.append(det);if(level<depth)renderFields(f.children,inner,level+1);else{let btn=document.createElement('button');btn.textContent='Expand nested fields';btn.onclick=()=>{btn.remove();renderFields(f.children,inner,level+1)};inner.append(btn)}continue}let row=document.createElement('div');row.className='field';let name=document.createElement('small');name.textContent='Field '+f.num+' · '+(f.wire===0?'integer':f.wire===2?(f.text!==null?'text':'binary'):'fixed');row.append(name);if(f.wire===0||f.text!==null){let input=document.createElement('input');input.value=f.wire===0?String(f.value):f.text;input.title='Original protobuf field '+f.num;input.onchange=()=>{try{if(f.wire===0){if(!/^-?\d+$/.test(input.value))throw Error('Enter an integer');f.value=BigInt(input.value)}else{f.text=input.value;f.value=te.encode(input.value)}f.changed=true;updateDirty();$('info').textContent='Edited field '+f.num+'. Export to save changes.'}catch(e){alert(e.message)}};row.append(input)}else{let s=document.createElement('small');s.textContent=f.value.length+' bytes (preserved)';row.append(s)}let meta=document.createElement('small');meta.textContent=f.wire===2?'wire 2':'wire '+f.wire;row.append(meta);holder.append(row)}}renderFields(fields,container,0)}
$('zipInput').onchange=async e=>{try{let file=e.target.files[0];if(!file)return;$('loadStatus').textContent='Reading ZIP…';zip=await JSZip.loadAsync(await file.arrayBuffer());entries=Object.keys(zip.files).filter(p=>!zip.files[p].dir&&seedFor(p)!==undefined);if(!entries.length)throw Error('No recognized PvZ3 config files found');cache.clear();originals.clear();current=null;root=null;selected=null;let sel=$('configSelect');sel.innerHTML='';const levelFiles=entries.filter(p=>/^(WaveDatabase|RoadTripConfig|LevelLayoutDatabase|BoardMechanicsDatabase|LevelTypeDatabase|PerksAndHazardsConfig|RoguelikeDatabase|BiomeConfig|EventConfigV2|DailyChallengeConfig|WinStreakConfig)-/.test(p.split('/').pop()));for(let p of levelFiles.sort()){let opt=document.createElement('option');opt.value=p;opt.textContent=p.split('/').pop().split('-')[0];sel.append(opt)}sel.disabled=false;setStatus('Loaded ZIP. Showing '+levelFiles.length+' level-related databases; all other files will be preserved during export.');let wave=levelFiles.find(p=>p.includes('WaveDatabase-'))||levelFiles[0];sel.value=wave;await buildCatalog();await loadDatabase(wave);await loadLayoutChoices();try{await crInitialize()}catch(rewardError){$('crStatus').textContent='Reward loading failed: '+rewardError.message;console.error(rewardError)}}catch(err){zip=null;entries=[];fail('Import failed: '+err.message);console.error(err)}};
$('configSelect').onchange=async e=>{try{await loadDatabase(e.target.value)}catch(err){fail(err.message)}};
function findCurrentLevel(){
 const status=$('findCurrentStatus'),mode=$('findMode').value,num=Number($('findNumber').value);
 if(!zip||!root||!matches.length){status.textContent='Import your config ZIP and load WaveDatabase first.';return}
 if(!Number.isInteger(num)||num<1||num>9999){status.textContent='Enter a valid level number.';return}
 if(mode==='adventure'){
  const id=verifiedAdventureMap.get(num)||inferredAdventureMap.get(num);
  if(!id){status.textContent='Adventure '+num+' has no reliable mapping in this config. Select the correct playable record and use Map selected record to this Adventure level.';return}
  const m=matches.find(x=>x.label===id);
  if(!m){status.textContent='Mapped internal record '+id+' is not in this WaveDatabase.';return}
  $('levelSearch').value='';populateLevels();$('levelSelect').value=String(matches.indexOf(m));chooseLevel(m);
  status.textContent='Adventure '+num+' → '+id+(verifiedAdventureMap.get(num)===id?' (confirmed).':' (sequence-based; verify in game).');$('levelSelect').scrollIntoView({behavior:'smooth',block:'nearest'});return;
 }
 const matching=matches.filter(m=>{const found=m.label.match(/(?:^|_)Level0*(\d+)(?:_|$)/i);if(!found||Number(found[1])!==num)return false;
 if(mode==='lawn')return /^LawnPatrol/i.test(m.label);
 if(mode==='expedition')return /Expedition|Volcano|Campground|Sewers/i.test(m.label)&&!/^Arc\d+_Issue_/i.test(m.label);
 return true;});
 if(!matching.length){status.textContent='No matching internal identifier for '+mode+' '+num+'.';return}
 const m=matching[0];$('levelSearch').value='';populateLevels();$('levelSelect').value=String(matches.indexOf(m));chooseLevel(m);
 status.textContent='Selected '+m.label+' by internal identifier number; game progression is not verified for this mode.';
 $('levelSelect').scrollIntoView({behavior:'smooth',block:'nearest'});
}
$('findCurrentBtn').onclick=findCurrentLevel;
$('findNumber').addEventListener('keydown',e=>{if(e.key==='Enter')findCurrentLevel()});
$('levelSearch').oninput=populateLevels;
$('levelSelect').onchange=e=>chooseLevel(matches[Number(e.target.value)]);
$('showAllBtn').onclick=()=>{selected=null;$('editorTitle').textContent=current.split('/').pop().split('-')[0];$('info').textContent='Full database root. Edit with care.';render(root,3)};
$('showLevelBtn').onclick=()=>{if(selected)render(selected.path.length?atPath(root,selected.path).children:root)};
$('resetBtn').onclick=async()=>{if(!confirm('Discard all unsaved edits and reload original data?'))return;cache.clear();current=null;await loadDatabase($('configSelect').value)};
$('exportBtn').onclick=async()=>{try{let changed=[...cache].filter(([p,fields])=>fields.some(isDirty));if(!changed.length){alert('Make an edit before exporting.');return}let out=new JSZip();for(let [path,obj] of Object.entries(zip.files)){if(obj.dir){out.folder(path);continue}let replacement=cache.get(path);if(replacement&&replacement.some(isDirty))out.file(path,encodeFile(path,serialize(replacement)));else out.file(path,await obj.async('uint8array'))}let blob=await out.generateAsync({type:'blob',compression:'DEFLATE',compressionOptions:{level:6}});let url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='PvZ3_LevelStudio_EDITED.zip';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);$('info').textContent='Exported '+changed.length+' modified database(s), with original binary encoding restored.'}catch(err){alert('Export failed: '+err.message);console.error(err)}};

// v0.5: verified WaveDatabase field 35 (packed numeric mechanic IDs), field 61 (named parameters).
const HORDE_FAMILIES=[['Frontyard',16],['Campground',17],['Volcano',18],['Sewers',19],['Snowy (experimental)',20],['Ducky Tube',23],['Swinging',24]];
let paramCatalog=[],strengthMatch=null,randomPreview=null;
function makeField(num,wire,val){const f={num,wire,raw:new Uint8Array(),value:wire===0?BigInt(val):wire===2?te.encode(String(val)):val,children:null,text:wire===2?String(val):null,changed:true};return f}
function packedNumbers(f){if(!f||f.wire!==2)return [];const out=[];let i=0;try{while(i<f.value.length){const [n,j]=readVar(f.value,i);out.push(Number(n));i=j}}catch{return []}return out}
function makePacked(num,values){const f=makeField(num,2,'');f.value=Uint8Array.from(values.flatMap(n=>varBytes(BigInt(n))));f.text=null;return f}
function hordeFields(rec){return rec.children.filter(f=>f.num===35&&f.wire===2)}
function hordeIds(rec){return hordeFields(rec).flatMap(packedNumbers)}
function parameterNames(rec){return rec.children.filter(f=>f.num===61&&f.text!==null).map(f=>f.text)}
function waveTree(){const path=entries.find(p=>p.split('/').pop().startsWith('WaveDatabase-'));return path?cache.get(path):null}
async function cachedDb(prefix){const path=entries.find(p=>p.split('/').pop().startsWith(prefix+'-'));if(!path)return null;let tree=cache.get(path);if(!tree){const bytes=new Uint8Array(await zip.file(path).async('uint8array'));originals.set(path,bytes);tree=parse(decodeFile(path,bytes));cache.set(path,tree)}return {path,tree}}
function waveRecords(tree){const found=[];function walk(fields,depth){if(depth>8)return;for(const f of fields){if(f.children){const labels=f.children.filter(x=>x.text&&/^(Arc\d+_Issue_|Expedition|LawnPatrol|WinStreak|zombiehorde_)/i.test(x.text));if(labels.length&&f.children.some(x=>x.num===35||x.num===61||x.num===2))found.push({rec:f,label:labels[0].text});else walk(f.children,depth+1)}}}walk(tree,0);return found}
function currentWaveRecord(){if(!current?.includes('WaveDatabase')||!selected)return null;const r=levelRecord();return r?.children?r:null}
let customParameterNames=new Set(),pendingParamChoices=null,strengthChoices=[];
function refreshParameterCatalog(){const w=waveTree();if(!w)return;const names=new Set(customParameterNames);for(const {rec} of waveRecords(w))for(const n of parameterNames(rec))names.add(n);paramCatalog=[...names].sort()}
function rememberParameterChoices(){const rec=currentWaveRecord();if(!rec)return;if(!pendingParamChoices)pendingParamChoices=new Set(parameterNames(rec));for(const c of $('paramOptions').querySelectorAll('input[data-param]')){if(c.checked)pendingParamChoices.add(c.dataset.param);else pendingParamChoices.delete(c.dataset.param)}}

// v0.9: stage choices are taken from the actual level record stage field (11).
let stageChoices=[],layoutChoices=[];
async function refreshStagePicker(){
 const select=$('stageSelect');if(!select)return;const db=await cachedDb('WaveDatabase');if(!db)return;
 const all=new Set();for(const {rec} of waveRecords(db.tree)){for(const f of rec.children||[])if(f.num===11&&f.text)all.add(f.text)}
 stageChoices=[...all].sort();const rec=currentWaveRecord();const stage=rec?.children?.find(f=>f.num===11&&f.text);
 select.replaceChildren();for(const v of stageChoices)select.add(new Option(v,v));
 if(stage&&!all.has(stage.text))select.add(new Option(stage.text,stage.text));
 if(stage)select.value=stage.text;
 $('stageStatus').textContent=stage?'Current stage: '+stage.text+' · '+stageChoices.length+' identifiers found in existing levels.':'No field-11 stage found for this level; no stage change will be made.';
}
$('stageApply').onclick=()=>{const rec=currentWaveRecord();if(!rec)return alert('Choose a WaveDatabase level first.');const f=rec.children.find(x=>x.num===11&&x.text);if(!f)return alert('No existing stage field 11; refusing to invent one.');const next=$('stageSelect').value;if(!stageChoices.includes(next))return alert('Choose a known stage.');if(next===f.text)return;const before=f.text;f.text=next;f.value=te.encode(next);f.changed=true;rec.changed=true;updateDirty();renderEasy();$('stageStatus').textContent='Stage changed from '+before+' to '+next+'. Export to save.'};
$('stageRefresh').onclick=()=>refreshStagePicker().catch(e=>$('stageStatus').textContent=e.message);
// LevelLayoutDatabase: preserve unknown protobuf fields and edit only observed placement fields.
// layoutChoices is declared alongside stageChoices above.
async function loadLayoutChoices(){const db=await cachedDb('LevelLayoutDatabase');if(!db)return;layoutChoices=db.tree.filter(f=>f.children?.some(c=>c.num===1&&c.text)).map(f=>({rec:f,name:f.children.find(c=>c.num===1&&c.text)?.text})).filter(x=>x.name);renderLayoutChoices();}
function selectedLayout(){return layoutChoices.find(x=>x.name===$('layoutSelect').value)||null}
function layoutPositions(rec){const out=[];for(const f of rec.children||[])if(f.num===2&&f.children){const row=f.children.find(x=>x.num===2&&x.wire===0),col=f.children.find(x=>x.num===3&&x.wire===0),obj=f.children.find(x=>x.num===7&&x.text);if(row&&col)out.push({field:f,r:Number(row.value),c:Number(col.value),name:obj?.text||''})}return out}
function renderLayoutChoices(){const q=$('layoutSearch').value.toLowerCase(),sel=$('layoutSelect'),old=sel.value;sel.replaceChildren();for(const x of layoutChoices)if(x.name.toLowerCase().includes(q))sel.add(new Option(x.name,x.name));if([...sel.options].some(o=>o.value===old))sel.value=old;renderLayoutPreview()}
function renderLayoutPreview(){const box=$('layoutPreview');box.replaceChildren();const item=selectedLayout();if(!item){$('layoutStatus').textContent='No matching layout';return}const positions=layoutPositions(item.rec);const map=new Map();for(const p of positions){const k=p.r+','+p.c;map.set(k,[...(map.get(k)||[]),p])}for(let r=0;r<5;r++)for(let c=0;c<12;c++){const cell=document.createElement('button');cell.type='button';cell.className='lt';const here=map.get(r+','+c)||[];if(here.length){cell.classList.add('filled');cell.textContent=here.length>1?'×'+here.length:'◆';cell.title=here.map(p=>p.name).join(', ');addPortrait(cell,here[0].name,undefined,true)}else cell.title='Empty';cell.onclick=()=>editLayoutTile(r,c);box.append(cell)}const refs=item.rec.children.filter(x=>x.text&&x.num!==1).map(x=>x.text);$('layoutStatus').textContent=item.name+' · '+positions.length+' placement records · '+refs.slice(0,5).join(' · ')+(positions.some(p=>p.r>4||p.c>11)?' · Out-of-preview positions preserved':'')}
function editLayoutTile(r,c){const item=selectedLayout();if(!item)return;const brush=$('layoutBrush').value;const hits=layoutPositions(item.rec).filter(p=>p.r===r&&p.c===c);if(brush==='inspect'){alert('Row '+(r+1)+', col '+(c+1)+': '+(hits.map(p=>p.name).join(', ')||'empty'));return}if(brush==='erase'){for(const hit of hits)item.rec.children.splice(item.rec.children.indexOf(hit.field),1)}else{const name=$('layoutObject').value.trim();if(!/^[a-zA-Z][a-zA-Z0-9_]{0,90}$/.test(name))return alert('Enter an actual object identifier.');const sample=layoutPositions(item.rec).find(p=>p.name===name)?.field||layoutPositions(item.rec)[0]?.field;if(!sample)return alert('This layout has no placement template. Choose a populated layout to duplicate first.');const copy=cloneField(sample);setPlacement(copy,2,r);setPlacement(copy,3,c);setPlacement(copy,7,name);item.rec.children.push(copy)}item.rec.changed=true;updateDirty();renderLayoutPreview()}
$('layoutSearch').oninput=renderLayoutChoices;$('layoutSelect').onchange=renderLayoutPreview;
$('layoutRefresh').onclick=()=>loadLayoutChoices().catch(e=>alert(e.message));
$('layoutDuplicate').onclick=()=>{const item=selectedLayout();if(!item)return;const name=prompt('New unique layout identifier:',item.name+'_custom');if(!name)return;if(!/^[a-zA-Z][a-zA-Z0-9_]{0,100}$/.test(name)||layoutChoices.some(x=>x.name===name))return alert('Identifier invalid or already exists.');const db=cache.get(entries.find(p=>p.split('/').pop().startsWith('LevelLayoutDatabase-')));if(!db)return;const copy=cloneField(item.rec);const id=copy.children.find(f=>f.num===1&&f.text);id.text=name;id.value=te.encode(name);id.changed=true;copy.changed=true;db.splice(db.indexOf(item.rec)+1,0,copy);layoutChoices.push({rec:copy,name});$('layoutSearch').value='';renderLayoutChoices();$('layoutSelect').value=name;renderLayoutPreview();updateDirty()};
$('layoutRename').onclick=()=>{const item=selectedLayout();if(!item)return;const name=prompt('New identifier (references elsewhere are NOT automatically rewritten):',item.name);if(!name||name===item.name)return;if(!/^[a-zA-Z][a-zA-Z0-9_]{0,100}$/.test(name)||layoutChoices.some(x=>x.name===name))return alert('Invalid or duplicate identifier');if(!confirm('Rename the layout definition only? Other database references may still use the old name.'))return;const f=item.rec.children.find(f=>f.num===1&&f.text);f.text=name;f.value=te.encode(name);f.changed=true;item.rec.changed=true;item.name=name;renderLayoutChoices();$('layoutSelect').value=name;renderLayoutPreview();updateDirty()};
/* Disabled unsafe root-record deletion: const item=selectedLayout();if(!item)return;if(!confirm('Delete layout '+item.name+'? Other references may depend on it.'))return;const db=cache.get(entries.find(p=>p.split('/').pop().startsWith('LevelLayoutDatabase-')));db.splice(db.indexOf(item.rec),1);layoutChoices=layoutChoices.filter(x=>x!==item);if(db.length)db[0].changed=true;renderLayoutChoices();updateDirty()}; */
$('layoutStamp').onclick=()=>{const item=selectedLayout(),rec=levelRecord();if(!item||!rec)return alert('Select a WaveDatabase level and a layout first.');const positions=layoutPositions(item.rec);if(!positions.length)return alert('This layout has no tile placements.');if(!confirm('Copy '+positions.length+' tile placements from '+item.name+' into the selected level? This does not change engine layout references.'))return;const names=new Set(positions.map(p=>p.name));if($('layoutReplace').checked)rec.children=rec.children.filter(f=>!(f.num===10&&f.children&&names.has(getPlacement(f,7))));let added=0;for(const p of positions){const f=cloneField(p.field);f.num=10;f.changed=true;rec.children.push(f);added++}rec.changed=true;updateDirty();renderLawn();renderEasy();$('layoutStatus').textContent='Copied '+added+' starting placements into selected level. Export ZIP to save.'};
$('layoutRandomize').onclick=()=>{const item=selectedLayout();if(!item)return;const positions=layoutPositions(item.rec);if(!positions.length)return;if(!confirm('Shuffle positions of '+positions.length+' objects in this shared layout definition?'))return;for(const p of positions){setPlacement(p.field,2,Math.floor(Math.random()*5));setPlacement(p.field,3,Math.floor(Math.random()*12))}item.rec.changed=true;updateDirty();renderLayoutPreview()};

function renderMechanics(keepChoices=false){const rec=currentWaveRecord(),h=$('hordeOptions'),p=$('paramOptions');if(keepChoices)rememberParameterChoices();else pendingParamChoices=null;h.replaceChildren();p.replaceChildren();if(!rec){$('mechanicStatus').textContent='Select a WaveDatabase level.';return}refreshParameterCatalog();const ids=hordeIds(rec),params=parameterNames(rec),chosen=pendingParamChoices||new Set(params);for(const [name,id] of HORDE_FAMILIES){if(STANDARD&&id===20)continue;const l=document.createElement('label'),c=document.createElement('input');c.type='checkbox';c.dataset.horde=String(id);c.checked=ids.includes(id);l.append(c,document.createTextNode(name+(STANDARD?'':' · ID '+id)));addPortrait(l,name,'zombies');h.append(l)}const filter=$('paramSearch').value.toLowerCase();for(const name of new Set([...paramCatalog,...params,...chosen])){if((STANDARD&&/^fog/i.test(name))||!name.toLowerCase().includes(filter))continue;const l=document.createElement('label'),c=document.createElement('input');c.type='checkbox';c.dataset.param=name;c.checked=chosen.has(name);c.onchange=()=>{if(!pendingParamChoices)pendingParamChoices=new Set(params);if(c.checked)pendingParamChoices.add(name);else pendingParamChoices.delete(name)};l.append(c,document.createTextNode(STANDARD?friendly(name):name));addPortrait(l,name,'gimmicks');p.append(l)}$('mechanicStatus').textContent='Level: '+ids.length+' numeric mechanics, '+params.length+' named parameters. Select hazards and press Save; additions persist through filtering.'}
$('paramSearch').oninput=()=>renderMechanics(true);
$('reloadMechanics').onclick=()=>renderMechanics(false);
$('addParam').onclick=()=>{const n=$('customParam').value.trim();if(!n||!/^[\w-]{2,100}$/.test(n))return alert('Enter a valid internal parameter name.');rememberParameterChoices();customParameterNames.add(n);pendingParamChoices.add(n);$('paramSearch').value='';renderMechanics(true);$('mechanicStatus').textContent='Added '+n+' to pending parameters. Press Save Horde & parameters, then export ZIP.'};
$('saveMechanics').onclick=()=>{const rec=currentWaveRecord();if(!rec)return alert('Choose a WaveDatabase level.');rememberParameterChoices();const old=hordeIds(rec),nonHordes=old.filter(n=>(STANDARD&&n===20)||!HORDE_FAMILIES.some(h=>h[1]===n)),chosen=[...$('hordeOptions').querySelectorAll('input:checked')].map(c=>Number(c.dataset.horde)),params=[...pendingParamChoices];const original35=rec.children.find(f=>f.num===35&&f.wire===2);const existing61=rec.children.filter(f=>f.num===61&&f.wire===2);const wanted=[...nonHordes,...chosen];if(original35){original35.value=Uint8Array.from(wanted.flatMap(n=>varBytes(BigInt(n))));original35.text=null;original35.changed=true}else if(wanted.length)rec.children.push(makePacked(35,wanted));const wantedParams=new Set(params);for(const f of existing61){if(!wantedParams.has(f.text))rec.children.splice(rec.children.indexOf(f),1)}const kept=new Set(rec.children.filter(f=>f.num===61&&f.text!==null).map(f=>f.text));for(const n of params)if(!kept.has(n))rec.children.push(makeField(61,2,n));rec.changed=true;pendingParamChoices=null;updateDirty();renderMechanics(false);$('mechanicStatus').textContent='Saved '+chosen.length+' Horde families and '+params.length+' environmental parameters to WaveDatabase. Export ZIP.'};
// Strength records are selected from actual RoadTrip assignments rather than guessed by level name.
function allStrengthRefs(fields,depth=0,found=[],ancestors=[]){if(depth>16)return found;for(const f of fields){if(!f.children)continue;const arr=f.children;for(const x of arr){if(x.wire!==0||String(x.value)!=='1163751160')continue;const candidates=arr.filter(z=>z!==x&&z.wire===0&&Number(z.value)>=1&&Number(z.value)<=20);if(candidates.length===1)found.push({id:x,value:candidates[0],parent:f,ancestors:[...ancestors,f]})}allStrengthRefs(arr,depth+1,found,[...ancestors,f])}return found}
function hasTextInTree(fields,text,depth=0){if(depth>15)return false;return fields.some(f=>f.text===text||(f.children&&hasTextInTree(f.children,text,depth+1)))}
function battleStrengthMatches(tree,label){const refs=allStrengthRefs(tree);const match=/^Arc\d+_Issue_\d+_Level(\d+)/.exec(label||'');if(match){const main=refs.filter(r=>modeForStrengthRef(r)==='MainAdventure');const idx=Number(match[1])-1;if(main[idx])return [main[idx]]}return refs.filter(r=>r.ancestors.some(a=>a.children?.some(f=>f.text===label)))}
function strengthDescription(ref,index){const texts=[];for(const a of ref.ancestors){for(const f of a.children||[])if(f.text&&/^(MainAdventure|Expedition|LawnPatrol|WinStreak|Weekly|zombiehorde|Arc\d+_Issue_)/i.test(f.text)&&!texts.includes(f.text))texts.push(f.text)}return '#'+(index+1)+' · '+(texts.slice(0,2).join(' / ')||'RoadTrip battle')+' · Strength '+ref.value.value}
async function loadStrengthChoices(){if(!zip)throw Error('Import a ZIP first');const db=await cachedDb('RoadTripConfig');if(!db)throw Error('RoadTripConfig missing');strengthChoices=allStrengthRefs(db.tree);renderStrengthChoices();$('strengthStatus').textContent='Found '+strengthChoices.length+' numbered Strength of the Horde assignments in RoadTripConfig. Choose the actual battle, then edit.'}
function renderStrengthChoices(){const sel=$('strengthBattle'),q=$('strengthFilter').value.toLowerCase(),old=sel.value;sel.replaceChildren();strengthChoices.forEach((r,i)=>{const label=strengthDescription(r,i);if(label.toLowerCase().includes(q))sel.add(new Option(label,String(i)))});if([...sel.options].some(o=>o.value===old))sel.value=old;else if(sel.options.length)sel.selectedIndex=0;selectStrengthChoice()}
function selectStrengthChoice(){const i=Number($('strengthBattle').value);strengthMatch=strengthChoices[i]?{ref:strengthChoices[i]}:null;if(strengthMatch)$('strengthValue').value=String(strengthMatch.ref.value.value)}
$('strengthFilter').oninput=renderStrengthChoices;
$('strengthBattle').onchange=selectStrengthChoice;
$('strengthList').onclick=()=>loadStrengthChoices().catch(e=>$('strengthStatus').textContent=e.message);
$('strengthRead').onclick=()=>loadStrengthChoices().catch(e=>$('strengthStatus').textContent=e.message);
$('strengthSave').onclick=()=>{const n=Number($('strengthValue').value);if(!strengthMatch)return alert('Choose a RoadTrip battle from the list first.');if(!Number.isInteger(n)||n<1||n>20)return alert('Strength must be 1–20');strengthMatch.ref.value.value=BigInt(n);strengthMatch.ref.value.changed=true;for(const ancestor of strengthMatch.ref.ancestors||[])ancestor.changed=true;updateDirty();renderStrengthChoices();$('strengthStatus').textContent='Saved Strength '+n+' to the selected RoadTrip battle. Export ZIP.'};
// Manual-only editor: obsolete tab handler removed.
// Randomizer tab intentionally removed.
function seededRandom(seed){let h=2166136261;for(const c of seed){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return ()=>{h+=0x6D2B79F5;let t=h;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return ((t^t>>>14)>>>0)/4294967296}}
function shuffled(arr,rng){return [...arr].sort(()=>rng()-.5)}
function chooseUnique(pool,count,rng){const a=[...pool],out=[];while(a.length&&out.length<count)out.push(a.splice(Math.floor(rng()*a.length),1)[0]);return out}
function rndInt(a,b,rng){return a+Math.floor(rng()*(b-a+1))}
function rndFlags(){return Object.fromEntries(['Hazards','Hordes','Basics','Strength','Zombies','Plants','Waves','Placements','Variants','CrossBiome','Experimental','KeepOriginal'].map(k=>[k,$('rnd'+k).checked]))}
function levelFamily(name){const n=name.toLowerCase();return n.includes('volcano')?'volcano':n.includes('sewer')?'sewer':n.includes('camp')?'camp':n.includes('snow')?'snow':null}
function selectedTargets(records,scope){if(scope==='one'){if(!selected)return [];return records.filter(x=>x.label===selected.label)}if(scope==='mode'&&selected){const p=selected.label.split('_').slice(0,3).join('_');return records.filter(x=>x.label.startsWith(p))}return records}
async function makeRandomPreview(){if(!zip||!entries.length)throw Error('ZIP has not finished loading. Import a config ZIP and wait for the Loaded message.');const db=await cachedDb('WaveDatabase');if(!db)throw Error('WaveDatabase missing');const flags=rndFlags(),rng=seededRandom($('rndSeed').value),min=Number($('rndMin').value),max=Number($('rndMax').value),hCount=Number($('rndHordeCount').value),pCount=Number($('rndHazardCount').value);if(!Number.isInteger(min)||!Number.isInteger(max)||min<1||max>20||min>max)throw Error('Strength range must be within 1–20, minimum <= maximum.');if(!Number.isInteger(hCount)||hCount<1||hCount>7||!Number.isInteger(pCount)||pCount<0||pCount>8)throw Error('Invalid Horde or hazard count.');refreshParameterCatalog();const records=waveRecords(db.tree),targets=selectedTargets(records,$('rndScope').value);if(!targets.length)throw Error('No matching level records for this scope.');const allH=HORDE_FAMILIES.map(h=>h[1]).filter(n=>flags.Experimental||n!==20);let pool=paramCatalog.filter(n=>flags.Variants||!/_\w+$/.test(n));if(!flags.CrossBiome){const fam=levelFamily(selected?.label||'');if(fam)pool=pool.filter(n=>!/(volcano|sewer|camp|snow)/i.test(n)||n.toLowerCase().includes(fam))}const plans=[];for(const {rec,label} of targets){const plan={rec,label,oldH:hordeIds(rec),oldP:parameterNames(rec),changes:[],strength:null};if(flags.Hordes||flags.Basics){plan.newH=chooseUnique(allH,flags.Basics?1:hCount,rng);if(flags.KeepOriginal)plan.newH=[...new Set([...plan.oldH,...plan.newH])];plan.changes.push('Horde IDs: '+plan.newH.join(', '))}if(flags.Hazards){plan.newP=chooseUnique(pool,pCount,rng);if(flags.KeepOriginal)plan.newP=[...new Set([...plan.oldP,...plan.newP])];plan.changes.push('Parameters: '+(plan.newP.join(', ')||'(none)'))}if(flags.Strength){plan.strengthValue=rndInt(min,max,rng);plan.changes.push('Strength: '+plan.strengthValue+' (match required)')}if(flags.Waves)plan.changes.push('Wave group order: shuffled');if(flags.Placements)plan.changes.push('Starting placements: shuffled positions');if(flags.Zombies||flags.Plants)plan.changes.push('Existing entity identifiers: randomized');plans.push(plan)}return {plans,flags,seed:$('rndSeed').value,scope:$('rndScope').value}}
$('rndPreview').onclick=async()=>{try{if($('zipInput').files?.length&&!zip){$('rndStatus').textContent='ZIP selected but not loaded yet. Waiting for import to finish…';}randomPreview=await makeRandomPreview();const list=$('rndPreviewList');list.replaceChildren();for(const p of randomPreview.plans.slice(0,120)){const el=document.createElement('div');el.className='catalogItem';el.textContent=p.label+' → '+p.changes.join(' | ');list.append(el)}$('rndStatus').textContent=randomPreview.plans.length+' level plans created. Preview shows first 120. Changes are not applied yet.';$('rndApply').disabled=false}catch(e){$('rndStatus').textContent='Preview failed: '+e.message;randomPreview=null;$('rndApply').disabled=true}};
$('rndClear').onclick=()=>{randomPreview=null;$('rndApply').disabled=true;$('rndPreviewList').replaceChildren();$('rndStatus').textContent='Preview cleared.'};
$('rndApply').onclick=async()=>{if(!randomPreview)return;try{const {plans,flags}=randomPreview;let strengthCount=0,strengthSkipped=0,changed=0;const road=flags.Strength?await cachedDb('RoadTripConfig'):null;for(const p of plans){const rec=p.rec;let touched=false;if(p.newH){const other=hordeIds(rec).filter(n=>!HORDE_FAMILIES.some(h=>h[1]===n));rec.children=rec.children.filter(f=>f.num!==35||f.wire!==2);const ids=[...new Set([...other,...p.newH])];if(ids.length)rec.children.push(makePacked(35,ids));touched=true}if(p.newP){rec.children=rec.children.filter(f=>f.num!==61||f.wire!==2);for(const n of p.newP)rec.children.push(makeField(61,2,n));touched=true}if(flags.Waves){const indices=rec.children.map((f,i)=>f.num===2?i:-1).filter(i=>i>=0),sh=shuffled(indices.map(i=>rec.children[i]),seededRandom(randomPreview.seed+p.label));indices.forEach((i,j)=>rec.children[i]=sh[j]);if(indices.length>1)touched=true}if(flags.Placements){const pos=rec.children.filter(f=>f.num===10&&f.children);const rng=seededRandom(randomPreview.seed+p.label+'placements');const coords=pos.map(f=>f.children.filter(x=>x.num===2||x.num===3).map(x=>x.value));const shuffledCoords=shuffled(coords,rng);pos.forEach((f,i)=>{const xy=f.children.filter(x=>x.num===2||x.num===3);if(xy.length===2&&shuffledCoords[i]?.length===2){xy[0].value=shuffledCoords[i][0];xy[1].value=shuffledCoords[i][1];xy[0].changed=xy[1].changed=true;touched=true}})}if(flags.Zombies||flags.Plants){const rng=seededRandom(randomPreview.seed+p.label+'entities');walkText(rec.children,f=>{const kind=gameCatalog.zombies.includes(f.text)?'Zombies':gameCatalog.plants.includes(f.text)?'Plants':null;if(kind&&flags[kind]){const pool=gameCatalog[kind.toLowerCase()].filter(n=>!['silversword'].includes(normalizeId(n))&&!releaseLocked(n));if(pool.length){const n=pool[Math.floor(rng()*pool.length)];f.text=n;f.value=te.encode(n);f.changed=true;touched=true}}})}if(flags.Strength&&road){const found=battleStrengthMatches(road.tree,p.label);if(found.length===1){found[0].value.value=BigInt(p.strengthValue);found[0].value.changed=true;for(const ancestor of found[0].ancestors||[])ancestor.changed=true;strengthCount++}else strengthSkipped++}if(touched){rec.changed=true;changed++}}updateDirty();if(current?.includes('WaveDatabase')){renderMechanics();renderLawn();renderGroups();renderSpawns()}$('rndStatus').textContent='Applied '+changed+' WaveDatabase edits. Strength matched: '+strengthCount+'; skipped (no unique battle match): '+strengthSkipped+'. Export ZIP to save. Changes are experimental; game compatibility is untested.';$('rndApply').disabled=true;randomPreview=null}catch(e){$('rndStatus').textContent='Apply failed: '+e.message;console.error(e)}};
const oldChooseLevel=chooseLevel;chooseLevel=function(m){strengthMatch=null;oldChooseLevel(m);renderMechanics()};

// v0.8: WaveDatabase field 68 is the level's actual loaded zombie roster.
let rosterChosen='';
function loadedZombieFields(rec){return rec?.children?.filter(f=>f.num===68&&f.wire===2&&f.text!==null)||[]}
function renderLoadedRoster(){const rec=currentWaveRecord(),area=$('rosterList');area.replaceChildren();const list=loadedZombieFields(rec);$('rosterStatus').textContent=rec?`${list.length} dynamic zombie pool identifiers (field 68). Add/remove directly; duplicates are allowed.`:'Select a WaveDatabase level.';
 for(const f of list){const row=document.createElement('div');row.className='catalogItem';row.style.display='flex';row.style.alignItems='center';row.style.justifyContent='space-between';row.style.gap='8px';const name=document.createElement('span');name.textContent=shown(f.text);addPortrait(name,f.text,'zombies');const del=document.createElement('button');del.type='button';del.textContent='Remove';del.onclick=()=>{rec.children.splice(rec.children.indexOf(f),1);rec.changed=true;updateDirty();renderLoadedRoster();renderEasy()};row.append(name,del);area.append(row)}
 const plants=$('rosterPlants');plants.replaceChildren();for(const name of gameCatalog.plants){const item=document.createElement('div');item.className='catalogItem';item.textContent=shown(name);addPortrait(item,name,'plants');plants.append(item)}
}
$('rosterPick').onclick=()=>{catalogPurpose='roster';pickerCallback=name=>{rosterChosen=name;$('rosterChosen').textContent='Selected: '+name};openCatalog('zombies');if(!gameCatalog.zombies.length)$('catalogResults').textContent='No zombie catalog entries found. Re-import the original config ZIP.';};
$('rosterAdd').onclick=()=>{const rec=currentWaveRecord();if(!rec)return alert('Choose a WaveDatabase level.');if(releaseLocked(rosterChosen)||!gameCatalog.zombies.includes(rosterChosen))return alert('Choose a zombie from the vanilla catalog first.');rec.children.push(makeField(68,2,rosterChosen));rec.changed=true;updateDirty();renderLoadedRoster();renderEasy();$('rosterStatus').textContent='Added '+rosterChosen+' to dynamic zombie pool field 68. Export ZIP to save.'};
$('rosterReload').onclick=renderLoadedRoster;
$('rosterAll').onclick=()=>{
 const rec=currentWaveRecord();
 if(!rec){$('rosterStatus').textContent='Select a WaveDatabase level before applying the template.';return}
 const names=[...new Set(gameCatalog.zombies.filter(x=>typeof x==='string'&&x.trim()&&!releaseLocked(x)&&(!STANDARD||standardAllowed(x))))];
 if(!names.length){$('rosterStatus').textContent='No zombies found in AlmanacConfig. Import a full original config ZIP first.';return}
 const existing=new Set(loadedZombieFields(rec).map(f=>f.text));
 const missing=names.filter(x=>!existing.has(x));
 if(!missing.length){$('rosterStatus').textContent='This level already has all '+names.length+' catalog zombies loaded.';return}
 if(!confirm('EXPERIMENTAL: Add '+missing.length+' missing zombies to this level\'s field-68 loaded roster? This does not create wave spawns or guarantee the game supports all zombies together.'))return;
 for(const name of missing)rec.children.push(makeField(68,2,name));
 rec.changed=true;updateDirty();renderLoadedRoster();renderEasy();
 $('rosterStatus').textContent='Added '+missing.length+' zombies to this level (total unique catalog zombies: '+names.length+'). Export ZIP to save. Experimental: test with a backup.';
};

// Match hazard names to their numeric BoardMechanicsDatabase definitions.
let mechanicIdsByName=new Map();
async function loadMechanicDefinitions(){const db=await cachedDb('BoardMechanicsDatabase');if(!db)return;mechanicIdsByName.clear();for(const rec of db.tree.filter(f=>f.num===2&&f.children)){const id=rec.children.find(f=>f.num===1&&f.wire===0);const name=rec.children.find(f=>f.num===2&&f.text);if(id&&name)mechanicIdsByName.set(name.text,Number(id.value))}}
function hazardBase(name){if(mechanicIdsByName.has(name))return name;const base=name.replace(/_(?:Easy|Medium|Hard|\d+)$/i,'');return mechanicIdsByName.has(base)?base:null}
function ensureHazardIds(rec,params){const old=hordeIds(rec),ids=new Set(old);let added=0,unknown=[];for(const name of params){const base=hazardBase(name);if(base){const id=mechanicIdsByName.get(base);if(!ids.has(id)){ids.add(id);added++}}else unknown.push(name)}if(added){const f=hordeFields(rec)[0];if(f){f.value=Uint8Array.from([...ids].flatMap(n=>varBytes(BigInt(n))));f.text=null;f.changed=true}else rec.children.push(makePacked(35,[...ids]));rec.changed=true}return {added,unknown}}
// Use the same actual per-mode RoadTrip Strength assignments for selected Adventure levels.
function modeForStrengthRef(ref){for(const a of ref.ancestors){for(const f of a.children||[])if(f.text&&/^(MainAdventure|Expedition[^ ]*|LawnPatrol[^ ]*|WinStreak[^ ]*|Weekly[^ ]*)$/i.test(f.text))return f.text}return ''}
function strengthForLevel(label){const match=/^Arc\d+_Issue_\d+_Level(\d+)/.exec(label||'');if(!match||!strengthChoices.length)return null;const index=Number(match[1])-1;const refs=strengthChoices.filter(r=>modeForStrengthRef(r)==='MainAdventure');return index>=0&&index<refs.length?refs[index]:null}
async function syncSelectedStrength(){if(!zip||!selected)return;await loadStrengthChoices();const ref=strengthForLevel(selected.label);if(ref){const index=strengthChoices.indexOf(ref);$('strengthFilter').value='';renderStrengthChoices();$('strengthBattle').value=String(index);selectStrengthChoice();$('strengthStatus').textContent='Campaign battle '+(Number(/Level(\d+)/.exec(selected.label)?.[1]||0))+' selected by MainAdventure battle order; confirm before saving.'}else $('strengthStatus').textContent='No automatic MainAdventure battle-order match for this identifier. Choose the mode/battle manually.'}
const previousLevelChoose=chooseLevel;chooseLevel=function(m){previousLevelChoose(m);renderLoadedRoster();if(m&&zip)syncSelectedStrength().catch(e=>{$('strengthStatus').textContent='Strength lookup: '+e.message})};
// Patch existing save handlers rather than replace their protobuf preservation logic.
const oldSaveMechanics=$('saveMechanics').onclick;
$('saveMechanics').onclick=async()=>{const rec=currentWaveRecord();if(!rec)return oldSaveMechanics();await loadMechanicDefinitions();rememberParameterChoices();const requested=[...pendingParamChoices];oldSaveMechanics();const result=ensureHazardIds(rec,requested);updateDirty();$('mechanicStatus').textContent+=' Matched '+result.added+' additional numeric board-mechanic IDs.'+(result.unknown.length?' Unknown mechanic IDs: '+result.unknown.join(', ')+'.':'')};
const oldRandomApply=$('rndApply').onclick;
$('rndApply').onclick=async()=>{await loadMechanicDefinitions();if(randomPreview?.flags?.Strength){const road=await cachedDb('RoadTripConfig');if(road)strengthChoices=allStrengthRefs(road.tree)}const preview=randomPreview;await oldRandomApply();if(preview){let added=0;for(const p of preview.plans){if(p.newP){const result=ensureHazardIds(p.rec,p.newP);added+=result.added}}if(added){updateDirty();$('rndStatus').textContent+=' Added '+added+' missing numeric hazard IDs.'}}};


// Level ID Shuffle removed from manual editor.
// v1.0: Reward definition editing and readable lawn tiles.
let rewardDb=null,rewardItems=[];
function rewardWalk(fs,depth=0,trail=[]){if(depth>8)return;for(let i=0;i<fs.length;i++){const f=fs[i];if(f.children?.length){if(depth<=3){const texts=[];function collect(a,d){if(d>2)return;for(const x of a){if(x.text!==null&&x.text!==undefined)texts.push(x.text);if(x.children)collect(x.children,d+1)}}collect(f.children,0);rewardItems.push({f,trail:[...trail,i],label:'Field '+f.num+' · '+(texts.slice(0,3).join(' / ')||f.children.length+' fields')});}rewardWalk(f.children,depth+1,[...trail,i])}}}
function rewardList(){const q=$('rewardSearch').value.toLowerCase(),sel=$('rewardRecord'),prev=sel.value;sel.replaceChildren();rewardItems.forEach((item,i)=>{if(item.label.toLowerCase().includes(q))sel.add(new Option(item.label.slice(0,170),String(i)))});if([...sel.options].some(x=>x.value===prev))sel.value=prev;rewardRender()}
function rewardRender(){const holder=$('rewardFields');holder.replaceChildren();const item=rewardItems[Number($('rewardRecord').value)];if(!item){$('rewardStatus').textContent='No matching reward records.';return}let count=0;function draw(fields,depth){if(depth>5||count>180)return;for(const f of fields){if(++count>180)break;const row=document.createElement('div');row.className='catalogItem';row.style.margin='5px 0';const label=document.createElement('small');label.textContent='Field '+f.num+' · '+(f.children?'nested':f.wire===0?'integer':f.text!==null?'text':'binary');row.append(label);if(f.children){const det=document.createElement('details');const summary=document.createElement('summary');summary.textContent='Open '+f.children.length+' fields';det.append(summary);const inside=document.createElement('div');det.append(inside);row.append(det);holder.append(row);const prevHolder=holder;const before=holder.appendChild.bind(holder); // render nested fields in the same list with indentation
if(depth<4){const nested=document.createElement('div');nested.style.paddingLeft='12px';det.append(nested);const old=holder;const start=holder.children.length;draw(f.children,depth+1);while(holder.children.length>start)nested.append(holder.children[start]);}continue}
if(f.wire===0||f.text!==null){const inp=document.createElement('input');inp.value=f.wire===0?String(f.value):f.text;inp.onchange=()=>{try{if(f.wire===0){if(!/^-?\d+$/.test(inp.value))throw Error('Enter an integer');f.value=BigInt(inp.value)}else{f.text=inp.value;f.value=te.encode(inp.value)}f.changed=true;updateDirty();$('rewardStatus').textContent='Reward definition changed. Export ZIP to save.'}catch(e){alert(e.message)}};row.append(inp)}else{const note=document.createElement('small');note.textContent='Binary field preserved';row.append(note)}holder.append(row)}}draw(item.f.children||[],0);$('rewardStatus').textContent='Editing '+$('rewardDatabase').value+' · '+item.label+' (shared definitions may affect multiple rewards).'}
$('rewardLoad').onclick=async()=>{try{if(!zip)throw Error('Import a ZIP first');rewardDb=await cachedDb($('rewardDatabase').value);if(!rewardDb)throw Error('Reward database not found');rewardItems=[];rewardWalk(rewardDb.tree);rewardList();$('rewardStatus').textContent='Loaded '+rewardItems.length+' nested reward records. Select a record to edit.'}catch(e){$('rewardStatus').textContent=e.message}};
$('rewardDatabase').onchange=()=>{$('rewardLoad').click()};$('rewardSearch').oninput=rewardList;$('rewardRecord').onchange=rewardRender;$('rewardRefresh').onclick=rewardRender;
$('rewardDuplicate').onclick=()=>{const item=rewardItems[Number($('rewardRecord').value)];if(!item||!rewardDb)return;const path=item.trail;let arr=rewardDb.tree;for(const i of path.slice(0,-1))arr=arr[i].children;const at=path[path.length-1];arr.splice(at+1,0,cloneField(item.f));arr[at+1].changed=true;updateDirty();$('rewardStatus').textContent='Duplicated record. Warning: duplicate reward IDs may be invalid; inspect before exporting.'};
const originalRenderLawn=renderLawn;
renderLawn=function(){originalRenderLawn();const mode=$('lawnLabelMode').value;for(let i=0;i<lawnCells.length;i++){const b=lawnCells[i],names=(b.dataset.objects||'').split(', ').filter(Boolean);b.replaceChildren();b.setAttribute('aria-label','Row '+(Math.floor(i/12)+1)+', column '+(i%12+1)+': '+(names.join(', ')||'Empty'));if(!names.length)continue;const stack=document.createElement('span');stack.className='tileStack';for(const name of names){const chip=document.createElement('span');chip.className='tileChip';chip.title=shown(name);const k=portraitKey(name),alias=portraitAliases[k],plant=gameCatalog.plants.includes(name)||!!portraitAssets.plants[k]||!!portraitAssets.plantLawn[k]||!!portraitAssets.plants[alias];const art=portraitAssets.plantLawn[k]||portraitAssets.plantLawn[alias]||portraitAssets.zombieLawn[k]||portraitAssets.zombieLawn[alias]||(!plant?portraitFor(name,gameCatalog.zombies.includes(name)?'zombies':'gimmicks'):null);if(mode!=='id'&&art){const im=document.createElement('img');im.className='lawnEntityArt';im.src=art;im.alt=name;chip.append(im)}if(mode!=='art'||!art){const label=document.createElement('span');label.className='lawnName';label.textContent=shown(name);chip.append(label)}stack.append(chip)}b.append(stack)}};
$('lawnLabelMode').onchange=renderLawn;
$('lawnObjectFilter').oninput=()=>{const q=$('lawnObjectFilter').value.trim().toLowerCase();for(const b of lawnCells)b.style.outline=q&&(b.dataset.objects||'').toLowerCase().includes(q)?'3px solid #f9da72':''};

// v1.1 — RoadTripConfig reward maker. Preserve all unknown fields and conditional records.
let crRoad=null,crItemMap=new Map(),crModes=[],crMode=null,crBattle=null;
const crFields=(fs,n)=>fs.filter(f=>f.num===n);
const crChild=(f,n)=>f?.children?.find(x=>x.num===n);
const crNum=f=>f?.wire===0?Number(f.value):null;
const crText=f=>f?.text||'';
function crNestedItem(entry){
  // Item reward payload: reward-entry.field1.field3.field1(field1=item ID, field2=count)
  const outer=crChild(entry,1),wrapped=crChild(outer,100),payload=crChild(outer,3)||crChild(wrapped,3);
  if(!payload?.children)return null;
  const id=crChild(payload,1),count=crChild(payload,2);
  return id?.wire===0&&count?.wire===0?{id,count,wrapped:!!wrapped,outer}:null;
}
function crBattleRewards(battle){const out=[];for(const group of crFields(battle.children||[],8)){
 for(const entry of crFields(group.children||[],2)){const v=crNestedItem(entry);if(v)out.push({group,entry,...v});}
}return out}
function crItemLabel(id){return crItemMap.get(String(id))||('Unknown item #'+id)}
function crMark(f){f.changed=true;updateDirty()}
function crOption(sel,value,label){sel.add(new Option(label,String(value)))}
function crReadItems(tree){crItemMap.clear();
 function scan(fs,depth=0){if(depth>7)return;for(const f of fs){if(!f.children)continue;
 const ids=f.children.filter(x=>x.num===1&&x.wire===0),names=f.children.filter(x=>x.text&&/^[a-z][a-z0-9_]{2,}$/i.test(x.text));
 if(ids.length&&names.length){const id=String(ids[0].value),name=names.find(x=>x.num===2)?.text||names[0].text;
 if(name&&!crItemMap.has(id))crItemMap.set(id,name)}
 scan(f.children,depth+1);
 }}scan(tree);
}
let crManualRewardSelection=false;
function crSyncWithLevel(){
 const toggle=$('crSyncSelected');
 if(!toggle?.checked||!selected||!crModes.length)return;
 const n=adventureNumberFor(selected.label);
 const message=$('crSyncMessage');
 if(n===null){if(message)message.textContent='This level has no Adventure mapping; reward selection was left unchanged.';return}
 const modeIndex=crModes.findIndex(m=>m.name==='MainAdventure');
 if(modeIndex<0){if(message)message.textContent='MainAdventure reward track was not found.';return}
 const battles=crFields(crModes[modeIndex].node.children||[],4);
 if(n<1||n>battles.length){if(message)message.textContent='Adventure '+n+' is outside the '+battles.length+' configured battles.';return}
 $('crMode').value=String(modeIndex);
 crChangeMode();
 $('crBattle').value=String(n-1);
 crRender();
 crManualRewardSelection=false;
 if(message)message.textContent='Synced Adventure '+n+' ('+selected.label+') to MainAdventure battle '+n+'.';
}
async function crInitialize(){if(!zip)throw Error('Import your config ZIP first');crRoad=await cachedDb('RoadTripConfig');if(!crRoad)throw Error('RoadTripConfig missing');
 const items=await cachedDb('ItemConfig');if(items)crReadItems(items.tree);
 crModes=crFields(crRoad.tree,2).filter(f=>f.children?.some(x=>x.num===4&&x.children)).map(f=>({node:f,name:crText(crChild(f,2))||'Unnamed mode'}));
 const sel=$('crMode'),old=sel.value;sel.replaceChildren();crModes.forEach((m,i)=>crOption(sel,i,m.name));
 if([...sel.options].some(o=>o.value===old))sel.value=old;else {const idx=crModes.findIndex(m=>m.name==='MainAdventure');if(idx>=0)sel.value=String(idx)}
 const itemSel=$('crItem');itemSel.replaceChildren();for(const [id,name] of [...crItemMap].sort((a,b)=>a[1].localeCompare(b[1])))crOption(itemSel,id,name+' ('+id+')');
 crChangeMode();crSyncWithLevel();$('crStatus').textContent='Loaded '+crModes.length+' mode tracks and '+crItemMap.size+' item IDs.';
}
function crChangeMode(){crMode=crModes[Number($('crMode').value)]?.node||null;const sel=$('crBattle'),old=sel.value;sel.replaceChildren();
 if(!crMode)return;const battles=crFields(crMode.children,4);battles.forEach((b,i)=>crOption(sel,i,'Battle '+(i+1)+' · #'+(crNum(crChild(b,1))??'?')+(crFields(b.children,8).length?' · custom rewards':'')));
 if([...sel.options].some(o=>o.value===old))sel.value=old;else sel.value='0';crRender();}
function crRender(){const area=$('crRows');area.replaceChildren();crBattle=crFields(crMode?.children||[],4)[Number($('crBattle').value)]||null;
 if(!crBattle){$('crStatus').textContent='Choose a mode and battle.';return}
 const entries=crBattleRewards(crBattle);
 for(const {entry,id,count,wrapped,outer} of entries){const row=document.createElement('div');row.className='actions';row.style.cssText='padding:8px;border:1px solid #52665a;border-radius:9px;margin:6px 0;align-items:center';
 const label=document.createElement('span');label.textContent=crItemLabel(id.value)+' · '+id.value+(wrapped?' · Native wrapped payout (field 100; original metadata preserved)':' · Direct payout');label.style.flex='1';row.append(label);
 const input=document.createElement('input');input.type='number';input.min='1';input.max='100000000';input.value=String(count.value);input.style.width='100px';input.title='Quantity';
 input.onchange=()=>{const n=Number(input.value);if(!Number.isSafeInteger(n)||n<1||n>100000000){input.value=String(count.value);return}count.value=BigInt(n);crMark(count);$('crStatus').textContent='Updated reward quantity. Export ZIP to save.'};row.append(input);
 const choose=document.createElement('select');for(const [iid,name] of [...crItemMap].sort((a,b)=>a[1].localeCompare(b[1])))crOption(choose,iid,name);if(!crItemMap.has(String(id.value)))crOption(choose,id.value,'Unknown #'+id.value);choose.value=String(id.value);
 choose.onchange=()=>{id.value=BigInt(choose.value);crMark(id);crRender()};row.append(choose);
 const remove=document.createElement('button');remove.type='button';remove.textContent='Remove';remove.onclick=()=>{const group=crFields(crBattle.children,8).find(g=>g.children?.includes(entry));if(!group)return;group.children=group.children.filter(x=>x!==entry);crMark(group);crRender()};row.append(remove);area.append(row);
 }
 if(!entries.length){const p=document.createElement('p');p.className='muted';p.textContent='No recognized item payouts in this battle. Shared schedules or conditional rewards may still apply.';area.append(p)}
 const shared=$('crShared');shared.replaceChildren();let count=0;
 for(const sched of crFields(crMode.children,7)){for(const block of crFields(sched.children||[],2)){
 const range=crFields(block.children||[],1).map(x=>crNum(x)).filter(x=>x!==null).join('–')||'default';
 for(const tier of crFields(block.children||[],4)){for(const reward of crFields(tier.children||[],2)){
 const nested=crChild(reward,1),item=crChild(nested,3),iid=crChild(item,1),qty=crChild(item,2);
 if(iid?.wire!==0||qty?.wire!==0)continue;count++;const row=document.createElement('div');row.className='actions';
 const lab=document.createElement('span');lab.textContent='Range '+range+' · '+crItemLabel(iid.value)+' ('+iid.value+')';lab.style.flex='1';row.append(lab);
 const type=document.createElement('select');type.title='Repeatable reward item type';type.style.maxWidth='220px';
 for(const [itemId,itemName] of [...crItemMap].sort((a,b)=>a[1].localeCompare(b[1])))crOption(type,itemId,itemName+' ('+itemId+')');
 if(!crItemMap.has(String(iid.value)))crOption(type,iid.value,'Unknown #'+iid.value);
 type.value=String(iid.value);
 type.onchange=()=>{iid.value=BigInt(type.value);crMark(iid);lab.textContent='Range '+range+' · '+crItemLabel(iid.value)+' ('+iid.value+')';$('crStatus').textContent='Changed shared repeatable reward item type. This may affect multiple battles. Export ZIP to save.'};
 row.append(type);
 const inp=document.createElement('input');inp.type='number';inp.min='1';inp.max='100000000';inp.value=String(qty.value);inp.style.width='110px';inp.title='Repeatable reward quantity';inp.onchange=()=>{const n=Number(inp.value);if(!Number.isSafeInteger(n)||n<1||n>100000000){inp.value=String(qty.value);return}qty.value=BigInt(n);crMark(qty);$('crStatus').textContent='Changed shared repeatable reward quantity. Export ZIP to save.'};row.append(inp);shared.append(row);
 }}}
 }
 if(!count)shared.textContent='No recognized shared item quantities in this track.';
 $('crStatus').textContent=entries.length+' editable item payout(s) in '+crModes[Number($('crMode').value)].name+' / battle '+(Number($('crBattle').value)+1)+'. Other reward types and conditions are preserved.';
}
function crCreateReward(id,quantity){
 if(crBattleRewards(crBattle).some(r=>r.wrapped))throw Error("This battle has native wrapped payouts. Edit the existing item and quantity instead of adding a direct payout. Native metadata is preserved.");
 if($('crRewardFlag').checked && !crChild(crBattle,12)){crBattle.children.push(makeField(12,0,1));crMark(crBattle)}
 // Build direct first-clear item rewards using MainAdventure battle 1's known
 // uncomplicated group shape. Never inherit conditional reward entries from other battles.
 const main=crModes.find(m=>/mainadventure/i.test(crText(crChild(m.node,2))||m.name||''))
   ||crModes.find(m=>/mainadventure/i.test(m.name||''));
 if(!main)throw Error('MainAdventure reward template unavailable');
 const first=crFields(main.node.children||[],4)[0];
 const templateGroup=crFields(first?.children||[],8).find(g=>crFields(g.children||[],2).some(e=>crNestedItem(e)));
 if(!templateGroup)throw Error('Adventure Level 1 First Clear template not found');
 const templateEntry=crFields(templateGroup.children||[],2).find(e=>crNestedItem(e));
 if(!templateEntry)throw Error('Level 1 has no supported item reward entry');
 const entry=cloneField(templateEntry),v=crNestedItem(entry);
 v.id.value=BigInt(id);v.count.value=BigInt(quantity);v.id.changed=true;v.count.changed=true;
 // Only add to a matching simple group. Groups containing conditions must not be reused.
 const simpleGroup=crFields(crBattle.children||[],8).find(g=>{
   const meta=crChild(g,1);
   return meta?.children?.length===1&&crChild(meta,3)?.wire===2&&
     crChild(meta,3).value?.length===0&&
     crFields(g.children||[],2).every(e=>!!crNestedItem(e));
 });
 if(simpleGroup){simpleGroup.children.push(entry);crMark(simpleGroup)}
 else{
   const group=cloneField(templateGroup);
   group.children=group.children.filter(f=>f.num!==2);
   group.children.push(entry);group.changed=true;
   crBattle.children.push(group);crMark(crBattle);
 }
}
$('crLoad').onclick=async()=>{try{await crInitialize()}catch(e){$('crStatus').textContent='Reward loading failed: '+e.message;console.error(e)}};
const crOldChooseLevel=chooseLevel;
chooseLevel=function(m){crOldChooseLevel(m);crSyncWithLevel()};
$('crSyncSelected').onchange=()=>{if($('crSyncSelected').checked)crSyncWithLevel()};
$('crMode').onchange=()=>{crChangeMode();crManualRewardSelection=true};$('crBattle').onchange=()=>{crRender();crManualRewardSelection=true};
$('crAdd').onclick=()=>{try{if(!crBattle)throw Error('Load a battle first');const id=$('crItem').value,n=Number($('crAmount').value);if(!id||!Number.isSafeInteger(n)||n<1||n>100000000)throw Error('Choose an item and positive quantity');crCreateReward(id,n);crRender();$('crStatus').textContent='Added '+n+' × '+crItemLabel(id)+'. Export ZIP to save.'}catch(e){$('crStatus').textContent=e.message}};
$('crClear').onclick=()=>{if(!crBattle)return;const rows=crBattleRewards(crBattle);for(const {group,entry} of rows){group.children=group.children.filter(x=>x!==entry);crMark(group)}crRender()};


// v1.6.3: experimental CombatDatabase + AlmanacConfig zombie cloning.
function czField(rec,num,wire){return rec?.children?.find(f=>f.num===num&&(wire===undefined||f.wire===wire))||null}
function czString(rec,num){return czField(rec,num,2)?.text||''}
function czSetString(rec,num,str){let f=czField(rec,num,2);if(!f){f=makeField(num,2,str);rec.children.push(f)}else{f.text=str;f.value=te.encode(str);f.changed=true}rec.changed=true}
function czSetInt(rec,num,val){let f=czField(rec,num,0);if(!f){f=makeField(num,0,val);rec.children.push(f)}else{f.value=BigInt(val);f.changed=true}rec.changed=true}
function czClone(f){return {num:f.num,wire:f.wire,value:f.value instanceof Uint8Array?f.value.slice():f.value,raw:f.raw instanceof Uint8Array?f.raw.slice():new Uint8Array(),text:f.text,changed:true,children:f.children?f.children.map(czClone):null}}
function czSelect(id,items,placeholder){const sel=$(id),prior=sel.value;sel.replaceChildren(new Option(placeholder,''));for(const [value,label] of items)sel.add(new Option(label,value));if([...sel.options].some(o=>o.value===prior))sel.value=prior;else if(items.length)sel.value=items[0][0]}
async function czPopulate(){
 if(!zip)return;
 const combat=await cachedDb('CombatDatabase'),almanac=await cachedDb('AlmanacConfig');
 if(!combat||!almanac){$('czStatus').textContent='CombatDatabase or AlmanacConfig missing.';return}
 const cs=combat.tree.filter(f=>f.num===2&&f.children&&Number(czField(f,3,0)?.value||0)===2&&czString(f,4).startsWith('prefab.lvl_zombie_'));
 const as=almanac.tree.filter(f=>f.num===5&&f.children&&czString(f,2));
 const combatOptions=cs.map(f=>[czString(f,15)||czString(f,26)||czString(f,2), (czString(f,15)||czString(f,2))+' — '+czString(f,4)]).filter(x=>x[0]);
 const almanacOptions=as.map(f=>[czString(f,2),czString(f,2)]);
 czSelect('czCombat',combatOptions,'Choose behavior');czSelect('czGraphics',combatOptions,'Choose graphics');
 czSelect('czAlmanac',almanacOptions,'Choose Almanac entry');czSelect('czBackground',almanacOptions,'Choose visual template');
 $('czStatus').textContent='Loaded '+cs.length+' zombie combat templates and '+as.length+' zombie Almanac entries. New assets cannot be added with this ZIP editor.';
}
function czUniqueId(records){const used=new Set(records.map(f=>Number(czField(f,1,0)?.value||0)));let n=1700000000;while(used.has(n))n++;return n}
$('czCreate').onclick=async()=>{
 try{
  if(!zip)throw Error('Import configPvZ3.zip first.');
  const id=$('czId').value.trim().toLowerCase();if(!/^[a-z][a-z0-9_]{2,59}$/.test(id))throw Error('Use a 3–60 character lowercase ID (letters, numbers, underscores).');
  const combat=await cachedDb('CombatDatabase'),almanac=await cachedDb('AlmanacConfig');
  if(!combat||!almanac)throw Error('Both CombatDatabase and AlmanacConfig are required.');
  const cRecords=combat.tree.filter(f=>f.num===2&&f.children);
  const aRecords=almanac.tree.filter(f=>f.num===5&&f.children);
  if(cRecords.some(f=>czString(f,15)===id||czString(f,26)===id||czString(f,4)==='prefab.lvl_zombie_'+id)||aRecords.some(f=>czString(f,2)===id))throw Error('That zombie ID already exists.');
  const cSource=cRecords.find(f=>czString(f,15)===$('czCombat').value||czString(f,26)===$('czCombat').value);
  const gSource=cRecords.find(f=>czString(f,15)===$('czGraphics').value||czString(f,26)===$('czGraphics').value);
  const aSource=aRecords.find(f=>czString(f,2)===$('czAlmanac').value);
  const bSource=aRecords.find(f=>czString(f,2)===$('czBackground').value);
  if(!cSource||!gSource||!aSource||!bSource)throw Error('Choose all four templates.');
  const prefab=$('czPrefab').value.trim()||czString(gSource,4);
  if(!/^prefab\.lvl_zombie_[a-z0-9_]+$/.test(prefab))throw Error('Graphics prefab must be an existing prefab.lvl_zombie_* path.');
  const available=new Set(cRecords.flatMap(f=>[czString(f,4),czString(f,5)]).filter(Boolean));
  if(!available.has(prefab))throw Error('Prefab not found in CombatDatabase. Only existing graphics are supported.');
  const c=czClone(cSource);czSetInt(c,1,czUniqueId(cRecords));czSetString(c,2,$('czDisplay').value.trim()||id);czSetString(c,4,prefab);
  const alt=czString(gSource,5);if(alt)czSetString(c,5,alt);else c.children=c.children.filter(f=>f.num!==5);
  czSetString(c,15,id);if(czField(c,26,2))czSetString(c,26,id);
  const a=czClone(aSource);czSetInt(a,1,czUniqueId(aRecords));czSetString(a,2,id);
  // Almanac field 7 is opaque/undocumented: copying the donor's visual metadata is experimental.
  const donor7=bSource.children.filter(f=>f.num===7).map(czClone);
  if(donor7.length){a.children=a.children.filter(f=>f.num!==7);a.children.push(...donor7)}
  combat.tree.push(c);almanac.tree.push(a);
  let levelNote='';
  if($('czLoadLevel').checked){
   const wave=await cachedDb('WaveDatabase');
   const record=selected&&current?.includes('WaveDatabase')?atPath(root,selected.path):null;
   if(record?.children){record.children.push(makeField(68,2,id));record.changed=true;levelNote=' Added to selected level field 68.'}
   else levelNote=' No WaveDatabase level selected; no level roster change.';
  }
  updateDirty();await buildCatalog();await czPopulate();
  $('czStatus').textContent='Created '+id+' in CombatDatabase and AlmanacConfig. Graphics: '+prefab+'.'+levelNote+' Export ZIP to test. This is NOT verified as a spawnable new game entity; prefab, asset and runtime ID lookups may reject it.';
 }catch(e){$('czStatus').textContent='Creation failed: '+e.message;console.error(e)}
};
const czPriorImport=$('zipInput').onchange;
$('zipInput').onchange=async function(e){await czPriorImport.call(this,e);if(zip)try{await czPopulate()}catch(err){$('czStatus').textContent='Template loading failed: '+err.message}};
$('retryImport').onclick=()=>{const input=$('zipInput');if(!input.files.length){fail('Choose a ZIP first.');return}input.onchange({target:input})};

/* TU2.5 battle controls: field numbers cross-checked with Explorer APK schema and stock WaveDatabase records. */
const verifiedMechanics=[[1,'Water'],[2,'Night'],[3,'Fog'],[4,'Rain'],[5,'BarrenSoil'],[6,'WaterSurge'],[7,'Elevation'],[8,'LightningStrikes'],[9,'Gravestones'],[10,'SolarStorm'],[11,'SaganakiBlasts'],[12,'Light'],[13,'DarkTile'],[14,'Cheese'],[15,'Burrata'],[16,'ZombieHorde_frontyard'],[17,'ZombieHorde_campground'],[18,'ZombieHorde_volcano'],[19,'ZombieHorde_sewers'],[20,'ZombieHorde_snowy'],[21,'gravestonespawner'],[22,'AcidRain'],[23,'ZombieHorde_duckytube'],[24,'ZombieHorde_swinging'],[25,'CheesyMeteor'],[62810778,'SlimyRain'],[102939745,'SnowStorm'],[170390551,'Cloudy'],[1328254300,'HeatWave'],[1368075324,'CheeseTile'],[2076096206,'SlimeBarrel']];
const vbPairs=[[22,23,'Starting sun',0,2147483647,500],[24,25,'First falling sun delay (ms)',0,2147483647,15000],[44,45,'Falling sun interval (ms)',0,2147483647,6000],[46,47,'Plant cooldown (%)',0,2147483647,100],[54,55,'Maximum team size',1,99,5],[73,74,'Free lily pad / log count',0,2147483647,0]];
const vbSingles=[[5,'Lawn mower charges',0,2147483647],[13,'Target perceived difficulty',0,2147483647],[31,'Disable falling sun',0,1],[66,'Override mechanic sort order',0,1]];
function vbGet(rec,n){return rec.children.find(f=>f.num===n&&f.wire===0)}
function vbReplace(rec,n,fs){const i=rec.children.findIndex(f=>f.num===n);rec.children=rec.children.filter(f=>f.num!==n);rec.children.splice(i<0?rec.children.length:i,0,...fs);rec.changed=true}
function vbMessage(n,fields){const f=makeField(n,2,'');f.children=fields;f.text=null;return f}
function vbList(rec,n){return rec.children.filter(f=>f.num===n&&f.wire===2).map(f=>f.text===null?td.decode(f.value):f.text)}
function vbKeys(v){return [...new Set(v.split(/[\s,]+/).map(s=>s.trim()).filter(Boolean))]}
function vbInt(v,min,max){if(!/^\d+$/.test(String(v))||!Number.isSafeInteger(Number(v))||Number(v)<min||Number(v)>max)throw Error('Invalid integer: '+v+' (expected '+min+'–'+max+')');return Number(v)}
function vbReadOverrides(rec,n){return rec.children.filter(f=>f.num===n&&f.wire===2).map(f=>{const c=f.children||parse(f.value);const k=c.find(x=>x.num===1&&x.wire===2);if(!k)throw Error('Unrecognized plant override; use raw editor');return (k.text??td.decode(k.value))+':'+String(c.find(x=>x.num===2&&x.wire===0)?.value??0n)}).join('\n')}
function vbParseOverrides(v,n){const seen=new Set();return v.split(/\n/).filter(x=>x.trim()).map(line=>{const m=/^([a-zA-Z0-9_]+)\s*:\s*(\d+)\s*$/.exec(line.trim());if(!m)throw Error('Expected plantkey:value: '+line);if(seen.has(m[1]))throw Error('Duplicate plant '+m[1]);seen.add(m[1]);return vbMessage(n,[fieldText(1,m[1]),fieldVar(2,vbInt(m[2],n===63?0:1,n===63?1:10))])})}
function vbNode(tag,txt){const el=document.createElement(tag);if(txt!==undefined)el.textContent=txt;return el}
function vbBuild(){
 const panel=vbNode('section');panel.id='verifiedBattlePanel';panel.append(vbNode('h3','TU2.5 battle settings'),vbNode('p','Edit actual WaveDatabase fields. Schema-confirmed; new combinations need in-game testing. Mechanics describe the preview; actual hazards may also require generation tags or placements.'));
 const status=vbNode('div','Select a battle.');status.className='status';panel.append(status);
 const form=vbNode('div');panel.append(form);
 function input(label,id,type='text'){const l=vbNode('label',label),e=vbNode('input');e.id=id;e.type=type;l.append(e);form.append(l);return e}
 function area(label,id){const l=vbNode('label',label),e=vbNode('textarea');e.id=id;e.rows=3;l.append(e);form.append(l);return e}
 for(const [a,b,label,min,max] of vbPairs){const c=input('Override '+label,'vb'+a,'checkbox');c.style.width='auto';const e=input(label,'vb'+b,'number');e.min=min;e.max=max}
 for(const [n,label,min,max] of vbSingles){const e=input(label+' (blank = default)','vb'+n,'number');e.min=min;e.max=max}
 area('Dynamic zombie pool — internal keys, one per line','vb68');area('Featured zombies — internal keys','vb69');area('Preview zombies — independent of spawn pool','vb70');input('Lawn mower lookup key','vb71');
 const mechanicBox=vbNode('details');mechanicBox.append(vbNode('summary','All 31 board mechanics'));form.append(mechanicBox);for(const [id,name] of verifiedMechanics){const l=vbNode('label'),c=vbNode('input');c.type='checkbox';c.id='vbM'+id;c.style.width='auto';l.append(c,document.createTextNode(' '+name+' ('+id+')'));mechanicBox.append(l)}
 area('Additional unknown mechanic IDs (preserved)','vbUnknown');area('Plant unlock overrides (key:1 unlocked, key:0 locked)','vb63');area('Plant level overrides (key:1–10)','vb64');
 const b=vbNode('button','All catalog plants unlocked at level 10');b.type='button';b.onclick=()=>{const names=[...new Set(gameCatalog.plants)].filter(k=>/^[a-zA-Z0-9_]+$/.test(k)&&!releaseLocked(k));$('vb63').value=names.map(k=>k+':1').join('\n');$('vb64').value=names.map(k=>k+':10').join('\n');status.textContent='Prepared '+names.length+' catalog entries. Review before applying; some may be environmental or helper units.'};form.append(b);
 const save=vbNode('button','Apply battle settings');save.type='button';form.append(save);
 const reload=vbNode('button','Reload settings');reload.type='button';reload.onclick=vbRender;form.append(reload);
 const target=$('rosterList');const section=target.closest('section')||target.parentElement;section.before(panel);
 save.onclick=()=>{const rec=currentWaveRecord();if(!rec||rec!==vbRecord)return;try{const edits=new Map();const changed=id=>$(id).type==='checkbox'?$(id).checked!==vbSnapshot[id]:$(id).value!==vbSnapshot[id];
 for(const [a,b,label,min,max] of vbPairs){if(!changed('vb'+a)&&!changed('vb'+b))continue;const enabled=$('vb'+a).checked;edits.set(a,enabled?[fieldVar(a,1)]:[]);edits.set(b,enabled?[fieldVar(b,vbInt($('vb'+b).value,min,max))]:[])}
 for(const [n,label,min,max] of vbSingles)if(changed('vb'+n)){const v=$('vb'+n).value;edits.set(n,v===''?[]:[fieldVar(n,vbInt(v,min,max))])}
 for(const n of [68,69,70])if(changed('vb'+n))edits.set(n,vbKeys($('vb'+n).value).map(k=>fieldText(n,k)));
 if(changed('vb71'))edits.set(71,$('vb71').value.trim()?[fieldText(71,$('vb71').value.trim())]:[]);
 if(changed('vbUnknown')||verifiedMechanics.some(([id])=>changed('vbM'+id))){const chosen=new Set(verifiedMechanics.filter(([id])=>$('vbM'+id).checked).map(([id])=>id).concat(vbKeys($('vbUnknown').value).map(x=>vbInt(x,0,2147483647))));const original=hordeIds(rec);const ids=[...original.filter(id=>chosen.delete(id)),...chosen];edits.set(35,ids.length?[makePacked(35,ids)]:[])}
 for(const n of [63,64])if(changed('vb'+n))edits.set(n,vbParseOverrides($('vb'+n).value,n));
 for(const [n,fs] of edits)vbReplace(rec,n,fs);updateDirty();render(rec.children);renderEasy();renderLawn();renderMechanics();renderLoadedRoster();renderWaveChoices();vbRender();status.textContent=edits.size+' field groups updated. Export ZIP to test in game.';
 }catch(err){status.textContent='Not applied: '+err.message}};
 panel.vbForm=form;panel.vbStatus=status;
}
let vbRecord=null,vbSnapshot={};
function vbRender(){const panel=$('verifiedBattlePanel');if(!panel)return;const rec=currentWaveRecord();vbRecord=rec;panel.vbForm.hidden=!rec;if(!rec){panel.vbStatus.textContent='Select a WaveDatabase battle.';return}try{
 for(const [a,b,label,min,max,def] of vbPairs){$('vb'+a).checked=!!Number(vbGet(rec,a)?.value||0);$('vb'+b).value=String(vbGet(rec,b)?.value??def)}
 for(const [n] of vbSingles)$('vb'+n).value=String(vbGet(rec,n)?.value??'');
 for(const n of [68,69,70])$('vb'+n).value=vbList(rec,n).join('\n');$('vb71').value=vbList(rec,71)[0]||'';
 const ids=hordeIds(rec);for(const [id] of verifiedMechanics)$('vbM'+id).checked=ids.includes(id);$('vbUnknown').value=ids.filter(id=>!verifiedMechanics.some(([n])=>n===id)).join(', ');
 for(const n of [63,64])$('vb'+n).value=vbReadOverrides(rec,n);
 vbSnapshot={};for(const e of panel.querySelectorAll('input,textarea'))vbSnapshot[e.id]=e.type==='checkbox'?e.checked:e.value;
 panel.vbStatus.textContent='Editing '+selected.label+'; unchanged fields are preserved.';
 }catch(err){panel.vbForm.hidden=true;panel.vbStatus.textContent='Cannot decode settings: '+err.message}}
vbBuild();
const vbOldChoose=chooseLevel;chooseLevel=function(m){vbOldChoose(m);vbRender()};
const vbOldLoad=loadDatabase;loadDatabase=async function(path){await vbOldLoad(path);vbRender()};
vbRender();


/* DynamicWaveV2 editor and independent visual battle preview. */
function dwChild(f){return f?.children||null}
function dwRecord(g){return dwChild(g)?.find(f=>f.num===4&&f.wire===2&&f.children)||null}
function dwValue(f,n){return String(f.children.find(x=>x.num===n&&x.wire===0)?.value??0n)}
function dwSet(f,n,v){const old=f.children.find(x=>x.num===n&&x.wire===0);if(old){old.value=BigInt(v);old.changed=true}else f.children.push(fieldVar(n,v));f.changed=true}
function dwMake(start,duration,difficulty,huge){return vbMessage(2,[vbMessage(4,[fieldVar(1,start),fieldVar(2,duration),fieldVar(3,difficulty),fieldVar(4,huge?1:0)])])}
function dwPreview(){
 const box=$('dwPreview');box.replaceChildren();const rec=currentWaveRecord();if(!rec)return;
 const title=vbNode('strong',selected.label);box.append(title);
 const row=vbNode('div');row.style.cssText='display:flex;gap:8px;flex-wrap:wrap;margin:8px 0';box.append(row);
 function tile(key,category,label){const t=vbNode('div');t.style.cssText='display:flex;flex-direction:column;align-items:center;justify-content:center;min-width:76px;max-width:110px;padding:8px;border:1px solid #777;border-radius:8px;overflow-wrap:anywhere;text-align:center';try{addPortrait(t,key,category)}catch(e){}t.append(vbNode('span',label));row.append(t)}
 for(const key of vbList(rec,70))tile(key,'zombies',shown(key));
 for(const id of hordeIds(rec)){const name=verifiedMechanics.find(x=>x[0]===id)?.[1]||('Mechanic '+id);tile(name,'gimmicks',name)}
 if(!row.children.length)row.append(vbNode('span','No explicit preview entries.'));
 box.append(vbNode('p','Preview only: '+vbList(rec,70).length+' zombies · '+hordeIds(rec).length+' mechanics. Actual spawn pool: '+vbList(rec,68).length+' identifiers. Visual arrangement is an approximation, not the game UI.'));
}
function dwRender(){
 const panel=$('dwPanel'),list=$('dwList');if(!panel)return;list.replaceChildren();const rec=currentWaveRecord();panel.hidden=!rec;if(!rec)return;
 dwPreview();const groups=rec.children.filter(f=>f.num===2&&f.wire===2);let count=0;
 groups.forEach((g,i)=>{const d=dwRecord(g);const row=vbNode('div');row.className='catalogItem';row.style.cssText='display:block;margin:6px 0;padding:8px';list.append(row);row.append(vbNode('strong','Wave '+(i+1)+(d?' — Dynamic V2':' — other wave type (preserved)')));if(!d)return;count++;
 const fields=vbNode('div');fields.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(115px,1fr));gap:6px';row.append(fields);
 const inputs=[];for(const [n,label] of [[1,'Start (ms)'],[2,'Duration (ms)'],[3,'Difficulty']]){const l=vbNode('label',label),e=vbNode('input');e.type='number';e.min='0';e.step='1';e.value=dwValue(d,n);l.append(e);fields.append(l);inputs.push(e)}
 const huge=vbNode('input');huge.type='checkbox';huge.style.width='auto';huge.checked=dwValue(d,4)!=='0';const hl=vbNode('label','Huge wave ');hl.append(huge);fields.append(hl);
 const buttons=vbNode('div');buttons.className='actions';row.append(buttons);
 function button(name,fn){const b=vbNode('button',name);b.type='button';b.onclick=fn;buttons.append(b)}
 function commit(){rec.changed=true;updateDirty();render(rec.children);renderGroups();dwRender()}
 button('Apply wave',()=>{try{const values=inputs.map(e=>vbInt(e.value,0,2147483647));if(values[1]===0)throw Error('Duration must be positive');for(let j=0;j<3;j++)dwSet(d,j+1,values[j]);dwSet(d,4,huge.checked?1:0);g.changed=true;commit()}catch(e){alert(e.message)}});
 button('Duplicate',()=>{const copy=cloneField(g);copy.changed=true;rec.children.splice(rec.children.indexOf(g)+1,0,copy);commit()});
 button('Remove',()=>{if(!confirm('Remove this dynamic wave?'))return;rec.children.splice(rec.children.indexOf(g),1);commit()});
 for(const [label,offset] of [['↑',-1],['↓',1]])button(label,()=>{const other=groups[i+offset];if(!other)return;const a=rec.children.indexOf(g),b=rec.children.indexOf(other);[rec.children[a],rec.children[b]]=[rec.children[b],rec.children[a]];commit()});
 });
 $('dwStatus').textContent=count+' editable DynamicWaveV2 records; '+(groups.length-count)+' other wave records preserved. Some levels generate waves from templates rather than explicit records.';
}
function dwBuild(){
 const panel=vbNode('section');panel.id='dwPanel';panel.append(vbNode('h3','Pre-level preview'),vbNode('p','Shows independent preview zombies and board mechanics. Edit fields 70 and 35 in TU2.5 battle settings above, then apply.'));
 const preview=vbNode('div');preview.id='dwPreview';panel.append(preview);
 panel.append(vbNode('h3','Dynamic wave editor'),vbNode('p','Edit explicit DynamicWaveV2 records (2 / 4). Other wave types are preserved. Times are milliseconds; reordering does not automatically change timestamps.'));
 const status=vbNode('div');status.id='dwStatus';status.className='status';panel.append(status);
 const add=vbNode('button','Add dynamic wave');add.type='button';add.onclick=()=>{const rec=currentWaveRecord();if(!rec)return;const groups=rec.children.filter(f=>f.num===2&&f.wire===2);const last=groups.map(dwRecord).filter(Boolean).pop();const start=last?Number(dwValue(last,1))+Number(dwValue(last,2)):0;const g=dwMake(start,16000,3,false);const index=groups.length?rec.children.indexOf(groups[groups.length-1])+1:rec.children.length;rec.children.splice(index,0,g);rec.changed=true;updateDirty();render(rec.children);renderGroups();dwRender()};panel.append(add);
 const list=vbNode('div');list.id='dwList';panel.append(list);$('verifiedBattlePanel').after(panel);
 const old=vbRender;vbRender=function(){old();dwRender()};dwRender();
}
dwBuild();
