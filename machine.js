// Centimetres. +z is up. Unreferenced profiles, gaps, colours and display travel are schematic.
// S1 table 6 sets the plasma scale. Use the 95% shape only as an approximation to the boundary.
(function(root) {
  const R=860, a=R/2.8, k=1.74, delta=.33, zx=1.035, Z0=10;
  const X=[R-a*zx*Math.sin(Math.asin(delta)*zx),Z0-a*k*zx];
  const D={
    plasma:{R,a,kU:k,kL:k,dU:delta,dL:delta,Z0,z0:.64,zx,w:5,
      legs:[[X,[697,-575],[660,-595]],[X,[820,-581],[862,-602]]]},
    cut:[157.5,292.5],
    // S1, S7. The TF case is fitted around the vessel and inside the PF coils.
    tf:{n:16,pack:41.83,rail:42,halfWidth:69,
      line:[[342,-510],[362,-705],[460,-857],[640,-942],[874,-954],[1120,-884],
        [1338,-712],[1515,-464],[1620,-252],[1631,0],[1595,305],[1480,558],
        [1280,759],[1020,904],[805,957],[603,943],[444,851],[366,697],[342,510],[342,270],[342,0],[342,-270]]},
    // S8 slide 10. R and Z in m, winding cross-section in mm, pancakes.
    pf:[[5.8625,10.55,1005,597.12,8],[13.103,8.86,545.79,1069.3,14],
        [16.92,2.37,370.86,443.29,6],[17.248,-2.35,946.64,984.85,12],
        [15.496,-6.27,661.16,602.47,8],[7.0612,-10.62,862.31,592.24,8]],
    // S8 slide 6 names, illustrative heights. S2 slides 16–19 preload layout.
    cs:{ri:118,ro:263,h:778,coils:[['CS3U',532,778],['CS2U',264,528],['CS1',-260,260],['CS2L',-528,-264],['CS3L',-778,-532]]},
    frame:{n:16,bolts:[[-15,-13],[-15,13],[15,-13],[15,13]],r:190,shank:4},
    // S9 inboard build: 150 mm from plasma to first wall, 1.37 m for blanket + vessel.
    // The vessel line runs CCW, with vertical stretches for side ports and a flat roof.
    vv:{line:[[454,-520],[480,-658],[560,-735],[800,-768],[1000,-763],[1090,-739],
      [1090,-622],[1170,-550],[1250,-385],[1305,-142],[1305,142],[1250,385],
      [1145,560],[1010,690],[650,690],[548,645],[478,545],[454,410],[454,0]],
      wall:54, angles:[-11.21,-9,-7,-5,-4,-2,0,2,4,5,7,9,11.21]},
    blanket:{ib:[[598,-494],[570,-399],[546,-225],[R-a-15,10],[548,223],[572,381],[622,496],[688,550],[748,567]],
      ob:[[752,568],[866,560],[997,496],[1096,382],[1164,222],[1198,10],[1169,-199],[1096,-374],[1005,-467],[956,-503]],
      layers:[0,6,64,78]},
    // S4 table 3. Positions of the tiles and CAD envelopes are drawing choices.
    div:{per:3,body:[[596,-632],[662,-659],[740,-645],[826,-665],[911,-648],[934,-540],[954,-538],[951,-680],[886,-726],[730,-735],[620,-712],[579,-673],[570,-570],[592,-568]],
      inner:[[590,-562],[604,-553],[680,-607],[667,-624],[600,-585]],
      outer:[[841,-618],[916,-548],[932,-548],[925,-581],[855,-633]],
      shield:[[688,-628],[753,-599],[824,-631],[815,-647],[754,-624],[700,-644]],
      reflectors:[[[610,-607],[664,-633],[682,-629],[675,-648],[646,-647],[612,-628]],[[829,-636],[857,-640],[902,-608],[898,-631],[859,-652],[834,-650]]]},
    // id, first edge in vv.line, half aperture angle, extension length, slope (S4 lower port).
    ports:[['upper',13,4,450,0],['equator',9,5,426,0],['lower',5,5,653,10]]
  };
  D.shape=MachinePlasma.dshape(D.plasma);
  function build(THREE,paint){
    const K=MachineSolids(THREE,paint,{cut:D.cut});
    const {seq,zone,piece,add,arc,rect,merge,hoop,offset,smooth,plate,box,inst,shift,drum}=K;
    const pitch=360/D.tf.n, half=pitch/2, step=D.tf.n;
    const at=(name,q)=>name+' · '+q+'°';
    const group=(id,label,q,o)=>piece(id,at(label,q),q,{front:zone(q),...o});
    K.plasma(D.shape,'D-T burn envelope',{lift:120});

    // Keep the side faces physically separate from the pack and case rails.
    const T=D.tf, path=smooth(T.line,144,true), width=r=>Math.min(T.halfWidth,r*.196);
    const loop=(a,b,c,d)=>hoop(path,a,b,r=>c*width(r),r=>d*width(r));
    const pack=loop(-T.pack/2,T.pack/2,-.77,.77);
    const rails=merge([loop(-T.rail,-T.pack/2,-1,1),loop(T.pack/2,T.rail,-1,1)]);
    const faces=[-1,1].map(s=>loop(-T.pack/2,T.pack/2,s<0?-1:.77,s<0?-.77:1));
    for(let i=0;i<step;i++){
      const q=pitch*i, pc=group('tf','TF',q,{dx:1590,out:310,best:i===8,front:zone(q)||q===D.cut[1]});
      add(pc,rails,'caseSteel','Coil case');
      add(pc,pack,'gold','Winding pack',{ex:[0,350,0]});
      faces.forEach((g,j)=>add(pc,g,'copper','Case faces',{ex:[0,j?705:-355,0]}));
    }
    // PF turns are grouped by pancake, sharing the same cut plane.
    D.pf.forEach(([r,z,w,h,n],i)=>{
      const pc=piece('pf','PF'+(i+1)+(z>0?' · above':' · below'),0,{dz:[1530,1210,880,-885,-1260,-1550][i],lift:100});
      const y=z*100-h/20, d=h/(10*n);
      for(const front of [false,true]){
        const opening=D.cut[1]-D.cut[0], from=front?D.cut[0]:D.cut[1],span=front?opening:360-opening;
        add(pc,merge(seq(n,j=>arc(rect(100*r-w/20,100*r+w/20,y+d*j+.055,y+d*(j+1)-.055,.10),from,span))),
          'teal','Pancake stack',{mode:front?'front':'back'});
      }
    });
    const C=D.cs;
    C.coils.forEach(([label,lo,hi],i)=>{
      const pc=piece('cs',label,0,{dz:(2-i)*325,lift:140});
      const sec=rect(C.ri,C.ro,lo,hi,4);
      add(pc,arc(sec),'bronze','Solenoid winding');
    });

    // S2. Interlocked tension and compression frames. Jack shanks pass through
    // the four bored holes in UTB1 and bear on UTB2. No threads are modelled.
    const F=D.frame;
    const bored=K.flange(872,22,30,33,null,F.bolts.map(([x,y])=>[y,-x,4.35]))
      .rotateY(-Math.PI/2).translate(F.r,0,0);
    const compression=merge([bored,box(157,223,-30,30,795,810),
      ...[-1,1].map(s=>box(160,220,s*27-3,s*27+3,810,872))]);
    const ties=merge([box(99,114,-17,17,-804,848),box(268,283,-17,17,-804,848),
      box(114,268,-20,20,-822,-795),box(114,268,-19,19,825,848),
      box(99,114,-17,17,-822,-804),box(268,283,-17,17,-822,-804)]);
    const tensioner=merge([drum(F.shank,46,24).rotateX(Math.PI/2).translate(0,0,23),
      drum(8.7,12,12).rotateX(Math.PI/2).translate(0,0,52)]);
    const spreads=[-1,1].map(s=>arc(rect(C.ri,C.ro,s<0?-795:778,s<0?-778:795,2),-10.95,21.9));
    for(let i=0;i<F.n;i++){
      const q=i*pitch+half,pc=group('preload','Support',q,{dx:475,dz:950,out:240,best:i===8});
      add(pc,ties,'blue','Tie frame');
      add(pc,compression,'steel2','Compression frame',{ex:[0,-245,190]});
      spreads.forEach((g,j)=>add(pc,g,'steel','Load spreaders',{ex:[0,210,j?130:-130]}));
      inst(pc,tensioner,'bolt',F.bolts.map(([x,y])=>shift(F.r+x,y,848)),'Tensioners',{ex:[0,0,380]});
    }

    // Align each aperture to the same angular grid as the shell wall.
    const V=D.vv, outer=offset(V.line,V.wall,true);
    // Flat landings at the port roots.
    for(const [id,j] of D.ports){
      for(const m of [j,j+1]){
        const [r,z]=V.line[m];
        outer[m]=id==='upper'?[r,z+V.wall]:[r+V.wall,z];
      }
    }
    const skin=K.shell(V.line,outer,V.angles,D.ports.map(([,j,t])=>({t:[-t,t],s:[j,j+1]})));
    for(let i=0;i<step;i++){
      const q=pitch*i+half;
      add(group('vessel','Sector',q,{dx:865,out:170}),skin,'vesselSkin','Vessel envelope');
    }
    for(const [id,j,angle,len,slope] of D.ports){
      const top=id==='upper',tan=Math.tan(slope*K.D2R);
      const [l,h]=top?[outer[j+1][0],outer[j][0]]:[outer[j][1],outer[j+1][1]];
      const pt=(s,b)=>top?[b,outer[j][1]+s]:[outer[j][0]+s,b-tan*s];
      const band=(s,e,a,b,t=-angle,span=angle*2)=>arc([pt(s,a),pt(e,a),pt(e,b),pt(s,b)],t,span,4);
      const duct=merge([band(0,len,l-10,l),band(0,len,h,h+10),
         band(0,len,l,h,-angle-.56,.56),band(0,len,l,h,angle,.56)]);
      const collar=merge([band(len-15,len,l-22,l-10,-angle-1.15,2*angle+2.3),
         band(len-15,len,h+10,h+22,-angle-1.15,2*angle+2.3),
         ...[-angle-1.15,angle+.56].map(t=>band(len-15,len,l-10,h+10,t,.59))]);
      const lid=band(len,len+13,l-22,h+22,-angle-1.15,2*angle+2.3);
      for(let i=0;i<step;i++){
        const q=i*pitch+half,pc=group(id,top?'Roof':slope?'Lower':'Midplane',q,
          {dx:top?250:1280,dz:top?1060:slope?-760:0,out:120,best:i===7});
        add(pc,duct,'steel2','Port extension');
        add(pc,collar,'blue','Port extension');
        add(pc,lid,'steel','Closure plate',{ex:top?[0,0,180]:[180,0,-180*tan]});
      }
    }

    // The swept plate runs from the inner foot, over the crown, to the outer foot.
    // Left normal points away from the plasma. Split the rows only for surface relief.
    for (const id of ['ib','ob']){
      const ib=id==='ib',line=smooth(D.blanket[id],40,false),layers=D.blanket.layers.map(t=>offset(line,-t,false));
      const span=pitch-.24;
      const wall=merge(seq(10,j=>{
        const row=layers[0].slice(4*j,4*j+5), back=layers[1].slice(4*j,4*j+5);
        for(const m of [0,4]) row[m]=row[m].map((v,b)=>v*.67+back[m][b]*.33);
        return plate(row,back,-span/2,span);
      }));
      const breeder=plate(layers[1],layers[2],-span/2,span),back=plate(layers[2],layers[3],-span/2,span);
      for(let i=0;i<step;i++){
        const pc=group(id,ib?'Inside':'Outside',i*pitch+half,{dx:ib?240:595,dz:ib?450:270,out:180,best:i===7});
        const s=ib?1:-1;
        add(pc,wall,'wall','First wall',{ex:[s*410,0,-170]});
        add(pc,breeder,'breeder','Breeder zone',{ex:[s*200,0,-85]});
        add(pc,back,'coated','Back structure');
      }
    }

    // S4. Individual target fingers are grouped into bands, with visible gaps.
    const B=D.div, widthDiv=pitch/B.per, span=widthDiv-.14;
    const fan=poly=>arc(poly,-span/2,span,4);
    const fingers=poly=>merge(seq(8,i=>arc(poly,-span/2+i*span/8,span/8-.055,1)));
    const parts=[
      [fan(B.body),'steel2','Cassette body'],
      [fingers(B.inner),'tungsten','Inner target',[-86,0,208]],
      [fingers(B.outer),'tungsten','Outer target',[86,0,208]],
      [fan(B.shield),'teal','Shielding liner',[0,0,80]],
      ...B.reflectors.map((p,j)=>[fan(p),'wrap','Reflector plates',[j?74:-74,0,106]])
    ];
    for(let i=0;i<step*B.per;i++){
      const q=(i+.5)*widthDiv,pc=group('divertor','Cassette',q,{dz:-1020,dx:310,out:190,best:i===22});
      for(const [g,tone,sub,ex] of parts)add(pc,g,tone,sub,{ex});
    }
    return K.done();
  }
  root.MachineGeometry={D,build};
})(globalThis);
