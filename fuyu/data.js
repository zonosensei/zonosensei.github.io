// 冬期テキスト 数学B の問題番号（問題文は載せない）
// q: 大問ごとに 0=小問なし / 数字=(1)〜(n) / 配列=小問の名前
var KIND = { check:'チェック', ren:'練習問題', step:'STEP問題', up:'STEP UP問題', test:'単元確認テスト', sogo:'総合問題' };
var M3 = ['①','②','③'], M4 = ['①','②','③','④'];
var UNITS2 = [
  { no:'第1講座', name:'式の計算', secs:[
    { id:'p2', kind:'check', page:'P.2', q:[6,6,4,0] },
    { id:'p3', kind:'ren',   page:'P.3', q:[9,6,3,3,0] },
    { id:'p4', kind:'step',  page:'P.4', q:[6,2,3,2,3,0] },
    { id:'p5', kind:'up',    page:'P.5', q:[4,2,4,2,0,0] },
    { id:'t1', kind:'test',  page:'', q:[4,4,0,0,0] } ] },
  { no:'第2講座', name:'連立方程式', secs:[
    { id:'p6', kind:'check', page:'P.6', q:[4,4,0,2] },
    { id:'p7', kind:'ren',   page:'P.7', q:[6,3,0,0,0] },
    { id:'p8', kind:'step',  page:'P.8', q:[6,0,0,0,0] },
    { id:'p9', kind:'up',    page:'P.9', q:[6,0,0,0,0,0] },
    { id:'t2', kind:'test',  page:'', q:[5,0,0,0] } ] },
  { no:'第3講座', name:'1次関数（基本〜グラフ）', secs:[
    { id:'p10', kind:'check', page:'P.10', q:[['(1)①','(1)②','(2)'],3,2,2] },
    { id:'p11', kind:'ren',   page:'P.11', q:[3,2,4,['(1)①','(1)②','(1)③','(2)'],4] },
    { id:'p12', kind:'step',  page:'P.12', q:[3,M3,4,0,2] },
    { id:'p13', kind:'up',    page:'P.13', q:[2,3,3,2] },
    { id:'t3', kind:'test',   page:'', q:[2,M3,4,2] } ] },
  { no:'第4講座', name:'1次関数（式の求め方〜利用）', secs:[
    { id:'p14', kind:'check', page:'P.14', q:[['(1)①','(1)②','(2)'],2,3] },
    { id:'p15', kind:'ren',   page:'P.15', q:[6,2,2,3] },
    { id:'p16', kind:'step',  page:'P.16', q:[2,['(1)①','(1)②','(2)'],3,3] },
    { id:'p17', kind:'up',    page:'P.17', q:[2,2,2,2] },
    { id:'t4', kind:'test',   page:'', q:[4,2,3] } ] },
  { no:'第5講座', name:'平行線と角，多角形の角', secs:[
    { id:'p18', kind:'check', page:'P.18', q:[6,2,2] },
    { id:'p19', kind:'ren',   page:'P.19', q:[3,0,3,3,3] },
    { id:'p20', kind:'step',  page:'P.20', q:[3,3,0,3,3] },
    { id:'p21', kind:'up',    page:'P.21', q:[2,3,2,0,2] },
    { id:'t5', kind:'test',   page:'', q:[2,5,2] } ] },
  { no:'第6講座', name:'三角形の合同', secs:[
    { id:'p22', kind:'check', page:'P.22', q:[['辺AB','辺GH','∠B','∠H'],0,2] },
    { id:'p23', kind:'ren',   page:'P.23', q:[3,3,3,0] },
    { id:'p24', kind:'step',  page:'P.24', q:[0,['①','②','③','④','⑤'],0] },
    { id:'p25', kind:'up',    page:'P.25', q:[2,0,0,0] },
    { id:'t6', kind:'test',   page:'', q:[3,0,M4,0] } ] },
  { no:'第7講座', name:'二等辺三角形，直角三角形', secs:[
    { id:'p26', kind:'check', page:'P.26', q:[0,2,2] },
    { id:'p27', kind:'ren',   page:'P.27', q:[2,0,0,0,0] },
    { id:'p28', kind:'step',  page:'P.28', q:[2,0,2,0] },
    { id:'p29', kind:'up',    page:'P.29', q:[2,2] },
    { id:'t7', kind:'test',   page:'', q:[2,0,2,M4,0] } ] },
  { no:'第8講座', name:'平行四辺形', secs:[
    { id:'p30', kind:'check', page:'P.30', q:[['辺BC','線分DO','∠BCD','∠ADC'],0,0] },
    { id:'p31', kind:'ren',   page:'P.31', q:[4,0,0,0] },
    { id:'p32', kind:'step',  page:'P.32', q:[0,0,0,['(1)①','(1)②','(1)③','(2)①','(2)②','(2)③','(2)④']] },
    { id:'p33', kind:'up',    page:'P.33', q:[0,2,2] },
    { id:'t8', kind:'test',   page:'', q:[M3,3,0,3,0] } ] },
  { no:'総合問題', name:'(1)・(2)', secs:[
    { id:'p34', kind:'sogo', page:'P.34〜35', sub:'(1)', q:[4,2,['(1)','(2)','(3)','(4)①','(4)②'],2,['(1)①','(1)②','(2)','(3)','(4)'],0] },
    { id:'p36', kind:'sogo', page:'P.36〜37', sub:'(2)', q:[4,2,4,0,['(1)BE','(1)CD','(2)','(3)'],0] } ] },
  { no:'補充講座', name:'確率', secs:[
    { id:'p38', kind:'check', page:'P.38', q:[2,0,3] },
    { id:'p39', kind:'ren',   page:'P.39', q:[2,2,3] },
    { id:'p40', kind:'step',  page:'P.40', q:[2,2,2,2] },
    { id:'p41', kind:'up',    page:'P.41', q:[2,2,2,2] },
    { id:'t9', kind:'test',   page:'', q:[2,0,2] } ] }
];
var UNITS1 = [
  { no:'第1講座', name:'1年の数と式', secs:[
    { id:'p2', kind:'check', page:'P.2', q:[6,8,2] },
    { id:'p3', kind:'ren',   page:'P.3', q:[6,9,3,3] },
    { id:'p4', kind:'step',  page:'P.4', q:[['(1)','(2)①','(2)②'],6,6,['(1)','(2)①','(2)②']] },
    { id:'p5', kind:'up',    page:'P.5', q:[2,2,2,3,3] },
    { id:'t1', kind:'test',  page:'', q:[4,4,2,2] } ] },
  { no:'第2講座', name:'方程式の解き方', secs:[
    { id:'p6', kind:'check', page:'P.6', q:[4,4,4,2] },
    { id:'p7', kind:'ren',   page:'P.7', q:[0,3,3,6,3,2] },
    { id:'p8', kind:'step',  page:'P.8', q:[6,6,3,3,2] },
    { id:'p9', kind:'up',    page:'P.9', q:[10,3] },
    { id:'t2', kind:'test',  page:'', q:[4,5,0] } ] },
  { no:'第3講座', name:'方程式の利用', secs:[
    { id:'p10', kind:'check', page:'P.10', q:[2,['(1)①','(1)②','(2)'],2,['(1)','(2)②','(2)③','(3)']] },
    { id:'p11', kind:'ren',   page:'P.11', q:[2,2,2,0] },
    { id:'p12', kind:'step',  page:'P.12', q:[0,0,0,0,0,0] },
    { id:'p13', kind:'up',    page:'P.13', q:[0,0,0,0,0] },
    { id:'t3', kind:'test',   page:'', q:[2,0,2,0] } ] },
  { no:'第4講座', name:'比例と反比例の式', secs:[
    { id:'p14', kind:'check', page:'P.14', q:[2,2,2,2] },
    { id:'p15', kind:'ren',   page:'P.15', q:[3,2,3,2] },
    { id:'p16', kind:'step',  page:'P.16', q:[2,3,3,['(1)①','(1)②','(2)①','(2)②']] },
    { id:'p17', kind:'up',    page:'P.17', q:[['(1)','(2)','(3)①','(3)②'],4,3] },
    { id:'t4', kind:'test',   page:'', q:[3,['(1)①','(1)②','(1)③','(2)①','(2)②','(2)③'],['ア','イ','ウ','エ']] } ] },
  { no:'第5講座', name:'比例と反比例のグラフ', secs:[
    { id:'p18', kind:'check', page:'P.18', q:[4,['(1)A','(1)B','(1)C','(1)D','(2)'],2,0] },
    { id:'p19', kind:'ren',   page:'P.19', q:[4,['(1)A','(1)B','(1)C','(1)D','(1)E','(2)'],2,2] },
    { id:'p20', kind:'step',  page:'P.20', q:[['(1)①','(1)②','(1)③','(2)①','(2)②'],2,2,2] },
    { id:'p21', kind:'up',    page:'P.21', q:[2,2,3] },
    { id:'t5', kind:'test',   page:'', q:[4,4,2] } ] },
  { no:'第6講座', name:'平面図形の基本，移動', secs:[
    { id:'p22', kind:'check', page:'P.22', q:[4,3,3] },
    { id:'p23', kind:'ren',   page:'P.23', q:[5,4,3,3] },
    { id:'p24', kind:'step',  page:'P.24', q:[4,['ア','イ','ウ','エ','オ'],['(1)ア','(1)イ','(1)ウ','(2)ア','(2)イ','(2)ウ','(2)エ'],2] },
    { id:'p25', kind:'up',    page:'P.25', q:[3,3,0] },
    { id:'t6', kind:'test',   page:'', q:[0,3,3,3] } ] },
  { no:'第7講座', name:'作図，おうぎ形の計量', secs:[
    { id:'p26', kind:'check', page:'P.26', q:[2,['∠AOB','∠XOY'],2,['弧の長さ','面積']] },
    { id:'p27', kind:'ren',   page:'P.27', q:[2,2,2,2] },
    { id:'p28', kind:'step',  page:'P.28', q:[2,2,2,3] },
    { id:'p29', kind:'up',    page:'P.29', q:[2,0,0,2] },
    { id:'t7', kind:'test',   page:'', q:[4,2,2] } ] },
  { no:'第8講座', name:'空間図形', secs:[
    { id:'p30', kind:'check', page:'P.30', q:[4,3] },
    { id:'p31', kind:'ren',   page:'P.31', q:[4,2,3,2] },
    { id:'p32', kind:'step',  page:'P.32', q:[3,3,5] },
    { id:'p33', kind:'up',    page:'P.33', q:[3,0,2,0] },
    { id:'t8', kind:'test',   page:'', q:[3,['(1)','(2)①','(2)②','(3)','(4)①','(4)②'],0] } ] },
  { no:'総合問題', name:'(1)・(2)', secs:[
    { id:'p34', kind:'sogo', page:'P.34〜35', sub:'(1)', q:[6,2,2,['ノート','お金'],2,['(1)式','(1)変域','(2)'],3] },
    { id:'p36', kind:'sogo', page:'P.36〜37', sub:'(2)', q:[6,4,0,3,3,2] } ] }
];

// hw: カリキュラム表の宿題。左から 講習前、授業①、②、③、④、⑤
var BOOKS = {
  fuyu1B:{ grade:'中1', title:'冬期テキスト 数学1年B', units:UNITS1,
    hw:['p2 p3 p4 p5 p6 p7 p8 p9 p10 p11', 'p12 p13', 'p15 p16', 'p19 p20', 'p23 p24', 'p27 p28'] },
  fuyu2B:{ grade:'中2', title:'冬期テキスト 数学2年B', units:UNITS2,
    hw:['p2 p3 p4 p6 p7 p8 p10 p11 p12 p18 p19 p20 p21', 'p16', 'p22 p23', 'p24', 'p26 p27', 'p28 p31'] }
};
var BOOK, UNITS, HW, SECS, SEC;
function setBook(id){
  BOOK = id; UNITS = BOOKS[id].units; HW = {}; SECS = []; SEC = {};
  BOOKS[id].hw.forEach(function(ps, i){ ps.split(' ').forEach(function(p){ HW[p] = i ? '授業' + '①②③④⑤'[i - 1] + 'の宿題' : '講習前の宿題'; }); });
  UNITS.forEach(function(u){ u.secs.forEach(function(s){
    s.unit = u;
    s.title = (u.no === '総合問題' ? '総合問題' + s.sub : KIND[s.kind]);
    s.where = s.page || u.no;
    s.items = [];
    s.big = s.q.map(function(v, i){
      var n = String(i + 1);
      var subs = v === 0 ? [''] : typeof v === 'number' ? Array.from({ length:v }, function(_, k){ return '(' + (k + 1) + ')'; }) : v;
      return { n:n, items:subs.map(function(x){ var it = { id:n + x, label:x || '全体' }; s.items.push(it.id); return it; }) };
    });
    SECS.push(s); SEC[s.id] = s;
  }); });
}
// 中2のQRコードは ?b なしで配っているので、指定がなければ中2
setBook(/[?&]b=1\b/.test(location.search) ? 'fuyu1B' : 'fuyu2B');

// 保存先（英検アプリと同じ Firebase）
var FB_KEY = 'AIzaSyCOP4iunnWjSE9C4LHwYBPVjLcTsKETRs8';
var FS_DB = 'projects/eiken-37781/databases/(default)';
var FS = 'https://firestore.googleapis.com/v1/' + FS_DB + '/documents';
var COL = 'fuyuCheck';
function postJSON(url, body, token){
  var ac = new AbortController(), t = setTimeout(function(){ ac.abort(); }, 15000);
  var h = { 'Content-Type':'application/json' };
  if(token) h.Authorization = 'Bearer ' + token;
  return fetch(url, { method:'POST', headers:h, body:JSON.stringify(body), signal:ac.signal }).then(function(r){
    return r.json().then(function(j){
      if(!r.ok){ var e = new Error((j.error && j.error.message) || r.status); e.status = r.status; throw e; }
      return j;
    });
  }).finally(function(){ clearTimeout(t); });
}
function commit(writes, token){ return postJSON(FS + ':commit?key=' + FB_KEY, { writes:writes }, token); }
