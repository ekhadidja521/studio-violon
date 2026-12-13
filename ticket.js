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
