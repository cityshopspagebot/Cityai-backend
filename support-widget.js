/* CitySupport — Shop Owner Support Widget
   Served from the same backend as CityAI, but calls /support-chat.
   Paste this ONE script tag into your Carrd support page:
     <script src="https://cityai-backend-production.up.railway.app/support-widget.js"></script>
   Distinct from widget.js (the sales widget) — different persona, different
   opening chips, no lead-capture form. */
(function(){
"use strict";
if(window.__csuLive) return; window.__csuLive = true;

var BACKEND = (function(){
  var s = document.currentScript;
  try { return new URL(s.src).origin; } catch(e) { return ""; }
})();
var CSU_AVATAR = BACKEND + "/avatar.gif";
var WA = "https://wa.me/971503602149";
var BOT = "https://t.me/Citysearchpagebot";

var css = ""+
"#csu-panel{box-sizing:border-box;margin:0;padding:0}"+
":where(#csu-panel *){box-sizing:border-box;margin:0;padding:0}"+
"#csu-panel{font-family:Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;"+
"width:100%;max-width:940px;margin:0 auto;height:560px;background:#0F1117;border:1px solid #1E2230;"+
"border-radius:20px;display:flex;flex-direction:column;overflow:hidden;text-align:left;"+
"box-shadow:0 18px 60px rgba(0,0,0,.65)}"+
".csu-hd{display:flex;align-items:center;gap:16px;padding:20px 22px;flex-shrink:0;"+
"background:#141824;border-bottom:1px solid #1E2230}"+
".csu-av{width:110px;height:110px;border-radius:20px;background:#3B82F6;color:#fff;"+
"display:flex;align-items:center;justify-content:center;flex-shrink:0;overflow:hidden;"+
"font-family:Sora,sans-serif;font-weight:700;font-size:15px}"+
".csu-av img{width:100%;height:100%;object-fit:cover}"+
".csu-hd h4{font-family:Sora,sans-serif;font-size:15px;font-weight:600;color:#fff}"+
".csu-hd p{font-size:9.5px;color:#8A8A98;margin-top:3px;text-transform:uppercase;letter-spacing:2px}"+
".csu-dot{width:6px;height:6px;border-radius:50%;background:#3DDC84;display:inline-block;margin-right:6px}"+
".csu-log{flex:1;overflow-y:auto;padding:20px 20px 8px;background:#0F1117;display:flex;flex-direction:column;gap:12px}"+
".csu-log::-webkit-scrollbar{width:6px}.csu-log::-webkit-scrollbar-thumb{background:#2A2D3E;border-radius:3px}"+
".csu-r{display:flex;max-width:78%}.csu-r.csu-me{align-self:flex-end}.csu-r.csu-bot{align-self:flex-start}"+
".csu-b{padding:12px 16px;border-radius:16px;font-size:14.5px;line-height:1.6;white-space:pre-wrap;word-wrap:break-word}"+
".csu-bot .csu-b{background:#1E2230;color:#E8E8EF;border-bottom-left-radius:5px}"+
".csu-me .csu-b{background:#3B82F6;color:#fff;border-bottom-right-radius:5px;font-weight:500}"+
".csu-b b{font-weight:600;color:#60A5FA}.csu-me .csu-b b{color:#fff}"+
".csu-typ{display:flex;gap:5px;padding:16px}.csu-typ i{width:6px;height:6px;border-radius:50%;background:#6A6A78;animation:csuB 1.3s infinite}"+
".csu-typ i:nth-child(2){animation-delay:.16s}.csu-typ i:nth-child(3){animation-delay:.32s}"+
"@keyframes csuB{0%,60%,100%{opacity:.3;transform:translateY(0)}30%{opacity:1;transform:translateY(-4px)}}"+
".csu-chips{display:flex;flex-wrap:wrap;gap:8px;padding:6px 20px 14px;flex-shrink:0;background:#0F1117}"+
".csu-chip{background:rgba(59,130,246,.1);border:1.5px solid #3B82F6;color:#60A5FA;font:inherit;"+
"font-size:13.5px;font-weight:600;padding:10px 20px 10px 22px;border-radius:40px;cursor:pointer;"+
"transition:.15s;box-shadow:0 0 0 0 rgba(59,130,246,0);white-space:nowrap;letter-spacing:.1px}"+
".csu-chip:hover{background:#3B82F6;border-color:#3B82F6;color:#fff;"+
"box-shadow:0 2px 12px rgba(59,130,246,.35)}"+
".csu-chip.csu-go{background:#3B82F6;border-color:#3B82F6;color:#fff;font-weight:700}"+
".csu-chip.csu-go:hover{background:#2563EB}"+
".csu-cmp{display:flex;gap:10px;padding:16px 20px;border-top:1px solid #1E2230;background:#141824;"+
"flex-shrink:0;align-items:center}"+
".csu-cmp input{flex:1;height:52px;padding:0 20px;border:1px solid #2A2D3E;border-radius:40px;font:inherit;"+
"font-size:15.5px;line-height:52px;outline:0;color:#fff;background:#0F1117;min-width:0}"+
".csu-cmp input:focus{border-color:#3B82F6}"+
".csu-snd{width:52px;height:52px;border-radius:50%;background:#3B82F6;color:#fff;border:0;cursor:pointer;"+
"flex-shrink:0;font-size:19px;font-weight:700}"+
".csu-snd:hover{background:#2563EB}"+
".csu-ft{text-align:center;font-size:9px;color:#5A5A68;padding:0 16px 12px;background:#141824;flex-shrink:0}"+
/* Mobile responsive */
"@media(max-width:700px){#csu-panel{height:90vh;min-height:600px;max-height:860px;border-radius:16px}"+
".csu-hd{padding:14px 16px;gap:12px}.csu-av{width:60px;height:60px;border-radius:14px;font-size:12px}"+
".csu-hd h4{font-size:14px}.csu-hd p{font-size:8.5px;letter-spacing:1.5px}"+
".csu-log{padding:16px 14px 10px;gap:16px}.csu-r{max-width:94%}"+
".csu-b{font-size:15.5px;padding:13px 16px;line-height:1.65}"+
".csu-chips{padding:8px 14px 16px;gap:10px}.csu-chip{font-size:13.5px;padding:11px 18px 11px 20px}"+
".csu-cmp{padding:14px 16px}}";

var styleEl = document.createElement("style");
styleEl.textContent = css;
document.head.appendChild(styleEl);

var mount = document.getElementById("csu-mount") || document.currentScript.parentElement;
mount.insertAdjacentHTML("beforeend",
  '<div id="csu-panel" role="region" aria-label="Citysearchpage shop support">'+
    '<div class="csu-hd"><div class="csu-av" id="csu-av"><img id="csu-av-img" src="'+CSU_AVATAR+'" alt="ShopSupport"></div>'+
    '<div><h4>Shop Support</h4>'+
    '<p><span class="csu-dot"></span>Here to help</p></div></div>'+
    '<div class="csu-log" id="csu-log"></div>'+
    '<div class="csu-chips" id="csu-chips"></div>'+
    '<div class="csu-cmp"><input id="csu-inp" placeholder="Ask anything about your shop…" autocomplete="off">'+
    '<button class="csu-snd" id="csu-snd" aria-label="Send">&rarr;</button></div>'+
    '<div class="csu-ft">Citysearchpage Limited &middot; Licence MC 14060</div>'+
  '</div>');

var avImg = document.getElementById("csu-av-img");
if(avImg){ avImg.onerror = function(){ var box = document.getElementById("csu-av"); if(box) box.textContent = "CS"; }; }
var log = document.getElementById("csu-log"),
    chips = document.getElementById("csu-chips"),
    inp = document.getElementById("csu-inp"),
    snd = document.getElementById("csu-snd");
var history = [];

function sc(){ setTimeout(function(){ log.scrollTop = log.scrollHeight; }, 20); }
function me(t){ var r=document.createElement("div"); r.className="csu-r csu-me";
  var b=document.createElement("div"); b.className="csu-b"; b.textContent=t;
  r.appendChild(b); log.appendChild(r); sc(); }
function bot(h){ var r=document.createElement("div"); r.className="csu-r csu-bot";
  r.innerHTML='<div class="csu-b">'+h+"</div>"; log.appendChild(r); sc(); }
function typing(){ var r=document.createElement("div"); r.className="csu-r csu-bot";
  r.innerHTML='<div class="csu-b csu-typ"><i></i><i></i><i></i></div>'; log.appendChild(r); sc(); return r; }
function setChips(list){ chips.innerHTML="";
  list.forEach(function(c){
    var b=document.createElement("button"); b.type="button";
    b.className="csu-chip"+(c.go?" csu-go":""); b.textContent=c.t;
    b.onclick=function(){
      if(c.url){ window.open(c.url,"_blank","noopener"); return; }
      if(c.text){ send(c.text); return; }
      if(c.fn) c.fn();
    };
    chips.appendChild(b);
  });
}

function escapeHtml(s){ return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }
function mdLite(s){
  s = escapeHtml(s);
  s = s.replace(/\*\*(.+?)\*\*/g,"<b>$1</b>");
  return s;
}

function afterError(){
  setChips([{t:"Open the bot", go:1, url:BOT},{t:"Message on WhatsApp", go:1, url:WA}]);
}
function offerChips(){
  setChips([
    {t:"How to add products", text:"How do I add products to my shop?"},
    {t:"Edit my shop details", text:"How do I edit my shop name, category or city?"},
    {t:"Share a product", text:"How do I share a product with a customer?"},
    {t:"View my orders", text:"How do I view and manage my orders?"}
  ]);
}

async function callSupportChat(){
  var t = typing();
  try{
    var r = await fetch(BACKEND+"/support-chat",{
      method:"POST", headers:{"Content-Type":"application/json"},
      body: JSON.stringify({messages: history})
    });
    var data = await r.json();
    t.remove();
    if(!r.ok){ bot("Sorry, something went wrong. Try opening the bot directly or message us on WhatsApp."); afterError(); return; }
    var reply = data.reply || "…";
    history.push({role:"assistant", content:reply});
    bot(mdLite(reply));
    offerChips();
  } catch(e){
    t.remove();
    bot("Connection hiccup — please try again or open the Telegram bot directly.");
    afterError();
  }
}

async function send(preset){
  var t = (typeof preset==="string") ? preset : inp.value.trim();
  if(!t) return;
  if(typeof preset!=="string") inp.value="";
  me(t); chips.innerHTML="";
  history.push({role:"user", content:t});
  callSupportChat();
}
snd.onclick = function(){ send(); };
inp.addEventListener("keydown", function(e){ if(e.key==="Enter"||e.keyCode===13) send(); });

/* Opening message */
bot("Hi 👋 I'm <b>Shop Support</b> from Citysearchpage.\n\nWhether you're just getting started or already managing your shop, I'm here to help.");
setTimeout(function(){
  bot("What would you like to do today?");
  setChips([
    {t:"🚀 Create my trial shop", go:1, fn:function(){
      bot("Opening Telegram to create your free trial shop — make sure <b>Telegram is installed</b> on this device first.\n\nOnce it opens, just follow the steps in the bot.");
      setTimeout(function(){ window.open(BOT+"?start=create_shop","_blank","noopener"); }, 800);
    }},
    {t:"Add products to my shop", text:"How do I add products to my shop?"},
    {t:"Edit my shop details", text:"How do I update my shop name, category or city?"},
    {t:"Open the bot", go:1, url:BOT}
  ]);
}, 500);
})();
