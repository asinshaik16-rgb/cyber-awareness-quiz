const questions = [
  // LEVEL 1: DIGITAL FOUNDATIONS
  {level:1,topic:"FOUNDATIONS",q:"You receive a message saying your package is delayed. It asks you to open a link and pay a small redelivery fee. What should you do first?",a:["Open the link to check the tracking details","Use the courier's official app or website to verify it","Reply with your phone number for confirmation","Forward it to friends to ask if it is genuine"],correct:1,why:"Verify delivery claims through the courier's official app or website, not a link in an unexpected message."},
  {level:1,topic:"FOUNDATIONS",q:"Which password is the strongest choice for an important account?",a:["Password123!","Your name followed by your birth year","A long, unique passphrase not used elsewhere","The same password you use for every account"],correct:2,why:"A long, unique password or passphrase makes guessing and password-reuse attacks harder."},
  {level:1,topic:"FOUNDATIONS",q:"A public Wi-Fi network at a café has no password. Which action is safest?",a:["Avoid sensitive transactions and use a trusted connection where possible","Turn off your device's screen lock","Share files with everyone on the network","Assume the network is safe because it is public"],correct:0,why:"Open public networks can expose traffic to other parties. Avoid sensitive activity and use a trusted connection."},
  {level:1,topic:"FOUNDATIONS",q:"A website address begins with HTTPS and shows a padlock. What does this mainly indicate?",a:["The website is guaranteed to be legitimate","The website cannot contain malware","The connection is encrypted in transit","The website has been approved by the government"],correct:2,why:"HTTPS encrypts the connection. It does not prove that the site itself is trustworthy."},
  {level:1,topic:"FOUNDATIONS",q:"Why should you install software and operating-system updates promptly?",a:["They always make your device faster","They can fix security weaknesses attackers may exploit","They remove the need for antivirus protection","They prevent every possible cyberattack"],correct:1,why:"Updates often patch known vulnerabilities and improve the security of your device."},
  // LEVEL 2: THREAT DETECTION
  {level:2,topic:"THREAT DETECTION",q:"An email from your manager urgently asks you to buy gift cards and send the codes. The sender address looks slightly unusual. What is the best response?",a:["Buy them quickly because the request is urgent","Reply to the email asking for the card details","Verify the request using a separate, trusted communication channel","Send one code first to confirm the request"],correct:2,why:"This is a common business-email-compromise pattern. Verify unusual financial requests out of band."},
  {level:2,topic:"THREAT DETECTION",q:"A browser pop-up says your computer is infected and provides a phone number for 'technical support'. What should you do?",a:["Call immediately and follow the instructions","Close the pop-up without calling and run your trusted security software","Install the tool the pop-up recommends","Give the caller remote access so they can inspect the device"],correct:1,why:"Unexpected security pop-ups and support numbers can be tech-support scams. Use trusted security tools instead."},
  {level:2,topic:"THREAT DETECTION",q:"You find an unknown USB drive in the office car park. What is the safest action?",a:["Plug it in to identify its owner","Take it home and test it","Connect it to a spare office computer","Do not plug it in; hand it to your IT or security team"],correct:3,why:"Unknown USB devices can contain malicious files or exploit device vulnerabilities. Give them to IT."},
  {level:2,topic:"THREAT DETECTION",q:"A colleague asks you to share your one-time login code because they are locked out. What should you do?",a:["Share it if they know your name","Never share it; ask them to use the official account-recovery process","Send it through a private messaging app","Share it after they promise to delete the message"],correct:1,why:"One-time codes are authentication secrets. Sharing them can let someone access your account."},
  {level:2,topic:"THREAT DETECTION",q:"You receive an unexpected attachment named 'Invoice.pdf.exe'. What is the safest choice?",a:["Open it because the filename contains PDF","Rename it to 'Invoice.pdf' and open it","Do not open it; report the message through your organisation's process","Upload it to a personal cloud drive to inspect it"],correct:2,why:"The .exe extension indicates an executable file. A misleading filename is a warning sign."},
  // LEVEL 3: ADVANCED SECURITY
  {level:3,topic:"ADVANCED SECURITY",q:"Your organisation's files suddenly become unreadable and a note demands payment for a decryption key. What is the likely incident?",a:["A routine software update","A ransomware attack","A harmless browser-cache issue","A standard password-expiry notification"],correct:1,why:"Ransomware encrypts or blocks access to data and commonly demands payment. Follow the incident-response process."},
  {level:3,topic:"ADVANCED SECURITY",q:"You are an administrator. Which approach best limits damage if an employee account is compromised?",a:["Give every employee permanent administrator rights","Use least privilege and grant elevated access only when needed","Use one shared administrator account","Disable account logging to reduce stored data"],correct:1,why:"Least privilege limits each account to the access required for its role, reducing potential impact."},
  {level:3,topic:"ADVANCED SECURITY",q:"A staff member reports approving an MFA prompt they did not initiate. What should happen next?",a:["Ignore it if the login still works","Ask them to approve another prompt to test it","Treat it as a possible account compromise and promptly report, secure, and investigate the account","Disable MFA for the whole organisation"],correct:2,why:"An unrequested approval may indicate an attacker has the password and is attempting MFA push fatigue or account access."},
  {level:3,topic:"ADVANCED SECURITY",q:"Which backup strategy offers stronger resilience against ransomware?",a:["Keep the only backup permanently connected to the same computer","Back up only when a user remembers","Maintain tested backups, including an offline or otherwise isolated copy","Store all backups in the same folder as working files"],correct:2,why:"Offline or isolated backups are harder for ransomware to reach. Backups should also be tested regularly."},
  {level:3,topic:"ADVANCED SECURITY",q:"A vendor emails new bank details for an upcoming payment. The email thread appears genuine. What is the strongest control?",a:["Pay immediately because the thread is familiar","Verify the change using a known, independently obtained vendor contact and follow approval controls","Reply to the same email asking them to confirm","Send a small test payment to the new account"],correct:1,why:"Email accounts and threads can be compromised. Independently verify payment-detail changes and use formal approval controls."}
];

const introScreen = document.getElementById("intro-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");
let current = 0, score = 0, levelScores = [0,0,0], timeLeft = 30, timerId = null, answered = false;

const $ = id => document.getElementById(id);
function startQuiz(){
  current=0; score=0; levelScores=[0,0,0];
  introScreen.classList.add("hidden"); resultScreen.classList.add("hidden"); quizScreen.classList.remove("hidden");
  showQuestion();
}
function showQuestion(){
  answered=false; timeLeft=30;
  const item=questions[current];
  $("level-title").textContent=`Level 0${item.level}`;
  $("level-label").textContent=item.topic;
  $("question-count").textContent=`QUESTION ${String(current+1).padStart(2,"0")} / 15`;
  $("question-number").textContent=String(current+1).padStart(2,"0");
  $("question-text").textContent=item.q;
  $("progress-fill").style.width=`${(current/questions.length)*100}%`;
  $("feedback").textContent="Choose the best answer to continue.";
  nextBtn.disabled=true;
  nextBtn.innerHTML=current===questions.length-1?'View results <span>↗</span>':'Next question <span>→</span>';
  $("answers").innerHTML="";
  item.a.forEach((answer,index)=>{
    const button=document.createElement("button");
    button.className="answer-btn";
    button.innerHTML=`<span class="choice-key">${String.fromCharCode(65+index)}</span>`;
    button.append(document.createTextNode(answer));
    button.addEventListener("click",()=>selectAnswer(index));
    $("answers").append(button);
  });
  updateTimer(); clearInterval(timerId); timerId=setInterval(tick,1000);
}
function updateTimer(){
  $("timer").textContent=timeLeft;
  $("timer").classList.toggle("warning",timeLeft<=10);
}
function tick(){
  timeLeft--; updateTimer();
  if(timeLeft<=0){clearInterval(timerId); if(!answered) lockAnswer(null);}
}
function selectAnswer(index){if(answered)return; clearInterval(timerId);lockAnswer(index);}
function lockAnswer(index){
  if(answered)return; answered=true;
  const item=questions[current];
  const buttons=[...document.querySelectorAll(".answer-btn")];
  buttons.forEach((button,i)=>{
    button.disabled=true;
    if(i===item.correct)button.classList.add("correct");
    else if(i===index)button.classList.add("wrong");
  });
  if(index===item.correct){score++;levelScores[item.level-1]++;$("feedback").textContent=`Correct. ${item.why}`;}
  else if(index===null){$("feedback").textContent=`Time is up. ${item.why}`;}
  else{$("feedback").textContent=`Not quite. ${item.why}`;}
  nextBtn.disabled=false;
}
function nextQuestion(){
  if(!answered)return;
  if(current<questions.length-1){current++;showQuestion();}
  else showResults();
}
function showResults(){
  clearInterval(timerId);quizScreen.classList.add("hidden");resultScreen.classList.remove("hidden");
  const percent=Math.round(score/questions.length*100);
  $("final-score").textContent=`${score}/15`;$("final-percent").textContent=`${percent}%`;
  $("result-heading").textContent=percent>=80?"Security champion.":percent>=50?"Good progress.":"Your next mission starts here.";
  $("result-copy").textContent=percent>=80?"Strong work. Keep applying these habits and stay curious as threats evolve.":percent>=50?"You have a useful foundation. Review the explanations and turn the missed questions into stronger habits.":"Cyber awareness is a skill built through practice. Review the explanations, then take the challenge again.";
  $("level-breakdown").innerHTML=levelScores.map((value,i)=>`<div class="level-row"><span>LEVEL 0${i+1} · ${["FOUNDATIONS","THREAT DETECTION","ADVANCED SECURITY"][i]}</span><span>${value}/5</span></div>`).join("");
}
startBtn.addEventListener("click",startQuiz);nextBtn.addEventListener("click",nextQuestion);restartBtn.addEventListener("click",startQuiz);
