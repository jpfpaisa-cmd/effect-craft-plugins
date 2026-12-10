// Bounce EC: alternativa independiente con expresion de rebote amortiguado.
(function(thisObj){
 var ui=(typeof Panel!=='undefined' && thisObj instanceof Panel)?thisObj:new Window('palette','Bounce EC',undefined,{resizeable:true});
 ui.orientation='column';ui.alignChildren=['fill','top'];
 ui.add('statictext',undefined,'Bounce after keyframes');
 var row=ui.add('group');row.add('statictext',undefined,'Amplitude');var amp=row.add('edittext',undefined,'0.05');amp.characters=6;
 row=ui.add('group');row.add('statictext',undefined,'Frequency');var freq=row.add('edittext',undefined,'3');freq.characters=6;
 row=ui.add('group');row.add('statictext',undefined,'Decay');var decay=row.add('edittext',undefined,'5');decay.characters=6;
 var apply=ui.add('button',undefined,'Apply Bounce');
 apply.onClick=function(){try{var a=Number(amp.text),f=Number(freq.text),d=Number(decay.text);if(!isFinite(a)||!isFinite(f)||!isFinite(d)||a<0||f<=0||d<0)throw new Error('Enter valid values: amplitude and decay must be at least 0; frequency must be greater than 0.');var c=app.project.activeItem;if(!c||!(c instanceof CompItem))throw new Error('Open a composition.');var ps=c.selectedProperties, targets=[];for(var i=0;i<ps.length;i++){var p=ps[i];if(p.canSetExpression && p.numKeys>=2) targets.push(p);}if(!targets.length)throw new Error('Select a property with at least two keyframes.');for(i=0;i<targets.length;i++)if(targets[i].expressionEnabled)throw new Error('A property already has an active expression. Remove it before applying bounce.');var expr='n = 0;\nif (numKeys > 0) { n = nearestKey(time).index; if (key(n).time > time) n--; }\nif (n > 0) { t = time - key(n).time; v = velocityAtTime(key(n).time - thisComp.frameDuration/10); value + v * '+a+' * Math.sin('+f+' * t * 2 * Math.PI) / Math.exp('+d+' * t); } else { value; }';app.beginUndoGroup('Apply Bounce EC');try{for(i=0;i<targets.length;i++)targets[i].expression=expr;}finally{app.endUndoGroup();}}catch(e){alert('Bounce EC: '+e.toString());}};
 if(ui instanceof Window){ui.center();ui.show();}else{ui.layout.layout(true);}
})(this);

