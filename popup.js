'use strict';
const MAX_ITEMS=50;
function addToHistory(history,text){const t=(text||'').trim();if(!t)return history.slice();return [t,...history.filter(x=>x!==t)].slice(0,MAX_ITEMS);}
function filterHistory(history,query){const q=(query||'').trim().toLowerCase();return q?history.filter(x=>x.toLowerCase().includes(q)):history.slice();}
if(typeof module!=='undefined')module.exports={addToHistory,filterHistory,MAX_ITEMS};
if(typeof document!=='undefined'){
 const $=id=>document.getElementById(id);
 const load=()=>{try{return JSON.parse(localStorage.getItem('clipHistory'))||[]}catch{return[]}};
 let history=load();
 const save=()=>localStorage.setItem('clipHistory',JSON.stringify(history));
 function render(){const items=filterHistory(history,$('search').value);$('list').innerHTML='';items.forEach(text=>{const li=document.createElement('li');const p=document.createElement('p');p.textContent=text;const copy=document.createElement('button');copy.textContent='Copy';copy.onclick=async()=>{await navigator.clipboard.writeText(text);$('status').textContent='Copied.';};const del=document.createElement('button');del.textContent='Delete';del.className='secondary';del.onclick=()=>{history=history.filter(x=>x!==text);save();render();};li.append(p,copy,del);$('list').append(li);});if(!items.length)$('list').innerHTML='<li>No saved clips yet.</li>';}
 $('capture').onclick=async()=>{try{const text=await navigator.clipboard.readText();history=addToHistory(history,text);save();render();$('status').textContent=text.trim()?'Saved current clipboard.':'Clipboard was empty.';}catch{$('status').textContent='Clipboard permission was denied.';}};
 $('clear').onclick=()=>{history=[];save();render();};
 $('search').oninput=render;render();
}
