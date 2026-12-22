
// [name, meal, veg(1/0), minutes, budget 1-3, cuisine, ingredients]
var RAW=[
["Margherita Pizza","Dinner",1,30,2,"Italian","Pizza base, tomato sauce, mozzarella, basil"],
["Scrambled Eggs & Toast","Breakfast",0,10,1,"American","Eggs, butter, bread, milk, black pepper"],
["Avocado Toast","Breakfast",1,10,2,"Comfort Food","Sourdough, avocado, lemon, chili flakes"],
["French Toast","Breakfast",1,15,1,"Comfort Food","Bread, milk, cinnamon, sugar, vanilla"],
["Oatmeal Bowl","Breakfast",1,10,1,"Healthy","Oats, milk, banana, honey, nuts"],
["Egg & Cheese Sandwich","Breakfast",0,10,1,"American","Bread, egg, cheese slice, butter, ketchup"],
["Smoothie Bowl","Breakfast",1,10,2,"Healthy","Banana, frozen berries, yogurt, granola, honey"],
["Shakshuka","Breakfast",0,25,2,"Middle Eastern","Eggs, tomatoes, bell pepper, onion, cumin"],
["Waffles","Breakfast",1,25,2,"Comfort Food","Flour, milk, butter, baking powder, sugar"],
["Breakfast Burrito","Breakfast",0,20,2,"American","Tortilla, eggs, cheese, beans, salsa"],
["Fruit & Yogurt Parfait","Breakfast",1,5,1,"Healthy","Yogurt, granola, mixed fruit, honey"],
["Chicken Burger","Lunch",0,25,2,"American","Chicken patty, bun, lettuce, cheese, mayo"],
["Veg Fried Rice","Lunch",1,20,1,"Chinese","Rice, mixed vegetables, soy sauce, garlic, green onion"],
["Caesar Salad","Lunch",0,20,2,"Comfort Food","Romaine, grilled chicken, parmesan, croutons, caesar dressing"],
["Club Sandwich","Lunch",0,15,2,"American","Bread, chicken, egg, lettuce, tomato, mayo"],
["Pasta Alfredo","Lunch",1,25,2,"Italian","Pasta, cream, garlic, parmesan, butter"],
["Falafel Wrap","Lunch",1,30,1,"Middle Eastern","Chickpeas, pita, tahini, salad, garlic sauce"],
["Grilled Fish & Rice","Lunch",0,30,3,"Comfort Food","Fish fillet, rice, lemon, herbs, vegetables"],
["Chicken Chow Mein","Lunch",0,25,2,"Chinese","Noodles, chicken, cabbage, soy sauce, bell pepper"],
["Quinoa Buddha Bowl","Lunch",1,25,2,"Healthy","Quinoa, chickpeas, avocado, vegetables, tahini"],
["Beef Burger","Lunch",0,25,2,"American","Beef patty, bun, cheese, onion, burger sauce"],
["Tuna Salad Sandwich","Lunch",0,10,2,"American","Tuna, bread, mayo, celery, lettuce"],
["Pancakes with Berries","Breakfast",1,20,1,"American","Flour, milk, banana, baking powder, berries, maple syrup"],
["Pepperoni Pizza","Dinner",0,30,2,"American","Pizza base, pepperoni, mozzarella, tomato sauce"],
["Spaghetti Bolognese","Dinner",0,40,2,"Italian","Spaghetti, ground beef, tomato, onion, garlic"],
["Veg Hakka Noodles","Dinner",1,20,1,"Comfort Food","Noodles, vegetables, soy sauce, vinegar, garlic"],
["Salmon & Veggies","Dinner",0,30,3,"Comfort Food","Salmon, broccoli, lemon, garlic butter"],
["Tacos al Pastor","Dinner",0,35,2,"Mexican","Tortillas, marinated meat, pineapple, onion, cilantro"],
["Chicken Manchurian & Rice","Dinner",0,35,2,"Comfort Food","Chicken, soy sauce, garlic, rice, green onion"],
["Lasagna","Dinner",0,60,3,"Italian","Pasta sheets, ground meat, béchamel, cheese, tomato"],
["Chicken Fajitas","Dinner",0,30,2,"American","Chicken, bell peppers, tortillas, onion, fajita spice"],
["Ramen Bowl","Dinner",0,30,2,"Japanese","Ramen noodles, broth, egg, chicken, green onion"],
["Mushroom Risotto","Dinner",1,45,3,"Italian","Arborio rice, mushrooms, parmesan, stock, butter"],
["Grilled Chicken Steak","Dinner",0,35,3,"Comfort Food","Chicken breast, pepper sauce, mashed potato, vegetables"],
["Veg Burrito Bowl","Dinner",1,25,2,"American","Rice, beans, corn, avocado, salsa"],
["Fish & Chips","Dinner",0,35,2,"British","Fish fillet, potatoes, flour batter, tartar sauce"],
["Penne Arrabbiata","Dinner",1,25,1,"Italian","Penne, tomato, garlic, chili, basil"],
["Sushi Platter","Dinner",0,20,3,"Japanese","Sushi rice, salmon, nori, avocado, soy sauce"],
["Stuffed Bell Peppers","Dinner",1,40,2,"Comfort Food","Bell peppers, rice, vegetables, cheese, tomato sauce"],
["Chicken Wings","Snack",0,30,1,"American","Chicken wings, hot sauce, butter, celery"],
["French Fries","Snack",1,20,1,"Comfort Food","Potatoes, salt, oil, ketchup"],
["Nachos & Cheese","Snack",1,15,2,"Mexican","Tortilla chips, cheese, jalapeño, salsa"],
["Spring Rolls","Snack",1,25,1,"Chinese","Roll sheets, vegetables, soy sauce, garlic"],
["Chicken Nuggets","Snack",0,15,1,"American","Chicken, breadcrumbs, egg, spices"],
["Hummus & Pita","Snack",1,10,2,"Middle Eastern","Chickpeas, tahini, lemon, olive oil, pita"],
["Loaded Fries","Snack",0,25,2,"American","Fries, cheese sauce, chicken chunks, jalapeño"],
["Cheese Omelette","Breakfast",0,10,1,"American","Eggs, cheese, butter, herbs"],
["Banana Pancakes","Breakfast",1,15,1,"American","Banana, flour, milk, honey, baking powder"],
["Muesli & Milk","Breakfast",1,5,1,"Healthy","Muesli, milk, banana, nuts"],
["Spinach & Egg Muffins","Breakfast",0,20,2,"Healthy","Eggs, spinach, cheese, peppers"],
["Peanut Butter Toast","Breakfast",1,5,1,"American","Bread, peanut butter, banana, honey"],
["Chicken Sandwich","Lunch",0,15,1,"American","Bread, chicken, mayo, lettuce"],
["Egg Fried Rice","Lunch",0,20,1,"Chinese","Rice, egg, soy sauce, green onion"],
["Chicken Shawarma","Lunch",0,25,2,"Middle Eastern","Chicken, pita, garlic sauce, pickles, fries"],
["Fish Burger","Lunch",0,20,2,"American","Fish fillet, bun, tartar sauce, lettuce"],
["Chicken Soup & Bread","Lunch",0,30,1,"Comfort Food","Chicken, vegetables, stock, bread"],
["Shrimp Fried Rice","Lunch",0,25,3,"Chinese","Rice, shrimp, egg, soy sauce, peas"],
["Cheese Pizza Slice","Lunch",1,15,2,"American","Pizza base, cheese, tomato sauce, oregano"],
["Greek Salad","Lunch",1,15,2,"Mediterranean","Cucumber, tomato, feta, olives, olive oil"],
["Tomato Soup & Grilled Cheese","Lunch",1,25,1,"American","Tomatoes, bread, cheese, butter, cream"],
["Mac & Cheese","Dinner",1,25,2,"American","Macaroni, cheese, milk, butter, breadcrumbs"],
["Chicken Alfredo Pasta","Dinner",0,30,2,"American","Pasta, chicken, cream, parmesan, garlic"],
["Veg Stir-Fry & Noodles","Dinner",1,20,1,"Chinese","Noodles, vegetables, soy sauce, sesame oil"],
["Baked Potato & Beans","Dinner",1,35,1,"British","Potato, baked beans, cheese, butter"],
["Chicken Roast Dinner","Dinner",0,60,3,"Comfort Food","Whole chicken, potatoes, vegetables, gravy"],
["Shrimp Pasta","Dinner",0,30,3,"Italian","Pasta, shrimp, garlic, olive oil, parsley"],
["Quesadillas","Dinner",1,20,2,"Mexican","Tortillas, cheese, peppers, beans, salsa"],
["Vegetable Soup","Dinner",1,30,1,"Healthy","Seasonal vegetables, stock, herbs, bread"],
["Lamb Chops & Mash","Dinner",0,45,3,"Comfort Food","Lamb chops, potatoes, butter, rosemary"],
["Garlic Bread","Snack",1,15,1,"American","Bread, garlic butter, herbs, cheese"],
["Cheese Balls","Snack",1,20,1,"American","Cheese, potato, breadcrumbs, herbs"],
["Roasted Chickpeas","Snack",1,25,1,"Healthy","Chickpeas, olive oil, paprika, salt"],
["Banana Bread Slice","Snack",1,10,1,"American","Banana bread, butter"],
["Popcorn Bowl","Snack",1,10,1,"American","Popcorn kernels, butter, salt"],
["Biscuits & Gravy","Breakfast",0,30,1,"American","Biscuits, sausage, milk, flour, black pepper"],
["Bagel & Cream Cheese","Breakfast",1,5,1,"American","Bagel, cream cheese, chives"],
["Denver Omelette","Breakfast",0,20,1,"American","Eggs, ham, bell pepper, onion, cheddar cheese"],
["Sausage & Egg Muffin","Breakfast",0,15,1,"American","English muffin, sausage patty, egg, cheese"],
["Breakfast Hash","Breakfast",0,25,1,"American","Potatoes, eggs, bell pepper, onion, sausage"],
["Cornbread Muffins","Breakfast",1,25,1,"American","Cornmeal, flour, butter, milk, honey"],
["Philly Cheesesteak","Lunch",0,25,2,"American","Ribeye steak, hoagie roll, provolone, onions, peppers"],
["BLT Sandwich","Lunch",0,15,1,"American","Bacon, lettuce, tomato, mayo, toasted bread"],
["Reuben Sandwich","Lunch",0,20,2,"American","Corned beef, sauerkraut, Swiss cheese, rye bread, Russian dressing"],
["Buffalo Chicken Wrap","Lunch",0,20,2,"American","Chicken, buffalo sauce, tortilla, ranch, lettuce"],
["Cobb Salad","Lunch",0,20,2,"American","Chicken, bacon, egg, avocado, tomato, blue cheese"],
["New England Clam Chowder","Lunch",0,35,2,"American","Clams, potatoes, cream, onion, bacon"],
["Lobster Roll","Lunch",0,20,3,"American","Lobster, butter, hot dog bun, lemon, celery"],
["BBQ Ribs & Coleslaw","Dinner",0,90,3,"American","Pork ribs, BBQ sauce, brown sugar, coleslaw"],
["Fried Chicken & Waffles","Dinner",0,40,2,"American","Fried chicken, waffles, maple syrup, hot sauce"],
["Chicken Pot Pie","Dinner",0,50,2,"American","Chicken, carrots, peas, pie crust, creamy sauce"],
["Meatloaf & Mashed Potatoes","Dinner",0,60,1,"American","Ground beef, breadcrumbs, ketchup, potatoes, butter"],
["Shrimp & Grits","Dinner",0,35,3,"American","Shrimp, grits, bacon, cheddar, green onions"],
["Jambalaya","Dinner",0,45,2,"American","Rice, chicken, sausage, shrimp, Cajun seasoning"],
["New York-Style Pizza","Dinner",0,30,2,"American","Pizza dough, mozzarella, pepperoni, tomato sauce"],
["Chili con Carne","Dinner",0,50,1,"American","Ground beef, kidney beans, tomato, chili powder, onion"],
["Chicago Deep-Dish Pizza","Dinner",0,45,2,"American","Pizza dough, mozzarella, tomato sauce, Italian sausage"],
["Corn Dogs","Snack",0,20,1,"American","Hot dogs, cornmeal batter, mustard"],
["Onion Rings","Snack",1,20,1,"American","Onions, flour, breadcrumbs, oil"],
["Mozzarella Sticks","Snack",1,15,2,"American","Mozzarella, breadcrumbs, flour, marinara sauce"],
["Potato Skins","Snack",0,30,2,"American","Potato skins, bacon, cheddar, sour cream, chives"],
["Kimchi Fried Rice","Lunch",0,20,1,"Korean","Cooked rice, kimchi, egg, green onion, sesame oil, soy sauce"],
["Bibimbap","Lunch",0,30,2,"Korean","Rice, beef, spinach, carrot, bean sprouts, egg, gochujang"],
["Bulgogi","Dinner",0,30,2,"Korean","Thin-sliced beef, soy sauce, pear, garlic, sesame oil, rice"],
["Korean BBQ","Dinner",0,45,3,"Korean","Beef short ribs, pork belly, lettuce, ssamjang, garlic, rice"],
["Tteokbokki","Snack",1,20,1,"Korean","Rice cakes, gochujang, sugar, cabbage, green onion, sesame seeds"],
["Japchae","Dinner",1,30,2,"Korean","Glass noodles, spinach, carrot, mushrooms, onion, soy sauce, sesame oil"],
["Korean Fried Chicken","Dinner",0,40,2,"Korean","Chicken wings, potato starch, gochujang, honey, garlic, sesame seeds"],
["Sundubu Jjigae","Dinner",0,25,2,"Korean","Soft tofu, pork, kimchi, egg, chili flakes, green onion"],
["Chicken Enchiladas","Dinner",0,40,2,"Mexican","Corn tortillas, chicken, enchilada sauce, cheese, onion, coriander"],
["Beef Burrito","Lunch",0,25,2,"Mexican","Flour tortilla, beef, rice, black beans, cheese, salsa"],
["Chicken Tacos","Dinner",0,25,1,"Mexican","Corn tortillas, chicken, onion, coriander, lime, salsa"],
["Guacamole & Chips","Snack",1,15,1,"Mexican","Avocado, lime, onion, tomato, coriander, tortilla chips"],
["Chilaquiles","Breakfast",1,20,1,"Mexican","Tortilla chips, salsa verde, cheese, onion, coriander"],
["Elote","Snack",1,15,1,"Mexican","Corn on the cob, mayonnaise, cotija cheese, chili powder, lime"],
["Kung Pao Chicken","Dinner",0,25,2,"Chinese","Chicken, peanuts, dried chilies, Sichuan pepper, green onion, soy sauce"],
["Sweet & Sour Chicken","Dinner",0,30,2,"Chinese","Chicken, pineapple, bell pepper, onion, sweet and sour sauce, rice"],
["Beef Chow Mein","Lunch",0,25,2,"Chinese","Egg noodles, beef, cabbage, carrot, green onion, soy sauce"],
["Dumplings","Snack",0,20,1,"Chinese","Dumpling wrappers, pork, cabbage, ginger, garlic, soy sauce"],
["Hot & Sour Soup","Lunch",0,20,1,"Chinese","Tofu, mushrooms, bamboo shoots, egg, vinegar, white pepper"],
["Char Siu Pork","Dinner",0,45,2,"Chinese","Pork, hoisin sauce, honey, soy sauce, five-spice, rice"],
["Chicken Teriyaki","Dinner",0,25,2,"Japanese","Chicken, soy sauce, mirin, sugar, ginger, rice, sesame seeds"],
["Tonkatsu","Dinner",0,30,2,"Japanese","Pork loin, panko breadcrumbs, egg, cabbage, tonkatsu sauce, rice"],
["Udon Noodles","Lunch",0,20,1,"Japanese","Udon noodles, dashi broth, green onion, tempura flakes, soy sauce"],
["Miso Soup","Lunch",1,10,1,"Japanese","Miso paste, tofu, seaweed, green onion, kombu stock"],
["Tempura","Dinner",0,30,3,"Japanese","Shrimp, sweet potato, courgette, tempura batter, dipping sauce"],
["Onigiri","Snack",1,15,1,"Japanese","Sushi rice, nori seaweed, pickled plum, sesame seeds, salt"],
["Shepherd's Pie","Dinner",0,60,2,"British","Ground lamb, potatoes, carrots, peas, onion, gravy"],
["Bangers & Mash","Dinner",0,30,1,"British","Pork sausages, potatoes, butter, milk, onion gravy"],
["Full English Breakfast","Breakfast",0,25,2,"British","Eggs, bacon, sausages, baked beans, mushrooms, toast"],
["Cornish Pasty","Lunch",0,45,1,"British","Pastry, beef, potato, swede, onion, black pepper"],
["Sticky Toffee Pudding","Snack",1,30,2,"British","Dates, flour, brown sugar, butter, cream, toffee sauce"],
["Sunday Roast","Dinner",0,90,3,"British","Roast beef, roast potatoes, Yorkshire pudding, carrots, gravy"]
];
var COLORS=["#2B580C","#AFA939","#F7B71D","#FDEF96"];
var state={meal:"any",diet:"any",time:"any",budget:"any",cuisine:"any"};
var customFoods=[];
var wheelItems=[], hiddenItems=[], rotation=0, spinning=false, soundOn=true, spinCount=0, volume=0.7, spinSpeed="normal", hideWinner=false, resultsHistory=[], idleTimer=null;

function $(id){return document.getElementById(id)}
function dishes(){
  var base=RAW.map(function(r){return{name:r[0],meal:r[1],veg:r[2]===1,time:r[3],budget:r[4],cuisine:r[5],ing:r[6],custom:false}});
  customFoods.forEach(function(n){base.push({name:n,meal:"Any",veg:null,time:null,budget:null,cuisine:"Your Own",ing:"Your own recipe — your ingredients, your style.",custom:true})});
  return base;
}
function pool(){
  return dishes().filter(function(d){
    if(state.meal!=="any"&&!d.custom&&d.meal!==state.meal)return false;
    if(state.diet==="veg"&&d.veg===false)return false;
    if(state.diet==="nonveg"&&d.veg===true)return false;
    if(state.time!=="any"&&d.time!==null){
      if(state.time==="15"&&d.time>15)return false;
      if(state.time==="30"&&d.time>30)return false;
      if(state.time==="31"&&d.time<=30)return false;
    }
    if(state.budget!=="any"&&d.budget!==null&&d.budget!==parseInt(state.budget))return false;
    if(state.cuisine!=="any"&&!d.custom&&d.cuisine!==state.cuisine)return false;
    return true;
  });
}
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
// Wrap a dish name into short stacked lines (a column of words) so the
// label fits inside its wheel segment instead of spilling over the sides.
// maxChars depends on how many segments share the wheel: fewer segments
// means wider segments, so longer lines are fine.
function wrapLabel(name, maxChars){
  var words = name.split(/\s+/);
  var lines = [], cur = "";
  words.forEach(function(w){
    while(w.length > maxChars+2){
      if(cur){ lines.push(cur); cur=""; }
      lines.push(w.slice(0, maxChars));
      w = w.slice(maxChars);
    }
    if(!cur){ cur = w; }
    else if((cur+" "+w).length <= maxChars){ cur += " "+w; }
    else { lines.push(cur); cur = w; }
  });
  if(cur) lines.push(cur);
  if(lines.length > 4){ lines = lines.slice(0, 4); lines[3] = lines[3] + "…"; }
  return lines;
}
function drawWheel(items){
  var svg=$("wheel"); var cx=260,cy=260,r=252;
  if(!items.length){svg.innerHTML='<circle cx="260" cy="260" r="252" fill="#EAD9C2"/><text x="260" y="255" text-anchor="middle" font-size="22" font-weight="800" fill="#6B5D52">No dishes match</text><text x="260" y="285" text-anchor="middle" font-size="15" fill="#6B5D52">Loosen a filter and try again</text>';return}
  var n=items.length, seg=360/n, html="";
  for(var i=0;i<n;i++){
    var a0=(i*seg-90)*Math.PI/180, a1=((i+1)*seg-90)*Math.PI/180;
    var x0=cx+r*Math.cos(a0),y0=cy+r*Math.sin(a0),x1=cx+r*Math.cos(a1),y1=cy+r*Math.sin(a1);
    html+='<path d="M'+cx+','+cy+' L'+x0.toFixed(1)+','+y0.toFixed(1)+' A'+r+','+r+' 0 0 1 '+x1.toFixed(1)+','+y1.toFixed(1)+' Z" fill="'+COLORS[i%COLORS.length]+'" stroke="#FFF8EE" stroke-width="3"/>';
    var mid=(i*seg+seg/2-90), rad=mid*Math.PI/180, lx=cx+220*Math.cos(rad), ly=cy+220*Math.sin(rad);
    // Picker Wheel style: one line, reads rim -> inward; SAME size in every segment (long names shorten with …)
    var fontSize = n<=3 ? 20 : n<=5 ? 19 : 18;
    var maxChars = Math.floor(160/(0.6*fontSize))-1;
    var labelName=items[i].name;
    if(labelName.length>maxChars)labelName=labelName.slice(0,maxChars)+"…";
    var labelFill=(i%4===0)?"#fff":"#202020";
    var labelHtml = '<text x="'+lx.toFixed(1)+'" y="'+ly.toFixed(1)+'" transform="rotate('+(mid+180)+' '+lx.toFixed(1)+' '+ly.toFixed(1)+')" text-anchor="start" dominant-baseline="middle" font-size="'+fontSize+'" font-weight="800" fill="'+labelFill+'">'+labelName.replace(/&/g,"&amp;")+'</text>';
    html += labelHtml;
  }
  html+='<circle cx="260" cy="260" r="252" fill="none" stroke="#211812" stroke-opacity=".12" stroke-width="2"/>';
  svg.innerHTML=html;
}
function renderInputs(){
  var list=$("inputsList"); list.innerHTML="";
  wheelItems.forEach(function(d,i){
    var li=document.createElement("li"); li.className="inputs-row";
    li.innerHTML='<span class="dot" style="background:'+COLORS[i%COLORS.length]+'"></span><span class="name" title="'+d.name.replace(/"/g,"")+'">'+d.name+'</span><span class="meal">'+d.meal+'</span>';
    var hide=document.createElement("button"); hide.className="icon-btn"; hide.type="button"; hide.textContent="Hide"; hide.title="Hide from wheel"; hide.setAttribute("aria-label","Hide "+d.name);
    hide.addEventListener("click",function(){hiddenItems.push(d);wheelItems.splice(i,1);drawWheel(wheelItems);renderInputs();updateCount()});
    var del=document.createElement("button"); del.className="icon-btn remove-btn"; del.type="button"; del.textContent="×"; del.title="Remove from this wheel"; del.setAttribute("aria-label","Remove "+d.name);
    del.addEventListener("click",function(){wheelItems.splice(i,1);drawWheel(wheelItems);renderInputs();updateCount()});
    li.appendChild(hide); li.appendChild(del); list.appendChild(li);
  });
  hiddenItems.forEach(function(d){
    var li=document.createElement("li"); li.className="inputs-row hidden-row";
    li.innerHTML='<span class="dot" style="background:#B9C8AC"></span><span class="name">'+d.name+' (hidden)</span><span class="meal">'+d.meal+'</span>';
    var show=document.createElement("button"); show.className="icon-btn"; show.type="button"; show.textContent="Show"; show.title="Show on wheel"; show.setAttribute("aria-label","Show "+d.name);
    show.addEventListener("click",function(){hiddenItems.splice(hiddenItems.indexOf(d),1);wheelItems.push(d);drawWheel(wheelItems);renderInputs();updateCount()});
    var blank=document.createElement("span");
    li.appendChild(show); li.appendChild(blank); list.appendChild(li);
  });
  $("inputsCount").textContent=wheelItems.length+" on wheel"+(hiddenItems.length?" · "+hiddenItems.length+" hidden":"");
}
function updateCount(){
  var p=pool().length;
  $("countLine").textContent=p+" dishes match your filters · "+wheelItems.length+" are on the wheel right now"+(hiddenItems.length?" · "+hiddenItems.length+" hidden":"");
}
var preloadedPhotos={};
function preloadPhotos(items){
  items.forEach(function(d){
    if(d.custom||!DISH_PHOTOS[d.name]||preloadedPhotos[d.name])return;
    preloadedPhotos[d.name]=true;
    var img=new Image(); img.src=DISH_PHOTOS[d.name];
  });
}
function buildWheel(){
  var p=shuffle(pool().slice());
  wheelItems=p.slice(0,Math.min(10,p.length)); hiddenItems=[];
  preloadPhotos(wheelItems);
  drawWheel(wheelItems); renderInputs(); updateCount();
}
function buildWheelFrom(items,countText){
  wheelItems=items.slice(); hiddenItems=[];
  preloadPhotos(wheelItems);
  drawWheel(wheelItems); renderInputs();
  if(countText)$("countLine").textContent=countText;
  else $("countLine").textContent=wheelItems.length+" dishes on the wheel";
}
// Real sounds (Freesound, CC0 1.0 Public Domain — free for any use, no attribution
// required; see sounds/README): a short woody tick for the spin and a win jingle
// jingle for the result. The tick still fires once per
// segment the pointer passes (trackTicks), so it naturally slows as the wheel slows
// and stops when the wheel stops; the win jingle plays only after the wheel has
// fully stopped (see spin()).
var spinAudio=new Audio("sounds/spin.mp3"); spinAudio.preload="auto";
var winAudio=new Audio("sounds/win.mp3"); winAudio.preload="auto";
function tickSound(){
  if(!soundOn)return;
  try{ spinAudio.volume=volume; spinAudio.currentTime=0; var p=spinAudio.play(); if(p&&p.catch)p.catch(function(){}); }catch(e){}
}
function winSound(){
  if(!soundOn)return;
  try{ winAudio.volume=volume; winAudio.currentTime=0; var p=winAudio.play(); if(p&&p.catch)p.catch(function(){}); }catch(e){}
}
function confetti(){
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  var c=$("confetti");c.innerHTML="";
  for(var i=0;i<36;i++){var el=document.createElement("i");el.style.left=Math.random()*100+"%";el.style.background=COLORS[i%COLORS.length];el.style.animationDelay=(Math.random()*.3)+"s";el.style.transform="rotate("+(Math.random()*360)+"deg)";c.appendChild(el)}
  setTimeout(function(){c.innerHTML=""},2200);
}
function copyTextFor(d){ return "What to eat? "+d.name+" ("+d.cuisine+") — Ingredients: "+d.ing; }
function wireCopy(btn, d){
  if(!btn) return;
  btn.addEventListener("click", function(){
    if(navigator.clipboard) navigator.clipboard.writeText(copyTextFor(d));
    btn.textContent = "✓ Copied!";
  });
}
function openResultModal(){
  var m=$("resultModal"); m.hidden=false;
  if(document.body) document.body.style.overflow="hidden";
  var c=$("modalClose"); if(c && c.focus) c.focus();
}
function closeResultModal(){
  var m=$("resultModal"); if(m) m.hidden=true;
  if(document.body) document.body.style.overflow="";
}
var DISH_PHOTOS={
"Pancakes with Berries":"images/pancakes-with-berries.jpg",
"Scrambled Eggs & Toast":"images/scrambled-eggs-and-toast.jpg",
"Avocado Toast":"images/avocado-toast.jpg",
"French Toast":"images/french-toast.jpg",
"Oatmeal Bowl":"images/oatmeal-bowl.jpg",
"Egg & Cheese Sandwich":"images/egg-and-cheese-sandwich.jpg",
"Smoothie Bowl":"images/smoothie-bowl.jpg",
"Shakshuka":"images/shakshuka.jpg",
"Waffles":"images/waffles.jpg",
"Breakfast Burrito":"images/breakfast-burrito.jpg",
"Fruit & Yogurt Parfait":"images/fruit-and-yogurt-parfait.jpg",
"Chicken Burger":"images/chicken-burger.jpg",
"Veg Fried Rice":"images/veg-fried-rice.jpg",
"Caesar Salad":"images/caesar-salad.jpg",
"Club Sandwich":"images/club-sandwich.jpg",
"Pasta Alfredo":"images/pasta-alfredo.jpg",
"Falafel Wrap":"images/falafel-wrap.jpg",
"Grilled Fish & Rice":"images/grilled-fish-and-rice.jpg",
"Chicken Chow Mein":"images/chicken-chow-mein.jpg",
"Quinoa Buddha Bowl":"images/quinoa-buddha-bowl.jpg",
"Beef Burger":"images/beef-burger.jpg",
"Tuna Salad Sandwich":"images/tuna-salad-sandwich.jpg",
"Margherita Pizza":"images/margherita-pizza.jpg",
"Pepperoni Pizza":"images/pepperoni-pizza.jpg",
"Spaghetti Bolognese":"images/spaghetti-bolognese.jpg",
"Veg Hakka Noodles":"images/veg-hakka-noodles.jpg",
"Salmon & Veggies":"images/salmon-and-veggies.jpg",
"Tacos al Pastor":"images/tacos-al-pastor.jpg",
"Chicken Manchurian & Rice":"images/chicken-manchurian-and-rice.jpg",
"Lasagna":"images/lasagna.jpg",
"Chicken Fajitas":"images/chicken-fajitas.jpg",
"Ramen Bowl":"images/ramen-bowl.jpg",
"Mushroom Risotto":"images/mushroom-risotto.jpg",
"Grilled Chicken Steak":"images/grilled-chicken-steak.jpg",
"Veg Burrito Bowl":"images/veg-burrito-bowl.jpg",
"Fish & Chips":"images/fish-and-chips.jpg",
"Penne Arrabbiata":"images/penne-arrabbiata.jpg",
"Sushi Platter":"images/sushi-platter.jpg",
"Stuffed Bell Peppers":"images/stuffed-bell-peppers.jpg",
"Chicken Wings":"images/chicken-wings.jpg",
"French Fries":"images/french-fries.jpg",
"Nachos & Cheese":"images/nachos-and-cheese.jpg",
"Spring Rolls":"images/spring-rolls.jpg",
"Chicken Nuggets":"images/chicken-nuggets.jpg",
"Hummus & Pita":"images/hummus-and-pita.jpg",
"Loaded Fries":"images/loaded-fries.jpg",
"Cheese Omelette":"images/cheese-omelette.jpg",
"Banana Pancakes":"images/banana-pancakes.jpg",
"Muesli & Milk":"images/muesli-and-milk.jpg",
"Spinach & Egg Muffins":"images/spinach-and-egg-muffins.jpg",
"Peanut Butter Toast":"images/peanut-butter-toast.jpg",
"Chicken Sandwich":"images/chicken-sandwich.jpg",
"Egg Fried Rice":"images/egg-fried-rice.jpg",
"Chicken Shawarma":"images/chicken-shawarma.jpg",
"Fish Burger":"images/fish-burger.jpg",
"Chicken Soup & Bread":"images/chicken-soup-and-bread.jpg",
"Shrimp Fried Rice":"images/prawn-fried-rice.jpg",
"Cheese Pizza Slice":"images/cheese-pizza-slice.jpg",
"Greek Salad":"images/greek-salad.jpg",
"Tomato Soup & Grilled Cheese":"images/tomato-soup-and-grilled-cheese.jpg",
"Mac & Cheese":"images/mac-and-cheese.jpg",
"Chicken Alfredo Pasta":"images/chicken-alfredo-pasta.jpg",
"Veg Stir-Fry & Noodles":"images/veg-stir-fry-and-noodles.jpg",
"Baked Potato & Beans":"images/baked-potato-and-beans.jpg",
"Chicken Roast Dinner":"images/chicken-roast-dinner.jpg",
"Shrimp Pasta":"images/shrimp-pasta.jpg",
"Quesadillas":"images/quesadillas.jpg",
"Vegetable Soup":"images/vegetable-soup.jpg",
"Lamb Chops & Mash":"images/lamb-chops-and-mash.jpg",
"Garlic Bread":"images/garlic-bread.jpg",
"Cheese Balls":"images/cheese-balls.jpg",
"Roasted Chickpeas":"images/roasted-chickpeas.jpg",
"Banana Bread Slice":"images/banana-bread-slice.jpg",
"Popcorn Bowl":"images/popcorn-bowl.jpg",
"Biscuits & Gravy":"images/biscuits-and-gravy.jpg",
"Bagel & Cream Cheese":"images/bagel-and-cream-cheese.jpg",
"Denver Omelette":"images/denver-omelette.jpg",
"Sausage & Egg Muffin":"images/sausage-and-egg-muffin.jpg",
"Breakfast Hash":"images/breakfast-hash.jpg",
"Cornbread Muffins":"images/cornbread-muffins.jpg",
"Philly Cheesesteak":"images/philly-cheesesteak.jpg",
"BLT Sandwich":"images/blt-sandwich.jpg",
"Reuben Sandwich":"images/reuben-sandwich.jpg",
"Buffalo Chicken Wrap":"images/buffalo-chicken-wrap.jpg",
"Cobb Salad":"images/cobb-salad.jpg",
"New England Clam Chowder":"images/new-england-clam-chowder.jpg",
"Lobster Roll":"images/lobster-roll.jpg",
"BBQ Ribs & Coleslaw":"images/bbq-ribs-and-coleslaw.jpg",
"Fried Chicken & Waffles":"images/fried-chicken-and-waffles.jpg",
"Chicken Pot Pie":"images/chicken-pot-pie.jpg",
"Meatloaf & Mashed Potatoes":"images/meatloaf-and-mashed-potatoes.jpg",
"Shrimp & Grits":"images/shrimp-and-grits.jpg",
"Jambalaya":"images/jambalaya.jpg",
"New York-Style Pizza":"images/new-york-style-pizza.jpg",
"Chili con Carne":"images/chili-con-carne.jpg",
"Chicago Deep-Dish Pizza":"images/chicago-deep-dish-pizza.jpg",
"Corn Dogs":"images/corn-dogs.jpg",
"Onion Rings":"images/onion-rings.jpg",
"Mozzarella Sticks":"images/mozzarella-sticks.jpg",
"Potato Skins":"images/potato-skins.jpg",
"Kimchi Fried Rice":"images/kimchi-fried-rice.jpg",
"Bibimbap":"images/bibimbap.jpg",
"Bulgogi":"images/bulgogi.jpg",
"Korean BBQ":"images/korean-bbq.jpg",
"Tteokbokki":"images/tteokbokki.jpg",
"Japchae":"images/japchae.jpg",
"Korean Fried Chicken":"images/korean-fried-chicken.jpg",
"Sundubu Jjigae":"images/sundubu-jjigae.jpg",
"Chicken Enchiladas":"images/chicken-enchiladas.jpg",
"Beef Burrito":"images/beef-burrito.jpg",
"Chicken Tacos":"images/chicken-tacos.jpg",
"Guacamole & Chips":"images/guacamole-and-chips.jpg",
"Chilaquiles":"images/chilaquiles.jpg",
"Elote":"images/elote.jpg",
"Kung Pao Chicken":"images/kung-pao-chicken.jpg",
"Sweet & Sour Chicken":"images/sweet-and-sour-chicken.jpg",
"Beef Chow Mein":"images/beef-chow-mein.jpg",
"Dumplings":"images/dumplings.jpg",
"Hot & Sour Soup":"images/hot-and-sour-soup.jpg",
"Char Siu Pork":"images/char-siu-pork.jpg",
"Chicken Teriyaki":"images/chicken-teriyaki.jpg",
"Tonkatsu":"images/tonkatsu.jpg",
"Udon Noodles":"images/udon-noodles.jpg",
"Miso Soup":"images/miso-soup.jpg",
"Tempura":"images/tempura.jpg",
"Onigiri":"images/onigiri.jpg",
"Shepherd's Pie":"images/shepherds-pie.jpg",
"Bangers & Mash":"images/bangers-and-mash.jpg",
"Full English Breakfast":"images/full-english-breakfast.jpg",
"Cornish Pasty":"images/cornish-pasty.jpg",
"Sticky Toffee Pudding":"images/sticky-toffee-pudding.jpg",
"Sunday Roast":"images/sunday-roast.jpg"
};
var RECIPE_PAGES={"Margherita Pizza":"margherita-pizza-recipe.html","Scrambled Eggs & Toast":"scrambled-eggs-recipe.html","Avocado Toast":"avocado-toast-recipe.html"};
function showResult(d){
  var box=$("resultBox"); box.classList.add("filled");
  var dietTag=d.veg===true?'<span class="tag veg"><span class="dot dot-veg"></span>Vegetarian</span>':(d.veg===false?'<span class="tag nonveg"><span class="dot dot-nonveg"></span>Non-vegetarian</span>':'<span class="tag">Your Own</span>');
  var meta=d.custom?'<span class="tag">Your added food</span>':'<span class="tag">'+d.time+' min</span><span class="tag">'+"$".repeat(d.budget)+' budget</span><span class="tag">'+d.meal+'</span>';
  var photoSrc=d.custom?"images/placeholder.jpg":DISH_PHOTOS[d.name];
  var photo=photoSrc?'<img class="dish-photo" width="360" height="360" src="'+photoSrc+'" alt="Photo of '+d.name+', the what to eat pick from the wheel" loading="eager">':'';
  var body='<div class="kicker">The wheel has decided</div>'+photo+'<div class="result-title">'+d.name+'</div>'
    +'<div class="tags">'+dietTag+'<span class="tag">'+d.cuisine+'</span>'+meta+'</div>'
    +'<div class="ingredients"><div class="result-title-sm">You need these ingredients:</div><p>'+d.ing+'</p></div>';
  var recipeLink=RECIPE_PAGES[d.name]?'<a class="btn btn-ghost" href="'+RECIPE_PAGES[d.name]+'">See the recipe</a>':'';
  box.innerHTML = body
    +'<div class="result-actions"><button class="btn btn-spin" onclick="spin()">Spin Again</button>'+recipeLink
    +'<button class="btn btn-ghost" id="copyBtn">Copy Result</button></div>';
  wireCopy($("copyBtn"), d);
  // same result in a popup
  $("modalBody").innerHTML = body
    +'<div class="result-actions"><button class="btn btn-spin" id="spinAgainModal">Spin Again</button>'+recipeLink
    +'<button class="btn btn-ghost" id="copyBtnModal">Copy Result</button>'
    +'<button class="btn btn-ghost" id="modalCloseBtn">Close</button></div>';
  wireCopy($("copyBtnModal"), d);
  $("spinAgainModal").addEventListener("click", function(){ closeResultModal(); spin(); });
  $("modalCloseBtn").addEventListener("click", closeResultModal);
  openResultModal();
  confetti();
  resultsHistory.push({name:d.name,when:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})});
  renderResults();
}
function spin(){
  if(spinning||!wheelItems.length)return;
  spinning=true;$("spinBtn").disabled=true;
  stopIdle();
  spinCount++; $("spinCountLabel").textContent="Spins: "+spinCount;
  var n=wheelItems.length, seg=360/n;
  var winIdx=Math.floor(Math.random()*n);
  var centre=winIdx*seg+seg/2;
  var targetMod=(360-(centre%360))%360;
  var currentMod=((rotation%360)+360)%360;
  var delta=((targetMod-currentMod)+360)%360;
  var speedCfg={slow:{turns:8,ms:7000},normal:{turns:6,ms:5300},fast:{turns:4,ms:3500}}[spinSpeed]||{turns:6,ms:5300};
  rotation+=360*speedCfg.turns+delta;
  var wheel=$("wheel"); wheel.style.transition="transform "+(speedCfg.ms/1000)+"s cubic-bezier(.12,.8,.08,1)"; wheel.style.transform="rotate("+rotation+"deg)";
  // tick once per segment the pointer passes, tracked from the wheel's REAL angle:
  // fast while the wheel is fast, slowing as it slows, silent once it stops
  var prevAngle=currentMod, accDeg=0;
  function trackTicks(){
    if(!spinning)return;
    var ang=currentMod, m=window.getComputedStyle(wheel).transform;
    if(m && m!=="none"){
      var p=m.slice(7,-1).split(",");
      ang=(Math.atan2(parseFloat(p[1]),parseFloat(p[0]))*180/Math.PI+360)%360;
    }
    var dd=ang-prevAngle; if(dd>180)dd-=360; if(dd<-180)dd+=360;
    prevAngle=ang; accDeg+=dd;
    if(accDeg>=seg){ tickSound(); accDeg=accDeg%seg; }
    requestAnimationFrame(trackTicks);
  }
  requestAnimationFrame(trackTicks);
  setTimeout(function(){
    spinning=false;$("spinBtn").disabled=false;
    var winner=wheelItems[winIdx];
    showResult(winner);
    winSound();
    if(hideWinner){var hi=wheelItems.indexOf(winner);if(hi>-1){hiddenItems.push(winner);wheelItems.splice(hi,1);drawWheel(wheelItems);renderInputs();updateCount();}}
    startIdle();
  },speedCfg.ms);
}
$("spinBtn").addEventListener("click",spin);
// the white circle in the middle of the wheel spins it too
$("wheelCenter").addEventListener("click",function(){ spin(); });
$("wheelCenter").addEventListener("keydown",function(e){
  if(e.key==="Enter"||e.key===" "){ e.preventDefault(); spin(); }
});
// result popup: close via X, backdrop click, or Escape
$("modalClose").addEventListener("click",closeResultModal);
$("resultModal").addEventListener("click",function(e){ if(e.target===$("resultModal")) closeResultModal(); });
document.addEventListener("keydown",function(e){ if(e.key==="Escape") closeResultModal(); });
$("shuffleBtn").addEventListener("click",function(){if(!spinning)buildWheel()});
$("topNewBtn").addEventListener("click",function(){if(!spinning){buildWheel();document.getElementById("tool").scrollIntoView({behavior:"smooth"})}});
$("soundBtn").addEventListener("click",function(){soundOn=!soundOn;this.textContent=soundOn?"Sound On":"Sound Off"});
$("shareBtn").addEventListener("click",function(){
  var txt="What to Eat Wheel — spin and decide what to eat today! "+location.href;
  if(navigator.clipboard)navigator.clipboard.writeText(txt);
  var b=this; b.textContent="✓ Link Copied"; setTimeout(function(){b.textContent="↗ Share"},2000);
});

// Picker Wheel style options: volume, speed, spin count, hide-winner, fullscreen, shuffle/sort/remove-all, results history, idle rotation
function renderResults(){
  var card=$("resultsCard"), list=$("resultsList");
  card.hidden=!resultsHistory.length;
  list.innerHTML="";
  resultsHistory.forEach(function(r){
    var li=document.createElement("li");
    var nm=document.createElement("span"); nm.textContent=r.name;
    var wn=document.createElement("span"); wn.className="when"; wn.textContent=r.when;
    li.appendChild(nm); li.appendChild(wn); list.appendChild(li);
  });
}
$("clearResultsBtn").addEventListener("click",function(){resultsHistory=[];renderResults();});
$("volumeRange").addEventListener("input",function(){volume=this.value/100;});
$("speedSelect").addEventListener("change",function(){spinSpeed=this.value;});
$("hideWinnerChk").addEventListener("change",function(){hideWinner=this.checked;});
$("fullscreenBtn").addEventListener("click",function(){
  var w=$("wheelWrap");
  if(document.fullscreenElement){document.exitFullscreen();}
  else if(w.requestFullscreen){w.requestFullscreen();}
});
document.addEventListener("fullscreenchange",function(){
  $("fullscreenBtn").textContent=document.fullscreenElement?"Exit Fullscreen":"Fullscreen";
});
$("shuffleInputsBtn").addEventListener("click",function(){if(spinning)return;wheelItems=shuffle(wheelItems.slice());drawWheel(wheelItems);renderInputs();});
$("sortAZBtn").addEventListener("click",function(){if(spinning)return;wheelItems.sort(function(a,b){return a.name.localeCompare(b.name)});drawWheel(wheelItems);renderInputs();});
$("removeAllBtn").addEventListener("click",function(){
  if(spinning)return;
  if(!wheelItems.length&&!hiddenItems.length)return;
  if(!confirm("Remove all dishes from the wheel?"))return;
  wheelItems=[];hiddenItems=[];drawWheel(wheelItems);renderInputs();updateCount();
});
function startIdle(){
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  stopIdle();
  idleTimer=setInterval(function(){
    if(spinning)return;
    rotation+=0.25;
    var w=$("wheel"); w.style.transition="transform .25s linear"; w.style.transform="rotate("+rotation+"deg)";
  },250);
}
function stopIdle(){ if(idleTimer){clearInterval(idleTimer);idleTimer=null;} }

// Filters
document.querySelectorAll(".chips").forEach(function(group){
  group.addEventListener("click",function(e){
    var btn=e.target.closest(".chip"); if(!btn)return;
    group.querySelectorAll(".chip").forEach(function(c){c.classList.remove("active")});
    btn.classList.add("active");
    state[group.dataset.filter]=btn.dataset.val;
    document.querySelectorAll(".preset").forEach(function(p){p.classList.remove("active")});
    if(!spinning)buildWheel();
  });
});
function setFilter(name,val){
  state[name]=val;
  document.querySelectorAll('.chips[data-filter="'+name+'"] .chip').forEach(function(c){c.classList.toggle("active",c.dataset.val===String(val))});
}
var PRESETS={
  any:{meal:"any",diet:"any",time:"any",budget:"any"},
  dinner:{meal:"Dinner",diet:"any",time:"any",budget:"any"},
  breakfast15:{meal:"Breakfast",diet:"any",time:"15",budget:"any"},
  healthy:{meal:"Lunch",diet:"veg",time:"30",budget:"any"},
  american:{meal:"any",diet:"any",time:"any",budget:"any"},
  fastfood:{meal:"any",diet:"any",time:"30",budget:"any"},
  budget:{meal:"any",diet:"any",time:"any",budget:"1"},
  lunch:{meal:"Lunch",diet:"any",time:"any",budget:"any"},
  korean:{meal:"any",diet:"any",time:"any",budget:"any",cuisine:"Korean"}
};
function applyPreset(key){
  var pr=PRESETS[key]; if(!pr)return;
  document.querySelectorAll(".preset").forEach(function(p){p.classList.toggle("active",p.dataset.preset===key)});
  if(key==="american"){
    setFilter("meal","any");setFilter("diet","any");setFilter("time","any");setFilter("budget","any");setFilter("cuisine","American");
    var am=shuffle(dishes().filter(function(d){return d.cuisine==="American"}));
    buildWheelFrom(am.slice(0,10),am.length+" American classics · 10 are on the wheel");
    return;
  }
  if(key==="fastfood"){
    setFilter("meal","any");setFilter("diet","any");setFilter("time","30");setFilter("budget","any");setFilter("cuisine","any");
    var ff=shuffle(dishes().filter(function(d){return /Burger|Pizza|Fries|Nuggets|Wings|Nachos|Tacos/.test(d.name)&&d.time<=30}));
    buildWheelFrom(ff.slice(0,10),ff.length+" fast-food favorites · "+Math.min(10,ff.length)+" on the wheel");
    return;
  }
  setFilter("meal",pr.meal);setFilter("diet",pr.diet);setFilter("time",pr.time);setFilter("budget",pr.budget);setFilter("cuisine",pr.cuisine||"any");
  if(!spinning)buildWheel();
}
$("presets").addEventListener("click",function(e){
  var btn=e.target.closest(".preset"); if(!btn)return;
  applyPreset(btn.dataset.preset);
});
document.querySelectorAll("[data-preset-link]").forEach(function(el){
  el.addEventListener("click",function(e){
    e.preventDefault();
    applyPreset(el.dataset.presetLink);
    document.getElementById("tool").scrollIntoView({behavior:"smooth"});
  });
});
// Main / Text mode tabs
$("mainModeTab").addEventListener("click",function(){
  $("mainModeTab").classList.add("active");$("textModeTab").classList.remove("active");
  $("mainModeBox").hidden=false;$("textModeBox").hidden=true;
});
$("textModeTab").addEventListener("click",function(){
  $("textModeTab").classList.add("active");$("mainModeTab").classList.remove("active");
  $("mainModeBox").hidden=true;$("textModeBox").hidden=false;
  $("textInput").value=wheelItems.map(function(d){return d.name}).join("\n");
});
$("applyTextBtn").addEventListener("click",function(){
  var lines=$("textInput").value.split("\n").map(function(s){return s.trim()}).filter(Boolean);
  if(!lines.length)return;
  var items=lines.map(function(n){return{name:n,meal:"Any",veg:null,time:null,budget:null,cuisine:"Your Own",ing:"Your own recipe — your ingredients, your style.",custom:true}});
  buildWheelFrom(items.slice(0,20),items.length+" dishes from your list · "+Math.min(20,items.length)+" on the wheel");
});
// Custom foods
function renderCustom(){
  var list=$("customList"); list.innerHTML="";
  customFoods.forEach(function(name,idx){
    var s=document.createElement("span");s.className="custom-item";s.textContent=name;
    var b=document.createElement("button");b.textContent="×";b.setAttribute("aria-label","Remove "+name);
    b.addEventListener("click",function(){customFoods.splice(idx,1);renderCustom();if(!spinning)buildWheel()});
    s.appendChild(b);list.appendChild(s);
  });
}
function addCustom(){
  var inp=$("customInput"), v=inp.value.trim(); if(!v)return;
  customFoods.push(v); inp.value=""; renderCustom(); if(!spinning)buildWheel();
}
$("addCustomBtn").addEventListener("click",addCustom);
$("customInput").addEventListener("keydown",function(e){if(e.key==="Enter")addCustom()});

// Dish grid
var gridShown=24;
function renderGrid(q){
  q=(q||"").toLowerCase();
  var all=RAW.filter(function(r){return r[0].toLowerCase().indexOf(q)>-1||r[5].toLowerCase().indexOf(q)>-1});
  var grid=$("dishGrid"); grid.innerHTML="";
  all.slice(0,gridShown).forEach(function(r){
    var page=RECIPE_PAGES[r[0]];
    var b=document.createElement(page?"a":"button");
    b.className="dish"+(page?" dish-has-recipe":"");
    if(page){b.href=page;b.setAttribute("aria-label",r[0]+" recipe page");}
    else{b.type="button";}
    b.innerHTML="<strong>"+r[0]+(page?" <span class='recipe-badge'>Recipe</span>":"")+"</strong><span>"+(r[2]===1?"<span class='dot dot-veg'></span>Vegetarian":"<span class='dot dot-nonveg'></span>Non-vegetarian")+" · "+r[1]+" · "+r[3]+" min · "+r[5]+"</span>";
    if(!page){
      b.addEventListener("click",function(){showResult({name:r[0],meal:r[1],veg:r[2]===1,time:r[3],budget:r[4],cuisine:r[5],ing:r[6],custom:false});window.scrollTo({top:$("tool").offsetTop-10,behavior:"smooth"})});
    }
    grid.appendChild(b);
  });
  $("dishCount").textContent="Showing "+Math.min(gridShown,all.length)+" of "+all.length+" matching dishes · "+RAW.length+" total on the wheel";
}
$("dishSearch").addEventListener("input",function(e){gridShown=24;renderGrid(e.target.value)});
$("dishShowMore").addEventListener("click",function(){gridShown+=24;renderGrid($("dishSearch").value)});

// side arrows for the one-line scroll rows (presets + filters)
function wireScrollRow(scrollerId, prevId, nextId){
  var el=$(scrollerId), prev=$(prevId), next=$(nextId);
  if(!el||!prev||!next) return;
  function update(){
    var overflow = el.scrollWidth > el.clientWidth + 1;
    prev.style.visibility = overflow ? "visible" : "hidden";
    next.style.visibility = overflow ? "visible" : "hidden";
    prev.disabled = el.scrollLeft <= 0;
    next.disabled = el.scrollLeft + el.clientWidth >= el.scrollWidth - 1;
  }
  function go(dir){ el.scrollBy({left: dir * Math.max(200, el.clientWidth * 0.7), behavior: "smooth"}); }
  prev.addEventListener("click", function(){ go(-1); });
  next.addEventListener("click", function(){ go(1); });
  el.addEventListener("scroll", update);
  if(window.addEventListener) window.addEventListener("resize", update);
  update();
}
wireScrollRow("presets", "presetsPrev", "presetsNext");
wireScrollRow("filtersBar", "filtersPrev", "filtersNext");

buildWheel();
renderGrid("");
startIdle();
// Preset from URL (?preset=...) — footer links on every page use this
(function(){try{var q=new URLSearchParams(window.location.search).get("preset");if(q&&PRESETS[q]){applyPreset(q);}}catch(e){}})();

/* ---------- 4-step meal wizard (below the wheel) ---------- */
var wizDishes=RAW.map(function(r){return{name:r[0],meal:r[1],veg:r[2]===1,time:r[3],budget:r[4],cuisine:r[5],ing:r[6]}});
var wizAnswers={meal:null,diet:null,budget:null};
var wizCurrentStep=1, wizLastDish=null, wizPool=[], wizPoolLevel=0;
var WIZ_DIET_LABEL={veg:"Vegetarian",nonveg:"Non-vegetarian",any:"Anything Goes"};
var WIZ_BUDGET_LABEL={1:"Budget-Friendly",2:"Mid-Range",3:"Treat Yourself"};
var WIZ_BUDGET_RANGE={1:"Under $10",2:"$10 – $25",3:"$25+"};
var WIZ_STEP_NAMES={1:"Meal time",2:"Dietary preference",3:"Budget",4:"Your dish"};
function wizDietMatches(d,choice){
  if(choice==="any")return true;
  if(choice==="veg")return d.veg===true;
  return d.veg===false;
}
function wizComputePool(){
  var exact=wizDishes.filter(function(d){return d.meal===wizAnswers.meal&&d.budget===parseInt(wizAnswers.budget,10)&&wizDietMatches(d,wizAnswers.diet)});
  if(exact.length)return{list:exact,level:0};
  var relaxed=wizDishes.filter(function(d){return d.meal===wizAnswers.meal&&wizDietMatches(d,wizAnswers.diet)});
  if(relaxed.length)return{list:relaxed,level:1};
  var mealOnly=wizDishes.filter(function(d){return d.meal===wizAnswers.meal});
  return{list:mealOnly,level:2};
}
function wizPickDish(){
  if(!wizPool.length)return null;
  var cands=wizPool;
  if(wizPool.length>1&&wizLastDish)cands=wizPool.filter(function(d){return d.name!==wizLastDish.name});
  return cands[Math.floor(Math.random()*cands.length)];
}
function wizWhyText(d){
  var dietPart=wizAnswers.diet==="any"?"you said anything goes, and this is one of the best-loved picks in the set":wizAnswers.diet==="veg"?"it's fully vegetarian, just as you asked":"it brings the meat / seafood you asked for";
  return "You picked "+wizAnswers.meal.toLowerCase()+", so this is a "+wizAnswers.meal.toLowerCase()+" dish — and "+dietPart+". It sits in the "+WIZ_BUDGET_LABEL[d.budget]+" range ("+WIZ_BUDGET_RANGE[d.budget]+"), and it's ready in about "+d.time+" minutes.";
}
function wizRenderResult(){
  var d=wizPickDish();
  if(!d)return;
  wizLastDish=d;
  $("dishName").textContent=d.name;
  var wp=$("dishPhoto"); var wsrc=d.custom?"images/placeholder.jpg":DISH_PHOTOS[d.name]; if(wsrc){wp.src=wsrc;wp.alt="Photo of "+d.name;wp.hidden=false;}else{wp.hidden=true;wp.removeAttribute("src");}
  $("dishDesc").textContent="You need these ingredients: "+d.ing;
  $("dishCost").textContent=WIZ_BUDGET_RANGE[d.budget];
  $("dishTime").textContent=d.time+" min";
  $("dishCuisine").textContent=d.cuisine;
  $("dishWhy").textContent=wizWhyText(d);
  $("resultFor").textContent=wizAnswers.meal+" · "+WIZ_DIET_LABEL[wizAnswers.diet]+" · "+WIZ_BUDGET_LABEL[wizAnswers.budget]+" ("+WIZ_BUDGET_RANGE[wizAnswers.budget]+")";
  var note;
  if(wizPoolLevel===0)note="<b>"+wizPool.length+" dishes</b> match your exact answers — Spin Another Idea cycles through them without repeating the last one.";
  else if(wizPoolLevel===1)note="No "+wizAnswers.meal.toLowerCase()+" dish sits exactly in your "+WIZ_BUDGET_LABEL[wizAnswers.budget]+" range, so this is the closest match — <b>"+wizPool.length+" "+wizAnswers.meal.toLowerCase()+" dishes</b> fit your meal and diet at any budget.";
  else note="No "+wizAnswers.meal.toLowerCase()+" dish fits your diet and budget together, so this is the closest match — <b>"+wizPool.length+" "+wizAnswers.meal.toLowerCase()+" dishes</b> in the set.";
  $("poolNote").innerHTML=note;
}
function wizGoToStep(n,backwards){
  wizCurrentStep=n;
  for(var i=1;i<=4;i++){
    var el=$("step"+i);
    el.classList.toggle("active",i===n);
    el.classList.toggle("back-in",!!backwards&&i===n);
  }
  $("loading").classList.remove("show");
  $("progressFill").style.width=(n*25)+"%";
  $("progressBar").setAttribute("aria-valuenow",String(n));
  if(n<4)$("progressLabel").innerHTML="Step <b>"+n+"</b> of 4";
  else $("progressLabel").innerHTML="<b>Done</b> — here's your dish";
  $("progressCount").textContent=WIZ_STEP_NAMES[n];
  document.querySelectorAll("#wizard .crumb").forEach(function(c){
    var cn=parseInt(c.getAttribute("data-crumb"),10);
    c.classList.toggle("now",cn===n);
    c.classList.toggle("done",cn<n);
  });
  var hints={2:wizAnswers.meal?"Meal: "+wizAnswers.meal:"",3:(wizAnswers.meal?wizAnswers.meal+" · ":"")+WIZ_DIET_LABEL[wizAnswers.diet||"any"]};
  if($("hint2"))$("hint2").textContent=hints[2]||"";
  if($("hint3"))$("hint3").textContent=hints[3]||"";
  $("wizard").scrollIntoView({behavior:"smooth",block:"nearest"});
}
function wizShowLoadingThenResult(){
  for(var i=1;i<=4;i++)$("step"+i).classList.remove("active");
  document.querySelectorAll("#wizard .crumb").forEach(function(c){
    var cn=parseInt(c.getAttribute("data-crumb"),10);
    c.classList.toggle("now",cn===4);c.classList.toggle("done",cn<4);
  });
  $("progressFill").style.width="100%";
  $("progressBar").setAttribute("aria-valuenow","4");
  $("progressLabel").innerHTML="Step <b>4</b> of 4";
  $("progressCount").textContent="Finding your dish…";
  var res=wizComputePool();
  wizPool=res.list;wizPoolLevel=res.level;
  $("loading").classList.add("show");
  setTimeout(function(){
    $("loading").classList.remove("show");
    wizRenderResult();
    wizGoToStep(4,false);
  },650);
}
document.querySelectorAll("#wizard .option").forEach(function(btn){
  btn.addEventListener("click",function(){
    var group=btn.getAttribute("data-group");
    wizAnswers[group]=btn.getAttribute("data-val");
    document.querySelectorAll('#wizard .option[data-group="'+group+'"]').forEach(function(b){
      b.classList.toggle("selected",b===btn);
      b.setAttribute("aria-checked",b===btn?"true":"false");
    });
    setTimeout(function(){
      if(group==="meal")wizGoToStep(2,false);
      else if(group==="diet")wizGoToStep(3,false);
      else if(group==="budget")wizShowLoadingThenResult();
    },190);
  });
});
document.querySelectorAll("#wizard .options").forEach(function(groupEl){
  groupEl.addEventListener("keydown",function(e){
    if(e.key!=="ArrowDown"&&e.key!=="ArrowRight"&&e.key!=="ArrowUp"&&e.key!=="ArrowLeft")return;
    var opts=Array.prototype.slice.call(groupEl.querySelectorAll(".option"));
    var idx=opts.indexOf(document.activeElement);
    if(idx===-1)return;
    e.preventDefault();
    var next=(e.key==="ArrowDown"||e.key==="ArrowRight")?(idx+1)%opts.length:(idx-1+opts.length)%opts.length;
    opts[next].focus();
  });
});
document.querySelectorAll("#wizard [data-back]").forEach(function(btn){
  btn.addEventListener("click",function(){wizGoToStep(parseInt(btn.getAttribute("data-back"),10),true)});
});
$("spinAgainBtn").addEventListener("click",function(){
  var live=$("resultLive");
  live.style.opacity=".35";
  setTimeout(function(){wizRenderResult();live.style.opacity="1"},220);
});
$("startOverBtn").addEventListener("click",function(){
  wizAnswers={meal:null,diet:null,budget:null};
  wizLastDish=null;wizPool=[];wizPoolLevel=0;
  document.querySelectorAll("#wizard .option").forEach(function(b){b.classList.remove("selected");b.setAttribute("aria-checked","false")});
  wizGoToStep(1,true);
});

