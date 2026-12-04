(function(root){
'use strict';
const norm=s=>String(s||'').toLowerCase().normalize('NFKC').replace(/[’‘]/g,"'").match(/[a-z0-9]+(?:'[a-z]+)?/g)?.join(' ')||'';
const terms=s=>[...new Set(String(s||'').split(/[,;\n]+/).map(norm).filter(Boolean))].slice(0,12);
function match(front,queries){const t=' '+norm(front)+' ';return queries.some(q=>t.includes(' '+q+' '))}
function candidates(cards,queries){return cards.filter(c=>c&&c.front&&c.back&&!c.suspended&&match(c.front,queries))}
function shuffle(a,random=Math.random){const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
const prompts=[
 ['in','Diga onde você executa consultas SQL.','I run SQL queries in Snowflake.'],
 ['into','Explique para onde os dados extraídos são carregados.','I load the extracted data into Snowflake.'],
 ['from','Explique de onde você extrai os dados.','I extract data from SAP.'],
 ['against','Explique qual referência usa para validar os resultados.','I validate the results against SAP reports.'],
 ['in','Diga em qual ferramenta você cria dashboards.','I build dashboards in Qlik Sense.'],
 ['into','Explique como os arquivos chegam ao banco de dados.','I import the files into the database.'],
 ['from','Diga de onde vieram os dados de um relatório.','The data came from different sources.'],
 ['against','Explique como você verifica os totais com um relatório original.','I check the totals against the original report.'],
 ['in','Diga onde os dados já estão armazenados.','The data is already in Snowflake.'],
 ['into','Explique para onde você transfere dados de uma API.','I load data from an API into a database.'],
 ['from','Diga de onde você obtém as regras de negócio.','I get the business rules from the analysts.'],
 ['against','Explique como testa resultados com valores esperados.','I test the results against the expected values.'],
 ['in','Diga em qual camada você valida os dados.','I validate the data in the bronze layer.'],
 ['into','Descreva o destino dos dados de um arquivo CSV.','I import CSV data into Snowflake.'],
 ['from','Explique de onde você recupera dados históricos.','I retrieve historical data from the database.'],
 ['against','Diga como verifica se os dados seguem as regras de negócio.','I validate the data against the business rules.'],
 ['in','Diga onde você armazena os dados processados.','I store the processed data in Snowflake.'],
 ['into','Explique como os dados entram em uma tabela de destino.','I insert the records into a target table.'],
 ['from','Diga de onde você obtém os resultados de uma consulta.','I get the results from a SQL query.'],
 ['against','Explique como compara os valores com os registros do SAP.','I check the values against the SAP records.'],
 ['talk to','Explique com quem conversa quando uma regra não está clara.','I talk to the business analysts.'],
 ['depend on','Explique de que depende a execução de uma automação.','The automation depends on other tasks.'],
 ['proud of','Apresente um projeto do qual se orgulha.','I am proud of an automation project.'],
 ['open to learning','Explique sua disposição para aprender ferramentas novas.','I am open to learning new tools.'],
 ['if there are','Explique como verifica se existem filtros.','I check if there are any filters.'],
 ['improve data accuracy','Explique um objetivo de uma solução de dados.','The goal is to improve data accuracy.']
].map(([focus,prompt,example],i)=>({id:'p'+(i+1),focus,prompt,example}));
function guided(queries){return prompts.filter(p=>queries.includes(p.focus))}
const api={norm,terms,match,candidates,shuffle,guided};if(typeof module!=='undefined'&&module.exports){module.exports=api;return}
const core=root.recallCore;if(!core||root.__recallFocusV1)return;root.__recallFocusV1=true;
const $=id=>document.getElementById(id),KEY='recall-focused-review-v1';
let session=null,logs=[];try{const v=JSON.parse(localStorage.getItem(KEY)||'[]');if(Array.isArray(v))logs=v.slice(-2000)}catch{}
function persist(row){logs.push(row);logs=logs.slice(-2000);try{localStorage.setItem(KEY,JSON.stringify(logs));return true}catch{return false}}
function mount(){
 const home=$('rv20Home');if(!home||$('focusEntry'))return;
 const b=document.createElement('button');b.type='button';b.id='focusEntry';b.className='focus-entry';
 b.innerHTML='<strong>Revisão direcionada</strong><span>Palavras, expressões e construção oral · English</span><span class="focus-arrow" aria-hidden="true">›</span>';
 b.onclick=()=>open();const anchor=[...home.querySelectorAll('.rv20-section-title')].find(x=>x.textContent.includes('Ações rápidas'));const slot=$('rv20TrainingAnchor');if(slot)slot.prepend(b);else if(anchor)anchor.before(b);else home.append(b);
}
function open(){document.body.classList.remove('rv20-home-active');core.showView('focus');renderSetup();window.scrollTo(0,0)}
function speak(t){try{core.speakText(t,'en',1)}catch{$('focusMsg').textContent='Áudio indisponível; leia a frase em voz alta.'}}
function stopAudio(){try{window.speechSynthesis?.cancel()}catch{}}
function renderSetup(){
 session=null;stopAudio();$('focusSetup').hidden=false;$('focusExercise').hidden=true;$('focusReport').hidden=true;updateCount();
}
function selected(){return terms($('focusTerms').value)}
function updateCount(){
 const q=selected(),cards=candidates(core.getState().cards?.en||[],q),p=guided(q);
 $('focusCount').textContent=cards.length+' frases encontradas no deck · '+p.length+' situações guiadas disponíveis.';
 $('focusStart').disabled=!cards.length;$('focusGuided').disabled=!p.length;
 const n=logs.filter(r=>r.mode==='guided'),correct=n.filter(r=>r.rating==='correct').length;
 $('focusStats').textContent=logs.length?logs.length+' tentativas extras neste dispositivo. Construção guiada: '+correct+'/'+n.length+' corretas por autoavaliação.':'Nenhuma tentativa extra registrada neste dispositivo.';
}
function begin(mode){
 const q=selected(),size=Number($('focusSize').value)||10;
 const items=shuffle(mode==='guided'?guided(q):candidates(core.getState().cards?.en||[],q)).slice(0,size);
 if(!items.length)return;
 session={mode,dir:$('focusDirection').value,queries:q,items,index:0,revealed:false,ratings:[],unsaved:0};
 $('focusSetup').hidden=true;$('focusReport').hidden=true;$('focusExercise').hidden=false;draw();
}
function draw(){
 if(!session)return;stopAudio();const x=session.items[session.index],g=session.mode==='guided',prod=session.dir==='production';
 $('focusPosition').textContent=(session.index+1)+' / '+session.items.length;
 $('focusProgress').style.width=(session.index/session.items.length*100)+'%';
 $('focusMode').textContent=g?'Construção oral guiada':prod?'Produção · português → inglês':'Compreensão · inglês → português';
 $('focusPrompt').textContent=g?x.prompt:prod?x.back:x.front;
 $('focusHint').textContent=g?'Crie uma frase sua em inglês. A construção-alvo só aparece ao revelar.':prod?'Fale em inglês antes de revelar.':'Diga o significado em português antes de revelar.';
 $('focusAnswer').textContent=g?x.example:prod?x.front:x.back;
 $('focusTarget').textContent=g?'Construção-alvo: '+x.focus:'';
 $('focusAnswerBox').hidden=!session.revealed;$('focusRatings').hidden=!session.revealed;
 $('focusReveal').hidden=session.revealed;$('focusHear').hidden=g||prod;
 $('focusMsg').textContent='';
}
function rate(rating){
 if(!session||!session.revealed)return;const x=session.items[session.index];
 const row={ts:Date.now(),mode:session.mode,direction:session.dir,id:x.id,focus:session.mode==='guided'?x.focus:session.queries.filter(q=>match(x.front,[q])),rating};
 if(!persist(row))session.unsaved++;
 session.ratings.push(rating);session.index++;
 if(session.index>=session.items.length){finish();return}session.revealed=false;draw();
}
function finish(){
 if(!session)return;stopAudio();$('focusExercise').hidden=true;$('focusReport').hidden=false;
 const n=session.ratings.length,ok=session.ratings.filter(x=>x==='correct').length;
 $('focusResult').textContent=ok+' de '+n+' respostas consideradas corretas.';
 $('focusResultNote').textContent='Autoavaliação da sessão extra, sem nota automática de gramática. Não altera revisão diária, intervalos, streak ou estatísticas do SRS.'+(session.unsaved?' '+session.unsaved+' registro(s) não puderam ser salvos no dispositivo.':'');
}
function init(){
 const main=document.querySelector('main.app');if(!main||$('view-focus'))return;
 const style=document.createElement('style');style.textContent='.focus-entry{width:100%;text-align:left;background:var(--surface);color:var(--ink);border:1px solid var(--line);border-radius:18px;padding:16px;margin:0 0 14px;position:relative}.focus-entry strong,.focus-entry span{display:block}.focus-entry strong{font-size:17px}.focus-entry span{font-size:12px;color:var(--muted);margin-top:5px}.focus-entry .focus-arrow{position:absolute;right:15px;top:14px;font-size:25px;color:var(--primary2)}#view-focus [hidden]{display:none!important}#view-focus button:disabled{opacity:.45}#focusTerms{width:100%;border:1px solid var(--line);background:var(--surface);color:var(--ink);border-radius:12px;padding:13px}#view-focus .focus-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}#view-focus .focus-actions button{flex:1}#focusPrompt{font-size:25px;line-height:1.35;font-weight:800;margin:20px 0;color:var(--ink)}#focusAnswerBox{background:var(--surface2);padding:16px;border-radius:14px;margin:14px 0}#focusAnswer{font-size:21px;font-weight:750;line-height:1.4}#focusPosition{font-size:13px;color:var(--muted)}';document.head.append(style);
 const v=document.createElement('section');v.id='view-focus';v.className='view';
 v.innerHTML='<div class="section"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px"><h2>Revisão direcionada</h2><button type="button" id="focusBack" class="secondary-btn">Voltar</button></div><p>Prática extra de inglês, independente da repetição espaçada.</p><div id="focusSetup"><div class="field"><label for="focusTerms">Palavras ou expressões (separe por vírgulas)</label><input id="focusTerms" value="in, into, from, against" autocomplete="off" autocapitalize="none"></div><div class="focus-actions"><button id="focusPreps" class="secondary-btn" type="button">Preposições</button><button id="focusChunks" class="secondary-btn" type="button">Expressões fixas</button></div><p id="focusCount" class="msg" aria-live="polite"></p><div class="field"><label for="focusDirection">Modo de revisão</label><select id="focusDirection" class="setting"><option value="production">Produção oral</option><option value="recognition">Compreensão</option></select></div><div class="field"><label for="focusSize">Tamanho da sessão (até o número disponível)</label><select id="focusSize" class="setting"><option value="5">5</option><option value="10" selected>10</option><option value="20">20</option></select></div><div class="focus-actions"><button id="focusStart" type="button" class="primary-btn">Revisar frases do deck</button><button id="focusGuided" type="button" class="secondary-btn">Construir frases inéditas</button></div><p class="msg">Construção guiada: situações profissionais preparadas para as expressões disponíveis; fale uma frase própria, depois compare com um exemplo. Não é transcrição nem correção automática.</p><p id="focusStats" class="msg"></p></div><div id="focusExercise" hidden><div id="focusMode" class="study-badge production"></div><div id="focusPosition"></div><div class="track"><div class="fill" id="focusProgress"></div></div><div id="focusPrompt"></div><p id="focusHint"></p><div class="focus-actions"><button id="focusHear" type="button" class="secondary-btn">Ouvir frase</button><button id="focusReveal" type="button" class="primary-btn">Revelar exemplo / resposta</button></div><div id="focusAnswerBox" hidden><p id="focusTarget"></p><div id="focusAnswer"></div><button id="focusHearAnswer" type="button" class="secondary-btn" style="margin-top:12px">Ouvir inglês</button><p style="margin-top:10px">Compare sua construção, não cada palavra. Outras frases corretas são válidas.</p></div><div id="focusRatings" class="focus-actions" hidden><button type="button" class="primary-btn" data-focus-rating="correct">Acertei</button><button type="button" class="secondary-btn" data-focus-rating="partial">Parcial / dúvida</button><button type="button" class="secondary-btn" data-focus-rating="wrong">Errei</button></div><p id="focusMsg" class="msg" role="status"></p></div><div id="focusReport" hidden><h2>Resultado da prática</h2><strong id="focusResult"></strong><p id="focusResultNote"></p><button id="focusAgain" type="button" class="primary-btn">Nova sessão</button></div></div>';
 main.append(v);
 $('focusTerms').oninput=updateCount;$('focusPreps').onclick=()=>{$('focusTerms').value='in, into, from, against';updateCount()};$('focusChunks').onclick=()=>{$('focusTerms').value='talk to, depend on, proud of, open to learning, if there are, improve data accuracy';updateCount()};
 $('focusStart').onclick=()=>begin('deck');$('focusGuided').onclick=()=>begin('guided');
 $('focusReveal').onclick=()=>{if(session){session.revealed=true;draw()}};
 $('focusHear').onclick=()=>{if(session)speak(session.items[session.index].front)};
 $('focusHearAnswer').onclick=()=>{if(session){const x=session.items[session.index];speak(session.mode==='guided'?x.example:x.front)}};
 v.querySelectorAll('[data-focus-rating]').forEach(b=>b.onclick=()=>rate(b.dataset.focusRating));
 $('focusAgain').onclick=renderSetup;$('focusBack').onclick=()=>{stopAudio();session=null;core.showView('decks');window.scrollTo(0,0)};
 mount();new MutationObserver(mount).observe($('view-decks')||document.body,{childList:true,subtree:true});
 document.querySelector('.nav')?.addEventListener('click',()=>{if(v.classList.contains('active'))stopAudio()},true);
}
init();
})(typeof globalThis!=='undefined'?globalThis:this);
