await settle();
const D=MachineGeometry.D, groups=id=>A.piecesOf.get(id);
ok(A.docs.PARTS.every(p=>groups(p.id).length===p.count),'all component counts agree with the drawing');
ok([...A.piecesOf.values()].flat().length===188,'188 named pieces across the LAR concept');
ok(groups('tf').length===16 && groups('divertor').length===48,'three cassettes for each TF pitch');
ok(groups('preload').length===16 && groups('preload').every(p=>p.children.some(m=>m.isInstancedMesh&&m.count===4)),'64 M80 tensioner positions in 16 frames');
ok(groups('cs').length===5 && groups('pf').length===6,'five CS circuits and six PF packs');
ok(Math.abs(D.plasma.R/D.plasma.a-2.8)<1e-6&&D.plasma.R===860,'8.6 m major radius and 2.8 aspect ratio');
const insideContour=([r,z],line)=>line.reduce((yes,[a,b],i)=>{
  const [x,y]=line[(i+1)%line.length];
  return (b>z)!==(y>z) && r<a+(x-a)*(z-b)/(y-b)?!yes:yes;
},false);
ok([...D.shape.line,...D.plasma.legs.flat()].every(p=>insideContour(p,D.vv.line)),'confined plasma and exhaust legs inside the vessel');
ok(D.ports.every(([id,j,angle])=>groups(id).length===16&&D.vv.angles.includes(angle)&&D.vv.angles.includes(-angle)), 'access duct angles coincide with vessel apertures');
ok([...A.piecesOf.entries()].every(([id,g])=>g.every(p=>p.children.every(m=>A.sheetKey(id,m.userData.sub)))),'all meshes have reference sheets');
const pf=D.pf.map(([r,z,w,h])=>[r*100-w/20,r*100+w/20,z*100-h/20,z*100+h/20]);
const intersectsPack=(r,z)=>pf.some(([a,b,c,d])=>r>a&&r<b&&z>c&&z<d);
ok(['tf','upper','equator','lower'].every(id=>groups(id)[0].children.every(m=>{
  const v=m.geometry.attributes.position;
  for(let j=0;j<v.count;j++)if(intersectsPack(Math.hypot(v.getX(j),v.getY(j)),v.getZ(j)))return false;
  return true;
})),'TF and port vertices clear the PF winding packs');
// In local coordinates a support must fit between the two adjacent half-pitch rays.
const halfSector=Math.tan(Math.PI/D.frame.n);
ok(groups('preload')[0].children.every(m=>{
  const v=m.geometry.attributes.position;
  const centres=m.isInstancedMesh?D.frame.bolts.map(([x,y])=>[x+D.frame.r,y]):[[0,0]];
  return centres.every(([x,y])=>{
    for(let i=0;i<v.count;i++) if(Math.abs(y+v.getY(i))>(x+v.getX(i))*halfSector)return false;
    return true;
  });
}),'each precompression frame and all four heads fit inside one sector');
ok(D.frame.bolts.every(([x,y])=>Math.abs(y)+D.frame.shank<19),'all four tensioners bear inside the second block');
return out;
