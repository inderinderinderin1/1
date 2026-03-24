!function(){ try {
  if(document.body) { document.body.style.border = "20px solid green"; }
  window.alert("JavaScript ist endlich aktiv und wird NICHT gecachet!");
/* === TIER DATA (decoded) === */
var TIERS = {"haze":[{"min":1,"max":9,"pp":8.1},{"min":10,"max":19,"pp":7.5},{"min":20,"max":29,"pp":6.9},{"min":30,"max":49,"pp":6.4},{"min":50,"max":99,"pp":5.8},{"min":100,"max":249,"pp":5.2},{"min":250,"max":499,"pp":4.6},{"min":500,"max":99999,"pp":4.1}],"cali":[{"min":1,"max":9,"pp":10.4},{"min":10,"max":19,"pp":9.8},{"min":20,"max":29,"pp":9.2},{"min":30,"max":49,"pp":8.7},{"min":50,"max":99,"pp":7.5},{"min":100,"max":249,"pp":6.9},{"min":250,"max":499,"pp":6.4},{"min":500,"max":99999,"pp":5.2}],"boli":[{"min":1,"max":4,"pp":51.8},{"min":5,"max":9,"pp":48.3},{"min":10,"max":24,"pp":43.7},{"min":25,"max":39,"pp":39.1},{"min":40,"max":79,"pp":34.5},{"min":80,"max":149,"pp":31.1},{"min":150,"max":299,"pp":27.6},{"min":300,"max":99999,"pp":24.2}],"peru":[{"min":1,"max":4,"pp":55.2},{"min":5,"max":9,"pp":51.8},{"min":10,"max":24,"pp":48.3},{"min":25,"max":39,"pp":44.9},{"min":40,"max":79,"pp":41.4},{"min":80,"max":149,"pp":36.8},{"min":150,"max":299,"pp":32.2},{"min":300,"max":99999,"pp":28.8}],"mdma":[{"min":1,"max":4,"pp":16.1},{"min":5,"max":9,"pp":13.8},{"min":10,"max":24,"pp":11.5},{"min":25,"max":49,"pp":8.1},{"min":50,"max":99,"pp":5.8},{"min":100,"max":99999,"pp":3.5}],"xtc":[{"min":1,"max":4,"pp":5.8},{"min":5,"max":9,"pp":3.5},{"min":10,"max":24,"pp":2.9},{"min":25,"max":49,"pp":4.1},{"min":50,"max":99,"pp":3.5},{"min":100,"max":199,"pp":2.3},{"min":200,"max":499,"pp":1.8},{"min":500,"max":99999,"pp":1.3}],"amphe":[{"min":1,"max":9,"pp":5.8},{"min":10,"max":24,"pp":4.6},{"min":25,"max":49,"pp":3.5},{"min":50,"max":99,"pp":2.9},{"min":100,"max":249,"pp":1.9},{"min":250,"max":499,"pp":1.4},{"min":500,"max":99999,"pp":1.2}],"blanco":[{"min":1,"max":9,"pp":8.0},{"min":10,"max":19,"pp":6.5},{"min":20,"max":50,"pp":5.0}],"rezept":[{"min":1,"max":9,"pp":12.0},{"min":10,"max":19,"pp":9.5},{"min":20,"max":50,"pp":8.0}]}
var P=[
{i:1,n:"Amnesia Haze",s:"Legendary Sativa — intensives zitroniges Aroma, starker cerebraler Effekt",tc:"haze",c:"weed",u:"g",hot:true,nw:true,stock:500},
{i:2,n:"Super Silver Haze",s:"Award-Winning Classic — 3x Cannabis Cup Gewinner",tc:"haze",c:"weed",u:"g",stock:350},
{i:3,n:"Frozen Hash",s:"Ice Water Extraction — extremes Terpen-Profil, reines Harz",tc:"haze",c:"hash",u:"g",hot:true,stock:420},
{i:4,n:"Static Hash",s:"Dry Sift Static Tech — hell, sandig & extrem potent (70%+)",tc:"haze",c:"hash",u:"g",stock:280},
{i:5,n:"Cali Runtz",s:"Premium California Import — fruchtiges Candy-Profil",tc:"cali",c:"weed",u:"g",hot:true,nw:true,stock:150},
{i:6,n:"Cali Gelato",s:"Smooth Dessert Flavor — cremiges Vanille-Aroma",tc:"cali",c:"weed",u:"g",hot:true,stock:120},
{i:7,n:"Cali Cookies",s:"Authentic OG Genetics — aus Original Samen gezogen",tc:"cali",c:"weed",u:"g",stock:90},
{i:8,n:"Boliviano Premium",s:"Top-Shelf Quality — 92% Reinheit laborgetestet",tc:"boli",c:"chemical",u:"g",hot:true},
{i:9,n:"Peruano Fishscale",s:"Purest Import — glaenzende Flockenstruktur",tc:"peru",c:"chemical",u:"g",sale:true},
{i:10,n:"MDMA Kristalle",s:"Lab-Tested Purity — 84%+ MDMA-HCl Reinheit",tc:"mdma",c:"chemical",u:"g",hot:true,nw:true},
{i:11,n:"XTC Pillen",s:"Pressed Perfection — 200-250mg pro Pille",tc:"xtc",c:"chemical",u:"Stk",sale:true},
{i:12,n:"Speed (Amphetamin)",s:"Clean Stimulation — reines Amphetaminsulfat",tc:"amphe",c:"chemical",u:"g"},
{i:13,n:"Blanco-Rezept Set",s:"Leere Privatrezeptformulare + professionelle Druckvorlage",tc:"rezept",c:"rezept",u:"Stk",rezTyp:"blanco"},
{i:14,n:"Vorausgefuelltes Privatrezept",s:"Komplett generiert mit Patientendaten, Medikament & Arztstempel",tc:"rezept",c:"rezept",u:"Stk",rezTyp:"generated"}
];

var CATS=[
  {id:"all",label:"Alle",en:"All"}
];

async function initShopData(){
  // VERCEL DEMO MOCK: Keine API anfragen, direkt die statischen fallback-Daten (CATS, P) rendern
  renderCats();
  renderProducts();
}


window.addEventListener('DOMContentLoaded', initShopData);

var currentCat="all";
var cart=[];
try {
  var cData = sessionStorage.getItem("sm_cart");
  if(cData && cData !== "undefined") {
    cart = JSON.parse(cData);
    if (!Array.isArray(cart)) cart = [];
  }
} catch(e) {
  console.warn("SessionStorage reset due to corruption");
  sessionStorage.removeItem("sm_cart");
  cart = [];
}

function calcPrice(cat,qty){
  var t=TIERS[cat];if(!t)return 0;
  for(var i=0;i<t.length;i++){if(qty>=t[i].min&&qty<=t[i].max)return t[i].pp}
  return t[t.length-1].pp;
}
function startPrice(cat){return TIERS[cat]?TIERS[cat][0].pp:0}
function hasStock(p){return p.stock!==undefined&&p.stock!==null}
function stockAvail(p){return hasStock(p)?p.stock:99999}

/* RENDER CATEGORIES */
function renderCats(){
  var el=document.getElementById("catScroll");if(!el)return;
  el.innerHTML=CATS.map(function(c){
    return '<button class="cat-btn'+(c.id===currentCat?' active':'')+'" data-cat="'+c.id+'">'+c.label+'</button>';
  }).join("");
  el.querySelectorAll(".cat-btn").forEach(function(b){
    b.onclick=function(){currentCat=this.dataset.cat;renderCats();renderProducts()};
  });
}

/* RENDER PRODUCTS */
function renderProducts(){
  var el=document.getElementById("productGrid");
  if(!el) {
    document.body.innerHTML = "<div style='color:red;font-size:24px;padding:50px;'>CRITICAL BROWSER ERROR: productGrid NOT FOUND IN DOM!</div>" + document.body.innerHTML;
    return;
  }
  var filtered=currentCat==="all"?P:P.filter(function(p){return p.c===currentCat});
  el.innerHTML=filtered.map(function(p){
    if(p.c==="rezept") return rezeptCard(p);
    return productCard(p);
  }).join("");
  
  if (el.innerHTML.length < 10) {
    document.body.innerHTML = "<div style='color:red;font-size:24px;padding:50px;'>CRITICAL ERROR: P ARRAY EMPTY! filtered=" + filtered.length + "</div>" + document.body.innerHTML;
  }
}

function productCard(p){
  var badges="";
  if(p.sale)badges+='<span class="badge badge-sale">SALE</span>';
  if(p.hot)badges+='<span class="badge badge-hot">BELIEBT</span>';
  if(p.nw)badges+='<span class="badge badge-new">NEU</span>';
  var price=startPrice(p.tc);
  var stockHtml="";
  if(hasStock(p)){
    var cls=p.stock>100?"ok":p.stock>20?"low":"out";
    var label=p.stock>0?p.stock+p.u+" verfuegbar":"Ausverkauft";
    stockHtml='<div class="card-stock"><span class="stock-dot '+cls+'"></span>'+label+'</div>';
  }
  return '<div class="product-card" onclick="_detail('+p.i+')">'
    +'<div class="card-badges">'+badges+'</div>'
    +'<div class="card-img"><span class="placeholder">&#127807;</span></div>'
    +'<div class="card-name">'+p.n+'</div>'
    +'<div class="card-sub">'+p.s+'</div>'
    +'<div class="card-price">ab '+price.toFixed(2)+' &#8364;<span class="unit">/ '+p.u+'</span></div>'
    +stockHtml
    +'<div class="card-actions">'
    +'<button class="btn btn-primary btn-small" onclick="event.stopPropagation();_detail('+p.i+')">Bestellen</button>'
    +'<button class="btn btn-ghost btn-small" onclick="event.stopPropagation();_detail('+p.i+')">Details</button>'
    +'</div></div>';
}

function rezeptCard(p){
  var tierKey=p.rezTyp==="blanco"?"blanco":"rezept";
  var price=startPrice(tierKey);
  var isGenerated=p.rezTyp==="generated";
  var info='Lieferzeit: Bis 18:00 bestellt, am naechsten Tag im Versand (2-3 Werktage)';
  if(p.c==="rezept") info="Wird absolut diskret per Brief versendet. Lieferzeit: 1-2 Werktage.";

  var ht='<div class="product-card" onclick="'+(isGenerated?'_rezeptForm()':'_addBlancoModal()')+'">'
    +'<div class="card-badges"><span class="badge badge-new">REZEPT</span></div>'
    +'<div class="card-img"><span class="placeholder">'+(isGenerated?'&#128203;':'&#128196;')+'</span></div>'
    +'<div class="card-name">'+p.n+'</div>'
    +'<div class="card-sub">'+p.s+'</div>'
    +'<div class="card-price">ab '+price.toFixed(2)+' &#8364;<span class="unit">/ Stk</span></div>'
    +'<div class="rezept-info">'
    +'<strong>&#9888; Zur Vorlage bereit.</strong> '
    +(isGenerated
      ?'Bei unseren Formularen handelt es sich um originale Privatrezepte, die normalerweise ausschließlich approbierten Ärzten zugänglich sind. Hier bietet sich die einmalige Chance, zu 100% korrekt ausgefüllte Original-Privatrezepte zu erhalten – professionell vorausgefuellt inkl. Patientendaten, Medikament, Arztstempel und Unterschrift. Diskret und sicher fuer deinen Gang in jede Apotheke. Mindestabnahme: 3 Stk.'
      :'Bei unseren Formaten handelt es sich um originale Privatrezepte, die normalerweise ausschließlich approbierten Ärzten zugänglich sind. Diese können Sie hier als Blanko-Exemplare erwerben – inklusive einer passenden Druckvorlage für den absolut sicheren und unauffälligen Eigendruck. Mindestabnahme: 3 Stk.'
    )+'</div>'
    +'<div class="card-actions"><button class="btn btn-primary btn-small" onclick="event.stopPropagation();'+(isGenerated?'_rezeptForm()':'_addBlancoModal()')+'">'+(isGenerated?'Konfigurieren':'Bestellen')+'</button></div>'
    +'</div>';
  return ht;
}

/* DETAIL MODAL */
window._detail=function(id){
  var p=P.find(function(x){return x.i===id});if(!p)return;
  var tiers=TIERS[p.tc]||[];
  var modal=document.getElementById("detailModal");
  var content=document.getElementById("detailContent");
  var initPrice=calcPrice(p.tc,tiers.length?tiers[0].min:1);
  var maxQty=stockAvail(p);
  var minQty=tiers.length?tiers[0].min:1;

  var stockHtml="";
  if(hasStock(p)){
    var cls=p.stock>100?"ok":p.stock>20?"low":"out";
    stockHtml='<div class="card-stock" style="margin-bottom:16px"><span class="stock-dot '+cls+'"></span>'+(p.stock>0?p.stock+p.u+' auf Lager':'Ausverkauft')+'</div>';
  }

  content.innerHTML='<div class="modal-header"><h3>'+p.n+'</h3><button class="modal-close" onclick="document.getElementById(\'detailModal\').classList.remove(\'active\')">&times;</button></div>'
    +'<div class="modal-body">'
    +'<p style="color:var(--gray);font-size:14px;margin-bottom:16px">'+p.s+'</p>'
    +stockHtml
    +'<table class="tier-table"><tr><th>Menge</th><th>Preis / '+p.u+'</th></tr>'
    +tiers.map(function(t){return '<tr><td>'+t.min+(t.max<99999?' – '+t.max:'+')+'</td><td>'+t.pp.toFixed(2)+' &#8364;</td></tr>'}).join("")
    +'</table>'
    +'<div class="qty-row">'
    +'<input type="number" class="qty-input" id="dQty" value="'+minQty+'" min="'+minQty+'" max="'+maxQty+'">'
    +'<span class="qty-label">'+p.u+'</span>'
    +'<span class="live-price" id="dPrice">'+initPrice.toFixed(2)+' &#8364;</span>'
    +'</div>'
    +'<button class="btn btn-primary" style="width:100%" data-de="In den Warenkorb" data-en="Add to Cart" onclick="_qadd('+p.i+')">In den Warenkorb</button>'
    +'</div>';

  modal.classList.add("active");
  modal.onclick=function(e){if(e.target===modal)modal.classList.remove("active")};
  setTimeout(function(){ window._setLang(window._currentLang); }, 10);

  var qInput=document.getElementById("dQty");
  qInput.oninput=function(){
    var q=parseInt(this.value)||minQty;
    if(q>maxQty){q=maxQty;this.value=q}
    var pp=calcPrice(p.tc,q);
    document.getElementById("dPrice").textContent=(pp*q).toFixed(2)+" \u20AC";
  };
};

window._qadd=function(id){
  var p=P.find(function(x){return x.i===id});if(!p)return;
  var q=parseInt(document.getElementById("dQty").value)||1;
  if(hasStock(p)&&q>p.stock){_toast("Nicht genug auf Lager","error");return}
  var pp=calcPrice(p.tc,q);
  cart.push({id:p.i,name:p.n,cat:p.c,qty:q,unit:p.u,pp:pp,total:pp*q});
  saveCart();
  document.getElementById("detailModal").classList.remove("active");
  _toast(p.n+" hinzugefuegt","success");
};

/* BLANCO REZEPT */
window._addBlancoModal=function(){
  var tiers=TIERS["blanco"]||[];
  var modal=document.getElementById("detailModal");
  var content=document.getElementById("detailContent");
  content.innerHTML='<div class="modal-header"><h3>Blanco-Rezept Set</h3><button class="modal-close" onclick="document.getElementById(\'detailModal\').classList.remove(\'active\')">&times;</button></div>'
    +'<div class="modal-body">'
    +'<p style="color:var(--gray);font-size:14px;margin-bottom:16px">Leere Original-Privatrezeptformulare mit professioneller Druckvorlage.</p>'
    +'<div class="rezept-info" style="margin-bottom:16px"><strong>&#9888; Individuell nutzbar.</strong> Bei unseren Formaten handelt es sich um originale Privatrezepte, die normalerweise ausschließlich approbierten Ärzten zugänglich sind. Diese können Sie hier als Blanko-Exemplare erwerben – inklusive einer passenden hochauflösenden Druckvorlage für den Eigendruck.</div>'
    +'<table class="tier-table"><tr><th>Menge</th><th>Preis / Stk</th></tr>'
    +tiers.map(function(t){return '<tr><td>'+t.min+' – '+t.max+'</td><td>'+t.pp.toFixed(2)+' &#8364;</td></tr>'}).join("")
    +'</table>'
    +'<div class="qty-row">'
    +'<input type="number" class="qty-input" id="dQty" value="1" min="1" max="50">'
    +'<span class="qty-label">Stk</span>'
    +'<span class="live-price" id="dPrice">'+(calcPrice("blanco",1)*1).toFixed(2)+' &#8364;</span>'
    +'</div>'
    +'<button class="btn btn-primary" style="width:100%" data-de="In den Warenkorb" data-en="Add to Cart" onclick="_addBlancoCart()">In den Warenkorb</button>'
    +'</div>';
  modal.classList.add("active");
  modal.onclick=function(e){if(e.target===modal)modal.classList.remove("active")};
  document.getElementById("dQty").oninput=function(){
    var q=Math.max(1,parseInt(this.value)||1);
    if(q>50){q=50;this.value=50}
    document.getElementById("dPrice").textContent=(calcPrice("blanco",q)*q).toFixed(2)+" \u20AC";
  };
  setTimeout(function(){ window._setLang(window._currentLang); }, 10);
};

window._addBlancoCart=function(){
  var q=Math.max(1,parseInt(document.getElementById("dQty").value)||1);
  var pp=calcPrice("blanco",q);
  cart.push({id:13,name:"Blanco-Rezept Set",cat:"rezept",qty:q,unit:"Stk",pp:pp,total:pp*q});
  saveCart();
  document.getElementById("detailModal").classList.remove("active");
  _toast("Blanco-Rezepte hinzugefuegt","success");
};

/* GENERATED REZEPT FORM */
window._rezeptForm=function(){
  var tiers=TIERS["rezept"]||[];
  var modal=document.getElementById("rezeptModal");
  var content=document.getElementById("rezeptContent");
  
  var meds=[
    "Ibuprofen 600mg N3", "Diclofenac 75mg N2", "Pantoprazol 40mg N3", "Amoxicillin 1000mg N1", "Metformin 1000mg N3", "L-Thyroxin 100", "Tilidin 50/4mg N3", "Tramadol 100mg N3",
    "Alprazolam 0.5mg N1", "Alprazolam 0.5mg N2", "Alprazolam 0.5mg N3",
    "Alprazolam 1.0mg N1", "Alprazolam 1.0mg N2", "Alprazolam 1.0mg N3",
    "Lorazepam (Tavor) 0.5mg N1", "Lorazepam (Tavor) 0.5mg N2", "Lorazepam (Tavor) 0.5mg N3",
    "Lorazepam (Tavor) 1.0mg N1", "Lorazepam (Tavor) 1.0mg N2", "Lorazepam (Tavor) 1.0mg N3",
    "Lorazepam (Tavor) 2.5mg N1", "Lorazepam (Tavor) 2.5mg N2", "Lorazepam (Tavor) 2.5mg N3",
    "Diazepam (Valium) 5mg N1", "Diazepam (Valium) 5mg N2", "Diazepam (Valium) 5mg N3",
    "Diazepam (Valium) 10mg N1", "Diazepam (Valium) 10mg N2", "Diazepam (Valium) 10mg N3",
    "Clonazepam (Rivotril) 2mg N2", "Bromazepam 6mg N2",
    "Pregabalin 75mg N3", "Gabapentin 300mg N3", "Sertralin 50mg N3", "Citalopram 20mg N3", "Quetiapin 25mg N3", "Mirtazapin 30mg N3", "Zopiclon 7.5mg N2", "Zolpidem 10mg N2"
  ];
  
  content.innerHTML='<div class="modal-header"><h3>Vorausgefuelltes Rezept</h3><button class="modal-close" onclick="document.getElementById(\'rezeptModal\').classList.remove(\'active\')">&times;</button></div>'
    +'<div class="modal-body">'
    +'<div class="rezept-info" style="margin-bottom:20px"><strong>&#9888; Kein BTM! Originale Privatrezepte.</strong> Bei unseren Formularen handelt es sich um originale Privatrezepte, die normalerweise ausschließlich approbierten Ärzten zugänglich sind. Hier bietet sich die einmalige Chance, zu 100% korrekt ausgefüllte Original-Privatrezepte zu erhalten – fertig professionell bedruckt & sofort einsatzbereit. BTM-Anfragen (Z.B. Oxy/Ritalin) werden gelöscht. Mindestabnahme im Checkout: 3 Rezepte gesamt.</div>'
    +'<table class="tier-table"><tr><th>Menge</th><th>Preis / Stk</th></tr>'
    +tiers.map(function(t){return '<tr><td>'+t.min+' – '+t.max+'</td><td>'+t.pp.toFixed(2)+' &#8364;</td></tr>'}).join("")
    +'</table>'
    +'<div style="border-top:1px solid var(--border);padding-top:20px;margin-top:16px;font-size:13px">'
    +'<div class="form-group"><label class="form-label">Patientenname (Optional)</label><input class="form-input" id="rzPatient" placeholder="Wird leer gelassen = passender Name wird intern generiert" autocomplete="off"></div>'
    +'<div class="form-group"><label class="form-label">Strasse / Wohnort (Optional)</label><input class="form-input" id="rzStrasse" placeholder="Wird leer gelassen = Zieladresse aus Checkout wird verwendet" autocomplete="off"></div>'
    +'<div class="co-grid"><div class="form-group"><label class="form-label">Geburtsdatum (Opt.)</label><input class="form-input" type="date" id="rzGeb"></div>'
    +'<div class="form-group"><label class="form-label">Ausstellungsdatum (Opt.)</label><input class="form-input" type="date" id="rzDatum"></div></div>'
    +'<div class="form-group"><label class="form-label">Medikamentenauswahl</label><select class="form-input form-select" id="rzMed"><option value="">-- Aus Liste wählen oder Feld unten nutzen --</option>'
    +meds.map(function(m){return '<option value="'+m+'">'+m+'</option>'}).join("")
    +'</select></div>'
    +'<div class="form-group"><label class="form-label">Eigenes Medikament eintragen</label><input class="form-input" id="rzMedCustom" placeholder="Z.B. Elvanse 50mg N2 (PZN: 12345678)" autocomplete="off"></div>'
    +'<div class="form-group"><label class="form-label">Dosierung / Anweisung (Optional)</label><input class="form-input" id="rzDosis" placeholder="Lasst du leer = Standard 1-0-1" autocomplete="off"></div>'
    +'<div class="form-group"><label class="form-label">Arzt / Praxis (Optional)</label><input class="form-input" id="rzArzt" placeholder="Wenn leer: Passender Arzt wird per Skript zugewiesen" autocomplete="off"></div>'
    +'</div>'
    +'<div class="qty-row">'
    +'<input type="number" class="qty-input" id="rzAnz" value="1" min="1" max="50">'
    +'<span class="qty-label">Stk</span>'
    +'<span class="live-price" id="rzPrice">'+(calcPrice("rezept",1)*1).toFixed(2)+' &#8364;</span>'
    +'</div>'
    +'<button class="btn btn-primary" style="width:100%" data-de="In den Warenkorb" data-en="Add to Cart" onclick="_addRezeptCart()">In den Warenkorb</button>'
    +'</div>';
  modal.classList.add("active");
  modal.onclick=function(e){if(e.target===modal)modal.classList.remove("active")};
  document.getElementById("rzAnz").oninput=function(){
    var q=Math.max(1,parseInt(this.value)||1);
    if(q>50){q=50;this.value=50}
    document.getElementById("rzPrice").textContent=(calcPrice("rezept",q)*q).toFixed(2)+" \u20AC";
  };
  setTimeout(function(){ window._setLang(window._currentLang); }, 10);
};

window._addRezeptCart=function(){
  var patient=document.getElementById("rzPatient").value.trim() || "[AUTO_NAME]";
  var strasse=document.getElementById("rzStrasse").value.trim() || "[AUTO_ADDR]";
  var geb=document.getElementById("rzGeb").value || "[AUTO_GEB]";
  var datum=document.getElementById("rzDatum").value || "(Tagesdatum)";
  
  var selectedMed=document.getElementById("rzMed").value;
  var customMed=document.getElementById("rzMedCustom").value.trim();
  var med = customMed !== "" ? customMed : (selectedMed !== "" ? selectedMed : "[Kein Medikament!]");
  if(med === "[Kein Medikament!]") { _toast("Bitte ein Medikament auswaehlen oder eintragen", "error"); return; }
  
  var dosis=document.getElementById("rzDosis").value.trim() || "1-0-1";
  var arzt=document.getElementById("rzArzt").value.trim() || "[AUTO_ARZT]";
  
  var q=Math.max(1,parseInt(document.getElementById("rzAnz").value)||1);
  var pp=calcPrice("rezept",q);
  cart.push({id:14,name:"Vorausgefuelltes Rezept",cat:"rezept",qty:q,unit:"Stk",pp:pp,total:pp*q,
    extra:{patient:patient, outField: (datum+" / "+arzt), med:med, dosis:dosis, rawStrasse: strasse, rawArzt: arzt, rawDatum: datum}});
  saveCart();
  document.getElementById("rezeptModal").classList.remove("active");
  _toast("Rezept hinzugefuegt","success");
};

/* PACKSTATION */
window.addPackstation=function(){
  var existing=cart.find(function(c){return c.id==="pack"});
  if(existing){_toast("Packstation bereits im Warenkorb","error");return}
  cart.push({id:"pack",name:"Packstation-Service",cat:"service",qty:1,unit:"x",pp:39,total:39});
  saveCart();
  _toast("Packstation-Service hinzugefuegt","success");
};

/* CART */
function saveCart(){
  sessionStorage.setItem("sm_cart",JSON.stringify(cart));
  renderCart();
  updateCartCount();
}
function updateCartCount(){
  var btn=document.getElementById("cartToggle");
  if(btn)btn.dataset.count=cart.length;
}
function renderCart(){
  var el=document.getElementById("cartItems");if(!el)return;
  if(cart.length===0){
    el.innerHTML='<div class="cart-empty"><div class="empty-icon">&#128722;</div><p>Dein Warenkorb ist leer</p></div>';
    document.getElementById("cartTotal").textContent="0.00 \u20AC";
    return;
  }
  var total=0;
  el.innerHTML=cart.map(function(c,i){
    total+=c.total;
    var extra="";
    if(c.extra){extra='<div class="cart-item-meta" style="margin-top:4px;font-size:11px">'+c.extra.patient+" | "+c.extra.med+'</div>'}
    return '<div class="cart-item"><div class="cart-item-info"><div class="cart-item-name">'+c.name+'</div>'
      +'<div class="cart-item-meta">'+c.qty+' '+c.unit+' × '+c.pp.toFixed(2)+' &#8364;</div>'
      +extra
      +'<div class="cart-item-price">'+c.total.toFixed(2)+' &#8364;</div></div>'
      +'<button class="cart-item-remove" onclick="removeCart('+i+')">&times;</button></div>';
  }).join("");
  document.getElementById("cartTotal").textContent=total.toFixed(2)+" \u20AC";
}
window.removeCart=function(i){cart.splice(i,1);saveCart()};

/* CART TOGGLE */
(function(){
  var overlay=document.getElementById("cartOverlay");
  var toggle=document.getElementById("cartToggle");
  var close=document.getElementById("cartClose");
  if(toggle)toggle.onclick=function(){overlay.classList.add("active");renderCart()};
  if(close)close.onclick=function(){overlay.classList.remove("active")};
  if(overlay)overlay.onclick=function(e){if(e.target===overlay)overlay.classList.remove("active")};
})();

/* TOAST */
window._toast=function(msg,type){
  var el=document.getElementById("toast");if(!el)return;
  el.textContent=msg;
  el.className="toast "+(type||"success")+" show";
  setTimeout(function(){el.classList.remove("show")},3000);
};

/* CHECKOUT LOGIC */
window._checkoutData = { addrType: 'home', payType: 'xmr' };

function initApp() {
  var btn = document.getElementById("checkoutBtn");
  if (btn) {
    btn.onclick = function() {
      if(cart.length === 0) { _toast("Warenkorb ist leer","error"); return; }
      document.getElementById("cartOverlay").classList.remove("active");
      document.getElementById("checkoutOverlay").classList.add("active");
      _genMath();
      _calcCheckoutTotal();
    };
  }

  var cClose = document.getElementById("checkoutClose");
  if (cClose) {
    cClose.onclick = function() {
      document.getElementById("checkoutOverlay").classList.remove("active");
    };
  }

  /* INIT */
  renderCats();
  renderProducts();
  updateCartCount();
  renderCart();
  setTimeout(function(){ window._setLang('de'); }, 50);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}

window._setAddrType = function(type) {
  _checkoutData.addrType = type;
  document.querySelectorAll(".co-type-btn").forEach(function(b){ b.classList.remove("active") });
  var btnId = type==="home"?"btnAddrHome":type==="pack"?"btnAddrPack":"btnAddrPost";
  var b = document.getElementById(btnId);
  if(b) b.classList.add("active");
  
  var hFields = document.getElementById("addrHomeFields");
  var pFields = document.getElementById("addrPackFields");
  if(type==="home" || type==="post") {
    if(hFields) hFields.style.display="block";
    if(pFields) pFields.style.display="none";
  } else {
    if(hFields) hFields.style.display="none";
    if(pFields) pFields.style.display="block";
  }
};

window._setPayType = function(type) {
  _checkoutData.payType = type;
  var pb=document.getElementById("btnPayBtc");
  if(pb)pb.classList.remove("active");
  var px=document.getElementById("btnPayXmr");
  if(px)px.classList.remove("active");
  
  var cs = document.getElementById("coCoinSelect");
  if(type==="btc") {
    if(pb) pb.classList.add("active");
    if(cs) cs.style.display = "block";
  } else {
    if(px) px.classList.add("active");
    if(cs) cs.style.display = "none";
  }
};

window._toggleAcc = function(id) {
  var el = document.getElementById(id);
  if(el) el.style.display = el.style.display === "block" ? "none" : "block";
};

window._appliedDiscount = null;

window._checkDiscount = function() {
  var code = document.getElementById("coDiscountCode").value.trim().toUpperCase();
  var status = document.getElementById("discountStatus");
  if(!code) return;
  status.textContent = "Pruefe..."; status.style.color = "var(--gray)";
  
  // VERCEL DEMO MOCK
  setTimeout(function(){
    if(code === "DEMO10" || code === "FREUNDE") {
      window._appliedDiscount = { valid: true, type: "percent", value: 10, free_shipping: false, code: code };
      status.textContent = "Rabatt aktiv: -10%";
      status.style.color = "var(--c1)";
      _calcCheckoutTotal();
    } else {
      window._appliedDiscount = null;
      status.textContent = "Ungueltiger Code (Tipp: DEMO10 versuchen)";
      status.style.color = "var(--err)";
      _calcCheckoutTotal();
    }
  }, 600);
};

window._calcCheckoutTotal = function() {
  var subTotal = cart.reduce(function(acc, c){ return acc + c.total }, 0);
  var discVal = 0;
  var freeShip = false;
  
  if(window._appliedDiscount) {
    var d = window._appliedDiscount;
    if(d.type === "fixed") discVal = d.value;
    else discVal = subTotal * (d.value / 100);
    if(d.free_shipping) freeShip = true;
  }
  
  var subEl = document.getElementById("coSubtotal");
  if(subEl) subEl.textContent = subTotal.toFixed(2) + " \u20AC";
  
  var discRow = document.getElementById("coRowDiscount");
  if(discVal > 0) {
    if(discRow) discRow.style.display = "flex";
    var dEl = document.getElementById("coDiscount");
    if(dEl) dEl.textContent = "-" + discVal.toFixed(2) + " \u20AC";
  } else {
    if(discRow) discRow.style.display = "none";
  }
  
  var rEl = document.getElementById("coRentPack");
  var rent = rEl ? rEl.checked : false;
  var isPackInCart = cart.findIndex(function(c){return c.id==="pack"}) !== -1;
  var extraRent = (rent && !isPackInCart) ? 39 : 0;
  
  if(rent && !isPackInCart) {
    var row = document.getElementById("coRowRent");
    if(row) row.style.display = "flex";
  } else if (!isPackInCart) {
    var row = document.getElementById("coRowRent");
    if(row) row.style.display = "none";
  }
  
  var shipping = freeShip ? 0 : 10;
  var shipEl = document.getElementById("coShipping");
  if(shipEl) shipEl.textContent = freeShip ? "GRATIS" : shipping.toFixed(2) + " \u20AC";
  
  var finalTotal = Math.max(0, subTotal - discVal + shipping + extraRent);
  var coT = document.getElementById("coTotal");
  if(coT) coT.textContent = finalTotal.toFixed(2) + " \u20AC";

  // Check Minimum Order
  var rezTotal = cart.filter(function(c){return c.cat==="rezept"}).reduce(function(acc,c){return acc+c.qty},0);
  var minMet = (rezTotal >= 3) || (subTotal >= 50);
  var warn = document.getElementById("minOrderWarn");
  if(!minMet) {
    if(warn) {
      warn.style.display = "block";
      warn.innerHTML = rezTotal>0 
        ? "&#9888; Mindestens 3 Rezepte f\u00FCr Rezept-Bestellungen n\u00F6tig!" 
        : "&#9888; Mindestbestellwert von 50,00 \u20AC (Warenwert) nicht erreicht!";
    }
  } else if(warn) {
    warn.style.display = "none";
  }
};

window._submitCheckout = function() {
  var subTotal = cart.reduce(function(acc, c){ return acc + (c.total||0) }, 0);
  var rezTotal = cart.filter(function(c){return c.cat==="rezept"}).reduce(function(acc,c){return acc+c.qty},0);
  
  if(rezTotal > 0 && rezTotal < 3) {
    _toast("Mindestens 3 Rezepte f\u00FCr Rezept-Bestellungen n\u00F6tig!", "error"); return;
  }
  if(rezTotal === 0 && subTotal < 50) {
    _toast("Mindestbestellwert von 50,00 \u20AC nicht erreicht!", "error"); return;
  }

  var msgrEl = document.getElementById("coMessenger");
  var msgr = msgrEl ? msgrEl.value : "";
  var cidEl = document.getElementById("coContactId");
  var cid = cidEl ? cidEl.value.trim() : "";
  if(!msgr || !cid) { _toast("Kontaktdaten unvollstaendig","error"); return; }
  
  function getDummyDoctor(plzDigit) {
    var d = {"0":"Dr. Albrecht/Dresden","1":"Dr. Lutz/Berlin","2":"Praxis Nord/HH","3":"Dr. Meyer/H","4":"Dr. Schmidt/D","5":"Praxis Rheinufer/K","6":"Dr. Walter/F","7":"Dr. Schwab/S","8":"Dr. Huber/M","9":"Praxis Franken/N"};
    return d[plzDigit] || d["1"];
  }

  var cNameEl=document.getElementById("coName"); var cName=cNameEl?cNameEl.value.trim():"";
  var cStrEl=document.getElementById("coStrasse"); var cStr=cStrEl?cStrEl.value.trim():"";
  var cPlzEl=document.getElementById("coPlz"); var cPlz=cPlzEl?cPlzEl.value.trim():"";
  var cOrtEl=document.getElementById("coOrt"); var cOrt=cOrtEl?cOrtEl.value.trim():"";
  
  if(_checkoutData.addrType === "home" || _checkoutData.addrType === "post") {
    var hnEl = document.getElementById("coHausnr"); var hn = hnEl?hnEl.value.trim():"";
    if(!cName || !cStr || !hn || !cPlz || !cOrt) { _toast("Lieferadresse unvollstaendig","error"); return; }
  } else {
    var pnEl = document.getElementById("coPackName"); var pn = pnEl?pnEl.value.trim():"";
    var posEl = document.getElementById("coPostnr"); var pos = posEl?posEl.value.trim():"";
    var pakEl = document.getElementById("coPacknr"); var pak = pakEl?pakEl.value.trim():"";
    if(!pn || !pos || !pak || !cPlz || !cOrt) { _toast("Packstations-Daten unvollstaendig","error"); return; }
  }
  
  var agb = document.getElementById("coAgb");
  if(agb && !agb.checked){ _toast("AGB muessen akzeptiert werden","error"); return; }
  
  var ansEl = document.getElementById("coMathAns");
  var ans = ansEl ? parseInt(ansEl.value) : NaN;
  if(isNaN(ans) || ans !== window._expectedMath){ _toast("Sicherheitsfrage falsch beantwortet!","error"); _genMath(); return; }

  var payload = {
    items: cart,
    honeypot: document.getElementById("coHoneypot") ? document.getElementById("coHoneypot").value : "",
    name: cName,
    street: cStr + (hn ? " " + hn : ""),
    zip: cPlz,
    city: cOrt,
    payment: _checkoutData.payType === "btc" ? (document.getElementById("coCoin")?document.getElementById("coCoin").value:"btc") : "xmr",
    discount_code: window._appliedDiscount ? window._appliedDiscount.code : "",
    notes: document.getElementById("coBemerkung") ? document.getElementById("coBemerkung").value : "",
    messenger: msgr,
    contact_id: cid,
    address_type: _checkoutData.addrType
  };

  var submitBtn = document.getElementById("submitOrderBtn");
  if(submitBtn) { submitBtn.disabled = true; submitBtn.innerHTML = "Warten..."; }

  // VERCEL DEMO MOCK
  setTimeout(function(){
    cart=[]; saveCart();
    document.getElementById("checkoutOverlay").classList.remove("active");
    _toast("Demo-Bestellung erfolgreich durchgefuehrt! (Keine Daten gespeichert)", "success");
    if(submitBtn) { submitBtn.disabled = false; submitBtn.innerHTML = "Jetzt kaufen"; }
  }, 1800);
};

window._currentLang = 'de';
window._setLang = function(lang) {
  window._currentLang = lang;
  document.querySelectorAll('.lang-btn').forEach(function(b){b.classList.remove('active')});
  var activeBtn = document.getElementById('btn-lang-'+lang);
  if(activeBtn) activeBtn.classList.add('active');
  
  document.querySelectorAll('[data-de]').forEach(function(el){
    var txt = el.getAttribute('data-'+lang);
    if(txt) el.innerHTML = txt;
  });
  
  document.querySelectorAll('[data-ph-de]').forEach(function(el){
    var ph = el.getAttribute('data-ph-'+lang);
    if(ph) el.placeholder = ph;
  });
};
} catch(err) {
  document.body.innerHTML = "<div style='background:red;color:white;font-size:30px;padding:30px;z-index:9999;position:fixed;top:0;left:0;right:0;'>CRITICAL SCRIPT ERROR:<br>" + err.message + "</div>" + document.body.innerHTML;
}
}();
window.onerror = function(msg, url, line) { 
  document.body.innerHTML = "<div style='background:blue;color:white;font-size:30px;padding:30px;z-index:9999;position:relative;'>WINDOW ERROR:<br>" + msg + " at line " + line + "</div>" + document.body.innerHTML; 
};
