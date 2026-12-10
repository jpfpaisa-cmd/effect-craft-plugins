// Motion EC: compact motion tools for EffectCraft.
(function (thisObj) {
    var ui = (typeof Panel !== 'undefined' && thisObj instanceof Panel) ? thisObj : new Window('palette', 'Motion EC', undefined, {resizeable:true});
    ui.orientation='column'; ui.alignChildren=['fill','top']; ui.spacing=5; ui.margins=8;
    var header=ui.add('group'); header.alignment=['fill','top'];
    header.add('statictext',undefined,'MOTION EC  v2.0');
    var about=header.add('button',undefined,'ABOUT');
    about.onClick=function(){alert('Motion EC\nCompact motion tools for EffectCraft.\nSelect layers or keyframes before using the tools.');};
    function comp(){var c=app.project.activeItem;if(!c || !(c instanceof CompItem)) throw new Error('Open a composition first.');return c;}
    function action(name,fn){try{app.beginUndoGroup(name);try{fn();}finally{app.endUndoGroup();}}catch(e){alert(name+': '+e.toString());}}
    function btn(parent,label,name,fn){var b=parent.add('button',undefined,label);b.onClick=function(){action(name,fn);};return b;}
    var easeRow=ui.add('group'); easeRow.add('statictext',undefined,'EASE');
    var influence=easeRow.add('edittext',undefined,'75'); influence.characters=4; easeRow.add('statictext',undefined,'%');
    btn(easeRow,'APPLY','Ease',function(){var n=Number(influence.text);if(!isFinite(n)||n<0.1||n>100)throw new Error('Enter an influence from 0.1 to 100.');var ps=comp().selectedProperties,count=0;for(var i=0;i<ps.length;i++){var p=ps[i];if(!p.selectedKeys||!p.setTemporalEaseAtKey)continue;var ks=p.selectedKeys;for(var j=0;j<ks.length;j++){var k=ks[j],ins=p.keyInTemporalEase(k),outs=p.keyOutTemporalEase(k),a=[],b=[];for(var x=0;x<ins.length;x++)a.push(new KeyframeEase(0,n));for(var y=0;y<outs.length;y++)b.push(new KeyframeEase(0,n));p.setTemporalEaseAtKey(k,a,b);count++;}}if(!count)throw new Error('Select one or more keyframes.');});
    var main=ui.add('group');main.orientation='row';main.alignChildren=['left','top'];
    var grid=main.add('group');grid.orientation='column';grid.spacing=2;
    function place(x,y){return function(){
        var c=comp(),ls=c.selectedLayers,changes=[];
        if(!ls.length)throw new Error('Select at least one layer.');
        for(var i=0;i<ls.length;i++){
            var l=ls[i],tr=l.property('ADBE Transform Group'),anchor=tr.property('ADBE Anchor Point'),pos=tr.property('ADBE Position');
            if(!anchor||!pos||!l.sourceRectAtTime)throw new Error('This layer does not support anchor placement.');
            if(l.threeDLayer||anchor.numKeys||anchor.expressionEnabled||pos.numKeys||pos.expressionEnabled||pos.dimensionsSeparated)throw new Error('Use 2D layers without animated or separated anchor and position.');
            var r=l.sourceRectAtTime(c.time,false),old=anchor.value,pt=[r.left+r.width*x,r.top+r.height*y];
            if(!isFinite(pt[0])||!isFinite(pt[1]))throw new Error('Could not read layer bounds.');
            var scale=tr.property('ADBE Scale').value,rot=tr.property('ADBE Rotate Z').value*Math.PI/180,dx=(pt[0]-old[0])*scale[0]/100,dy=(pt[1]-old[1])*scale[1]/100,pv=pos.value;
            changes.push({anchor:anchor,pos:pos,a:old.length>2?[pt[0],pt[1],old[2]]:pt,p:pv.length>2?[pv[0]+dx*Math.cos(rot)-dy*Math.sin(rot),pv[1]+dx*Math.sin(rot)+dy*Math.cos(rot),pv[2]]:[pv[0]+dx*Math.cos(rot)-dy*Math.sin(rot),pv[1]+dx*Math.sin(rot)+dy*Math.cos(rot)]});
        }
        for(i=0;i<changes.length;i++){changes[i].anchor.setValue(changes[i].a);changes[i].pos.setValue(changes[i].p);}
    };}
    var icons=[['↖','↑','↗'],['←','●','→'],['↙','↓','↘']];
    for(var y=0;y<3;y++){var row=grid.add('group');row.spacing=2;for(var x=0;x<3;x++){var b=btn(row,icons[y][x],'Move Anchor Point',place(x/2,y/2));b.preferredSize=[30,27];}}
    var tools=main.add('group');tools.orientation='column';tools.alignChildren=['fill','top'];tools.spacing=3;
    btn(tools,'BOUNCE','Bounce',function(){var ps=comp().selectedProperties,targets=[];for(var i=0;i<ps.length;i++)if(ps[i].canSetExpression&&ps[i].numKeys>=2){if(ps[i].expressionEnabled)throw new Error('Remove existing expressions first.');targets.push(ps[i]);}if(!targets.length)throw new Error('Select a property with at least two keyframes.');var expr='n=0; if(numKeys>0){n=nearestKey(time).index; if(key(n).time>time)n--;} if(n>0){t=time-key(n).time; v=velocityAtTime(key(n).time-thisComp.frameDuration/10); value+v*0.05*Math.sin(3*t*2*Math.PI)/Math.exp(5*t);}else{value;}';for(i=0;i<targets.length;i++)targets[i].expression=expr;});
    btn(tools,'ADD NULL','Add Null',function(){comp().layers.addNull();});
    btn(tools,'ADJUSTMENT','Add Adjustment',function(){var c=comp(),l=c.layers.addSolid([1,1,1],'Adjustment',c.width,c.height,c.pixelAspect,c.duration);l.adjustmentLayer=true;});
    var seq=ui.add('group');seq.add('statictext',undefined,'SEQUENCE');seq.add('statictext',undefined,'Step');var step=seq.add('edittext',undefined,'5');step.characters=3;seq.add('statictext',undefined,'frames');
    btn(seq,'APPLY','Sequence',function(){var c=comp(),ls=c.selectedLayers,n=Number(step.text);if(!ls.length)throw new Error('Select layers to sequence.');if(!isFinite(n)||n<0)throw new Error('Enter a non-negative frame step.');for(var i=0;i<ls.length;i++)ls[i].startTime+=i*n/c.frameRate;});
    if(ui instanceof Window){ui.center();ui.show();}else{ui.layout.layout(true);}
})(this);

