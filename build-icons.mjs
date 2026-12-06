// Render the existing Ec identity as PNG at build time with Node built-ins.
// Fixed vector geometry keeps the icon independent of installed fonts.
import {deflateSync} from "node:zlib";
import {writeFileSync as write} from "node:fs";
const E=[[27,87],[28,84],[31,84],[35,82],[37,78],[45,39],[45,36],[42,34],[39,34],[39,30],[79,30],[77,44],[73,44],[73,39],[71,35],[67,34.5],[54,34.5],[49.5,55.5],[68.5,55.5],[68,59.5],[49,59.5],[44,83],[59,83],[64,81.5],[67,78],[69,73],[73,73],[70,87]];
const c=[[98,94.5],[95,94],[92,92],[90,89],[89.8,85],[91,80],[94,75],[98,72],[102,71],[106,72],[108.5,75],[107.5,77],[104.7,78],[104,75],[102,73],[99,74],[96.5,77],[94.6,82],[94.2,86],[95,90],[98,91.8],[101,91.3],[104.8,88.8],[105.2,90],[103,93],[100,94.3]];
function inside(poly,x,y){let v=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const [a,b]=poly[i],[d,e]=poly[j];if((b>y)!==(e>y)&&x<(d-a)*(y-b)/(e-b)+a)v=!v;}return v;}
function crc(b){let c=0xffffffff;for(const x of b){c^=x;for(let k=0;k<8;k++)c=(c>>>1)^((c&1)?0xedb88320:0);}return (c^0xffffffff)>>>0;}
function chunk(name,data){const body=Buffer.concat([Buffer.from(name),data]),out=Buffer.alloc(data.length+12);out.writeUInt32BE(data.length);body.copy(out,4);out.writeUInt32BE(crc(body),out.length-4);return out;}
function icon(size,maskable=false,opaque=false){
 const rows=Buffer.alloc(size*(size*4+1)),S=3;
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  let a=0,r=0,g=0,b=0;
  for(let dy=0;dy<S;dy++)for(let dx=0;dx<S;dx++){
   const X=(x+(dx+.5)/S)*128/size,Y=(y+(dy+.5)/S)*128/size;
   const nearX=Math.max(29,Math.min(99,X)),nearY=Math.max(29,Math.min(99,Y));
   if(!maskable&&!opaque&&Math.hypot(X-nearX,Y-nearY)>29)continue;
   const scale=maskable?.79:1, u=64+(X-64)/scale,v=64+(Y-64)/scale;
   const white=inside(E,u,v)||inside(c,u,v);a++;r+=white?255:27;g+=white?255:85;b+=white?255:62;
  }
  let i=y*(size*4+1)+1+x*4;
  if(a){rows[i]=Math.round(r/a);rows[i+1]=Math.round(g/a);rows[i+2]=Math.round(b/a);rows[i+3]=Math.round(a/(S*S)*255);}
 }
 const header=Buffer.alloc(13);header.writeUInt32BE(size,0);header.writeUInt32BE(size,4);header[8]=8;header[9]=6;
 return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk("IHDR",header),chunk("IDAT",deflateSync(rows,{level:9})),chunk("IEND",Buffer.alloc(0))]);
}
export function buildIcons(){for(const [name,size,maskable,opaque] of [["icon-192.png",192,false,false],["icon-512.png",512,false,false],["maskable-512.png",512,true,true],["apple-touch-icon.png",180,false,true]])write("dist/assets/"+name,icon(size,maskable,opaque));}
