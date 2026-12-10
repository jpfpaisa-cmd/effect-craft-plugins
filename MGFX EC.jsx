// MGFX EC: project organization for EffectCraft.
(function(thisObj){
 var ui=(typeof Panel!=='undefined' && thisObj instanceof Panel)?thisObj:new Window('palette','MGFX EC',undefined,{resizeable:true});
 ui.orientation='column';ui.alignChildren=['fill','top'];ui.spacing=5;ui.margins=8;
 ui.add('statictext',undefined,'MGFX EC  |  PROJECT ORGANIZER');
 ui.add('statictext',undefined,'Organizes items at the project root.');
 var names=['Comps','Vectors','Images','Photoshop','Video','Audio'];
 function folder(name){var root=app.project.rootFolder;for(var i=1;i<=app.project.numItems;i++){var it=app.project.item(i);if(it instanceof FolderItem && it.parentFolder===root && it.name===name)return it;}return app.project.items.addFolder(name);}
 function category(it){if(it instanceof CompItem)return 'Comps';if(!(it instanceof FootageItem))return '';var name=it.name.toLowerCase(),dot=name.lastIndexOf('.'),ext=dot<0?'':name.substring(dot+1);if(/^(ai|eps|svg)$/.test(ext))return 'Vectors';if(/^(png|jpg|jpeg|gif|tif|tiff|bmp|exr|webp)$/.test(ext))return 'Images';if(/^(psd|psb)$/.test(ext))return 'Photoshop';if(/^(mov|mp4|m4v|avi|mxf|webm)$/.test(ext))return 'Video';if(/^(wav|mp3|aif|aiff|aac|m4a|flac|ogg)$/.test(ext))return 'Audio';return '';}
 function organize(which){var root=app.project.rootFolder,items=[],i;for(i=1;i<=app.project.numItems;i++){var item=app.project.item(i),kind=category(item);if(item.parentFolder===root && kind && (which==='All'||kind===which))items.push({item:item,kind:kind});}if(!items.length){alert('No matching items found at the project root.');return;}var folders={};for(i=0;i<items.length;i++){var kind=items[i].kind;if(!folders[kind])folders[kind]=folder(kind);items[i].item.parentFolder=folders[kind];}alert('Organized '+items.length+' item(s).');}
 function button(parent,label,fn){var b=parent.add('button',undefined,label);b.onClick=function(){try{app.beginUndoGroup('MGFX EC: '+label);try{fn();}finally{app.endUndoGroup();}}catch(e){alert('MGFX EC: '+e.toString());}};return b;}
 button(ui,'CREATE FOLDERS',function(){for(var i=0;i<names.length;i++)folder(names[i]);});
 button(ui,'ORGANIZE ALL',function(){organize('All');});
 var r=ui.add('group');button(r,'COMPS',function(){organize('Comps');});button(r,'VECTORS',function(){organize('Vectors');});
 r=ui.add('group');button(r,'IMAGES',function(){organize('Images');});button(r,'PHOTOSHOP',function(){organize('Photoshop');});
 r=ui.add('group');button(r,'VIDEO',function(){organize('Video');});button(r,'AUDIO',function(){organize('Audio');});
 ui.add('statictext',undefined,'Existing subfolders are left unchanged.');
 if(ui instanceof Window){ui.center();ui.show();}else{ui.layout.layout(true);}
})(this);
