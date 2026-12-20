const services=[
 ['Signature cut',40,45,'Scissor or clipper cut, neck cleanup, and styling.'],
 ['Skin fade',45,45,'A close blend from bare skin to your chosen length.'],
 ['Cut & beard',60,75,'A full haircut with beard shaping and a razor lineup.'],
 ['Hot towel shave',35,30,'Hot towel prep, straight razor shave, and cool finish.']
];
const $=s=>document.querySelector(s);
const dialog=$('dialog'),form=$('#form'),service=$('#service'),barber=$('#barber'),day=$('#day'),time=$('#time');
services.forEach(([name,price,min,detail],i)=>{
 service.add(new Option(name+' · $'+price+' · '+min+' min',i));
 $('#menu').insertAdjacentHTML('beforeend','<div class="row"><div><h3>'+name+'</h3><p>'+detail+'</p></div><small>'+min+' MIN</small><button data-book="'+i+'" aria-label="Book '+name+' for '+price+' dollars">$'+price+'</button></div>');
});
function dates(now){
 const eastern=now.toLocaleDateString('sv-SE',{timeZone:'America/New_York'});
 const d=new Date(eastern+'T12:00:00Z'), days=[];
 while(days.length<10){
  d.setUTCDate(d.getUTCDate()+1);
  if(d.getUTCDay()>1)days.push(new Date(d));
 }
 return days
}
function slots(date,min,person){
 const sat=date.getUTCDay()===6, choices=[];
 for(let t=(sat?540:600)+person*15;t+min<=(sat?1020:1140);t+=60){
  choices.push((Math.floor(t/60)%12||12)+':'+String(t%60).padStart(2,'0')+(t>=720?' pm':' am'));
 }
 return choices
}
let days;
function refresh(){
 const previous=time.value;
 time.replaceChildren(...slots(days[day.selectedIndex],services[service.selectedIndex][2],barber.selectedIndex).map(t=>new Option(t,t)));
 if([...time.options].some(o=>o.value===previous))time.value=previous;
}
for(const field of [day,barber,service])field.onchange=refresh;
function edit(){
 $('#title').textContent='Book a cut';form.hidden=false;$('#receipt').hidden=true;
}
document.querySelectorAll('[data-book],[data-person]').forEach(button=>button.onclick=()=>{
 edit();service.selectedIndex=Number(button.dataset.book||0);
 barber.value=button.dataset.person||'Leo Rivera';
 days=dates(new Date());
 day.replaceChildren(...days.map(d=>new Option(d.toLocaleDateString('en-US',{weekday:'long',month:'short',day:'numeric',timeZone:'UTC'}))));
 time.replaceChildren();refresh();dialog.showModal();
});
form.onsubmit=e=>{
 e.preventDefault();
 $('#summary').textContent=service.selectedOptions[0].text+' with '+barber.value+' on '+day.value+' at '+time.value+' ET.';
 form.hidden=true;$('#receipt').hidden=false;$('#title').textContent='Demo complete';$('#edit').focus();
};
$('#edit').onclick=()=>{edit();service.focus()};
