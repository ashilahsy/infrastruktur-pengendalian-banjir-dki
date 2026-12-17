var CFG={
title:'Infrastruktur Drainase dan Pengendalian Banjir DKI Jakarta',
abs:'Peta ini menampilkan jaringan drainase (primer, sekunder, tersier), sungai, pompa air, pintu air, situ, dan batas kecamatan di Provinsi DKI Jakarta. Tujuannya membantu memahami sebaran infrastruktur pengendali banjir serta cakupannya di tiap wilayah, sehingga dapat dipakai untuk analisis kerawanan dan perencanaan penanganan genangan.'};
var $=function(i){return document.getElementById(i)};document.title=CFG.title;$('tt').textContent=CFG.title;$('ab').textContent=CFG.abs;
var DM={'DrainasePrimer_3':1};
var LY=[
{id:'pompa',d:json_PompaAir_6,t:'p',n:'Pompa Air',c:'#9a3412',ic:'bolt',nm:'LOKPOMPA',f:{LOKPOMPA:'Lokasi',WADMKK:'Wilayah',WADMKC:'Kecamatan',WADMKD:'Kelurahan',ALAMAT:'Alamat',JMLPOMPA:'Jumlah Pompa',TTLKPSTS:'Total Kapasitas (m³/dt)',JMLTTLKPSTS:'Rincian Kapasitas',NMBIDANG:'Pengelola'}},
{id:'pintu',d:json_PintuAir_7,t:'p',n:'Pintu Air',c:'#ca8a04',ic:'door-open',nm:'NAMOBJ',f:{NAMOBJ:'Nama',WADMKK:'Wilayah',NMBIDANG:'Pengelola',JMLUNIT:'Jumlah Unit',STMALR:'Sistem Aliran',INLET:'Inlet',OUTLET:'Outlet'}},
{id:'situ',d:json_Situ_8,t:'a',n:'Situ',c:'#2563eb',nm:'NAMA_SITU',f:{NAMA_SITU:'Nama Situ',KELURAHAN:'Kelurahan',KECAMATAN:'Kecamatan',KOTA:'Kota',LUAS_HA:'Luas (ha)',KONDISI:'Kondisi'},lb:2},
{id:'sungai',d:json_Sungai_2,t:'l',n:'Sungai',c:'#0ea5e9',w:2.2,nm:'TOPONIMI',f:{TOPONIMI:'Nama',KEWENANGAN:'Kewenangan',JENIS:'Jenis',PANJANG_M:'Panjang (m)',LEBAR:'Lebar (m)'},len:'PANJANG_M'},
{id:'prim',d:json_DrainasePrimer_3,t:'l',n:'Drainase Primer',c:'#be123c',w:3.5,nm:'TOPONIMI',f:{TOPONIMI:'Nama',KEWENANGAN:'Kewenangan',JENIS_KONS:'Konstruksi',KONDISI:'Kondisi',PANJANG_M:'Panjang (m)',LEBAR_M:'Lebar (m)',KEDALAMAN_:'Kedalaman (m)'},len:'PANJANG_M'},
{id:'sek',d:json_DrainaseSekunder_4,t:'l',n:'Drainase Sekunder',c:'#7c3aed',w:2.5,nm:'TOPONIMI',f:{TOPONIMI:'Nama',KWNGN:'Kewenangan',KNSTRKSI:'Konstruksi',KNDS:'Kondisi',PANJANG_M:'Panjang (m)',LBR_M:'Lebar (m)',DALAM_M:'Kedalaman (m)'},len:'PANJANG_M'},
{id:'ters',d:json_DrainaseTersier_5,t:'l',n:'Drainase Tersier',c:'#f59e0b',w:1.3,nm:'TOPONIM',f:{TOPONIM:'Nama',KWNGN:'Kewenangan',WADMKC:'Kecamatan',WADMKK:'Wilayah',PANJANG:'Panjang (m)',LEBAR:'Lebar (m)',DALAM:'Kedalaman (m)'},len:'PANJANG'},
{id:'kec',d:json_BatasAdministrasiKecamatan_1,t:'a',n:'Batas Kecamatan',c:'#a8a29e',nm:'WADMKC',f:{WADMKC:'Kecamatan',WADMKK:'Wilayah',KDCPUM:'Kode Kecamatan',LUASWH:'Luas (ha)'},lb:1}];
var map=L.map('map',{zoomControl:false,maxZoom:19}).fitBounds([[-6.3739,106.6416],[-6.0739,107.067]]);
new L.Hash(map);L.control.zoom({position:'topleft'}).addTo(map);
var ms=new L.Control.Measure({position:'topleft',primaryLengthUnit:'meters',secondaryLengthUnit:'kilometers',primaryAreaUnit:'sqmeters',secondaryAreaUnit:'hectares'}).addTo(map);
var mt=document.querySelector('.leaflet-control-measure-toggle');mt.innerHTML='';mt.className+=' fas fa-ruler';mt.title='Ukur jarak & luas';
L.control.scale({imperial:false,position:'bottomright'}).addTo(map);
var BM={'Google Road':L.tileLayer('https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}',{attribution:'Map data © Google',maxZoom:19}),
'Citra Satelit':L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',{attribution:'Esri, Maxar, Earthstar Geographics',maxZoom:19})};
var curBM;function setBM(k){if(curBM)map.removeLayer(curBM);curBM=BM[k].addTo(map).bringToBack()}setBM('Google Road');
function val(v){return v==null||v==='-'?null:(typeof v=='number'?v.toLocaleString('id-ID'):String(v))}
function popup(c,p){var r='';for(var k in c.f){var v=val(p[k]);if(v)r+='<tr><th>'+c.f[k]+'</th><td>'+v+'</td></tr>'}
var im=p.FOTO?'<img src="'+p.FOTO+'" onerror="this.remove()">':'';
return '<div class="ph" style="background:'+c.c+'">'+(val(p[c.nm])||c.n)+'<small>'+c.n+'</small></div><div class="pb"><table>'+r+'</table>'+im+'</div>'}
function hi(e){var l=e.target;if(l.setStyle)l.setStyle(l.feature.geometry.type.indexOf('Line')>=0?{color:'#facc15',weight:6}:{fillOpacity:.7,weight:3})}
LY.forEach(function(c){
 var mk=function(){return L.geoJSON(null,{style:function(){return c.t=='l'?{color:c.c,weight:c.w,opacity:.9}:{color:c.t=='a'&&c.lb==1?'#78716c':'#1e3a8a',weight:c.lb==1?1.2:1.5,fillColor:c.c,fillOpacity:c.lb==1?.12:.55}},
 pointToLayer:function(f,ll){return L.marker(ll,{icon:L.divIcon({className:'pin',html:'<i class="fas fa-'+c.ic+'"></i>',iconSize:[24,24]})})},
 onEachFeature:function(f,l){l.bindPopup(function(){return popup(c,f.properties)},{maxWidth:300});
  if(c.t!='p'){l.on({mouseover:hi,mouseout:function(e){c.g.resetStyle(e.target)}});if(c.lb)l.bindTooltip(String(f.properties[c.nm]||''),{permanent:true,direction:'center',className:c.lb==1?'lb':'lb2'})}}})};
 c.g=mk();c.all=c.d.features;c.show=function(w){c.g.clearLayers();c.g.addData({type:'FeatureCollection',features:c.cur=c.all.filter(function(f){return !w||String(f.properties.WADMKK||f.properties.KOTA||'').toUpperCase().indexOf(w)>=0})});
  if(c.cg){c.cg.clearLayers();c.cg.addLayer(c.g)}};
 if(c.t=='p'){c.cg=L.markerClusterGroup({maxClusterRadius:45,iconCreateFunction:function(k){return L.divIcon({className:'pin',html:'<b>'+k.getChildCount()+'</b>',iconSize:[34,34]})}});c.top=c.cg}else c.top=c.g;
 c.show();c.top.addTo(map)});
LY.slice().reverse().forEach(function(c){c.top.addTo(map)});
function sty(){var h='';[['Titik','p'],['Garis','l'],['Poligon','a']].forEach(function(g){h+='<h4>'+g[0]+'</h4>';LY.filter(function(c){return c.t==g[1]}).forEach(function(c){
 var s=c.t=='p'?'<span class="sw p" style="background:'+c.c+'"><i class="fas fa-'+c.ic+'"></i></span>':'<span class="sw '+c.t+'" style="background:'+c.c+'"></span>';
 h+='<label class="row"><input type="checkbox" checked data-i="'+c.id+'">'+s+c.n+'<span class="n" id="n_'+c.id+'"></span></label>'})});
 $('ly').innerHTML=h+'<h4>Peta dasar</h4>'+Object.keys(BM).map(function(k,i){return '<label class="row"><input type="radio" name="bm" value="'+k+'"'+(i?'':' checked')+'>'+k+'</label>'}).join('')}
function stat(){var s=function(i){return LY.filter(function(c){return c.id==i})[0]};LY.forEach(function(c){$('n_'+c.id).textContent=c.cur.length});
 var km=0;LY.forEach(function(c){if(c.len&&c.id!='sungai')c.cur.forEach(function(f){km+=parseFloat(f.properties[c.len])||0})});
 $('cd').innerHTML=[['Pompa Air',s('pompa').cur.length],['Pintu Air',s('pintu').cur.length],['Situ',s('situ').cur.length],['Drainase (km)',Math.round(km/1000).toLocaleString('id-ID')]].map(function(x){return '<div class="card"><b>'+x[0+1]+'</b><span>'+x[0]+'</span></div>'}).join('')}
sty();stat();
$('ly').onchange=function(e){var t=e.target;if(t.name=='bm')return setBM(t.value);var c=LY.filter(function(c){return c.id==t.dataset.i})[0];t.checked?c.top.addTo(map):map.removeLayer(c.top)};
// tab
document.querySelectorAll('.tabs button').forEach(function(b){b.onclick=function(){document.querySelectorAll('.tabs button,.pn').forEach(function(x){x.classList.remove('on')});b.classList.add('on');$(b.dataset.p).classList.add('on')}});
// filter wilayah
$('wl').onchange=function(){var w=this.value;LY.forEach(function(c){c.show(w)});stat();if(w){var b=L.featureGroup(LY.filter(function(c){return c.id=='kec'}).map(function(c){return c.g}));if(b.getBounds().isValid())map.fitBounds(b.getBounds())}else map.fitBounds([[-6.3739,106.6416],[-6.0739,107.067]])};
// pencarian
$('q').oninput=function(){var q=this.value.toLowerCase().trim(),h='';if(q.length<2){$('rs').innerHTML='';return}var n=0;
 LY.forEach(function(c){c.g.eachLayer(function(l){var nm=l.feature.properties[c.nm];if(n<15&&nm&&String(nm).toLowerCase().indexOf(q)>=0){n++;l._c=c;(window.RES=window.RES||{})[n]=l;h+='<div class="res" data-k="'+n+'"><i style="background:'+c.c+'">'+c.n+'</i>'+nm+'</div>'}})});
 $('rs').innerHTML=h||'<p class="s">Tidak ditemukan.</p>'};
$('rs').onclick=function(e){var d=e.target.closest('.res');if(!d)return;var l=RES[d.dataset.k],c=l._c;
 if(l.getLatLng){map.setView(l.getLatLng(),17)}else map.fitBounds(l.getBounds(),{maxZoom:16});
 if(c.cg&&c.cg.zoomToShowLayer)c.cg.zoomToShowLayer(l,function(){l.openPopup()});else l.openPopup(l.getBounds?l.getBounds().getCenter():undefined)};
// analisis buffer
var an=false,al=L.layerGroup().addTo(map);
function km(l){return l/1000}
$('rr').oninput=function(){$('rv').textContent=this.value+' m'};
$('bt').onclick=function(){an=!an;this.classList.toggle('on',an);this.textContent=an?'Batal: klik pada peta…':'Mulai analisis (klik peta)';map.getContainer().style.cursor=an?'crosshair':'';map.getContainer().classList.toggle('an',an)};
map.on('click',function(e){if(!an)return;var r=+$('rr').value,p=e.latlng;al.clearLayers();L.circle(p,{radius:r,color:'#8b5a2b',fillOpacity:.12,weight:2}).addTo(al);L.circleMarker(p,{radius:6,color:'#fff',weight:2,fillColor:'#8b5a2b',fillOpacity:1}).addTo(al);
 var h='',near=function(c){var b=1e12,bl;c.cur.forEach(function(f){var d=map.distance(p,[f.geometry.coordinates[1],f.geometry.coordinates[0]]);if(d<b){b=d;bl=f}});return [b,bl]};
 LY.forEach(function(c){if(c.id=='kec')return;var n=0,len=0;
  c.cur.forEach(function(f){var g=f.geometry,t=g.type;
   if(t=='Point'){if(map.distance(p,[g.coordinates[1],g.coordinates[0]])<=r)n++}
   else{var ls=t=='MultiPolygon'?[].concat.apply([],g.coordinates):t=='LineString'?[g.coordinates]:g.coordinates,hit=0;
    ls.forEach(function(s){for(var i=0;i<s.length-1;i++){var m=[(s[i][1]+s[i+1][1])/2,(s[i][0]+s[i+1][0])/2];if(map.distance(p,m)<=r){hit=1;if(c.len)len+=map.distance([s[i][1],s[i][0]],[s[i+1][1],s[i+1][0]])}}});n+=hit}});
  h+='<tr><td>'+c.n+'</td><td>'+n+(c.len?' · '+(len/1000).toFixed(2)+' km':'')+'</td></tr>'});
 ['pompa','pintu'].forEach(function(id){var c=LY.filter(function(x){return x.id==id})[0],q=near(c);if(q[1]){var ll=[q[1].geometry.coordinates[1],q[1].geometry.coordinates[0]];L.polyline([p,ll],{color:c.c,dashArray:'6'}).addTo(al);
  h+='<tr><td>'+c.n+' terdekat</td><td>'+Math.round(q[0])+' m</td></tr><tr><td colspan=2 style="font-weight:400;font-size:12px">'+val(q[1].properties[c.nm])+'</td></tr>'}});
 $('ar').innerHTML='<h4>Hasil dalam radius '+r+' m</h4><table class="t">'+h+'</table><button class="btn g" onclick="al.clearLayers();$(\'ar\').innerHTML=\'\'">Hapus hasil</button>'});
// kontrol
$('mb').onclick=function(){$('side').classList.toggle('off');setTimeout(function(){map.invalidateSize()},300)};
$('tx').onclick=function(){$('ttl').classList.toggle('c')};if(innerWidth<650)$('ttl').classList.add('c'),$('side').classList.add('off');
var GL=L.control({position:'topleft'});GL.onAdd=function(){var d=L.DomUtil.create('div','leaflet-bar');d.innerHTML='<a class="lbtn fas fa-crosshairs" title="Lokasi saya"></a><a class="lbtn fas fa-home" title="Tampilan awal"></a>';L.DomEvent.disableClickPropagation(d);
 d.children[0].onclick=function(){map.locate({setView:true,maxZoom:16})};d.children[1].onclick=function(){map.fitBounds([[-6.3739,106.6416],[-6.0739,107.067]])};return d};GL.addTo(map);
var me;map.on('locationfound',function(e){if(me)map.removeLayer(me);me=L.circle(e.latlng,{radius:e.accuracy,color:'#8b5a2b'}).addTo(map).bindPopup('Posisi Anda (±'+Math.round(e.accuracy)+' m)').openPopup()});map.on('locationerror',function(){alert('Lokasi tidak dapat diakses.')});
function zc(){var z=map.getZoom(),c=map.getContainer().classList;c.toggle('z1',z<12);c.toggle('z2',z<14)}map.on('zoomend',zc);zc();setTimeout(function(){map.invalidateSize();map.fitBounds([[-6.3739,106.6416],[-6.0739,107.067]])},300);window.addEventListener('load',function(){map.invalidateSize();map.fitBounds([[-6.3739,106.6416],[-6.0739,107.067]])});
map.on('mousemove',function(e){$('co').textContent=e.latlng.lat.toFixed(5)+', '+e.latlng.lng.toFixed(5)+'  | zoom '+map.getZoom()});
