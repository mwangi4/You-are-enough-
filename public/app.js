const categories = [
 {id:"depression",icon:"☁",title:"Depression & low mood",desc:"When sadness, emptiness or loss of interest starts to feel heavy.",intro:"Depression is more than having a bad day. It can affect mood, energy, sleep, appetite, concentration and the ability to enjoy everyday life. Experiences differ, and support is available.",sections:[
 ["What you might notice",["Feeling low, empty, irritable or numb for much of the time","Losing interest or pleasure in things you usually enjoy","Changes in sleep, appetite, energy or concentration","Feeling hopeless, guilty or unusually hard on yourself"]],
 ["Gentle steps that may help",["Try one small, manageable activity rather than planning a whole day","Keep a simple routine for meals, rest and movement where possible","Tell a trusted person how things have been; you do not need to explain perfectly","Notice whether certain situations make things harder, without blaming yourself"]],
 ["When to seek extra support","If symptoms persist, affect daily life, worsen or feel difficult to manage, consider speaking with a qualified mental-health professional or healthcare provider. If you may harm yourself, seek urgent human help now."],
 ["A reminder","Low mood does not mean you are weak, and you do not have to earn support."]
 ]},
 {id:"anxiety",icon:"〰",title:"Anxiety & panic",desc:"Understanding worry, fear, racing thoughts and panic sensations.",intro:"Anxiety is the body's response to perceived threat or uncertainty. It can be useful in some situations, but persistent or intense anxiety can become exhausting and disruptive.",sections:[
 ["What you might notice",["Frequent worry that feels hard to switch off","Restlessness, tension, irritability or difficulty concentrating","A racing heart, shortness of breath, shaking or nausea","Avoiding situations because they feel frightening"]],
 ["Grounding ideas",["Name five things you can see, four you can feel, three you can hear, two you can smell and one you can taste","Breathe gently and naturally; do not force deep breaths","Break the next task into one small action","Reduce caffeine if you notice it increases jitters"]],
 ["When to seek extra support","If anxiety or panic repeatedly interferes with life, a qualified professional can help you explore evidence-based treatment. New or severe physical symptoms deserve medical assessment too."],
 ["A reminder","An anxious thought is not a prediction. You can notice it without obeying it."]
 ]},
 {id:"stress",icon:"⌁",title:"Stress & burnout",desc:"Recognise overload, exhaustion and the pressure to keep going.",intro:"Stress is a response to demands or pressure. Burnout can develop after prolonged workplace or life stress that has not been successfully managed. Rest and support are not rewards; they are needs.",sections:[
 ["Possible signs",["Feeling drained or unable to recover after rest","Becoming detached, cynical or unusually irritable","Difficulty focusing or feeling effective","Changes in sleep, appetite or physical tension"]],
 ["Small ways to reset",["Identify one demand that can be paused, shared or simplified","Take short breaks away from screens or work tasks","Set a realistic stopping point and protect recovery time","Talk with a trusted person, manager or healthcare professional about what needs to change"]],
 ["When to seek extra support","Seek professional support if exhaustion persists, affects health or functioning, or is accompanied by anxiety or depression. Physical symptoms should be assessed by a healthcare provider."],
 ["A reminder","You are a person, not a productivity measure."]
 ]},
 {id:"trauma",icon:"✧",title:"Trauma & PTSD",desc:"Learn about trauma responses, safety, triggers and recovery support.",intro:"Trauma can follow an event or series of events experienced as frightening, overwhelming or harmful. People respond differently. Recovery is possible, and you deserve support that respects your pace and choices.",sections:[
 ["Possible responses",["Intrusive memories, nightmares or feeling as if an event is happening again","Avoiding reminders or feeling constantly on guard","Numbness, shame, anger or difficulty trusting","Sleep, concentration or relationship difficulties"]],
 ["Supportive approaches",["Orient yourself to the present: name where you are and what day it is","Choose grounding activities that feel safe and comfortable","Spend time with people who respect your boundaries","Consider a trauma-informed mental-health professional"]],
 ["When to seek extra support","If trauma responses are distressing or interfering with life, a qualified trauma-informed professional can help. If you are currently unsafe or experiencing violence, prioritise immediate safety and local support services."],
 ["A reminder","What happened to you does not define your worth. You are allowed to move at your own pace."]
 ]},
 {id:"relationships",icon:"♡",title:"Relationships & loneliness",desc:"Support for isolation, boundaries, conflict and emotional connection.",intro:"Connection matters, and loneliness can affect anyone. Relationship difficulties can bring grief, confusion and stress. You deserve relationships where your safety, dignity and boundaries matter.",sections:[
 ["What you might experience",["Feeling disconnected even when around other people","Fear of rejection or difficulty asking for support","Repeated conflict or uncertainty about boundaries","Feeling pressured, controlled or unsafe in a relationship"]],
 ["Ideas for connection",["Send one low-pressure message to someone you trust","Try a shared activity or community group based on an interest","Practise a simple boundary statement such as “I need time to think”","Notice who helps you feel respected and safe"]],
 ["When to seek extra support","A counsellor can help with relationship patterns, grief or communication. If a relationship involves threats, coercion or violence, seek specialist support and prioritise safety."],
 ["A reminder","Needing connection does not make you needy. You deserve care and respect."]
 ]},
 {id:"self-esteem",icon:"✿",title:"Self-esteem & confidence",desc:"Build a kinder relationship with yourself, one thought at a time.",intro:"Self-esteem relates to how you see and value yourself. It can shift with life experiences, relationships and stress. Confidence can grow through practice, support and self-compassion.",sections:[
 ["Common struggles",["Comparing yourself with others","Feeling not good enough despite effort or achievements","Harsh self-criticism or fear of making mistakes","Difficulty accepting compliments or setting boundaries"]],
 ["Practices to try",["Speak to yourself as you would speak to someone you care about","Write down one effort you made, not just an outcome","Notice comparison triggers and take a break from them","Try a small action that aligns with your values, even if confidence comes later"]],
 ["When to seek extra support","If low self-worth is persistent or linked with depression, anxiety, eating difficulties or harmful relationships, consider speaking with a qualified professional."],
 ["A reminder","Your worth is not something you have to prove."]
 ]},
 {id:"grief",icon:"☾",title:"Grief & loss",desc:"Make space for bereavement, change and the many shapes of loss.",intro:"Grief can follow the death of someone, the end of a relationship, illness, displacement or another major change. There is no single correct timeline or way to grieve.",sections:[
 ["Grief can look like",["Sadness, anger, guilt, relief, numbness or changing emotions","Changes in sleep, appetite, energy and concentration","Waves of emotion triggered by reminders or anniversaries","Feeling disconnected or unsure how to imagine the future"]],
 ["Ways to care for yourself",["Allow feelings to come and go without judging them","Keep one or two gentle anchors in your day","Share memories with someone safe if that feels right","Accept practical help with everyday tasks"]],
 ["When to seek extra support","Consider grief counselling or professional support if distress feels overwhelming, persists in a way that concerns you, or makes daily functioning difficult."],
 ["A reminder","There is no deadline for missing someone or adjusting to change."]
 ]},
 {id:"addiction",icon:"↗",title:"Addiction & substance use",desc:"Understand habits, dependence, recovery and compassionate support.",intro:"Substance use and compulsive behaviours can become ways of coping with distress, but may also create new difficulties. Change is possible, and support should be practical and free from shame.",sections:[
 ["Things you may notice",["Using more often or in larger amounts than intended","Feeling unable to cut down despite wanting to","Cravings, withdrawal symptoms or impact on health and relationships","Using a behaviour or substance to cope with difficult feelings"]],
 ["Safer next steps",["Talk honestly with a healthcare professional about your use","Reach out to a trusted person or a peer-support group","Avoid stopping alcohol or sedative medicines suddenly without medical advice if dependence is possible; withdrawal can be dangerous","Focus on one achievable next step rather than perfection"]],
 ["When to seek extra support","A healthcare professional or addiction service can help plan safe, evidence-based care. Seek emergency medical help for overdose, severe withdrawal, confusion, seizures or difficulty breathing."],
 ["A reminder","A setback does not erase progress. You deserve support at every stage."]
 ]},
 {id:"eating",icon:"◒",title:"Eating & body image",desc:"Support for food worries, body image distress and disordered eating.",intro:"Eating difficulties can affect people of any age, body size, gender or background. They are not a choice or a character flaw, and they deserve compassionate professional care.",sections:[
 ["Possible warning signs",["Persistent worry about food, weight, shape or eating","Rigid food rules, restriction, bingeing or compensatory behaviours","Avoiding meals or social situations involving food","Dizziness, fainting, weakness or other physical changes"]],
 ["Supportive next steps",["Speak with a healthcare professional experienced in eating disorders","Tell a trusted person what has been difficult","Avoid dieting advice or body comparisons that increase distress","Seek medical assessment for fainting, chest pain, severe weakness or dehydration"]],
 ["When to seek extra support","Eating disorders can have serious medical effects at any body size. Early assessment by qualified healthcare professionals is important."],
 ["A reminder","You deserve care regardless of your weight, shape or eating history."]
 ]},
 {id:"bipolar",icon:"◐",title:"Bipolar disorder",desc:"Understand mood episodes, support options and the value of treatment.",intro:"Bipolar disorder involves episodes of depression and mania or hypomania. It is a medical condition that requires assessment by a qualified clinician; everyday mood changes alone do not establish a diagnosis.",sections:[
 ["Possible signs of mood episodes",["Periods of unusually elevated or irritable mood and increased energy","Needing much less sleep while feeling unusually energised","Racing thoughts, fast speech or impulsive decisions","Episodes of depression, low energy or loss of interest"]],
 ["Helpful support habits",["Keep appointments with your mental-health clinician","Track sleep and mood patterns to discuss with your care team","Ask trusted people to help notice changes that concern you","Do not start, stop or change medication without medical advice"]],
 ["When to seek extra support","Seek prompt professional assessment for possible mania, severe depression or major changes in sleep and behaviour. If there is immediate danger, seek emergency help."],
 ["A reminder","A diagnosis does not define you. Effective support and treatment are available."]
 ]},
 {id:"psychosis",icon:"✧",title:"Psychosis & unusual experiences",desc:"Understand changes in perception, beliefs and thinking without judgement.",intro:"Psychosis can involve changes in how a person perceives or interprets the world, such as hearing or seeing things others do not, or holding beliefs that feel intensely real. These experiences deserve compassionate medical assessment.",sections:[
 ["Experiences can include",["Hearing voices or seeing things others do not","Strong beliefs that others find difficult to understand","Confused thoughts, speech or difficulty organising daily tasks","Feeling frightened, suspicious or overwhelmed"]],
 ["Supportive steps",["Speak with a healthcare professional promptly, especially if experiences are new","Stay connected with someone trusted who helps you feel safe","Reduce alcohol and recreational drug use, which can worsen symptoms","Keep the environment calm and avoid arguing about what the person is experiencing"]],
 ["When to seek extra support","New or worsening psychosis needs prompt professional assessment. Seek emergency help if someone may harm themselves or another person, cannot care for basic needs or is in immediate danger."],
 ["A reminder","You deserve to be heard and supported, not judged."]
 ]}
];

const grid = document.getElementById("categoryGrid");
const modal = document.getElementById("resourceModal");
function renderCategories(){
  grid.innerHTML = categories.map(c => `<button class="category-card" data-category="${c.id}"><span class="card-arrow">↗</span><span class="category-symbol">${c.icon}</span><h3>${c.title}</h3><p>${c.desc}</p></button>`).join("");
  grid.querySelectorAll("[data-category]").forEach(b=>b.addEventListener("click",()=>openCategory(b.dataset.category)));
}
function openCategory(id){
  const c=categories.find(x=>x.id===id); if(!c)return;
  document.getElementById("modalEyebrow").textContent="UNDERSTAND · EXPLORE · FIND SUPPORT";
  document.getElementById("modalTitle").textContent=c.title;
  document.getElementById("modalIntro").textContent=c.intro;
  document.getElementById("modalContent").innerHTML=c.sections.map(s=>`<h3>${s[0]}</h3>${Array.isArray(s[1])?`<ul>${s[1].map(t=>`<li>${escapeHTML(t)}</li>`).join("")}</ul>`:`<p>${escapeHTML(s[1])}</p>`}`).join("");
  modal.hidden=false;document.body.style.overflow="hidden";document.getElementById("modalClose").focus();
}
function closeModal(){modal.hidden=true;document.body.style.overflow=""}
document.getElementById("modalClose").onclick=closeModal;document.getElementById("modalDone").onclick=closeModal;
modal.addEventListener("click",e=>{if(e.target===modal)closeModal()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!modal.hidden)closeModal()});
document.getElementById("modalChat").addEventListener("click",closeModal);
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
renderCategories();

const menuToggle=document.getElementById("menuToggle"),nav=document.getElementById("mainNav");
menuToggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(open))});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false")}));
document.getElementById("year").textContent=new Date().getFullYear();

let breathInterval=null,breathRemaining=60,breathPhase=0;
const breathStage=document.getElementById("breathStage"),breathWord=document.getElementById("breathWord"),breathTimer=document.getElementById("breathTimer"),breathStart=document.getElementById("breathStart");
breathStart.addEventListener("click",()=>{
 if(breathInterval){clearInterval(breathInterval);breathInterval=null;breathStart.textContent="Begin again";breathWord.textContent="Paused";breathStage.classList.remove("expand");return}
 breathRemaining=60;breathPhase=0;breathStart.textContent="Pause";
 const phases=[{word:"Breathe in",seconds:4,expand:true},{word:"Breathe out",seconds:6,expand:false}];let phaseLeft=4;
 const update=()=>{breathWord.textContent=phases[breathPhase].word;breathStage.classList.toggle("expand",phases[breathPhase].expand);breathTimer.textContent=`${breathRemaining}s remaining`};
 update();breathInterval=setInterval(()=>{breathRemaining--;phaseLeft--;if(phaseLeft<=0){breathPhase=1-breathPhase;phaseLeft=phases[breathPhase].seconds}if(breathRemaining<=0){clearInterval(breathInterval);breathInterval=null;breathStart.textContent="Try again";breathWord.textContent="Well done";breathTimer.textContent="One minute complete";breathStage.classList.remove("expand");return}update()},1000);
});
document.getElementById("moodOptions").querySelectorAll("button").forEach(btn=>btn.addEventListener("click",()=>{
 document.querySelectorAll(".mood-options button").forEach(b=>b.classList.remove("selected"));btn.classList.add("selected");
 const mood=btn.dataset.mood;document.getElementById("moodFeedback").textContent=({Calm:"Let yourself enjoy this moment of calm.",Okay:"Okay is a valid place to be. Take today one step at a time.",Low:"I'm sorry it's a low moment. Is there one small comfort you can offer yourself?",Anxious:"Try grounding yourself in the room around you. You don't have to solve everything now.",Overwhelmed:"Pause if you can. Choose just one small next step."})[mood];
 try{localStorage.setItem("ye-mood",JSON.stringify({mood,date:new Date().toISOString()}))}catch{}
}));
const journal=document.getElementById("journalText"),journalStatus=document.getElementById("journalStatus");
try{journal.value=localStorage.getItem("ye-journal")||""}catch{}
document.getElementById("saveJournal").addEventListener("click",()=>{try{localStorage.setItem("ye-journal",journal.value);journalStatus.textContent="Saved on this device ✓"}catch{journalStatus.textContent="Storage unavailable"}});

const chatForm=document.getElementById("chatForm"),chatInput=document.getElementById("chatInput"),chatMessages=document.getElementById("chatMessages");
let history=[],busy=false;
function addMessage(role,text){const el=document.createElement("div");el.className=`message ${role}`;if(role==="bot"){const av=document.createElement("span");av.className="message-avatar";av.textContent="✳";el.appendChild(av)}const bubble=document.createElement("div");bubble.className="bubble";bubble.textContent=text;el.appendChild(bubble);chatMessages.appendChild(el);chatMessages.scrollTop=chatMessages.scrollHeight;return bubble}
function showCrisis(message){
 const match=/(kill myself|suicid(e|al)|end my life|want to die|don't want to live|do not want to live|hurt myself|self[- ]harm|overdose|take my own life)/i.test(message);
 if(match){addMessage("bot","I'm really glad you told me. I'm sorry things feel this painful right now. Your safety matters.\n\nIf you may act on these thoughts, have already hurt yourself, or are in immediate danger:\n• Call your local emergency number or go to the nearest emergency department now.\n• If possible, move away from anything you could use to hurt yourself and go somewhere you are not alone.\n• Contact someone you trust and say: “I'm not feeling safe on my own. Can you stay with me and help me get support?”\n\nFor confidential crisis support in many countries, visit https://findahelpline.com/ to find a service near you. If you can, tell me what country you're in and whether you're in immediate danger right now.\n\nI can stay with you in this conversation, but I cannot provide emergency care or contact services for you.");return true}
 return false;
}
async function sendMessage(text){
 text=text.trim();if(!text||busy)return;
 document.getElementById("chatSuggestions").style.display="none";
 addMessage("user",text);chatInput.value="";
 if(showCrisis(text))return;
 busy=true;chatForm.querySelector("button").disabled=true;
 const reply=addMessage("bot","");reply.textContent="…";
 try{
  const response=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message:text,history})});
  if(!response.ok){const data=await response.json().catch(()=>({}));throw new Error(data.error||"The companion is temporarily unavailable. Please try again.");}
  if(!response.body)throw new Error("Streaming is not supported by this browser.");
  const reader=response.body.getReader(),decoder=new TextDecoder();let buffer="",answer="";
  reply.textContent="";
  while(true){const {value,done}=await reader.read();if(done)break;buffer+=decoder.decode(value,{stream:true});const chunks=buffer.split("\n\n");buffer=chunks.pop()||"";for(const chunk of chunks){const line=chunk.split("\n").find(l=>l.startsWith("data: "));if(!line)continue;const raw=line.slice(6);if(raw==="[DONE]")continue;try{const item=JSON.parse(raw);if(item.text){answer+=item.text;reply.textContent=answer;chatMessages.scrollTop=chatMessages.scrollHeight}if(item.error)throw new Error(item.error)}catch(e){if(e instanceof SyntaxError)continue;throw e}}}
  if(!answer)reply.textContent="I'm sorry, I couldn't form a response just now. Please try again.";
  history.push({role:"user",content:text},{role:"assistant",content:answer});history=history.slice(-10);
 }catch(err){reply.textContent=err.message;reply.style.background="#fbf0e8"}
 finally{busy=false;chatForm.querySelector("button").disabled=false;chatInput.focus()}
}
chatForm.addEventListener("submit",e=>{e.preventDefault();sendMessage(chatInput.value)});
document.querySelectorAll("#chatSuggestions button").forEach(b=>b.addEventListener("click",()=>sendMessage(b.textContent)));
document.getElementById("clearChat").addEventListener("click",()=>{history=[];chatMessages.innerHTML="";addMessage("bot","We can begin again whenever you're ready. What would you like to talk about?");document.getElementById("chatSuggestions").style.display="flex"});
