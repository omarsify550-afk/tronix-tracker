/* المهام اليومية: شيت لكل قسم في كل يوم، مقسّم لمراحل، كل مرحلة فيها صفوف مهام */
var DY={dt:ymd(new Date()),dp:''};
var DYS=[['new','لم يبدأ'],['go','جاري'],['done','تم'],['post','مؤجل']];
function dyId(dt,dp){return dt+'_'+dp}
function dyDoc(dt,dp){return g('daily',dyId(dt||DY.dt,dp||DY.dp))}
function dyBlank(){return {d:'',w:'',s:'new',sup:'',n:''}}
function dyStage(n,k){var r=[];for(var i=0;i<(k==null?2:k);i++)r.push(dyBlank());return {n:n||'',rows:r}}
function dyClone(o){return JSON.parse(JSON.stringify(o))}
function dyN(id){return id?nm('emps',id):''}
function dyCur(){if(!DY.dp&&S.depts.length)DY.dp=S.depts[0].id;return DY.dp}
function dyFromTpl(sg){return sg.map(function(s){var rs=(s.rows&&s.rows.length)?s.rows:[{},{}];return {n:s.n||'',rows:rs.map(function(r){return Object.assign(dyBlank(),{d:r.d||''})})}})}
function dySel(o,cur,at){return '<select class="cit dyin" '+at+'>'+o.map(function(x){return '<option value="'+esc(x[0])+'"'+(x[0]===(cur||'')?' selected':'')+'>'+esc(x[1])+'</option>'}).join('')+'</select>'}
function dyInp(v,at){return '<input type="text" class="cit dyin" '+at+' value="'+esc(v||'')+'">'}
function vDaily(){var dp=dyCur(),d=dyDoc(),h='';
 h+='<div class="msb"><b>المهام اليومية</b><input type="date" class="dyin" value="'+esc(DY.dt)+'" data-a="dyd"><select class="dyin" data-a="dyp">'+S.depts.map(function(x){return '<option value="'+esc(x.id)+'"'+(x.id===dp?' selected':'')+'>'+esc(x.n)+'</option>'}).join('')+'</select><span style="flex:1"></span>'
 +(d?'<button class="btn ghost sm" data-a="dytpl">حفظ كقالب للقسم</button><button class="btn ghost sm" data-a="dymv">ترحيل المؤجل لبكرة</button><button class="btn ghost sm" data-a="dyas">+ مرحلة</button><button class="btn sm" data-a="dyprint">طباعة شيت القسم</button>':'')
 +'<button class="btn ghost sm" data-a="dyprintall">طباعة كل الأقسام</button></div>';
 if(!S.depts.length)return h+'<div class="mut">ضيف الأقسام الأول من الإعدادات.</div>';
 if(!d){var t=g('daily','tpl_'+dp);return h+'<div class="msb"><span>مفيش شيت للقسم ده في اليوم ده.</span><button class="btn sm" data-a="dys">'+(t?'ابدأ الشيت من قالب القسم':'ابدأ شيت جديد')+'</button></div>'}
 var emps=eopts(),tb='<table class="dyt"><tr><th>المرحلة</th><th>المهمة</th><th>المسؤول</th><th>الحالة</th><th>المشرف المستلم</th><th>ملاحظات</th><th></th></tr>';
 (d.sg||[]).forEach(function(s,i){var rs=s.rows||[];rs.forEach(function(r,j){var id='dy_'+i+'_'+j+'_',at=function(f){return 'id="'+id+f+'" data-a="dyf" data-s="'+i+'" data-r="'+j+'" data-f="'+f+'"'};
  tb+='<tr>'+(j===0?'<td class="dyk" rowspan="'+rs.length+'"><b>'+(i+1)+(s.n?': '+esc(s.n):'')+'</b><div><a data-a="dyes" data-s="'+i+'">تعديل الاسم</a> · <a data-a="dyar" data-s="'+i+'">+ صف</a> · <a data-a="dyds" data-s="'+i+'">حذف</a></div></td>':'')
  +'<td>'+dyInp(r.d,at('d'))+'</td><td>'+dySel(eoptsD(dp,r.w),r.w,at('w'))+'</td><td>'+dySel(DYS,r.s,at('s'))+'</td><td>'+dySel(emps,r.sup,at('sup'))+'</td><td>'+dyInp(r.n,at('n'))+'</td><td><a data-a="dydr" data-s="'+i+'" data-r="'+j+'" title="حذف الصف">✕</a></td></tr>'})});
 return h+tb+'</table>'}
function dySave(sg){var d=dyDoc();if(d)upd('daily',d.id,{sg:sg})}
function dyBox(on,t){return '<span class="dyx'+(on?' on':'')+'"></span>'+t+' '}
function dySheet(d){var rows='',cnt=0;(d.sg||[]).forEach(function(s,i){var rs=(s.rows&&s.rows.length)?s.rows:[dyBlank()];rs.forEach(function(r,j){cnt++;rows+='<tr>'+(j===0?'<td class="dyk" rowspan="'+rs.length+'">'+(s.n?esc(s.n):(i+1))+'</td>':'')+'<td>'+esc(r.d)+'</td><td>'+esc(dyN(r.w))+'</td><td class="dyc">'+dyBox(r.s==='done','تم')+dyBox(r.s!=='done'&&r.s!=='new','لم يتم')+'</td><td>'+esc(dyN(r.sup))+'</td><td>'+esc(r.n)+'</td></tr>'})});
 for(;cnt<12;cnt++)rows+='<tr><td class="dyk"></td><td></td><td></td><td class="dyc">'+dyBox(0,'تم')+dyBox(0,'لم يتم')+'</td><td></td><td></td></tr>';
 var dd=g('depts',d.dp)||{};
 return '<div class="dysh"><div class="dyhd"><div><b>TRONIX</b><small>Cutting Systems</small></div><div class="dyti">شيت المهام اليومية</div><div></div></div><div class="dyin2"><span>القسم: '+esc(dd.n||'')+'</span><span>التاريخ: '+esc(d.dt)+'</span><span>مشرف القسم: '+esc(dyN(dd.head))+'</span></div><table class="dyt dyp"><tr><th>المرحلة</th><th>المهمة</th><th>المسؤول</th><th>الحالة</th><th>المشرف المستلم</th><th>ملاحظات</th></tr>'+rows+'</table><div class="dyft"><span>توقيع مشرف القسم: ______________</span><span>اعتماد مدير الإنتاج: ______________</span></div></div>'}
Object.assign(A,{
 dyd:function(e){if(e.value){DY.dt=e.value;render()}},
 dyp:function(e){DY.dp=e.value;render()},
 dys:function(){var dp=dyCur(),t=g('daily','tpl_'+dp),sg=(t&&t.sg&&t.sg.length)?dyFromTpl(t.sg):[dyStage('',2)];add('daily',{dt:DY.dt,dp:dp,sg:sg,cr:Date.now()},dyId(DY.dt,dp));lg('شيت مهام يومية: '+dn(dp)+' '+DY.dt)},
 dyf:function(e){var d=dyDoc();if(!d)return;var sg=dyClone(d.sg),r=sg[+e.dataset.s]&&sg[+e.dataset.s].rows[+e.dataset.r];if(!r)return;r[e.dataset.f]=e.value;dySave(sg)},
 dyar:function(e){var d=dyDoc();if(!d)return;var sg=dyClone(d.sg);sg[+e.dataset.s].rows.push(dyBlank());dySave(sg)},
 dydr:function(e){var d=dyDoc();if(!d)return;var sg=dyClone(d.sg),rs=sg[+e.dataset.s].rows;if(rs.length>1)rs.splice(+e.dataset.r,1);else rs[0]=dyBlank();dySave(sg)},
 dyas:function(){var d=dyDoc();if(!d)return;modal('مرحلة جديدة',[{k:'n',l:'اسم المرحلة'},{k:'k',l:'عدد صفوف المهام',t:'number',v:2}],function(v){var sg=dyClone(d.sg);sg.push(dyStage(v.n.trim(),Math.max(1,+v.k||2)));dySave(sg)})},
 dyes:function(e){var d=dyDoc();if(!d)return;var i=+e.dataset.s;modal('اسم المرحلة',[{k:'n',l:'اسم المرحلة',v:d.sg[i].n}],function(v){var sg=dyClone(d.sg);sg[i].n=v.n.trim();dySave(sg)})},
 dyds:function(e){var d=dyDoc();if(!d)return;var i=+e.dataset.s;ask('حذف المرحلة وكل مهامها في الشيت ده؟',function(){var sg=dyClone(d.sg);sg.splice(i,1);dySave(sg)})},
 dytpl:function(){var d=dyDoc();if(!d)return;var sg=d.sg.map(function(s){return {n:s.n,rows:s.rows.map(function(r){return {d:r.d}})}}),t=g('daily','tpl_'+d.dp);if(t)upd('daily',t.id,{sg:sg});else add('daily',{dt:'tpl',dp:d.dp,sg:sg,cr:Date.now()},'tpl_'+d.dp);toast('اتحفظ قالب القسم')},
 dymv:function(){var d=dyDoc();if(!d)return;var n=new Date(DY.dt+'T00:00:00');n.setDate(n.getDate()+1);var nt=ymd(n),nd=dyDoc(nt,d.dp),t=g('daily','tpl_'+d.dp),sg=nd?dyClone(nd.sg):(t&&t.sg&&t.sg.length?dyFromTpl(t.sg):[]),cur=dyClone(d.sg),c=0;
  cur.forEach(function(s){s.rows.forEach(function(r){if(r.s!=='post'||r.mv)return;var tg=sg.filter(function(x){return x.n===s.n})[0];if(!tg){tg={n:s.n,rows:[]};sg.push(tg)}var e0=tg.rows.filter(function(x){return !x.d&&!x.w&&!x.n})[0],nr=Object.assign(dyBlank(),{d:r.d,w:r.w,sup:'',n:r.n});if(e0)Object.assign(e0,nr);else tg.rows.push(nr);r.mv=1;c++})});
  if(!c){toast('مفيش مهام مؤجلة لترحيلها');return}
  if(nd)upd('daily',nd.id,{sg:sg});else add('daily',{dt:nt,dp:d.dp,sg:sg,cr:Date.now()},dyId(nt,d.dp));
  upd('daily',d.id,{sg:cur});toast('اترحّل '+c+' مهمة ليوم '+nt)},
 dyprint:function(){var d=dyDoc();if(!d)return;printDoc(dySheet(d),pname('شيت المهام اليومية',dn(d.dp),d.dt))},
 dyprintall:function(){var h='';S.daily.filter(function(x){return x.dt===DY.dt}).forEach(function(x){h+=dySheet(x)});if(!h){toast('مفيش شيتات في اليوم ده');return}printDoc(h,pname('شيت المهام اليومية','كل الأقسام',DY.dt))}
});
