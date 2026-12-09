// Run with: node tests/smoke.cjs
const fs=require('node:fs'),assert=require('node:assert/strict');
const source=fs.readFileSync(require('node:path').join(__dirname,'../src/simple.js'),'utf8');
const nodes=new Map(),memory={};
const document={querySelector(id){if(!nodes.has(id))nodes.set(id,{innerHTML:'',value:'',open:false,showModal(){this.open=true},close(){this.open=false},querySelectorAll(){return[]}});return nodes.get(id)}};
const localStorage={getItem:k=>memory[k]||null,setItem:(k,v)=>memory[k]=v};
const suite=new Function('document','localStorage','navigator','window','alert','confirm','assert',source+
"\n"+String.raw`
weekPreset(true);assert.equal(range().length,7);
setPeriod('to',shift(plan.from,2));const [a,b,c]=range();chooseDate(a,'train');chooseDate(b,'train');chooseDate(c,'rest');startMeals();
add('rice');add('oats');const p=storeNamedPlan('train','Ris',day().meals,true);assert.equal(S.days[b].meals.length,2);
const p2=storeNamedPlan('train','Søtpotet',[R.sweet],false);selectSavedPlan(b,1);assert.equal(S.days[b].meals[0].id,'sweet');assert.equal(S.days[a].meals[0].id,'rice');
storeNamedPlan('rest','Hvile',[R.oats],true);selectMealDay(a);get().meals[0].items.rice=70;markEdit();assert.equal(p.meals[0].items.rice,65);
setDayGoal(a,2500);assert.equal(goals('train',a)[0],2500);assert.equal(goals('train',b)[0],2300);
setArchived('sweet',true);let n={meals:[]};applyTemplate(n,'train',p2);assert.equal(n.meals.length,0);assert.equal(n.omittedMeals.length,1);
setArchived('sweet',false);applyTemplate(n,'train',p2);assert.equal(n.meals.length,1);
get().meals.push(fresh(pieceMeal('kiwi',2,75)),fresh(pieceMeal('ricecakes',3,7)),fresh({name:'Middag',cat:'Middag',custom:[1000,50,null,null]}));markEdit();
assert.equal(ingredients(periodMeals()).amounts.kiwi,150);assert.equal(ingredients(periodMeals()).amounts.ricecake,21);assert(unknownMacro(day().meals,2));
assert.equal(ingredients(periodMeals()).amounts.chick,400);assert.equal(ingredients(periodMeals()).amounts.rice,70);
setStep(3);assert(document.querySelector('#main').innerHTML.includes('Handle separat'));shopCheck('rice',70,true);setStep(2);selectMealDay(a);get().meals[0].items.rice=80;setStep(3);assert(document.querySelector('#main').innerHTML.includes('Mengde endret'));
setStep(4);assert.equal(batches().filter(x=>x.m.cat==='Lunsj').length,2);
setStep(5);trackDate(a);logPlanned(0);logPlanned(0);assert(addActual('Ekstra',[1000,50,null,null]));assert.equal(logs().length,2);assert.equal(ingredients(periodMeals()).amounts.rice,80);
assert(validateBackup({app:'meal-prep-os',version:1,state:S}));assert(!validateBackup({app:'meal-prep-os',version:1,state:{}}));assert.equal(JSON.parse(localStorage.getItem(key)).actual[a].length,2);
`);
suite(document,localStorage,{}, {scrollTo(){}},()=>{},()=>true,assert);
console.log('Meal Prep OS logic smoke tests passed. Browser layout and native file chooser require manual testing.');
