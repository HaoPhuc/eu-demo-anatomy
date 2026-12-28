(function(root){
  function drawing(D){
    const t=.24;
    const coils=Array.from({length:D.tf.n},(_,i)=>{
      const q=i*2*Math.PI/D.tf.n;
      const points=D.tf.line.map(([r,z])=>[Math.round(r*Math.sin(q)),Math.round(-z+r*t*Math.cos(q))].join(',')).join(' ');
      return '<polygon points="'+points+'" opacity="'+(Math.cos(q)<0?.38:1)+'"/>';
    });
    const bands=D.pf.map(([r,z])=>'<ellipse cy="'+(-100*z)+'" rx="'+100*r+'" ry="'+100*r*t+'"/>');
    return '<g class="bands">'+bands.join('')+'</g><g class="stack">'+coils.join('')+'</g>';
  }
  root.MACHINE={
    scale:{unit:'m',cmPerUnit:1,line:5,floorZ:-1150,floorR:2210,dist:16100,zMax:150},
    home:{az:-123,el:21}, start:{cut:true},
    tones:{vesselSkin:'#a8b7c9',caseSteel:'#cb9061',breeder:'#d9a14c',wall:'#53677b'},
    matte:['wall','graphite'],fine:['bolt'],ghost:{},
    legend:[['copper','TF magnets'],['teal','PF magnets'],['steel2','Structures'],['breeder','Breeder'],['plasma','Plasma']],
    draft:'EU-DEMO · LAR 2025',say:'Inspect divertor',drawing,
    // No DEMO discharge imagery exists. This is a colour key for the confined region and exhaust.
    plasma:(THREE,D)=>D.shape.glow({edge:[.88,.085,.49],core:[1,.34,.54],pull:.93,gain:.9})(THREE)
  };
})(globalThis);
