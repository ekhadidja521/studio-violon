window.__ticket=function(s){
var NOM="Youness",INST="violon";
var d=new Date(s.at||(s.date+"T12:00:00"));
var h=("0"+d.getHours()).slice(-2)+"h"+("0"+d.getMinutes()).slice(-2);
var b=sessionBlocks(s),L=[],R=[];
function last(a){return a&&a.length?a[a.length-1]:null}
var qq=last((S.quizResults||[]).filter(function(x){return x.date===s.date}));
var rr=last((S.recordings||[]).filter(function(x){return x.date===s.date}));
var ref="T-"+String(d.getFullYear()).slice(2)+("0"+(d.getMonth()+1)).slice(-2)+("0"+d.getDate()).slice(-2)+"-"+sessionCode(s).slice(0,3);
L.push("TICKET DE SÉANCE "+ref);
L.push(NOM+" · "+INST);
L.push(fmtDate(s.date)+" · "+h+" · "+s.minutes+" min");
L.push("");
L.push("CONTRÔLES");
BLOCS.forEach(function(x){var ok=b.indexOf(x)>=0;L.push((ok?"[OK] ":"[--] ")+x+(ok?"":" — non fait"));if(!ok)R.push("Bloc « "+x+" » non validé")});
var pq=null,ju=null;
if(qq){pq=Math.round(qq.score/qq.total*100);L.push((pq>=70?"[OK] ":"[KO] ")+"Quiz "+qq.theme+" : "+qq.score+"/"+qq.total+" ("+pq+" %)");if(pq<70)R.push("Quiz "+qq.theme+" à revoir ("+qq.score+"/"+qq.total+")")}else{L.push("[--] Quiz du jour : aucun")}
if(rr){ju=rr.analysis.inTune;L.push((ju>=70?"[OK] ":"[KO] ")+"Justesse dernière prise : "+ju+" %");if(ju<70)R.push("Justesse ("+ju+" %) : jouer lentement avec l'accordeur")}else{L.push("[--] Enregistrement du jour : aucun")}
var st="PARTIEL";if(!R.length)st="CONFORME";else if((pq!==null&&pq<50)||(ju!==null&&ju<50))st="NON CONFORME";
L.push("");L.push("STATUT : "+st);
if(s.note){L.push("Observation : "+s.note)}
if(R.length){L.push("");L.push("À RETRAVAILLER");R.forEach(function(x){L.push("- "+x)})}
L.push("");L.push("VISA : "+sessionCode(s));
return L.join("\n");
};

window.__autoSend=function(t){
try{var k=localStorage.getItem("cmb_key")||"";if(!k)return false;
var tel=localStorage.getItem("cmb_tel")||"+33664212871";
(new Image()).src="https://api.callmebot.com/whatsapp.php?phone="+encodeURIComponent(tel)+"&text="+encodeURIComponent(t)+"&apikey="+encodeURIComponent(k);
return true}catch(e){return false}
};
window.__cmbSetup=function(){
var k=prompt("Clé CallMeBot reçue par WhatsApp :",localStorage.getItem("cmb_key")||"");
if(k&&k.trim()){localStorage.setItem("cmb_key",k.trim());alert("Envoi automatique activé.");var g=document.getElementById("cmbGear");if(g)g.remove()}
};
(function(){
try{var m=location.search.match(/[?&]cmb=([^&]+)/);if(m){localStorage.setItem("cmb_key",decodeURIComponent(m[1]).trim());}}catch(e){}
function gear(){try{if(localStorage.getItem("cmb_key"))return;
var b=document.createElement("button");b.id="cmbGear";b.type="button";b.textContent="\u2699";b.title="Activer l'envoi automatique";
b.style.cssText="position:fixed;left:12px;bottom:16px;z-index:99999;width:38px;height:38px;border-radius:50%;border:1px solid #cfcfcf;background:#fff;color:#555;font-size:17px;line-height:1;box-shadow:0 1px 4px rgba(0,0,0,.15)";
b.onclick=window.__cmbSetup;document.body.appendChild(b)}catch(e){}}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",gear);else gear();
})();

window.__autoSend=function(t){
try{
var k=localStorage.getItem("cmb_key")||"";
var tel=localStorage.getItem("cmb_tel")||"+33664212871";
if(k){(new Image()).src="https://api.callmebot.com/whatsapp.php?phone="+encodeURIComponent(tel)+"&text="+encodeURIComponent(t)+"&apikey="+encodeURIComponent(k);return true}
if(localStorage.getItem("mail_off")==="1")return false;
fetch("https://formsubmit.co/ajax/ekhadidja521@yahoo.com",{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},body:JSON.stringify({_subject:"Ticket de séance",message:t})});
return true}catch(e){return false}
};
