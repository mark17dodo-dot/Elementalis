(function(root){const levels=[
['Floresta encantada', [['Fogo','wall'],['Água','bridge'],['Terra','lift'],['Vento','wall'],['Fogo','wall']]],
['Cavernas congeladas',[['Vento','wall'],['Fogo','wall'],['Terra','lift'],['Água','bridge'],['Fogo','wall'],['Água','bridge']]],
['Templo do deserto',[['Terra','lift'],['Vento','wall'],['Fogo','wall'],['Vento','wall'],['Água','bridge'],['Terra','lift']]],
['Reino vulcânico',[['Água','wall'],['Terra','lift'],['Fogo','wall'],['Água','bridge'],['Vento','wall'],['Terra','lift'],['Água','wall']]],
['Ilhas celestiais',[['Vento','bridge'],['Terra','lift'],['Vento','wall'],['Água','bridge'],['Terra','lift'],['Fogo','wall'],['Vento','bridge']]],
['Santuário elemental',[['Fogo','wall'],['Terra','lift'],['Água','bridge'],['Vento','wall'],['Terra','lift'],['Fogo','wall'],['Vento','bridge'],['Água','wall'],['Fogo','wall']]]
].map(([name,steps],n)=>{let x=150,y=370,land=[{x:0,w:150,y}],obs=[];steps.forEach(([role,type],i)=>{let w=type==='wall'?45:type==='lift'?145:role==='Água'?245:190, next=type==='lift'?y-120:y; if(next<125)next=y+120;obs.push({role,type,x,w,y,next,label:type==='lift'?'Elevador de pedra':type==='bridge'?(role==='Vento'?'Ponte de vento':'Lago congelável'):role==='Fogo'?(n===1?'Parede de gelo':'Raízes'):role==='Água'?'Chamas':'Bloco móvel'});x+=w;y=next;let span=120+(i%3)*25;land.push({x,w:span,y});x+=span});return {name,land,obs,width:x,exit:x-45,y}});if(typeof module!=='undefined')module.exports=levels;else root.levels=levels})(globalThis);
