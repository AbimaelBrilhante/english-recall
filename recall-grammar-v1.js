(function(root){
'use strict';
const topics={past:'Simple Past',prep:'Prepositions',article:'Articles',verb:'Verb Patterns',agreement:'Agreement'};
const modes={gap:'Completar frases',transform:'Transformar frases',build:'Construção com restrições'};
const bank=[];
function add(topic,mode,rows){rows.forEach(([prompt,answer,rule,alternative],i)=>bank.push({id:topic+'-'+mode+'-'+(i+1),topic,mode,prompt,answer,rule,alternative:alternative||''}))}
add('past','transform',[
 ['I add a new field to the table.','I added a new field to the table.','add → added'],
 ['I find an issue with duplicate rows.','I found an issue with duplicate rows.','find → found'],
 ['I talk to the business users.','I talked to the business users.','talk → talked'],
 ['We save thirty hours per month.','We saved thirty hours per month.','save → saved'],
 ['I build a dashboard in Qlik Sense.','I built a dashboard in Qlik Sense.','build → built'],
 ['I run a query in Snowflake.','I ran a query in Snowflake.','run → ran'],
 ['I write a SQL query.','I wrote a SQL query.','write → wrote'],
 ['I make changes to the report.','I made changes to the report.','make → made'],
 ['I get the data from SAP.','I got the data from SAP.','get → got'],
 ['We reduce manual work.','We reduced manual work.','reduce → reduced'],
 ['I communicate with the analysts.','I communicated with the analysts.','communicate → communicated'],
 ['I validate the results against SAP reports.','I validated the results against SAP reports.','validate → validated'],
 ['I have an issue with the data source.','I had an issue with the data source.','have → had'],
 ['I am responsible for the report.','I was responsible for the report.','am → was'],
 ['The results are correct.','The results were correct.','are → were'],
 ['I do not find any errors.','I did not find any errors.','did not + verbo base','I didn’t find any errors.'],
 ['Do you check the source?','Did you check the source?','Did + sujeito + verbo base'],
 ['I use SQL to combine the data.','I used SQL to combine the data.','use → used']
]);
add('past','gap',[
 ['Yesterday, I ___ (add) a new column.','Yesterday, I added a new column.','added: ação concluída'],
 ['Last week, we ___ (find) a problem.','Last week, we found a problem.','find → found'],
 ['I ___ (build) the report last month.','I built the report last month.','build → built'],
 ['We ___ (save) time with that project.','We saved time with that project.','save → saved'],
 ['I ___ (speak) to the team yesterday.','I spoke to the team yesterday.','speak → spoke'],
 ['I ___ (write) the query yesterday.','I wrote the query yesterday.','write → wrote'],
 ['We ___ (be) able to identify the error.','We were able to identify the error.','we → were'],
 ['I did not ___ (change) the source.','I did not change the source.','did not + verbo base'],
 ['Did you ___ (check) the results?','Did you check the results?','Did + verbo base'],
 ['The dashboard ___ (show) the error yesterday.','The dashboard showed the error yesterday.','show → showed']
]);
add('past','build',[
 ['I | identify | issue | duplicate rows','I identified an issue with duplicate rows.','identified · an issue · with'],
 ['I | add | new field | table','I added a new field to the table.','added · a new field · to'],
 ['We | build | dashboard | Qlik Sense','We built a dashboard in Qlik Sense.','built · a dashboard · in'],
 ['I | find | problem | gold layer','I found a problem in the gold layer.','found · a problem · in the'],
 ['I | load | data | Snowflake','I loaded the data into Snowflake.','loaded · into (destino)','I loaded data into Snowflake.'],
 ['I | talk | business users','I talked to the business users.','talked · to/with','I talked with the business users.'],
 ['We | save | time | reduce | manual work','We saved time and reduced manual work.','saved · reduced · and'],
 ['I | write | query | validate | results','I wrote a query to validate the results.','wrote · a query · to validate']
]);
add('prep','gap',[
 ['I run SQL queries ___ Snowflake.','I run SQL queries in Snowflake.','in: ambiente'],
 ['I loaded the data ___ Snowflake.','I loaded the data into Snowflake.','into: destino de transferência'],
 ['I extracted the data ___ SAP.','I extracted the data from SAP.','from: origem'],
 ['I validated the results ___ SAP reports.','I validated the results against SAP reports.','against: referência','I validated the results using SAP reports.'],
 ['I identified an issue ___ duplicate rows.','I identified an issue with duplicate rows.','issue with: problema com'],
 ['I communicated ___ the business users.','I communicated with the business users.','communicate with'],
 ['I added a new field ___ the table.','I added a new field to the table.','add something to something'],
 ['I created a field ___ the gold layer.','I created a field in the gold layer.','in: localização'],
 ['The automation depends ___ other tasks.','The automation depends on other tasks.','depend on'],
 ['I am proud ___ this project.','I am proud of this project.','proud of'],
 ['I talked ___ the analysts.','I talked to the analysts.','talk to / talk with','I talked with the analysts.'],
 ['I store the processed data ___ Snowflake.','I store the processed data in Snowflake.','in: armazenamento'],
 ['We imported the CSV files ___ the database.','We imported the CSV files into the database.','into: destino','We imported the CSV files to the database.'],
 ['I compared the results ___ the original report.','I compared the results with the original report.','compare with / to / against','I compared the results against the original report. / I compared the results to the original report.'],
 ['I worked ___ the business team.','I worked with the business team.','work with'],
 ['The data is already ___ the bronze layer.','The data is already in the bronze layer.','in: localização']
]);
add('prep','build',[
 ['I | extract | data | SAP (origem)','I extract data from SAP.','from SAP'],
 ['I | load | data | Snowflake (destino)','I load data into Snowflake.','into Snowflake'],
 ['I | analyze | data | Snowflake (local)','I analyze data in Snowflake.','in Snowflake'],
 ['I | validate | results | SAP reports (referência)','I validate the results against SAP reports.','against SAP reports'],
 ['I | have | issue | report','I have an issue with the report.','an issue with'],
 ['I | communicate | business users','I communicate with the business users.','communicate with'],
 ['The process | depend | data quality','The process depends on data quality.','depends on'],
 ['I | be | proud | project','I am proud of the project.','am proud of']
]);
add('article','gap',[
 ['I found ___ issue with the data.','I found an issue with the data.','an antes de som vocálico'],
 ['I added ___ new field to the table.','I added a new field to the table.','a + substantivo singular contável'],
 ['I work as ___ data analyst.','I work as a data analyst.','a + profissão'],
 ['I work as ___ IT specialist.','I work as an IT specialist.','an: som inicial de IT'],
 ['I use SQL in ___ Snowflake.','I use SQL in Snowflake.','sem artigo antes do nome da ferramenta'],
 ['I build dashboards in ___ Qlik Sense.','I build dashboards in Qlik Sense.','sem artigo antes do nome da ferramenta'],
 ['I found an issue. ___ issue was related to duplicate rows.','I found an issue. The issue was related to duplicate rows.','the: referência já mencionada'],
 ['I created ___ automation for the team.','I created an automation for the team.','an automation'],
 ['I need ___ reliable data.','I need reliable data.','data em sentido geral: sem artigo']
]);
add('article','build',[
 ['I | find | issue | data (primeira menção)','I found an issue with the data.','an issue · with'],
 ['I | add | new field | table (passado)','I added a new field to the table.','a new field · to the table'],
 ['I | work | as | analyst','I work as an analyst.','an analyst'],
 ['I | create | report | Qlik Sense','I create a report in Qlik Sense.','a report · in Qlik Sense'],
 ['I | use | SQL | Snowflake','I use SQL in Snowflake.','in Snowflake, sem artigo']
]);
add('verb','gap',[
 ['The biggest challenge was ___ (understand) the tax rules.','The biggest challenge was to understand the tax rules.','was to + infinitivo neste contexto','The biggest challenge was understanding the tax rules.'],
 ['I am open to ___ (learn) new tools.','I am open to learning new tools.','open to + -ing'],
 ['I decided ___ (automate) the process.','I decided to automate the process.','decide to + verbo'],
 ['I enjoy ___ (work) with data.','I enjoy working with data.','enjoy + -ing'],
 ['The project helped us ___ (improve) data accuracy.','The project helped us improve data accuracy.','help + objeto + verbo (to opcional)','The project helped us to improve data accuracy.'],
 ['I use SQL ___ (combine) data.','I use SQL to combine data.','to + verbo: finalidade'],
 ['The solution allowed analysts ___ (focus) on other tasks.','The solution allowed analysts to focus on other tasks.','allow + objeto + to'],
 ['I avoid ___ (repeat) manual tasks.','I avoid repeating manual tasks.','avoid + -ing']
]);
add('verb','build',[
 ['My goal | be | improve | data accuracy','My goal is to improve data accuracy.','is to improve'],
 ['I | be open to | learn | new tools','I am open to learning new tools.','open to learning'],
 ['I | decide | automate | process (passado)','I decided to automate the process.','decided to automate'],
 ['The project | allow | analysts | focus | analysis (passado)','The project allowed analysts to focus on analysis.','allowed analysts to focus on'],
 ['I | use | SQL | combine | sources','I use SQL to combine data sources.','to combine: finalidade']
]);
add('agreement','gap',[
 ['My main tools ___ (be) Snowflake and Python.','My main tools are Snowflake and Python.','tools → are'],
 ['The process ___ (depend) on the source.','The process depends on the source.','terceira pessoa singular → depends'],
 ['The analysts ___ (work) with the reports.','The analysts work with the reports.','plural → work'],
 ['There ___ (be) several filters.','There are several filters.','filters → are'],
 ['There ___ (be) an issue with the report.','There is an issue with the report.','an issue → is'],
 ['This solution ___ (help) the team.','This solution helps the team.','singular → helps'],
 ['The results ___ (be) correct.','The results are correct.','plural → are'],
 ['Each task ___ (have) a deadline.','Each task has a deadline.','each task → has']
]);
add('agreement','build',[
 ['My main tools | be | Snowflake and SQL','My main tools are Snowflake and SQL.','tools are'],
 ['The automation | depend | other tasks','The automation depends on other tasks.','automation depends on'],
 ['There | be | duplicate rows','There are duplicate rows.','there are + plural'],
 ['The team members | use | Qlik Sense','The team members use Qlik Sense.','members use'],
 ['This solution | reduce | manual work','This solution reduces manual work.','solution reduces']
]);
const choose=(topic,mode)=>bank.filter(x=>(topic==='mixed'||x.topic===topic)&&(mode==='mixed'||x.mode===mode));
function shuffle(xs,random=Math.random){const a=xs.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function select(pool,logs,n,random=Math.random){const seen=new Set(logs.map(x=>x.id));const unseen=shuffle(pool.filter(x=>!seen.has(x.id)),random),old=shuffle(pool.filter(x=>seen.has(x.id)),random);return unseen.concat(old).slice(0,n)}
function summary(rows){const out={first:{ok:0,n:0},repeat:{ok:0,n:0}};for(const r of rows){const a=out[r.first?'first':'repeat'];a.n++;if(r.rating==='correct')a.ok++}return out}
const api={bank,topics,modes,choose,select,summary};if(typeof module!=='undefined'&&module.exports){module.exports=api;return}
const core=root.recallCore;if(!core||root.__recallGrammarV1)return;root.__recallGrammarV1=true;
const $=id=>document.getElementById(id),KEY='recall-grammar-lab-v1';let logs=[],session=null,storageFault=false;
try{const v=JSON.parse(localStorage.getItem(KEY)||'[]');if(!Array.isArray(v))throw Error('invalid');logs=v.filter(r=>r&&typeof r.id==='string'&&['correct','partial','wrong'].includes(r.rating)&&typeof r.first==='boolean')}catch{storageFault=true}
function save(row){if(storageFault)return false;try{const next=logs.concat(row);localStorage.setItem(KEY,JSON.stringify(next));logs=next;return true}catch{return false}}
function stop(){try{root.speechSynthesis?.cancel()}catch{}}
function audio(){if(!session)return;try{core.speakText(session.items[session.index].answer,'en',1)}catch{}}
function mount(){const home=$('rv20Home');if(home&&!$('grammarEntry')){const b=document.createElement('button');b.type='button';b.id='grammarEntry';b.className='grammar-entry';b.innerHTML='<strong>Grammar Lab</strong><span>Passado, preposições e estruturas · prática oral controlada</span>';b.onclick=open;const anchor=$('focusEntry')||[...home.querySelectorAll('.rv20-section-title')].find(x=>x.textContent.includes('Ações rápidas'));const slot=$('rv20TrainingAnchor');if(slot)slot.append(b);else if(anchor)anchor.after(b);else home.append(b)}
const focus=$('focusSetup');if(focus&&!$('grammarFocusEntry')){const b=document.createElement('button');b.id='grammarFocusEntry';b.className='secondary-btn';b.type='button';b.textContent='Grammar Lab · treinar regras';b.onclick=open;focus.append(b)}}
function open(){document.body.classList.remove('rv20-home-active');core.showView('grammar');setup();root.scrollTo(0,0)}
function setup(){stop();session=null;$('grammarSetup').hidden=false;$('grammarExercise').hidden=true;$('grammarReport').hidden=true;refresh()}
function refresh(){
 const topic=$('grammarTopic').value,mode=$('grammarMode').value;
 for(const o of $('grammarMode').options)o.disabled=o.value!=='mixed'&&!choose(topic,o.value).length;
 if($('grammarMode').selectedOptions[0]?.disabled)$('grammarMode').value='mixed';
 const pool=choose(topic,$('grammarMode').value),ids=new Set(pool.map(x=>x.id)),rows=logs.filter(x=>ids.has(x.id)),seen=new Set(rows.map(x=>x.id));
 $('grammarCount').textContent=pool.length+' exercícios · '+(pool.length-seen.size)+' ainda não praticados.';
 $('grammarStart').disabled=!pool.length;
 const host=$('grammarStats');host.replaceChildren();
 for(const [id,label] of Object.entries(topics)){const s=summary(logs.filter(x=>x.topic===id));const p=document.createElement('p');p.textContent=label+' — primeira tentativa: '+ratio(s.first)+' · repetição: '+ratio(s.repeat);host.append(p)}
 $('grammarStorage').textContent=storageFault?'Histórico local indisponível. Você pode praticar, mas os resultados não serão gravados.':'Resultados locais e por autoavaliação, separados do SRS.';
}
function ratio(x){return x.n?x.ok+'/'+x.n+' ('+Math.round(x.ok/x.n*100)+'%)':'—'}
function begin(retry=false){
 const pool=retry&&session?session.rows.filter(r=>r.rating!=='correct').map(r=>bank.find(x=>x.id===r.id)).filter(Boolean):choose($('grammarTopic').value,$('grammarMode').value);
 const items=retry?shuffle(pool):select(pool,logs,Number($('grammarSize').value)||10);
 if(!items.length)return;session={items,index:0,revealed:false,rows:[],unsaved:0,forceRepeat:retry};$('grammarSetup').hidden=true;$('grammarReport').hidden=true;$('grammarExercise').hidden=false;draw();
}
function draw(){
 stop();const x=session.items[session.index];$('grammarPosition').textContent=(session.index+1)+' / '+session.items.length+' · '+topics[x.topic]+' · '+modes[x.mode];
 $('grammarProgress').style.width=(session.index/session.items.length*100)+'%';
 $('grammarInstruction').textContent=x.mode==='gap'?'Complete oralmente a frase inteira. Em Articles, a lacuna pode ficar vazia.':x.mode==='transform'?'Passe a frase inteira para o passado, mantendo o significado.':x.topic==='past'?'Use os elementos e fale no passado. Inclua artigos e preposições necessários.':'Use os elementos indicados e construa uma frase completa. Respeite as indicações de contexto.';
 $('grammarPrompt').textContent=x.prompt;$('grammarAnswer').textContent=x.answer;$('grammarRule').textContent=x.rule;$('grammarAlternative').textContent=x.alternative?'Outra resposta válida: '+x.alternative:'';
 $('grammarAnswerBox').hidden=!session.revealed;$('grammarRating').hidden=!session.revealed;$('grammarReveal').hidden=session.revealed;
}
function rate(rating){
 if(!session||!session.revealed)return;session.revealed=false;const x=session.items[session.index],first=!session.forceRepeat&&!logs.some(r=>r.id===x.id)&&!session.rows.some(r=>r.id===x.id);
 const row={id:x.id,topic:x.topic,mode:x.mode,first,rating,ts:Date.now()};session.rows.push(row);if(!save(row))session.unsaved++;
 session.index++;if(session.index===session.items.length){finish();return}draw();
}
function finish(){stop();$('grammarExercise').hidden=true;$('grammarReport').hidden=false;const s=summary(session.rows);$('grammarFirst').textContent=ratio(s.first);$('grammarRepeat').textContent=ratio(s.repeat);$('grammarReportNote').textContent='Apenas “Acertei” conta como acerto. Parcial e Errei entram no denominador. '+(session.unsaved?session.unsaved+' tentativas não foram salvas. ':'')+'Não é uma nota automática de gramática.';$('grammarRetry').hidden=session.rows.every(r=>r.rating==='correct')}
function init(){
 const main=document.querySelector('main.app');if(!main||$('view-grammar'))return;
 const style=document.createElement('style');style.textContent='.grammar-entry{display:block;width:100%;text-align:left;background:var(--surface);color:var(--ink);border:1px solid var(--line);border-radius:18px;padding:16px;margin:0 0 14px}.grammar-entry strong,.grammar-entry span{display:block}.grammar-entry strong{font-size:17px}.grammar-entry span{color:var(--muted);font-size:12px;margin-top:5px}#view-grammar [hidden]{display:none!important}#view-grammar button:disabled{opacity:.45}#view-grammar .grammar-row{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}#view-grammar .grammar-row button{flex:1;min-height:44px}#grammarPrompt{font-weight:750;font-size:25px;line-height:1.35;margin:18px 0;color:var(--ink)}#grammarAnswerBox{border-radius:14px;background:var(--surface2);padding:14px;margin:14px 0}#grammarAnswer{font-size:21px;font-weight:750;line-height:1.4}#grammarStats p{margin:8px 0}';document.head.append(style);
 const v=document.createElement('section');v.id='view-grammar';v.className='view';
 v.innerHTML='<div class="section"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><h2>Grammar Lab</h2><button id="grammarBack" type="button" class="secondary-btn">Voltar</button></div><p>Fale antes de revelar. Treine a estrutura, não apenas a memória da frase.</p><div id="grammarSetup"><div class="field"><label for="grammarTopic">Assunto</label><select class="setting" id="grammarTopic">'+Object.entries(topics).map(([k,t])=>'<option value="'+k+'">'+t+'</option>').join('')+'<option value="mixed">Mixed Challenge</option></select></div><div class="field"><label for="grammarMode">Exercício</label><select class="setting" id="grammarMode"><option value="mixed">Variado</option>'+Object.entries(modes).map(([k,t])=>'<option value="'+k+'">'+t+'</option>').join('')+'</select></div><div class="field"><label for="grammarSize">Tamanho</label><select id="grammarSize" class="setting"><option value="5">5</option><option value="10" selected>10</option><option value="20">20</option></select></div><p id="grammarCount" aria-live="polite"></p><button id="grammarStart" type="button" class="primary-btn" style="width:100%">Iniciar treino oral</button><details style="margin-top:16px"><summary>Meu desempenho por assunto</summary><div id="grammarStats"></div><p id="grammarStorage"></p></details></div><div id="grammarExercise" hidden><p id="grammarPosition"></p><div class="track"><div class="fill" id="grammarProgress"></div></div><p id="grammarInstruction" style="margin-top:14px"></p><div id="grammarPrompt"></div><button id="grammarReveal" type="button" class="primary-btn" style="width:100%">Conferir resposta</button><div id="grammarAnswerBox" hidden><p>Resposta esperada</p><div id="grammarAnswer"></div><p id="grammarAlternative" style="margin-top:8px"></p><p id="grammarRule" style="margin-top:8px;font-weight:700"></p><button id="grammarAudio" type="button" class="secondary-btn">Ouvir inglês</button><p style="margin-top:10px">Se você usou corretamente a estrutura-alvo, aceite também uma frase equivalente. Em caso de dúvida, marque Parcial.</p></div><div id="grammarRating" class="grammar-row" hidden><button type="button" class="primary-btn" data-grammar-rating="correct">Acertei</button><button type="button" class="secondary-btn" data-grammar-rating="partial">Parcial</button><button type="button" class="secondary-btn" data-grammar-rating="wrong">Errei</button></div></div><div id="grammarReport" hidden><h2>Resultado</h2><div class="deck-stats" style="grid-template-columns:1fr 1fr"><div class="deck-stat"><b id="grammarFirst"></b><span>Primeira tentativa</span></div><div class="deck-stat"><b id="grammarRepeat"></b><span>Repetição</span></div></div><p id="grammarReportNote" style="margin-top:12px"></p><div class="grammar-row"><button id="grammarRetry" type="button" class="primary-btn">Refazer erros</button><button id="grammarAgain" type="button" class="secondary-btn">Nova sessão</button></div></div></div>';
 main.append(v);$('grammarTopic').onchange=refresh;$('grammarMode').onchange=refresh;$('grammarStart').onclick=()=>begin();$('grammarReveal').onclick=()=>{if(session){session.revealed=true;draw()}};$('grammarAudio').onclick=audio;v.querySelectorAll('[data-grammar-rating]').forEach(b=>b.onclick=()=>rate(b.dataset.grammarRating));$('grammarRetry').onclick=()=>begin(true);$('grammarAgain').onclick=setup;$('grammarBack').onclick=()=>{stop();session=null;core.showView('decks');root.scrollTo(0,0)};mount();new MutationObserver(mount).observe($('view-decks')||document.body,{childList:true,subtree:true});document.querySelector('.nav')?.addEventListener('click',()=>{if(v.classList.contains('active'))stop()},true)
}
init();
})(typeof globalThis!=='undefined'?globalThis:this);
