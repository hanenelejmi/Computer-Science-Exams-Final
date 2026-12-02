const KEY = {
  "q1_1": "True",
  "q1_2": "False",
  "q1_3": "True",
  "q1_4": "False",
  "q2_1": "Sensors",
  "q2_2": "Micro-controller",
  "q2_3": "Actuators",
  "q2_4": "Communication technology",
  "q3_1": "Ultrasonic distance sensor",
  "q3_2": "Servo motor",
  "q3_3": "Gas sensor",
  "q3_4": "LCD display",
  "q4_1": "Internet connection",
  "q4_2": [
    "Saves time and effort",
    "Improves security"
  ],
  "q4_3": "Smart farming",
  "q4_4": "Privacy and identity issues",
  "q5_1": "BBC micro:bit V2",
  "q5_2": "MakeCode",
  "q5_3": "Blocks",
  "q5_4": [
    "Write the program in MakeCode",
    "Send the program to the micro:bit",
    "The micro-controller runs the instructions",
    "The smart object acts"
  ]
};

function norm(s){return String(s).trim().replace(/\s+/g,' ').toLowerCase()}
function grade(answers,seconds){let score=0,correct=0,partial=0,incorrect=0,unanswered=0,details=[],groups=[];QUESTIONS.forEach(q=>{let sum=0;q.items.forEach(i=>{let a=answers[i.id],k=KEY[i.id],p=0,status='Incorrect';if(Array.isArray(a)){a=a.filter(x=>typeof x==='string'&&i.options.includes(x));if(i.type==='multi'){a=[...new Set(a)];p=Math.max(0,(a.filter(x=>k.includes(x)).length-a.filter(x=>!k.includes(x)).length)/k.length)}else if(i.type==='order'){p=0;let used=new Set();let raw=answers[i.id];k.forEach((x,n)=>{if(raw[n]===x&&!used.has(x)){p+=1/k.length;used.add(x)}})}}else if(typeof a==='string'&&typeof k==='string'&&norm(a)===norm(k))p=1;let empty=a==null||a===''||(Array.isArray(a)&&!a.length);if(empty){status='Unanswered';unanswered++}else if(p===1){status='Correct';correct++}else if(p>0){status='Partially correct';partial++}else incorrect++;sum+=p;details.push({question:q.title+' — '+i.prompt,answer:a??'',key:k,points:p,status})});groups.push(sum);score+=sum});return {score,correct,partial,incorrect,unanswered,seconds,groups,details}}
