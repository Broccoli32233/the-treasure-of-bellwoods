// Props for Bellwoods. Coordinates refer to the perch, chest base, or coin centre.
(() => {
  'use strict';
  const ink = '#492531', cream = '#fff8ce', amber = '#a64d18';
  const shapes = new Map();
  let g;
  function begin(ctx, x, y, scale) {
    g = ctx;
    g.save();
    g.translate(x, y);
    g.scale(scale, scale);
    g.lineJoin = g.lineCap = 'round';
  }
  function paint(shape, color, edge = null, width = 2.7) {
    if (typeof shape === 'string') {
      if (!shapes.has(shape)) shapes.set(shape, new Path2D(shape));
      shape = shapes.get(shape);
    }
    if (color) { g.fillStyle = color; g.fill(shape); }
    if (edge) { g.strokeStyle = edge; g.lineWidth = width; g.stroke(shape); }
  }
  function line(d, color, width = 2) { paint(d, null, color, width); }
  function oval(x, y, a, b, color, edge, width, angle = 0) {
    const p = new Path2D();
    p.ellipse(x, y, a, b, angle, 0, Math.PI * 2);
    paint(p, color, edge, width);
  }
  function grad(a, b, ...colors) {
    const f = g.createLinearGradient(0, a, 0, b);
    colors.forEach((c, i) => f.addColorStop(i / (colors.length - 1), c));
    return f;
  }
  function both(draw) {
    for (const sign of [-1, 1]) {
      g.save(); g.scale(sign, 1); draw(sign); g.restore();
    }
  }
  function glint(x, y, r, phase) {
    const s = r * Math.pow((1 + Math.cos(phase)) / 2, 3);
    if (s < .1) return;
    g.save(); g.translate(x, y); g.scale(s, s);
    paint('M0 -1.3Q.11 -.1 1 0Q.11 .1 0 1.3Q-.11 .1 -1 0Q-.11 -.1 0 -1.3Z', '#fffde8', '#ffda5c', .09);
    g.restore();
  }

  function owl(ctx, x, y, h, t = 0) {
    begin(ctx, x, y, h / 100);
    g.save();
    g.scale(1, 1 + Math.sin(t * 2.6) * .012);
    // The wings curl ahead of the belly at the tips.
    oval(0, -39, 35, 35, grad(-64, -4, '#be6831', '#8c3e2c', '#733335'), ink, 3);
    oval(0, -31, 26.8, 24.8, grad(-52, -4, '#ffc568', '#fff0b3', '#efaa5f'), '#863d2d', 1.7);
    both(() => {
      paint('M29 -59C43 -55 47 -27 37 -18Q34 -15 32 -20L30 -19Q28 -18 27 -22Q23 -39 29 -59Z',
        grad(-55, -18, '#d38a3b', '#a75731', '#6f3032'), ink, 2.65);
      line('M37 -41Q39 -37 38 -31M33 -32L33 -28', '#ed9951', 2.3);
      line('M2 -24Q6 -18 10 -24M12 -33Q16 -27 20 -33', '#d99554', 2.8);
    });
    line('M-5 -33Q0 -26 5 -33M-3 -15Q0 -12 3 -15', '#d99554', 2.6);
    g.translate(0, -61);
    g.rotate(.16 * Math.sin(.91 * t) ** 5 + .028 * Math.sin(2.1 * t));
    paint('M-36 -14Q-42 -36 -39 -37Q-34 -40 -19 -30Q0 -38 19 -30Q34 -40 39 -37Q42 -36 36 -14C52 35 -52 35 -36 -14Z',
      grad(-37, 18, '#f19b46', '#b35a31', '#7b3432'), ink, 3.1);
    both(() => {
      line('M24 -27L35 -32L34 -24M7 -29L13 -28', '#ffce70', 2.3);
      paint('M2 -27L6 -22L11 -25L7 -19Q3 -19 2 -27Z', '#934229');
    });
    paint('M0 -12C-13 -32 -37 -21 -34 -1C-32 13 -18 16 0 22C18 16 32 13 34 -1C37 -21 13 -32 0 -12Z',
      grad(-24, 21, '#ffe098', '#fffbe4', '#ffe8ab'), '#7f372c', 2.4);
    const blink = t % 4.8, glance = Math.tanh(5 * Math.sin(t * .83)) * 1.6;
    both(sign => {
      oval(24.7, 7, 5.2, 2.85, '#ff997a');
      if ((blink > 3.42 && blink < 3.56) || (blink > 3.71 && blink < 3.81)) {
        line('M8 -1Q16 7 24 -1', ink, 3.4);
      } else {
        oval(15, -3, 11.6, 12.2, '#fffdeb', '#672831', 2);
        g.translate(15 + glance * sign, -3);
        oval(0, 0, 8.85, 10.1, grad(-10, 10, '#401b29', '#442031', '#b95623', '#ffad35'), ink, 1.4);
        oval(0, -1, 6.8, 8, '#301b2a');
        oval(-2.5 * sign, -4.8, 3.2, 3.15, '#fff');
        oval(3.45 * sign, 1.6, 1.35, 1.35, cream);
      }
    });
    paint('M-5.7 5Q0 -1 5.7 5Q4 10 0 13Q-4 10 -5.7 5Z', grad(1, 12, '#ffec54', '#ffa019', '#fc6422'), ink, 2.2);
    line('M-2 5L0 4', cream, 1.5);
    g.restore();
    both(() => {
      paint('M7 -3C6 -13 24 -13 24 -3Q24 1 19 -2Q16 1 13 -1Q7 1 7 -3Z',
        grad(-11, 0, '#ffdd50', '#ff8821'), ink, 2.5);
      line('M13 -5V-2M19 -5V-2', '#954725', 1.6);
    });
    g.restore();
  }

  function coin(ctx, x, y, r, t = 0) {
    begin(ctx, x, y, r / 20);
    oval(0, 0, 18.8, 18.8, grad(-20, 19, '#ffe653', '#ffc32c', '#df6c12'), '#793318', 2.4);
    oval(0, -1, 17.5, 16.6, grad(-17, 16, '#fff9ac', '#ffdc38', '#ffec68', '#ffba17'));
    oval(0, .2, 13.7, 13.5, '#fff090');
    oval(0, -1.1, 13.6, 13.4, grad(-15, 13, '#e47713', '#f8970e', '#ffcd23'), '#bf5a11', 1.25);
    paint('M0 -10.5L3.35 -4.4L10.2 -3.15L5.5 1.65L6.25 8.7L0 5.8L-6.25 8.7L-5.5 1.65L-10.2 -3.15L-3.35 -4.4Z',
      grad(-10, 8, '#fffeae', '#ffe543', '#ffcd16'), '#ce6a0f', 1.6);
    line('M-8 -2.7L-3 -3.5L0 -9M-14 -8Q-12 -12 -8 -14M-4 -16L-2 -16', '#fffcdf', 2);
    glint(12, -12, 5.3, t * 3.5);
    g.restore();
  }

  const lid = 'M-48 -40Q-48 -76 -24 -76H25Q46 -76 48 -47L35 -38Z';
  function rivet(x, y) {
    oval(x, y, 1.7, 1.65, '#ac581c');
    oval(x - .45, y - .56, .95, .85, '#fffcba');
  }
  function gem(x, y, s, angle, light, mid, dark) {
    g.save(); g.translate(x, y); g.rotate(angle); g.scale(s, s);
    paint('M-13 -3L-7 -10H7L13 -3L0 11Z', mid, ink, 1.65);
    paint('M-12 -3L-7 -9.2H7L12 -3Z', light);
    paint('M-5 -3L0 -9L5 -3Z', '#fffbd7');
    paint('M-12 -3L-5 -3L0 10Z', light);
    paint('M5 -3H12L0 10Z', dark);
    line('M-11 -3H11M-6 -8H-3', '#fffee6', 1.35);
    g.restore();
  }
  function chest(ctx, x, y, w, opened = false, t = 0) {
    begin(ctx, x, y, w / 100);
    const gold = grad(-42, -2, '#fff378', '#ffbd20', '#ffdb3e', '#ff9713');
    if (opened) {
      const glow = g.createRadialGradient(-4, -60, 4, -4, -60, 76);
      glow.addColorStop(0, '#ffffb8'); glow.addColorStop(.4, '#ffda4599'); glow.addColorStop(1, '#ffcc2600');
      oval(-4, -60, 76, 76, glow);
      paint('M-41 -46L-46 -80Q-47 -90 -38 -90H33Q43 -90 44 -81L48 -46Z', grad(-91, -45, '#fff488', '#fcaf16', '#c25e24'), ink, 3);
      paint('M-34 -47L-39 -81H35L39 -46Z', grad(-80, -47, '#582339', '#bd4432', '#ffbd2b'), amber, 2);
      line('M-41 -82Q-42 -86 -37 -86H29', cream, 2.3);
      for (const [cx,cy] of [[-30,-53],[29,-53],[-15,-56],[16,-56],[0,-54],[-36,-45],[37,-46]]) {
        coin(g, cx, cy, 9, t + cx);
      }
      gem(-26,-56,.94,-.4,'#ffb2b6','#f53862','#a71451');
      gem(23,-57,1.05,.4,'#99ffad','#35df85','#069987');
      gem(-2,-64+Math.sin(t*3)*1.5,1.77,-.07,'#a5fffe','#30e0ff','#3077e8');
      for (let i = 0; i < 8; ++i) coin(g, -35 + i*10.5, -43 - Math.sin(i*2.5)*2, 7.6, t + i);
    } else {
      paint(lid, grad(-77, -38, '#ffac49', '#ff6541', '#c03828', '#932132'), ink, 3);
      line('M-45 -58H34M-39 -69H29', '#a32827', 2);
      line('M-45 -56H33M-33 -67H24M-24 -50Q-17 -52 -8 -50M9 -47L20 -47', '#ff9751', 1.6);
      paint('M35 -38Q35 -69 21 -75L26 -75Q45 -75 48 -47L46 -39Z', '#9e3030', ink, 2);
      paint('M-47 -40Q-48 -73 -29 -75H-17Q-35 -69 -35 -40Z M23 -40Q24 -68 11 -75H22Q36 -73 36 -39Z',
        grad(-75, -40, '#ffce37', '#fff78f', '#ffc320', '#eb7716'), '#793522', 2);
      line('M-43 -53Q-41 -67 -32 -71M27 -62Q30 -55 30 -51M-14 -72H6', cream, 2.4);
      rivet(-41, -48); rivet(30, -48);
    }
    // The small right panel and tapering rails give the box depth.
    paint('M-46 -40L47 -46L46 -11L34 -3H-44Z', '#8a252c', ink, 3);
    paint('M-44 -39H34V-4H-44Z', grad(-40, -4, '#a02a28', '#f45d31', '#b22b26'), ink, 2);
    line('M-40 -19H31M35 -19L44 -24M-30 -27Q-22 -30 -15 -28M7 -14H17', '#982427', 1.8);
    line('M-31 -17H20M-26 -25L-21 -26M12 -28L18 -29', '#ff9644', 1.4);
    paint('M-46 -37H-34V-9H22V-37H34L47 -44V-10L34 -2H-46Z', gold, ink, 2.3);
    paint('M34 -36L46 -42V-10L34 -3Z', '#d67312', '#91381d', 1.8);
    line('M-43 -31V-10M25 -30V-10M-30 -7H17', '#fff27e', 2.1);
    paint('M-48 -43L-40 -48H48V-38L35 -32H-48Z', gold, ink, 2.7);
    paint('M35 -42L48 -48V-38L35 -32Z', '#db7211', '#873820', 1.9);
    line('M-45 -42H33L40 -45', cream, 2.6);
    for (const cx of [-40, 28]) for (const cy of [-37,-14]) rivet(cx, cy);
    paint('M-18 -40Q-18 -45 -13 -45H2Q7 -45 7 -40V-27Q7 -23 -5.5 -20Q-18 -23 -18 -27Z',
      grad(-45,-20,'#fff48d','#ffc825','#ed7416'), ink, 2.6);
    line('M-15 -35V-39Q-15 -42 -12 -42H1', cream, 2.2);
    oval(-5.5, -35.2, 4.1, 4.2, ink);
    paint('M-7 -35H-4L-2 -27H-9Z', ink);
    glint(-42, -42, 7, t * 2.7);
    glint(31, -10, 5.5, t * 2.7 + 2);
    if (opened) {
      for (const [cx, cy, r] of [[-28,-68,9],[16,-75,8],[-9,-79,11],[39,-63,6],[-42,-89,6],[0,-58,7]])
        glint(cx, cy, r, t * 3.8 + cx * .15);
    } else glint(25, -66, 8.2, t * 2.7 + 4);
    g.restore();
  }
  window.Props = Object.freeze({ owl, coin, chest });
})();

;
// Each mushroom is posed from its boots upwards. The cap moves separately as it walks.
(() => {
'use strict';
const ink='#4b2525', cream='#fff9da', coal='#301927';
const hats = [
  ['#ff9861','#ff4334','#df1e35','#9e1730'],
  ['#86f7ff','#389ff4','#3062db','#402887'],
  ['#99ffe6','#23d9b3','#089b9e','#165572'],
  ['#ffd071','#ff932c','#f25b25','#b43327'],
  ['#ffc3f2','#ef7ade','#be4ae0','#7035bc'],
  ['#e8ff85','#91de3a','#2cb66a','#117e64'],
  ['#ffe97e','#ffc335','#ff8f12','#e04b28'],
  ['#4562ff','#4937ca','#241968','#241033'],
  ['#ff5283','#ffc52d','#00b4ce','#6e308f']
];
hats.push(['#b4fa73','#48cb85','#13717d','#06414b'],['#ffdef2','#ff89d0','#a758df','#6529ad'],
  ['#9dc1ff','#7065cf','#383388','#222039'],['#fff598','#ff982a','#ff3838','#a3195c']);
const capIndex=[0,3,4,5,6,7,8,9,10,11,12];
const spectrum=['#ff517f','#ff9d23','#ffe050','#35df89','#1ecde5','#5484ff','#b253fa'];
const paths=new Map();
let g;
function path(d) {
  if(typeof d!=='string') return d;
  if(!paths.has(d))paths.set(d,new Path2D(d));
  return paths.get(d);
}
function paint(d,fill,stroke=ink,size=2.6){
  const p=path(d);
  if (fill){g.fillStyle=fill;g.fill(p)}
  if(stroke){g.lineWidth=size;g.strokeStyle=stroke;g.stroke(p)}
  return p;
}
function dot(x,y,r,h,color,stroke=null,size=2.5,angle=0) {
  const p=new Path2D(); p.ellipse(x,y,r,h,angle,0,2*Math.PI);return paint(p,color,stroke,size);
}
function line(d,c,w=2.3){paint(d,null,c,w)}
function gradient(y1,y2,...colors){
  const v=g.createLinearGradient(0,y1,0,y2);
  colors.forEach((a,i)=>v.addColorStop(i/(colors.length-1),a));return v;
}
function rainbow(x1,y1,x2,y2){
  const v=g.createLinearGradient(x1,y1,x2,y2);
  spectrum.forEach((c,i)=>v.addColorStop(i/(spectrum.length-1),c));return v;
}
function sparkle(x,y,r){
  g.save();g.translate(x,y);g.scale(r,r);
  paint('M0 -1.3Q.2 -.2 1 0Q.2 .2 0 1.3Q-.2 .2 -1 0Q-.2 -.2 0 -1.3Z','#fffde9',null);
  g.restore();
}
function goldStar(x,y,r,angle=0){
  g.save();g.translate(x,y);g.rotate(angle);g.scale(r/10,r/10);
  paint('M0 -10L3.5 -4L10 -3L5 2L6 9L0 6L-6 9L-5 2L-10 -3L-3.5 -4Z',
    gradient(-9,9,'#fffabb','#ffd638','#ff8a24'),ink,1.5);
  line('M-6 -2L-2 -3L0 -6',cream,1.9);
  g.restore();
}
function moon(x,y,r){
  g.save();g.translate(x,y);g.scale(r/16,r/16);
  paint('M3 -16C-8 -5 1 8 15 5C11 20 -14 21 -16 2Q-18 -16 3 -16Z',
    gradient(-16,15,'#fffdf1','#ffec68','#ffa411'),ink,2.3);
  line('M-12 -3Q-11 -9 -5 -11','#fffef4',2.3);g.restore();
}
function paintScale(x,y,r,fill){
  g.save();g.translate(x,y);g.scale(r/12,r/12);
  paint('M-10 -3Q0 -15 10 -3Q9 7 0 13Q-9 7 -10 -3Z',fill,ink,1.6);
  line('M-5 -2L0 6L6 -2','#fff',2);g.restore();
}
function cap(id,tilt,t=0,twin=false) {
  g.save();g.translate(0,57);g.rotate(tilt);g.translate(0,-57);
  const c=twin?hats[[2,5,7,9,10,11].includes(id)?4:1]:hats[id];
  if(id===9||id===12)for(const dir of [-1,1]){
    g.save();g.scale(dir,1);
    if(id===9)paint('M31 21Q52 12 56 -7Q65 16 52 35Z',gradient(-7,25,'#fff6b1','#ff9c34'));
    else paint('M28 17Q55 17 71 -3L66 16L77 12Q72 34 49 39Z',gradient(0,38,'#ffef6a','#ff7033','#e92446'));
    g.restore();
  }
  const s='M-70 58C-71 31 -42 2 -3 2C34 0 66 23 70 52C75 76 55 80 39 73Q-1 60 -41 73C-58 79 -70 73 -70 58Z';
  g.save();g.clip(paint(s,gradient(0,76,...c),null));
  if(id===8&&!twin){
    for(let i=1;i<spectrum.length;i++) {
      g.save();g.translate(0,i*5.35);
      paint('M-74 69C-58 -6 51 -11 74 69V80H-74Z',spectrum[i],null);
      g.restore();
    }
  }
  paint('M-75 46Q-67 67 -37 54Q4 43 37 53Q69 61 72 38L76 86H-75Z',c[3]+'80',null);
  paint('M-67 41Q-58 11 -13 3Q38 -2 63 33 Q36 11 5 14Q-31 15 -67 41', '#fffcba40',null);
  const spots=[[-54,45,10,15,.5],[-25,11,14,10,-.41],[4,34,14,12,-.15],[34,12,13,10,.4],[54,45,9,14,-.47]];
  for(const [x,y,r,h,a] of spots){
    if(id>=9){
      if(id===9)paintScale(x,y,r,'#b8ff88');
      if(id===10)dot(x,y,r*.8,h*.8,'#fff0f78f','#fff7de',1.8);
      if(id===11)goldStar(x,y,r*.72,a);
      if(id===12)paintScale(x,y,r,'#fff39a');
      continue;
    }
    if(id===7){
      const halo=g.createRadialGradient(x,y,0,x,y,r*1.8);
      halo.addColorStop(0,'#fffccc');halo.addColorStop(.46,'#ffeb854a');halo.addColorStop(1,'#ffeba200');
      dot(x,y,r*1.8,r*1.8,halo);goldStar(x,y-2,r*.98,a);continue;
    }
    if(id===8){
      dot(x,y,r*.7,h*.7,'#fffcf4','#fcedc9',1.7,a);continue;
    }
    dot(x,y+1.6,r+.45,h,c[3]+'b0',null,0,a);
    dot(x,y,r,h,gradient(y-h,y+h,'#fffef6','#fff6d7','#ffd79c'),null,0,a);
    dot(x-2,y-3,r*.66,h*.54,'#fffffb9c',null,0,a);
  }
  line('M-55 29Q-39 8 -12 6','#fffcc580',5.7);
  dot(-31,28,10,4.6,'#ffffffb8',null,0,-.6);dot(-43,37,3.5,3.2,'#ffffffad');
  dot(28,39,4.7,4.3,'#fff8c8');
  line('M-66 51Q-65 44 -61 38M58 32Q64 40 65 47','#ffe0a787',2.4);
  if(id>=7){
    for(const [x,y] of [[-44,25],[-15,39],[24,25],[4,11],[40,40],[-14,19]]){
      sparkle(x,y,3.5+1.6*Math.sin(4*t+x));
    }
    line('M-63 64Q-45 43 1 45Q43 43 62 61','#ffdf5a',3.8);
  }
  g.restore();paint(s,null,ink,3.2);
  if(id===10)for(const d of [-1,1]){
    g.save();g.scale(d,1);
    for(let j=0;j<2;j++){
      g.save();g.translate(52+j*11,60);g.rotate(.12*Math.sin(t*3+j));
      line('M0 0Q-7 11 0 17T0 36',ink,7);line('M0 0Q-7 11 0 17T0 36','#fface5',4);
      dot(0,36,4,5,'#ffed98',ink,1.6);g.restore();
    }
    g.restore();
  }
  if(id===11){line('M-68 47Q-101 77 8 42Q112 5 52 17',ink,9);line('M-68 47Q-101 77 8 42Q112 5 52 17','#ffc957',5);sparkle(54,29,6)}
  if(id===12)goldStar(0,32,16);
  paint('M-65 67C-61 50 50 39 66 63C62 76 46 77 35 70Q0 59 -42 72Q-57 77 -65 67Z',gradient(46,78,'#a93632','#eb8b58','#ffcb83'),ink,2.2);
  line('M-59 70L-49 60M-51 72L-44 61M49 71L42 58M58 69L49 59','#ae543c',2);
  g.restore();
}
function epicSword(grade,t) {
  const lunar=grade===5;
  paint('M-13 -4H17V4H-13Z','#713985',ink,2);
  line('M-5 3L-2 -3M1 3L4 -3','#f9c553',1.7);
  dot(-12,0,5,5,'#ffbd45',ink,2);
  const blade='M17 -7L67 -10L91 0L67 10L17 7Z';
  paint(blade,lunar?gradient(-10,10,'#ddfeff','#74dfff','#515cfe','#652cb2'):rainbow(18,0,83,0),ink,2.8);
  paint('M19 0H87L67 8L19 6Z','#4e117e47',null);
  line('M27 -4L67 -7L79 -2','#fffde2',2.2);
  line('M31 4L66 6','#c8ffff',1.4);
  if(lunar){
    moon(15,0,16);goldStar(23,-6,6);
    line('M13 4Q24 6 28 3','#fffbbd',2.1);
  }else{
    for(const side of [-1,1]){
      g.save();g.scale(1,side);
      paint('M9 0Q5 -10 13 -19L18 -11L30 -14Q27 -2 15 1Z',
        gradient(-18,0,'#fffde8','#ffd149','#f79428'),ink,2.4);
      g.restore();
    }
    goldStar(16,0,10,.15);
  }
  dot(14,0,5,5,lunar?'#684fe7':'#f23575',ink,1.9);dot(13,-1,1.9,1.9,'#fff');
  sparkle(47,0,4+Math.sin(t*5));
  sparkle(68,-8,5+Math.cos(t*5));
}
function ears(style){
  for(const i of [-1,1]){
    g.save();g.scale(i,1);
    if(style===1){
      paint('M23 15 Q45 -24 55 -15 Q64 -8 59 35Z',gradient(-18,27,'#643c66','#392541'),ink,3);
      paint('M35 13 Q51 -10 51 -4L54 24Z','#ff9caf',null);
    }else{
      dot(36,2,13,32,'#fffde4',ink,2.6,.32);dot(36,1,7,25,'#ffaba4',null,0,.32);
    }
    g.restore();
  }
}
function treats(grade,t){
  if(grade===2){
    paint('M-9 -4Q-20 -2 -12 6Q-5 10 -3 4H46V-4H-4Q-8 -12 -9 -4Z',cream,ink,2.6);
    paint('M17 7Q11 -8 28 -13C45 -17 46 -29 62 -21Q80 -15 77 2Q74 24 51 18L30 12Q22 12 17 7Z',gradient(-22,19,'#ffe675','#ff9627','#b8441a'),ink,2.7);
    line('M29 -6Q43 -7 51 -15M58 -15L63 -14','#fff285',3);
    for(const [x,y] of [[34,4],[47,-1],[62,9],[68,-4],[53,7]])dot(x,y,2,2,'#ae491e');
  }else if(grade===3){
    paint('M-8 2L0 -14H42L58 -4V11H20L9 18L-8 14Z',gradient(-14,18,'#99f9ff','#5187f0','#603f9a'),ink,2.7);
    dot(26,-1,11,11,'#ffee76',ink,2);dot(26,-1,6,6,'#ff6da0');
    paint('M49 -16H61V14H49Z','#fc735e',ink,2.5);
    dot(72,-8,8,8,'#aefaffd5','#507abb',1.5);dot(70,-11,2,2,'white');
    dot(83,-19,4,4,'#ffbfff','#7659ad',1.6);
  }else{
    paint('M-9 -4H60V4H-9Z',gradient(-4,4,'#e0aaff','#8039bf'),ink,2.5);
    for(let x=6;x<55;x+=10)line('M'+x+' -3l4 6','#ffe180',2);
    goldStar(66,0,21,t*.7);
    dot(65,0,6,6,'#70f4ff',ink,1.6);sparkle(63,-2,3);sparkle(82,-12,5);sparkle(49,14,4);
  }
}
function sword(grade,t=0){
  if(grade>=7){
    const hue=['#ff603f','#48d8ff','#ffb71a','#ec59dc'][grade-7];
    line('M-10 0L67 0',ink,11);line('M-10 0L67 0','#ffc856',6);
    for(let j=6;j<45;j+=10)line('M'+j+' -3l4 6','#89355f',3);
    g.save();g.translate(63,0);
    if(grade===7){
      paint('M-15 -24H16L21 -18V18L15 24H-15L-21 18V-18Z',gradient(-22,23,'#825195','#342446'));
      for(const i of [-1,1])dot(0,i*20,21,6,hue,ink,2);
      goldStar(0,0,15,t*.7);
    }else if(grade===8){
      for(let i=0;i<6;i++){g.rotate(Math.PI/3);paint('M-6 -8L0 -23L6 -8L0 0Z',gradient(-23,0,'#fff',hue),'#23446d',1.7)}
      dot(0,0,8,8,'white','#4375cf',2);
    }else if(grade===9){
      paint('M-16 -5Q-6 -22 16 -20L8 -12L-1 -8L14 -8L29 0L14 8L-1 8L8 12L16 20Q-6 22 -16 5Z',gradient(-20,20,'#fff7a3','#ffbe22','#ff6b29'));
      dot(-5,0,6,6,'#ff4437',ink,1.7);
    }else{
      paint('M-8 -12L-38 -23L-23 -6L-35 6L-10 9Z',rainbow(-32,-12,-2,9));
      goldStar(3,0,23,.15*Math.sin(t*5));dot(4,0,8,8,hue,ink,1.6);
    }
    sparkle(6,-5,5);g.restore();return;
  }
  if(grade>=2&&grade<=4){treats(grade,t);return}
  if(!grade){
    paint('M-8 -3L39 -4L51 -12Q54 -14 56 -10L48 -4L63 -5Q67 -4 66 2L36 4L-8 4Z',
      gradient(-9,4,'#fabe60','#c97436','#834020'),ink,2.3);
    line('M10 -1L33 -2M50 -2L62 -3','#ffc77d',1.7);
    paint('M48 -7Q39 -6 37 -19Q52 -20 48 -7Z',gradient(-19,-7,'#dbfb49','#79ce28'),'#564122',1.7);
    line('M46 -8L42 -14','#56831d',1.1);
    return;
  }
  if(grade>=5){epicSword(grade,t);return}
  const colors=[null,['#f2ffec','#9bd9fc','#5b8ace'],['#ffffaf','#ffc333','#f08026'],['#e1fcff','#48eff9','#1683d5'],['#fff5ef','#fe88ef','#9134ce']][grade];
  g.save();g.scale(1+grade*.065,1);
  paint('M-11 -3H15V3H-11Z','#8a3f39',ink,2);
  dot(-10,0,4,4,'#ffbc28',ink,2);
  paint('M12 -6L58 -7L74 0L58 7L12 6Z',gradient(-7,7,colors[0],colors[1],colors[2]),ink,2.3);
  paint('M13 0H71L57 4L14 4Z',colors[2],null);
  line('M21 -3L55 -4','#fff',2);
  paint('M9 -11L16 -14L15 -5L21 0L15 5L16 14L9 11L6 0Z',gradient(-10,10,'#fff899','#ffad2c','#ea6917'),ink,2.1);
  dot(13,0,4,4,colors[1],ink,1.6);dot(12,-1,1.6,1.6,'#fff');g.restore();
}
function wings(t){
  for(const side of [-1,1]){
    g.save();g.scale(side,1);g.rotate(.08*Math.sin(t*6));
    paint('M3 -3Q16 -17 36 -17Q38 -9 30 -5Q35 2 23 5Q25 13 10 11L1 4Z',
      gradient(-17,11,'#fa608d','#ffbe49','#f7f76a','#59efdb','#418fff','#a763fb'),ink,2.5);
    line('M10 -4Q22 -12 32 -13M12 1L27 -4M11 7L20 5','#fffde1',1.9);
    g.restore();
  }
  paint('M0 11C-20 -2 -7 -15 0 -6C7 -15 20 -2 0 11Z','#ff5591',ink,2.1);
  dot(-5,-4,2.1,1.4,cream);sparkle(5,0,2.5);
}
function flightCharm(grade,t){
  for(const side of [-1,1]){
    g.save();g.scale(side,1);
    if(grade===12){
      g.translate(23,-5);g.rotate(.18);
      for(let i=0;i<3;i++){
        const u=(t*1.5+i/3)%1;
        g.save();g.globalAlpha=1-u*.88;
        dot(Math.sin(u*8)*4,12+u*15,5-u*3,5-u*3,'#94f6ff','#266792',1);
        dot(Math.sin(u*8)*4-1,11+u*15,1,1,cream);g.restore();
      }
      paint('M-6 6L-9 13H9L6 6Z','#ae7be9',ink,2);
      paint('M-8 6Q-13 -7 0 -16Q13 -7 8 6Z',gradient(-16,6,'#e8ffff','#33e3ff','#2482e6'),ink,2);
      dot(0,-4,5,5,'#fff099',ink,1.5);dot(-1,-5,2,2,'white');
      line('M-7 6H7','#fff9cf',2);
    }else{
      g.rotate(.14*Math.sin(t*(grade===11?19:8)));
      if(grade===11){
        dot(17,3,12,7,'#9fe8ff',ink,2,.23);
        dot(19,-6,17,9,gradient(-15,4,'white','#affaff','#64c7fb'),ink,2,-.48);
        line('M9 0Q19 -1 27 -10','#55a7d3',1.4);
        dot(25,-11,4,2,cream,null,1,-.4);
      }else if(grade===13){
        paint('M2 1C8 -11 36 -34 34 -12Q34 -3 24 0C42 10 15 24 4 5Z',gradient(-20,14,'#fef0ff','#ff87cd','#9e58ed','#6637b5'),ink,2);
        paint('M9 -2Q24 -17 29 -15Q27 -4 9 -2M12 4Q27 0 24 8Q20 11 12 4','#90fff7','#883b9f',1.4);
        sparkle(30,-10,3.6);dot(19,11,1.6,1.6,cream);
      }else{
        paint('M3 -1Q22 -7 35 -20Q40 -7 29 -3Q35 3 22 6Q24 15 6 10Z',gradient(-20,12,'#fff4b7','#ffcf44','#ff7129'),ink,2.3);
        paint('M6 0Q20 -2 31 -12Q30 0 9 5Z','#674fcd','#863c2d',1.4);
        line('M13 6L22 3','#fff5cb',2);sparkle(23,-5,2.6);
        goldStar(17,-12,5,t);
      }
    }
    g.restore();
  }
  if(grade===11){
    dot(0,0,10,13,'#ffc52e',ink,2);line('M-8 4Q0 7 8 4',ink,3);
    for(const side of [-1,1])dot(side*4,-3,1.6,2.3,ink);
    line('M-2 0Q0 2 2 0',ink,1.2);
  }else if(grade===13){
    paint('M0 -10L7 0L0 12L-7 0Z','#67f5fd',ink,2);sparkle(-1,-2,3);
  }else goldStar(0,1,grade===14?15:9);
}
function accessory(grade,t=0) {
  if(grade>=11){flightCharm(grade,t);return}
  if(grade>=7){
    if(grade===7){
      paint('M0 14C-34 -8 -9 -20 0 -8C9 -20 34 -8 0 14Z',gradient(-12,13,'#ffb6df','#ff245e','#9d186a'),ink,2);
      line('M-10 -5L0 8L10 -5','#ffaeaf',1.6);
    }else if(grade===8){
      for(let i=0;i<6;i++){g.rotate(Math.PI/3);line('M0 0V-15M-5 -12L0 -7L5 -12','#204d83',5);line('M0 0V-15M-5 -12L0 -7L5 -12','#97ffff',2.6)}
    }else if(grade===9){
      dot(0,0,13,13,gradient(-13,13,'#ffccff','#8c4bf6','#3241ad'),ink,2);
      line('M-12 -4Q-31 13 3 2Q27 -3 12 -5',ink,6);line('M-12 -4Q-31 13 3 2Q27 -3 12 -5','#ffd767',3.4);
    }else{
      for(let i=0;i<8;i++){g.rotate(Math.PI/4);dot(0,-11,4,6,'#ff9528',ink,1.6)}
      dot(0,0,11,11,'#ffed65',ink,1.5);
      dot(-4,0,1.5,2,ink);dot(4,0,1.5,2,ink);line('M-2 4Q0 7 2 4',ink,1.3);
    }
    sparkle(-5,-6,3.4+Math.sin(t*4));return;
  }
  if(grade===1){
    paint('M-2 1Q-20 5 -21 -16Q-1 -19 -2 1Z','#84db44',ink,2);
    paint('M-2 1Q1 -23 20 -20Q20 -2 -2 1Z','#aeec38',ink,2);
    line('M-12 -9L0 2L13 -12','#4b8b39',2);
  }else if(grade===2) {
    for(let i=0;i<6;i++){
      g.rotate(Math.PI/3);dot(0,-9,6.5,8,'#fffaf1',ink,2);
    }
    dot(0,0,7.5,7.5,'#ffbb1a',ink,2);
  }else if(grade===3) {
    paint('M-14 -7Q-12 -12 -4 -9L0 -19L6 -9Q17 -10 17 -5L10 2L12 12L1 8L-10 14L-9 2Z','#ffcf22',ink,2.4);
    dot(-2,-5,4,3,cream);
  }else if(grade===4){
    paint('M-17 7L-24 -15L-10 -9L-2 -24L7 -10L22 -19L17 6Z',gradient(-18,6,'#fff985','#ffb611','#fc7c29'),ink,2.5);
    line('M-17 3H16','#fff26b',3); dot(0,-7,4,5,'#ff4460',ink,1.6);
  }else if(grade===5){
    moon(-1,0,16);goldStar(10,-7,8,.25);sparkle(14,-12,3+Math.sin(t*4));
  }else if(grade===6){
    wings(t);
  }
}
function face(kind,blink,hurt,smile){
  g.save();g.translate(5,76);
  for(const i of [-1,1]) {
    g.save();g.scale(i,1);
    dot(25,6,9,4.9,'#ff9392');line('M22 5L21 7M26 5L25 7','#ffdbbf',1.3);
    if(hurt)line('M20 -5L13 0L20 4',ink,2.6);
    else if(blink)line('M11 0Q16 -6 21 0',coal,2.6);
    else {
      dot(16,-2,4.5,6.6,coal);
      dot(16,1.6,2.65,2.1,'#884035');
      dot(14.8,-5,1.8,2,'#fff');
    }
    if(kind===2)line('M12 -11L20 -14',ink,2.1);
    g.restore();
  }
  if(kind===1) {
    line('M-39 -8L-33 -5M-4 -3Q0 -5 4 -3M31 -5L35 -8',coal,2.6);
    for(const i of [-1,1]){
      dot(18*i,-2,13.7,13.4,'#d7ffff28','#30253a',3);
      dot(18*i-6,-9,4,1.5,'#fff',null,0,-.8);
    }
  }
  if(hurt)dot(0,6,3,3.7,'#893d43',ink,1.6);
  else if(smile) {
    paint('M-7 2Q0 5 7 2Q7 12 0 12Q-6 12 -7 2Z','#672434',ink,1.7);
    paint('M-4 9Q0 5 5 8Q1 14 -4 9Z','#ff7885',null);
  }else line(kind===1?'M-3 7Q0 3 3 7':'M-5 3Q0 10 6 3',ink,2.2);
  g.restore();
}
function draw(ctx,x,y,h,t,opts={}) {
  g=ctx;
  const {kind=0,skin=0,weapon=kind===2?2:kind,hat=0,charm=0,facing=1,moving=false,jump=0,hit=0,hurt=0,tilt=0,happy=false,pose=0}=opts;
  const color=kind||capIndex[hat], phase=t*4+kind*2.2;
  const suit=kind||(skin===5?0:skin>=3?2:0);
  const walk=moving?Math.sin(t*17):pose;
  const bob=Math.sin(phase)*1.5-Math.abs(walk)*3;
  g.save();g.translate(x,y);g.scale(facing*h/124,h/124);g.lineCap=g.lineJoin='round';
  g.translate(0,-124);
  for(const i of [-1,1]){
    g.save();g.translate(i*16+walk*9*i,116-Math.max(0,i*walk)*6-(jump&&i===1?6:0));
    g.rotate(walk*i*.48);
    dot(0,0,12,6.6,gradient(-7,7,'#d38441','#803d2b'),ink,2.7);
    dot(4,-2,4,2,'#ffc66e');g.restore();
  }
  g.translate(0,105+bob);g.rotate(tilt+walk*.034+(jump?-.09:0)+hit*.15);g.translate(0,-105);
  if (kind===2||skin>=3) {
    const cloak=skin>=7?['#dc552d','#24c6bb','#c4edff','#5c36ba'][skin-7]:skin===6?rainbow(-46,85,-43,114):skin===5?gradient(86,114,'#5986fa','#392579'):skin===4?gradient(84,116,'#b556ff','#4115b8'):gradient(84,116,'#eb5d61','#971948');
    paint('M-22 80Q-49 86 -71 102L-59 105L-65 113Q-29 119 -9 99Z',cloak,ink,2.8);
    line('M-58 109L-35 107','#ffc348',2.5);
    if(skin===5)goldStar(-50,100,5);
  }
  if(charm===6||charm>=11){
    g.save();g.translate(-4,jump?73:84);g.scale(jump?3.08:2.42,jump?2.05:1.55);accessory(charm,t);g.restore();
  }
  if(skin===7){
    line('M-29 98Q-83 123 -77 71',ink,25);line('M-29 98Q-83 123 -77 71','#e16031',20);
    for(const [x,y] of [[-77,78],[-73,94],[-58,104]])dot(x,y,10,4,'#633246',null,1,x*.022+1.8);
    for(const d of [-1,1]){dot(d*46,16,18,20,'#ffefd5',ink,3);dot(d*46,16,12,14,'#773844')}
  }else if(skin===8){
    paint('M-24 95Q-40 88 -57 100Q-67 82 -81 87L-73 99L-87 110Q-70 117 -56 109Q-36 121 -24 110Z',gradient(85,113,'#a8ffee','#16b9c2'));
  }else if(skin===9){
    paint('M-33 75H-53V112H-31Z','#ddedff');line('M-50 98H-37','#f7642a',6);
  }else if(skin===10&&charm!==6&&charm<11){
    for(const d of [-1,1]){g.save();g.scale(d,1);paint('M26 95Q57 51 87 57Q69 76 80 97Q58 85 49 111Z',gradient(58,104,'#7de4ff','#6425bf'));line('M28 94L81 61L60 92','#b2f4ff',3);g.restore()}
  }
  if(skin===1){
    paint('M-27 92Q-62 111 -78 79Q-80 115 -26 112Z','#4dbb63',ink,2.6);
    for(let i=0;i<5;i++){g.save();g.translate(-56+i*25,Math.abs(i-2)*9+3);g.rotate((i-2)*.31);
      paint('M-13 14L0 -12L13 14Z','#ff9835',ink,2.4);g.restore()}
  }else if(skin===2){
    line('M-23 99Q-81 113 -62 79',ink,14);line('M-23 99Q-81 113 -62 79','#6a4a7a',9);
  }
  if(!kind&&(hat===1||hat===2||skin===2))ears(hat===2?2:1);
  cap(color,Math.sin(phase)*.022-walk*.048,t,opts.twin);
  const body='M-39 83C-43 58 -25 50 -1 50C24 48 42 56 40 79C39 103 27 117 3 117Q-33 119 -39 83Z';
  g.save();g.clip(paint(body,gradient(48,110,'#e9a565','#fff1c3','#fffadf','#ffcc99'),null));
  paint('M-43 80Q-18 101 43 85V123H-44Z',kind===2?'#18558d':kind===1?'#5493d4':[hats[color][2],'#239764','#65416a','#18558d','#7b36b9','#36236a','#7c3b96','#ce4823','#1bbba9','#e2faff','#43358a'][skin],ink,2);
  if(skin===5){
    line('M-22 110L-5 101L3 118L13 101L25 110','#ffea75',2.4);
    sparkle(-15,103,3);sparkle(23,103,3);
  }else if(skin===6){
    paint('M-32 92L5 108L39 92L36 100L5 117L-31 101Z',rainbow(-23,0,29,0),ink,1.8);
    line('M-30 94L5 109L29 99','#fffad6',2.3);
  }else if(suit===2){
    paint('M-32 92L5 108L39 92L36 99L5 115L-31 101Z','#ffcd47',ink,1.8);
    line('M-20 112L29 94',ink,4);
  }else{
    paint('M-19 88L3 121L28 90Z','#fffef1',ink,1.6);
    if(suit===1)paint('M0 97L6 92L11 97L8 101L12 110L5 115L1 108L3 101Z','#e14355',ink,1.8);
    else line('M5 97V116',ink,1.4);
    dot(-14,104,2.7,2.7,'#ffd64e',ink,1.2);dot(24,102,2.7,2.7,'#ffd64e',ink,1.2);
  }
  g.restore();paint(body,null,ink,2.9);
  if(suit!==1) {
    paint('M-33 87Q-4 97 33 88L30 95Q-1 105 -30 95Z',skin===1?'#a6f639':skin===4?'#ff94f3':skin===5?'#9176fd':skin===6?'#fffabe':suit===2?'#cf2f4f':'#ffb318',ink,2);
    dot(5,97,5.4,5.4,'#ffc83a',ink,1.7);dot(5,97,3,3,kind===2?'#35f4e1':'#ffe97d');
  }
  if(skin===7){
    for(const d of [-1,1]){g.save();g.scale(d,1);paint('M1 52Q28 45 38 69L26 86L19 67L5 63Z','#ea6835',ink,1.7);g.restore()}
  }
  if(skin===8)for(let j=0;j<5;j++)paintScale(5+(j-2)*10,103,6,j%2?'#4ce0d1':'#adffdc');
  if(skin===9){
    dot(2,76,44,32,'#92e6ff41','#304568',6);line('M-32 62Q-22 49 0 50','#fff',4);
    dot(44,75,7,12,'#ff9349',ink,2);dot(-42,75,7,12,'#ff9349',ink,2);
  }
  if(skin===10)paint('M6 92L-6 105H3L-1 117L16 101H7L13 92Z','#f9ff85',ink,1.6);
  face(suit,(t+kind*.72)%3.85<.11,!!hurt,happy||hit>.5);
  if(skin===1){
    paint('M-39 68Q-45 29 -18 29H20Q45 30 41 68Q-1 45 -39 68Z','#68c75a',ink,2.6);
    for(const i of [-1,1]){dot(19*i,40,9,10,cream,ink,2.2);dot(18*i,40,4,6,ink)}
    paint('M-32 60L-24 72L-17 56M31 60L24 72L17 56',cream,ink,1.6);
    line('M-31 65L-26 67','#349550',2);
  }
  if(skin===2){
    for(const i of [-1,1]){
      g.save();g.scale(i,1);line('M27 76L43 70M29 82L46 83M28 87L42 93',ink,2);
      g.restore();
    }
    paint('M1 75L9 75L5 80Z','#f28798',ink,1);dot(6,100,6,6,'#ffc129',ink,1.6);
  }
  if(skin===4){
    line('M-37 62Q0 44 39 61','#7130b3',5);line('M-37 62Q0 44 39 61','#ffdf51',2);
    paint('M4 49L10 56L4 64L-2 56Z','#69ffff',ink,1.6);
  }else if(skin===5){
    line('M-35 60Q-9 48 35 58','#351c69',6);
    line('M-35 59Q-9 47 35 57','#ffc951',2.3);
    moon(2,53,9);goldStar(11,51,4);goldStar(5,98,7);
  }else if(skin===6){
    paint('M-40 61Q-9 43 40 59L34 65L18 57L5 64L-10 56L-33 67Z',rainbow(-32,0,35,0),ink,2.2);
    goldStar(4,55,8);sparkle(5,98,5);
  }
  g.save();g.translate(-36,93+walk*4-(jump?7:0));g.rotate(.4+walk*.35);
  dot(-4,1,8,7.4,'#ffdaa3',ink,2.3);g.restore();
  g.save();g.translate(41+hit*6,91-(jump?8:0)-walk*3);
  g.rotate((opts.raise?-1.04:kind===0?-.82:kind===1?-.43:-.36)+Math.sin(phase)*.045+hit*1.19);
  held(g,weapon,t);
  g.restore();
  if (kind===2||charm) {
    g.save();g.translate(-40,35);g.rotate(-.48);
    if(charm===6||charm>=11)g.scale(.54,.54);
    accessory(kind===2?3:charm,t);g.restore();
  }
  g.restore();
}
function boomerang(grade){
  const [base,trim,tip]=[
    ['#ffb727','#613224','#ffec7a'],['#47d4ff','#2556b4','#e2ffff'],
    ['#ff5439','#a32948','#ffda42'],['#845bff','#4b268d','#67ffec']
  ][grade-1];
  const shape=[
    'M-51 -13Q-59 -24 -45 -25L-5 1Q0 5 5 1L45 -25Q59 -24 51 -13L12 24Q0 34 -12 24Z',
    'M-56 -28L-21 -15L-26 -23L0 0L26 -23L21 -15L56 -28L40 1L30 -1L31 8L0 30L-31 8L-30 -1L-40 1Z',
    'M-56 -29Q-45 -12 -22 -12L-31 -23L0 -4L31 -23L22 -12Q45 -12 56 -29Q47 12 22 12L25 18L0 32L-25 18L-22 12Q-47 12 -56 -29Z',
    'M-53 -20Q-36 -33 -9 -4L0 -10L9 -4Q36 -33 53 -20Q63 -12 46 1L14 17L0 32L-14 17L-46 1Q-63 -12 -53 -20Z'
  ][grade-1];
  paint(shape,gradient(-23,28,tip,base,trim),ink,3.5);
  for(const side of [-1,1]){
    g.save();g.scale(side,1);
    if(grade===1){
      line('M20 -6L28 7M30 -12L38 -3',trim,5);
      line('M9 2L42 -20',cream,2.6);
    }else if(grade===2){
      paint('M11 9L45 -19L36 -3Z',tip,trim,1.8);
      line('M15 14L25 6',cream,3);
    }else if(grade===3){
      paint('M10 7Q32 3 45 -11Q35 11 10 7Z',tip,trim,1.6);
      line('M14 12L20 10',cream,2);
    }else{
      line('M12 5Q29 -21 45 -14',tip,4);goldStar(40,-10,8);
    }
    g.restore();
  }
  dot(0,11,13,13,tip,ink,2.5);
  if(grade===1){dot(-5,10,2,3,ink);dot(5,10,2,3,ink);line('M-3 15Q0 18 3 15',ink,1.8)}
  else if(grade===2)paint('M0 0L7 11L0 22L-7 11Z',base,trim,2);
  else if(grade===3)dot(0,11,8,8,base,trim,2);
  else goldStar(0,11,11);
  sparkle(-5,4,3.5);
}
function item(ctx,x,y,type,grade,t){
  g=ctx;g.save();g.translate(x,y);g.lineCap=g.lineJoin='round';
  if(type==='boom'&&grade)boomerang(grade);
  if(type==='weapon'){g.rotate(-.7);const scale=grade>=5?1.02:1.18;g.scale(scale,scale);g.translate(-36,0);sword(grade,t)}
  if(type==='charm'){const scale=grade>=11||grade===6?1.55:2.1;g.scale(scale,scale);g.translate(0,grade>=11||grade===5?0:4);accessory(grade,t)}
  if(type==='hat'){const z=grade>=7?.68:.78;g.scale(z,z);g.translate(0,grade<=2?-27:-38);if(grade===1||grade===2)ears(grade);cap(capIndex[grade],Math.sin(t*3)*.05,t)}
  if(type==='skin')draw(g,-7,40,grade<=2?69:79,t,{skin:grade,happy:true,hat:grade===1?3:grade===2?1:0});
  g.restore();
}
function held(ctx,weapon,t){
  g=ctx;g.save();g.lineCap=g.lineJoin='round';
  sword(weapon,t);dot(0,0,8,8,gradient(-7,8,cream,'#ffcf8a'),ink,2.5);
  g.restore();
}
window.Mushrooms={draw,item,held};
})();

;
// Original Bellwoods food characters. Artwork is drawn on a 100-unit stage.
(() => {
  'use strict';
  const ink = '#492433', dark = '#351c2a', glaze = '#fffada', peach = '#ff8994';
  let g, blink, pain, power;
  const cache = new Map();
  function path(d) {
    if (typeof d !== 'string') return d;
    if (!cache.has(d)) cache.set(d, new Path2D(d));
    return cache.get(d);
  }
  function paint(d, fill, stroke = ink, width = 2.7) {
    const p = path(d);
    if (fill) { g.fillStyle = fill; g.fill(p); }
    if (stroke) { g.lineWidth = width; g.strokeStyle = stroke; g.stroke(p); }
    return p;
  }
  function line(d, stroke, width = 2) { paint(d, null, stroke, width); }
  function oval(x,y,rx,ry,fill,stroke=null,width=2.7,angle=0) {
    const p = new Path2D();
    p.ellipse(x,y,rx,ry,angle,0,Math.PI*2);
    return paint(p,fill,stroke,width);
  }
  function gradient(top,bottom,...colors) {
    const grad = g.createLinearGradient(0, top, 0, bottom);
    colors.forEach((c,i) => grad.addColorStop(i/(colors.length-1), c));
    return grad;
  }
  function inside(shape,draw) {
    g.save();
    g.clip(path(shape));
    draw();
    g.restore();
  }
  function leaf(x,y,angle=0,scale=1) {
    g.save();
    g.translate(x,y);
    g.rotate(angle);
    g.scale(scale,scale);
    paint('M0 0Q-1 -23 27 -16Q24 5 0 0Z', gradient(-18,0,'#cefb4d','#70ca46','#30a557'),ink,2.4);
    line('M2 -1Q7 -8 18 -11','#298351',1.6);
    line('M7 -12Q10 -15 17 -15','#f6ffac',1.9);
    g.restore();
  }

  // Faces are separate from the body so the same character can blink and react.
  function face(x,y,size,expression='grin',cheek=peach) {
    g.save(); g.translate(x,y); g.scale(size,size);
    for (const side of [-1,1]) {
      g.save(); g.scale(side,1);
      oval(19.6,6,6.7,3.6,cheek);
      line('M17 6.5L18 5M20 6.5L21 5', '#ffdbc7', 1.2);
      if (pain > .3 || blink) {
        line(pain > .3 ? 'M17 -4L11 0L17 3' : 'M10 1Q13 -1 17 1',dark,2.8);
      } else {
        oval(13.7,0,4.05,5.65,dark);
        oval(14,2.7,2.5,1.65,'#794044');
        oval(13.1,-2.4,1.7,1.7,'#fff');
        oval(15.5,.3,.77,.77,glaze);
      }
      if (expression==='imp' || expression==='boss' || power>.35) {
        line('M8 -7Q13 -9 17 -13',dark,2.9);
      } else if (expression==='round') {
        line('M11 -9Q14 -11.5 17 -9',dark,2);
      }
      g.restore();
    }
    if (pain>.3) line('M-4 7Q0 2 4 7',dark,2.4);
    else if (expression==='round' || power>.45) oval(0,5.6,3.1,3.65,dark);
    else if (expression==='cat' || expression==='imp') line('M-7 3Q-5 10 0 4Q5 10 7 3',dark,2.4);
    else if (expression==='grin') {
      paint('M-6 3Q0 5 6 3Q5 11 0 11Q-5 11 -6 3Z',dark,dark,1.7);
      paint('M-3.8 8Q0 5.2 3.8 8Q0 13 -3.8 8Z','#ff8583',null);
    } else line('M-5 3Q0 12 5 3',dark,2.7);
    g.restore();
  }

  function chocolate() {
    paint('M12 11Q12 4 19 4L76 2Q83 2 88 9L92 16L92 82Q92 90 84 91L26 92Q21 92 16 85L10 76Z',
      gradient(5,92,'#d99562','#854036','#642c30'),ink,4.3);
    paint('M10 10Q10 4 16 4L75 3Q82 3 82 10L81 76Q81 82 75 82L15 83Q9 83 9 76Z',
      gradient(5,83,'#f7b779','#b35c40','#933f36'),ink,3.6);
    paint('M14 76L23 64L67 63L78 77Z','#6e3031',null);
    paint('M14 12L22 21L22 64L13 75Z','#ec8a53',null);
    paint('M77 11L67 20L67 63L77 75Z','#813532',null);
    paint('M20 23Q20 17 26 17L64 16Q71 16 71 23L70 59Q70 66 63 66L27 67Q20 67 20 60Z',
      gradient(16,68,'#e68e54','#be6341','#a34735'),'#803731',2);
    line('M14 16L14 11Q14 8 19 8L41 7M47 7L52 7','#ffe59e',3.6);
    line('M25 27Q25 22 29 22L39 21','#ffbd79',3);
    face(45,44,1.24,'cat','#f68177');
  }
  function toast() {
    const outside = 'M12 42C-3 30 6 4 28 5Q49 -1 64 4C92 1 105 27 87 42L87 80Q87 91 77 91L23 91Q12 91 12 80Z';
    paint(outside,gradient(4,91,'#ffc658','#eb8933','#a74128'));
    paint('M18 38C5 28 12 11 29 11Q49 5 66 10C86 7 96 28 81 38L81 76Q81 84 73 84H26Q18 84 18 76Z',
      gradient(7,87,'#fffada','#ffefae','#ffcd72'),'#ba5c28',1.9);
    line('M10 24Q12 11 26 9M32 8L39 7','#ffe996',2.9);
    for (const [x,y,r] of [[24,28,2],[28,24,1.5],[74,66,2],[68,69,1.2],[32,76,2],[25,71,1.2],[71,22,2]]) oval(x,y,r,r,'#efae55');
    paint('M34 21L52 14Q55 13 58 16L65 24Q68 27 63 30L45 37Q42 38 39 35L33 28Q29 23 34 21Z',
      gradient(14,37,'#fff79d','#ffcf30','#f89e1d'),'#ca7623',1.7);
    line('M36 24L53 17L57 20','#fffdeb',2.8);
    face(49,54,1.19);
  }
  function strawberry() {
    const berry = 'M50 22C-14 -8 1 84 45 91Q51 93 58 90C100 80 110 -4 50 22Z';
    paint(berry,gradient(21,92,'#ff944f','#ff4764','#d32950'));
    paint('M12 43C14 78 63 105 88 40Q84 77 56 89Q28 95 12 43Z','#bd24494f',null);
    for (const [x,y] of [[23,37],[74,34],[62,40],[35,37],[19,48],[30,66],[72,64],[59,71],[43,74],[50,82]]) {
      oval(x,y,1.75,2.75,'#c52343'); oval(x,y-.9,1.5,2.25,'#ffe585');
    }
    line('M16 39Q18 25 29 24','#ffdfbe',3.6);
    paint('M49 18Q46 7 38 5Q43 0 48 3Q54 8 55 17','#70ba3f',ink,2.6);
    paint('M49 15Q28 2 21 16Q34 15 37 19Q29 21 31 31Q42 27 46 24Q49 34 57 34L58 23Q69 30 76 25Q71 18 64 17Q70 12 77 14Q70 4 54 14Z',
      gradient(8,35,'#cafa53','#76c544','#299b4d'),ink,2.4);
    line('M30 12Q37 10 42 14M59 14L65 12','#eaff8f');
    face(49,51,1.04,'cat','#ff9890');
  }
  function egg() {
    paint('M20 19Q24 4 41 5C53 -3 65 10 70 19C93 14 100 35 94 46C106 66 94 86 77 85Q64 98 46 88Q24 98 16 80C-1 77 -1 53 8 43Q-1 28 20 19Z',
      gradient(5,93,'#ffffee','#fffcda','#ffcf95'));
    oval(50,50,33,32,gradient(19,82,'#fff360','#ffce2d','#ff8721'),'#c85929',2.1);
    line('M24 36Q29 26 39 24M46 23L48 23','#fffbc2',3.8);
    line('M20 55Q24 74 45 79','#ffe45b',2.4);
    face(49,51,1.07,'round');
  }
  function cookie() {
    paint('M15 22Q20 9 33 8Q44 -1 58 5Q77 2 83 18Q97 26 93 42Q101 56 90 69Q87 84 71 85Q62 97 48 90Q34 96 24 84Q8 82 8 65Q-1 54 6 41Q2 27 15 22Z',
      gradient(4,93,'#ffe18a','#ffba54','#da772d'));
    line('M11 46L12 39Q9 28 20 25Q24 13 36 13L43 9','#fff0a1',3.5);
    for (const [x,y,r] of [[26,24,4.8],[46,15,4.5],[65,22,6.2],[84,42,3.4],[71,69,5],[41,77,5.2],[19,67,3.6],[52,30,2.3]]) {
      g.save(); g.translate(x,y); g.rotate(x); g.scale(r/5,r/5);
      paint('M-4 -4Q0 -7 4 -3Q7 1 3 5Q-4 7 -6 2Z','#8f4834','#622932',2);
      line('M-3 -2Q-2 -4 1 -3','#e88747',1.7); g.restore();
    }
    for (const [x,y] of [[15,40],[20,37],[53,67],[57,73],[63,78],[72,18],[30,72],[37,22]]) oval(x,y,1.6,1.5,'#d9772b');
    face(49,49,1.22,'imp');
  }
  function jelly() {
    const dome = 'M19 33Q21 17 50 17Q79 17 81 33L94 73Q98 88 69 88Q50 97 30 88Q2 90 6 73Z';
    paint(dome,gradient(17,92,'#a7fbff','#54dbea','#5886ee','#8056cf'));
    inside(dome,()=>{
      paint('M21 29L14 73Q16 84 24 82L32 28Z','#dbfaff5c',null);
      paint('M68 30L74 80Q90 87 87 73L80 29Z','#3225be38',null);
      paint('M0 72Q9 86 29 81Q47 90 70 81Q84 85 99 71V99H0Z','#daafff75',null);
    });
    oval(50,29,29.5,10.8,'#ceffffaa','#4795cc',1.6);
    line('M16 61L21 42M14 69L14.5 67M26 29Q29 25 36 25','#fff',3.2);
    line('M51 13Q56 5 63 3',ink,2.8);
    oval(49,19,11,10,gradient(9,28,'#ff848c','#f4335e','#b12355'),ink,2.1);
    oval(45,15,3.2,1.9,glaze,null,0,-.5);
    face(49,58,1.22,'cat');
  }
  function fries() {
    for (const [x,y,a] of [[18,17,-.36],[37,6,-.14],[61,11,.12],[81,15,.39],[30,24,-.12],[51,15,.02],[69,24,.18]]) {
      g.save(); g.translate(x,y); g.rotate(a);
      paint('M-7 0L-3 -3L7 -2L8 46H-6Z',gradient(0,45,'#fff674','#ffc53d','#ff9226'),ink,2.3);
      line('M-4 2L-3 23','#fff9b0',2.3);
      line('M4 1L4 22','#f28b32',2.1); g.restore();
    }
    const box = 'M8 36Q30 47 50 46Q69 47 92 36L83 84Q82 90 76 90L24 90Q18 90 17 84Z';
    paint(box,gradient(36,90,'#ff7d54','#fb434a','#c92146'));
    inside(box,()=>{
      line('M9 42Q49 63 91 42M15 82Q50 88 85 82','#ffdf58',4.4);
      line('M16 49L21 76','#fff3bd',2.4);
    });
    face(49,65,1.09,'grin','#ffae9d');
  }
  function apple() {
    line('M49 32Q52 11 40 5',ink,7.7);
    line('M49 31Q52 11 40 5','#a65d35',3);
    leaf(50,21,-.05);
    paint('M50 29C-6 -2 -5 84 33 91Q41 93 50 88Q61 95 73 89C106 67 95 0 50 29Z',
      gradient(21,92,'#edff69','#a6de38','#38b45a'));
    line('M16 46Q16 32 29 29M15 54L15.7 52','#ffffd4',4.2);
    line('M36 29Q47 35 59 30','#78b23f',2.6);
    line('M86 54Q81 74 69 81','#beed59',3.1);
    face(49,57,1.2,'boss');
  }
  function cupcake() {
    const liner='M13 43L22 84Q23 90 30 90H71Q77 90 78 84L87 43Z';
    paint(liner,gradient(46,91,'#974eae','#ed98f2','#ba66db'));
    inside(liner,()=>{
      for(let i=-3;i<=3;i++){
        g.beginPath(); g.moveTo(50+11*i,50); g.lineTo(50+8*i,90); g.lineWidth=4; g.strokeStyle='#ffe3f653'; g.stroke();
      }
    });
    paint('M17 32C13 20 29 18 34 16Q47 14 48 3Q68 8 66 19Q84 21 80 33C96 34 96 57 74 53Q64 61 51 55Q40 61 27 53C8 60 0 38 17 32Z',
      gradient(3,58,'#fff9ea','#ffbcd4','#fc739e'));
    line('M17 32Q35 27 44 31Q65 38 80 33M48 18Q56 21 66 19','#d9477d',2.4);
    line('M26 40L32 43M54 46L56 41','#fff872',3.8);
    line('M36 24L41 21M72 44L76 41','#43cadd',3.5);
    line('M14 45Q14 39 19 38M26 23L31 21',glaze,3);
    face(49,70,1.01,'cat');
  }
  function avocado() {
    const pear='M50 4Q69 4 74 27Q76 34 87 52C105 102 -5 105 13 52Q24 34 26 27Q31 4 50 4Z';
    paint(pear,gradient(5,92,'#8dd63b','#4d9a3b','#187346'));
    g.save(); g.translate(50,46); g.scale(.858,.893); g.translate(-50,-46);
    paint(pear,gradient(4,92,'#e7ff79','#ffef97','#bef24b'),'#457d31',2.1);
    g.restore();
    line('M33 28Q36 13 50 12','#fffece',3.1);
    oval(50,65,17,16,gradient(49,81,'#d6914a','#a75032','#702e2e'),'#773027',2.1);
    line('M39 62Q41 55 49 54','#ffce75',3.3);
    face(49,34,.92,'grin');
  }
  function gimbap() {
    const wrap='M9 37Q11 10 50 8Q91 10 91 38L90 62C89 101 11 101 10 62Z';
    paint(wrap,gradient(31,92,'#356366','#153b46','#122333'));
    line('M15 66Q19 82 42 85M52 86L60 85','#47847a',2);
    for(const i of [-1,1]){
      oval(50+i*40,69,6,8,'#203d45',ink,2,i*.6);
      oval(50+i*41,66,2,3,'#66948b');
    }
    oval(50,40,41,37,gradient(3,79,'#4c8e75','#11353c'),ink,2.5);
    oval(50,40,36.5,33,gradient(7,73,'#fff','#fff8df','#ffd69d'),'#142e36',1.8);
    for(let j=0;j<28;j++){
      const a=j*.2244;
      oval(50+32*Math.cos(a),40+28*Math.sin(a),3.3,1.65,j%3?'#fffef2':'#edcda2',null,0,a+.7);
    }
    paint('M26 32Q29 20 41 19L46 33L33 39Z','#56b447','#215943',1.7);
    paint('M39 18L54 15L58 30L44 34Z','#ffdd38','#c07618',1.7);
    paint('M55 17L70 23L63 35L54 31Z','#ff8d30','#be521c',1.7);
    paint('M69 24L76 35L67 39L62 33Z','#ff8699','#983d4d',1.7);
    line('M32 29L37 24M45 22L51 21M60 22L65 24','#fff6a7',2.5);
    face(50,48,1.02,'cat','#ff8b88');
    for(const [x,y] of [[25,78],[39,82],[46,84],[67,78],[75,76],[84,69]])
      oval(x,y,2,1,'#fddea2',null,0,x);
    leaf(49,9,-.03,.56);g.save();g.translate(49,8);g.scale(-1,1);leaf(0,0,.25,.46);g.restore();
  }
  function iceCream() {
    const cone = 'M21 40L38 85Q39 91 50 91Q61 91 62 85L79 40Z';
    paint(cone,gradient(48,90,'#d78230','#ffcf6c','#efa24b'));
    inside(cone,()=>{
      for(const s of [-1,1]) {
        g.save(); g.translate(50,0); g.scale(s,1);
        for(let i=-5;i<=1;i++) {
          g.beginPath(); g.moveTo(i*12,40); g.lineTo(i*12+55,95);
          g.strokeStyle='#bd632a'; g.lineWidth=2; g.stroke();
        }
        g.restore();
      }
    });
    paint('M17 38Q15 11 41 6Q77 -5 83 38C96 45 87 60 77 56Q72 64 63 59Q59 69 50 61Q41 68 34 60Q24 65 21 56C8 60 4 44 17 38Z',
      gradient(6,65,'#bdfff2','#67e4c7','#32c2bd'));
    for (const [x,y,r] of [[36,19,2.4],[45,12,2.2],[61,16,3],[73,27,2],[24,34,1.8],[31,54,2.6],[54,56,2],[78,47,2.2]]) {
      oval(x,y,r*1.2,r,'#783939',ink,1.3,x);
    }
    line('M22 29Q26 16 37 13M15 46Q15 43 18 43','#effff2',3.6);
    face(49,37,1,'imp','#ff9eae');
  }
  function burger() {
    paint('M10 66L12 79Q13 91 38 91H62Q87 91 88 79L90 66Z',
      gradient(68,91,'#c75e2c','#f59835','#ffc256'));
    paint('M11 54Q3 57 6 67Q8 76 22 76H79Q95 76 95 63Q94 56 89 54Z',
      gradient(53,77,'#d37d37','#894032','#672b29'));
    line('M14 68L19 69M26 68L29 68M74 67L81 67','#b95c3f',2.5);
    paint('M9 51L18 61L32 60L43 68L58 60L70 61L77 67L92 53Z','#ffcb27',ink,2.1);
    paint('M10 42Q-4 55 10 57Q13 62 22 55Q30 62 38 55Q48 61 57 55Q63 59 74 55Q81 62 87 55Q104 58 90 43Z',
      gradient(42,59,'#64b22d','#c2eb32'),ink,2.2);
    paint('M7 38C12 -8 88 -8 93 38Q96 49 84 49H16Q4 49 7 38Z',
      gradient(4,48,'#ffe886','#ffad41','#ed722e'));
    line('M13 32Q17 18 33 12','#ffeca0',3.2);
    for(const [x,y] of [[31,19],[55,10],[48,16],[70,17],[78,23],[40,10]]) oval(x,y,3,1.4,glaze,null,1,-.4+Math.sin(x));
    face(49,31,1.09,'grin');
  }
  function pineapple() {
    paint('M31 38Q33 27 21 17Q32 14 40 21Q39 11 32 5Q44 4 50 16Q54 4 68 2Q61 11 60 20Q68 13 78 16Q67 28 69 38Z',
      gradient(3,36,'#d2fb4f','#86ca3d','#208d4c'),ink,2.5);
    line('M46 29L40 21M55 29L60 20','#358038',2.3);
    const body='M16 54Q17 26 50 26Q83 26 84 54V66Q84 91 50 91Q16 91 16 66Z';
    paint(body,gradient(26,91,'#fff274','#ffd13b','#ff9326'));
    inside(body,()=>{
      for (let row=0;row<5;row++) for(let i=0;i<4;i++){
        const x=14+i*19+(row%2)*10, y=33+row*12;
        if (x<22 || x>78 || (y>=45 && y<=69 && x>24 && x<76)) continue;
        g.save(); g.translate(x,y);
        paint('M-6 -2Q0 1 6 -2L0 4Z','#de7727',null);
        line('M-4 -4L0 -2L4 -4','#fff59b',1.8); g.restore();
      }
    });
    line(body,ink,2.7);
    line('M22 52Q23 38 33 34',glaze,3.3);
    face(49,57,1.07,'imp');
  }
  function pizza() {
    const slice='M7 26Q49 3 93 26L58 87Q51 96 43 87Z';
    paint(slice,gradient(18,92,'#ffdf44','#ffba27','#f07521'));
    paint('M12 24H88L81 44Q81 60 75 59Q71 59 71 54L57 79Q55 84 52 80L38 64Q36 75 31 72Q28 71 28 62L28 53Z',
      gradient(22,83,'#ffcd26','#ffea69','#ffbe22'),'#b54f27',1.8);
    for(const [x,y,r] of [[27,29,6.1],[72,29,5.6],[49,68,6],[53,29,3.6]]) {
      oval(x,y,r,r*.86,'#fc4e40','#a33435',1.8);
      oval(x-1,y-2,r*.58,1.25,'#ff9160',null,1,-.55);
    }
    paint('M10 30C0 29 0 16 7 13Q51 -6 93 13C101 17 99 30 90 30Q49 13 10 30Z',
      gradient(5,30,'#ffdd71','#f99839','#c75627'));
    line('M9 21Q12 16 29 12M36 11L45 10','#fff4ae',3.3);
    line('M58 13L65 15M75 17L81 19','#c45e28',2.4);
    face(49,47,.9,'boss');
  }
  function bacon() {
    const strip='M23 7Q22 4 26 4L61 3Q65 3 67 6C87 32 59 37 73 69Q77 79 76 87Q76 91 73 91L38 91Q34 91 34 88C36 72 23 64 28 43C31 29 33 26 23 7Z';
    const fat='M31 2C51 31 27 41 39 68Q44 80 43 95L53 95Q54 81 48 66C38 40 61 28 39 1Z';
    const ribbon='M51 2C69 31 46 41 58 67Q63 78 62 94L68 94Q69 80 64 67C52 39 75 31 58 1Z';
    paint(strip,gradient(4,91,'#ff815d','#ff6268','#ed3f54','#cb283f'));
    inside(strip, () => {
      paint(fat,gradient(5,91,'#fff7ca','#fff0c3','#ffbc8f'),'#d9393d',.8);
      paint(ribbon,gradient(4,91,'#ffdd9e','#ffe6b9','#ffb17e'),'#dc4246',.8);
      paint('M23 17Q41 10 73 12L69 2H22Z','#ffce8960',null);
      paint('M25 46Q52 42 74 46L75 54Q48 51 25 59Z','#941a3b28',null);
      paint('M29 82Q46 76 78 84L79 93H32Z','#84132b47',null);
      line('M28 8Q44 7 60 7M64 8L66 11','#fff1ba',2.1);
      line('M31 48Q29 55 32 61M33 65L34 67','#ffc9a3',1.8);
      line('M69 70L71 76M72 79L72 80','#ff8f7e',1.8);
      line('M39 87Q57 86 69 87','#ffca84',1.4);
    });
    line(strip,ink,2.25);
    face(51,31,.763,'boss','#ff9091');
  }

  // The last boss follows the tall, wavy silhouette in the pencil sketch.
  const cast = [
    [chocolate,'Chocolate',.84,21], [toast,'Toast',.91,19],
    [strawberry,'Strawberry',.83,13], [egg,'Egg',.98,18],
    [cookie,'Cookie',.91,17], [jelly,'Jelly',.91,19],
    [fries,'Fries',.86,17], [apple,'Apple',.84,15],
    [cupcake,'Cupcake',.84,14], [avocado,'Avocado',.80,14],
    [gimbap,'Gimbap',.82,17], [iceCream,'Ice Cream',.8,8],
    [burger,'Burger',.95,19], [pineapple,'Pineapple',.7,15],
    [pizza,'Pizza',.97,7], [bacon,'Bacon',.55,9]
  ];
  function draw(ctx,index,x,y,h,t=0,opts={}) {
    const [body,,,stance] = cast[index+1];
    const still = !!opts.still;
    const phase = still ? 0 : t*3.8 + index*1.3;
    pain = opts.hurt || 0; power = opts.attack || 0;
    blink = !still && (t+index*.713+4)%3.7 < .115;
    const bounce = Math.sin(phase);
    const dir = opts.facing === 1 ? -1 : 1;
    const squash = bounce*.014 + power*.04 - pain*.05;
    const step = (index===-1 ? 1.5 : 1) * Math.sin(phase*1.6);
    g = ctx;
    g.save();
    g.translate(x,y); g.scale(dir*h/100,h/100);
    g.lineJoin='round'; g.lineCap='round';
    for (const side of [-1,1]) {
      const fx = side*stance + step*side, fy = -2.4-Math.max(0,step*side)*1.8;
      g.beginPath(); g.moveTo(side*stance*.93,-21); g.lineTo(fx,fy);
      g.strokeStyle=ink; g.lineWidth=index===-1?4.2:2.8; g.stroke();
      oval(fx-.85,fy, index===-1?5.6:3.8,2.4,ink);
    }
    g.translate(pain*3 - power*2,-9 - bounce*1.5);
    g.rotate(.018*bounce - .12*power + .11*pain);
    g.scale(1-squash,1+squash);
    g.translate(-50,-91);
    body();
    g.restore();
  }

  window.FoodArt = {
    draw,
    names: cast.slice(1).map(entry => entry[1]+' Boss'),
    aspect: i => cast[i+1][2]
  };
})();

;
// Bellwoods' little orchestra. All pitches are MIDI note numbers.
(() => {
  'use strict';
  const tempo = { title: 91, walk: 100, battle: 119, shop: 84, win: 107, pause: 0 };
  const chords = [
    [50, 57, 66, 69], [47, 54, 62, 66], [43, 50, 59, 62], [45, 52, 61, 64],
    [54, 57, 62, 69], [43, 50, 59, 62], [45, 52, 62, 64], [50, 57, 66, 69]
  ];
  // Eight swung eighth notes per bar. Leave room for the player's sounds.
  const song = [
    [74, 0, 78, 81, 0, 78], [0, 0, 76, 0, 74], [71, 0, 74, 0, 81, 0, 79, 78], [76],
    [0, 0, 69, 74, 78, 0, 76], [74, 0, 71, 0, 0, 0, 67], [69, 0, 76, 0, 74, 73], [74],
    [81, 0, 78, 0, 0, 74, 76], [78, 0, 0, 0, 74], [79, 78, 74, 0, 71, 0, 69], [0, 0, 73, 0, 76],
    [78, 0, 0, 0, 81, 0, 78, 76], [74, 0, 0, 0, 71], [0, 0, 69, 0, 73, 76], [74, 0, 69, 0, 62]
  ];
  let ctx, output, music, noise, timer, next, step = 0;
  let awake = false, enabled = true, mode = 'title';
  const hz = n => 440 * 2 ** ((n - 69) / 12);
  const active = () => ctx && enabled && !document.hidden;

  function voice(bus, source, time, length, volume) {
    const env = ctx.createGain();
    env.gain.setValueAtTime(0, time);
    env.gain.linearRampToValueAtTime(volume, time + .009);
    env.gain.exponentialRampToValueAtTime(.0001, time + length);
    source.connect(env).connect(bus);
    source.start(time);
    source.stop(time + length + .01);
  }

  function note(bus, time, key, length, volume, end = key, type = 'sine') {
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(hz(key), time);
    if (end !== key) osc.frequency.exponentialRampToValueAtTime(hz(end), time + length * .61);
    voice(bus, osc, time, length, volume);
  }

  function mallet(bus, time, key, length, volume) {
    note(bus, time, key, length, volume);
    note(bus, time, key + 12, length * .46, volume * .24);
    note(bus, time, key + 24, .085, volume * .07);
  }

  function beat(i, time) {
    const bar = (i >> 3) % song.length, j = i % 8;
    const battle = mode === 'battle';
    const [bass, fifth, a, b] = chords[bar % 8];
    if (j === 0 || j === 4 || (battle && j === 7))
      note(music, time, j === 4 ? fifth : bass, battle ? .33 : .65, .114, undefined, 'triangle');
    if (j === 2 || (j === 6 && (battle || bar % 2 === 0))) {
      mallet(music, time, a, .42, .055);
      mallet(music, time + .035, b, .42, .043);
    }
    if (battle && (j === 1 || j === 5)) note(music, time, fifth + 12, .17, .046);
    const key = song[bar][j];
    if (key) {
      const pitch = mode === 'shop' ? key - 12 : key;
      mallet(music, time, pitch, song[bar][j + 1] ? .34 : .9, battle ? .073 : .105);
      note(music, time + .18, pitch, .44, .014);
    }
    if (!battle && j === 3 && (bar === 3 || bar === 11)) {
      note(music, time, 87, .2, .026, 95);
      note(music, time + .2, 92, .24, .021, 86);
    }
  }

  // Schedule against the audio clock so frame-rate changes don't affect rhythm.
  function schedule() {
    if (!active() || !music || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    if (next < now) next = now + .015;
    while (next < now + .12) {
      beat(step, next);
      next += (step % 2 ? .87 : 1.13) * 30 / tempo[mode];
      step = (step + 1) % 128;
    }
  }

  function changeMusic() {
    clearInterval(timer);
    if (music) music.gain.setTargetAtTime(0, ctx.currentTime, .045);
    music = null;
    if (!active() || !tempo[mode]) return;
    music = ctx.createGain();
    music.connect(output);
    next = ctx.currentTime + .18;
    timer = setInterval(schedule, 55);
  }

  function wake() {
    awake = true;
    if (!enabled || document.hidden) return;
    if (!ctx || ctx.state === 'closed') {
      output = music = null;
      clearInterval(timer);
      try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch {}
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (!Audio) return;
      try { ctx = new Audio(); } catch { return; }
      noise = ctx.createBuffer(1, Math.ceil(.17 * ctx.sampleRate), ctx.sampleRate);
      const data = noise.getChannelData(0);
      let value = 0;
      for (let i = 0; i < data.length; i++) {
        value = .87 * value + .13 * (Math.random() * 2 - 1);
        data[i] = value;
      }
    }
    if (ctx.state !== 'running') {
      ctx.resume().then(schedule).catch(() => {});
      const start = ctx.createBufferSource();
      start.buffer = ctx.createBuffer(1, 1, ctx.sampleRate);
      start.connect(ctx.destination);
      start.start();
    }
    if (output) return;
    output = ctx.createGain();
    output.gain.value = .48;
    output.connect(ctx.destination);
    changeMusic();
  }

  function sync() {
    if (!awake) return;
    if (enabled && !document.hidden) return wake();
    if (!ctx) return;
    changeMusic();
    // Don't replay old effects when returning to the game.
    if (output) output.disconnect();
    output = null;
    ctx.suspend().catch(() => {});
  }

  const jingles = {
    coin: [79, 86], clear: [74, 78, 81, 86], chest: [62, 69, 74, 78, 81, 86, 90, 93],
    buy: [76, 78, 83], start: [69, 74, 78, 81], retry: [66, 69, 74], pause: [76, 69]
  };
  const last = Object.create(null);
  function play(id) {
    if (!active() || !output) return;
    const now = ctx.currentTime;
    if (now - last[id] < (id === 'talk' ? .1 : .065)) return;
    last[id] = now;
    if (Object.hasOwn(jingles, id)) {
      const keys = jingles[id];
      keys.forEach((key, i) => mallet(output, now + i * (id === 'coin' ? .065 : .105),
        key, i === keys.length - 1 ? .77 : .34, id === 'chest' ? .155 : .184));
      return;
    }
    switch (id) {
      case 'click': mallet(output, now, 76, .145, .165); break;
      case 'jump': note(output, now, 62, .28, .205, 81); break;
      case 'swing': {
        const air = ctx.createBufferSource();
        air.buffer = noise;
        air.playbackRate.setValueAtTime(.65, now);
        air.playbackRate.linearRampToValueAtTime(1.6, now + .14);
        voice(output, air, now, .145, .45);
        note(output, now, 74, .13, .088, 55);
        break;
      }
      case 'hit':
        note(output, now, 62, .17, .32, 43);
        mallet(output, now + .016, 81, .19, .117);
        break;
      case 'hurt':
        note(output, now, 67, .27, .23, 57, 'triangle');
        note(output, now + .096, 60, .32, .2, 48);
        break;
      case 'talk': note(output, now, 71 + Math.random() * 4, .135, .127, 78); break;
    }
  }

  document.addEventListener('visibilitychange', sync);
  // Some touch browsers only unlock playback at the end of a real gesture.
  for (const event of ['touchend','pointerup','click']) {
    document.addEventListener(event, () => {
      if (!ctx || ctx.state !== 'running' || !output) wake();
    }, {capture:true, passive:true});
  }
  window.addEventListener('pageshow', sync);
  window.addEventListener('focus', sync);
  window.BellAudio = {
    wake, play,
    setEnabled(value) { enabled = Boolean(value); sync(); },
    setMode(value) {
      if (!Object.hasOwn(tempo, value) || value === mode) return;
      mode = value;
      if (mode === 'title' || mode === 'win') step = 0;
      else step = (Math.ceil(step / 8) * 8) % 128;
      changeMusic();
    }
  };
})();

;
// Sweets and solid trail obstacles. Every sprite is positioned by its bottom centre.
(() => {
  'use strict';
  const ink = '#492433', dark = '#351c2a', bark = '#54291c', stem = '#463122';
  const cache = new Map();
  let c;
  function draw(d, fill, edge=ink, width=3.7) {
    let p=d;
    if(typeof d==='string') {
      if(!cache.has(d))cache.set(d,new Path2D(d));
      p=cache.get(d);
    }
    if(fill){c.fillStyle=fill;c.fill(p)}
    if(edge){c.lineWidth=width;c.strokeStyle=edge;c.stroke(p)}
    return p;
  }
  function line(d,color,w=2.7){draw(d,null,color,w)}
  function ellipse(x,y,rx,ry,color,edge=null,stroke=3.5,tilt=0){
    const p=new Path2D();
    p.ellipse(x,y,rx,ry,tilt,0,Math.PI*2);
    return draw(p,color,edge,stroke);
  }
  function grad(a,b,...stops){
    const v=c.createLinearGradient(0,a,0,b);
    stops.forEach((s,i)=>v.addColorStop(i/(stops.length-1),s));
    return v;
  }
  function mirror(fn){
    for(const side of [-1,1]){
      c.save(); c.scale(side,1); fn(); c.restore();
    }
  }
  function face(variant,blink,pain,attack) {
    c.save();c.translate(-2,variant===2?-10:4);
    if(variant===2)c.scale(.92,.92);
    mirror(()=>{
      ellipse(24,8,7.7,4.4,variant===0?'#ffad9a':'#ff8495');
      line('M21 9L22 7M25 9L26 7','#ffe3cc',1.6);
      if(pain>.3)line('M21 -5L14 0L21 4',dark,3.8);
      else if(blink)line('M11 1Q16 -5 21 1',dark,3.6);
      else {
        ellipse(16,0,5.4,7.2,dark);
        ellipse(16,3.4,3.3,2,'#8b4848');
        ellipse(15,-3,2.3,2.3,'#fff');
        ellipse(18,.1,1,1,'#fff9c2');
      }
      if(attack>.3)line('M10 -8L21 -15',dark,3.8);
      else if(variant===1)line('M12 -11Q16 -14 20 -11',dark,2.5);
    });
    if(pain>.3)line('M-5 8Q0 2 5 8',dark,3.2);
    else if(attack>.3 || variant===1)ellipse(0,7,3.8,4.5,dark);
    else if(variant===0)line('M-8 4Q-5 13 0 6Q5 13 8 4',dark,3.1);
    else {
      draw('M-7 3Q0 6 7 3C7 16 -7 16 -7 3Z',dark,dark,2);
      draw('M-4 9Q0 6 4 9Q0 15 -4 9Z','#ff9097',null);
    }
    c.restore();
  }
  function bonbon(t) {
    mirror(()=>{
      c.translate(32,0);c.rotate(Math.sin(t*5)*.07);
      draw('M-4 -8L17 -25Q23 -29 23 -21L20 -10L28 -4L21 5L25 18Q25 25 17 22L-5 8Z',
        grad(-24,22,'#fff4a4','#ff9141','#f34175'));
      line('M6 -3L15 -11M5 2L16 9','#bd274d',2.8);
      line('M10 -14L17 -19','#fff4ce',3);
    });
    const sweet=ellipse(0,0,36,42,grad(-42,42,'#ffb2bd','#ff567e','#ed2962','#bd1f52'));
    c.save();c.clip(sweet);
    draw('M-40 -21Q-19 -15 12 -48L28 -40Q1 -9 -38 -12Z M-24 40Q9 36 40 9L40 23Q18 44 -12 48Z',
      grad(-41,40,'#fffde5','#ffec95','#ffb556'),null);
    line('M-30 -12Q-23 -34 -4 -35M4 -36L8 -35','#fffadb',4.2);
    line('M-30 14Q-26 22 -19 24M25 -23L29 -16','#ffbabc',2.8);
    c.restore();draw(sweet,null);
  }
  function peppermint(){
    const candy=ellipse(0,0,43,43,grad(-43,43,'#fafff8','#e6ffff','#94d8ec'));
    c.save();c.clip(candy);
    const sugar=grad(-43,43,'#91fc99','#00ceab','#00a1c8');
    for(let i=0;i<7;i++){
      draw('M0 0Q-3 -26 22 -41L40 -25Q10 -27 0 0Z',sugar,null);
      c.rotate(2*Math.PI/7);
    }
    c.restore();draw(candy,null);
    line('M-36 -9Q-29 -35 -6 -36M4 -37L9 -36','#fff',4.7);
    line('M12 35Q28 31 35 16','#e5fff597',4);
    ellipse(-19,-20,6,3,'#ffffffd0',null,0,-.58);
  }
  function gummy(){
    const grape=grad(-43,41,'#f3b9ff','#cd73fc','#9551f2','#7034c9');
    mirror(()=>{
      ellipse(28,-27,16,16,grape,ink);
      ellipse(29,-27,9.8,9.8,'#ad4fe0');
      ellipse(26,-37,5.4,2.6,'#fff2ff',null,0,-.25);
    });
    draw('M-34 4C-50 -32 -12 -43 9 -39C37 -36 46 -12 34 4C56 23 41 32 35 31C39 42 26 49 15 42L-15 42C-26 49 -39 42 -35 31C-41 32 -56 23 -34 4Z',grape);
    ellipse(0,23,19,15,grad(8,39,'#a553e9','#eba7ff'));
    mirror(()=>{
      line('M26 12Q16 25 34 31M9 39Q11 27 25 27','#6c2aab',3.1);
      ellipse(22,36,6.8,4.7,'#f4b1ff',null,0,-.12);
      ellipse(33,15,3.4,5.5,'#f8d4ff',null,0,-.42);
    });
    draw('M0 19C-7 9 -17 20 0 31C17 20 7 9 0 19Z','#ff83bc','#743188',2.1);
    line('M-29 -15Q-24 -28 -11 -30M-3 -32L0 -32','#fff3ff',4.8);
  }
  function candy(ctx,variant,x,y,h,t=0,opts={}){
    c=ctx;
    const {hurt=0,attack=0,facing=-1,still=false}=opts;
    const phase=still?0:t*4.1+variant, step=1.5*Math.sin(phase*1.7);
    const tilt=Math.sin(phase),stretch=tilt*.018+attack*.04-hurt*.07;
    c.save();c.lineJoin=c.lineCap='round';
    c.translate(x,y);c.scale((facing===1?-1:1)*h/100,h/100);
    for(const side of [-1,1]){
      const fx=side*(16+step),fy=-2.4-Math.max(0,side*step)*1.8;
      c.beginPath();c.moveTo(side*15,-24);c.lineTo(fx,fy);
      c.strokeStyle=ink;c.lineWidth=4.2;c.stroke();
      ellipse(fx-1,fy,5.6,2.5,ink);
    }
    c.translate(hurt*4-attack*3,-10-tilt*1.7);
    c.rotate(tilt*.045-attack*.14+hurt*.12);
    c.scale(1-stretch,1+stretch);c.translate(0,-44);
    [bonbon,peppermint,gummy][variant](still?0:t);
    face(variant,!still&&(t+variant*.73)%3.8<.13,hurt,attack);
    c.restore();
  }

  // The obstacles use a 160 x 100 frame, with a common grassy baseline.
  function leafPair(x,y,scale,sway){
    c.save();c.translate(x,y);c.rotate(sway);c.scale(scale,scale);
    draw('M0 0Q-18 2 -21 -16Q-3 -20 0 0Z',grad(-17,1,'#bdeb4c','#3ea632'),stem,3);
    draw('M0 0Q-4 -23 23 -24Q23 -6 0 0Z',grad(-24,0,'#ecff6b','#89ca24','#379131'),stem,3);
    line('M-12 -10L0 -1L15 -16','#43862a',2);
    c.restore();
  }
  function log(t){
    draw('M-47 -67L30 -71L47 -70Q70 -70 72 -37Q76 -7 53 -6L-45 -3Z',
      grad(-74,-6,'#ffb557','#bd682e','#7c3c28','#542a24'),bark,4.3);
    draw('M19 -54Q21 -62 16 -76L30 -81L37 -63Q40 -59 50 -55',
      grad(-76,-53,'#e49343','#b35724'),bark,3.6);
    ellipse(23,-79,7.4,4.1,'#ffd585',bark,3.2,-.22);
    line('M-29 -63Q-1 -67 14 -65M47 -65L53 -65','#ffdb78',3.5);
    line('M-23 -51L-6 -52Q13 -50 24 -55M51 -51L66 -54M-23 -32Q-4 -36 6 -31Q17 -25 31 -32Q43 -38 60 -36M-22 -17Q8 -13 32 -19M46 -16L65 -19','#74311d',3.2);
    line('M-11 -47L-4 -47M27 -46Q43 -45 59 -48M-16 -28L0 -27M35 -29L49 -32','#e5994a',2.6);
    ellipse(13,-39,9,6,'#73361b','#5e311c',2.8);ellipse(13,-39,4,2.5,'#c57633');
    ellipse(-46,-35,28,32,grad(-67,-4,'#dc7933','#7a3920'),bark,4.3);
    ellipse(-47,-35,23,27,grad(-62,-8,'#fff297','#fbb85a','#ec8c39'),'#743819',3);
    line('M-44 -36Q-42 -44 -50 -43C-60 -41 -55 -21 -47 -23C-31 -24 -31 -54 -47 -54Q-67 -54 -65 -31M-51 -14L-46 -22M-26 -47L-33 -44','#b55c2b',3);
    line('M-67 -43Q-65 -54 -55 -57','#fff1a6',3.4);
    leafPair(-10,-66,1.22,.12*Math.sin(t*2.3));
    leafPair(58,-7,.77,.2);
  }
  function stone(t){
    draw('M-68 -8L-76 -28L-62 -63L-31 -83L16 -86L47 -79L70 -50L76 -25L63 -7L7 -3L-32 -5Z',
      grad(-85,-5,'#d5dbef','#8c8fb7','#615780'),'#423047',4.4);
    draw('M-71 -28L-59 -59L-26 -49L-33 -30L-56 -15Z','#b6c6dd',null);
    draw('M-29 -49L13 -64L44 -43L24 -21L-34 -28Z','#a3b6d5',null);
    draw('M44 -43L66 -49L72 -25L61 -11L25 -9L25 -21Z','#544a71',null);
    draw('M-65 -9L-34 -28L26 -21L0 -6Z','#706992',null);
    line('M-53 -19L-35 -30L-28 -49M-17 -28L18 -24M22 -21L43 -44L58 -48','#535278',3);
    line('M-66 -35L-61 -47M-23 -38L-19 -46L-9 -47M28 -31L34 -38','#e3eeff',4);
    const moss='M-67 -59Q-59 -79 -44 -78Q-42 -91 -26 -89Q-11 -100 4 -94Q18 -97 28 -89Q43 -90 50 -76Q64 -73 64 -57Q63 -50 55 -50Q46 -49 46 -60Q36 -54 28 -61Q17 -53 8 -63Q-1 -58 -13 -63Q-18 -53 -30 -56C-31 -34 -49 -34 -48 -54Q-68 -45 -67 -59Z';
    draw(moss,grad(-94,-44,'#d6f53f','#86c934','#339535','#157246'),'#3c461d',3.8);
    line('M-59 -64Q-54 -74 -41 -72Q-37 -85 -24 -82Q-16 -90 -8 -89M23 -82Q38 -85 43 -73','#dff865',4.7);
    for(const x of [-24,23]){
      c.save();c.translate(x,x<0?-70:-75);c.rotate(.09*Math.sin(t*2+x));
      for(let k=0;k<5;k++){c.rotate(Math.PI*2/5);ellipse(0,-6,4.8,5.4,'#fffadb')}
      ellipse(0,0,4.6,4.6,'#ffb229','#9d6316',1.9);
      c.restore();
    }
    leafPair(-59,-4,.71,-.4);
  }
  function toadstool(x,y,s,color,tilt) {
    c.save();c.translate(x,y);c.rotate(tilt);c.scale(s,s);
    draw('M-9 -4L-6 -20L7 -20L9 -4Q10 1 0 1Q-10 1 -9 -4Z',grad(-21,1,'#c9763e','#fff1a7'),bark,3.3);
    draw('M-22 -17C-24 -27 -11 -41 0 -41C12 -41 24 -29 22 -17Q20 -10 12 -11Q0 -17 -12 -11Q-21 -10 -22 -17Z',
      grad(-39,-12,'#ffc369',color,'#c73139'),bark,3.4);
    ellipse(-9,-29,5.6,4.5,'#fff8da',null,0,-.55);
    ellipse(9,-23,4,4,'#ffedb7');
    c.restore();
  }
  function stump(t){
    draw('M-54 -59Q-54 -21 -75 -13Q-81 -4 -72 -4H-34Q-25 -1 -18 -7Q3 2 23 -7Q32 -1 54 -5Q91 1 74 -14Q51 -22 54 -59Z',
      grad(-65,-4,'#db8744','#ab5432','#662e27'),bark,4.4);
    draw('M-36 -38L-50 -8L-29 -9L-15 -38ZM8 -37L19 -7L36 -7L21 -39ZM39 -41L55 -11L66 -9L49 -47Z','#d07a3b',null);
    line('M-54 -14Q-43 -17 -41 -42M-24 -13L-16 -40M4 -32L7 -16M25 -41Q29 -20 42 -11M45 -38L56 -16','#6a331c',3.4);
    ellipse(-7,-22,7,9,'#74351f','#592517',3,-.45);
    line('M-9 -27L-5 -19M-39 -24L-36 -31M26 -12L22 -21','#f3ae5f',3.2);
    ellipse(0,-58,55,22,grad(-79,-35,'#fff192','#f59342'),bark,4);
    ellipse(0,-58,44,15,'#ffd277','#ac4f20',3);
    ellipse(-3,-57,26,9,'#fcc264','#be652b',2.5);
    line('M-10 -58L-2 -57M34 -47L30 -54M-31 -41L-22 -48','#aa5425',2.5);
    toadstool(-22,-59,.95,'#fb482a',-.2+.02*Math.sin(t*2));
    toadstool(4,-53,.7,'#f9b315',.24+.02*Math.cos(t*2));
    leafPair(33,-61,.99,.08*Math.cos(t*2));
    leafPair(-58,-5,.85,-.12);
    toadstool(55,-5,.72,'#fc4838',.21);
  }
  function obstacle(ctx,variant,x,y,w,h,t=0){
    c=ctx;c.save();c.lineJoin=c.lineCap='round';
    c.translate(x,y);c.scale(w/160,h/100);
    [log,stone,stump][variant](t);
    c.restore();
  }
  window.TrailArt={candy,obstacle};
})();

;
(() => {
'use strict';

const byId=id=>document.getElementById(id);
const canvas=byId('game'), ctx=canvas.getContext('2d',{alpha:false}), ui=byId('ui');
const forest=['woods','falls','grove','blossom','candy','cavern'].map(byId), audio=window.BellAudio;
const clamp=(n,lo,hi)=>Math.max(lo,Math.min(n,hi));
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
function get(key){try{return JSON.parse(localStorage.getItem('Bellwoods.1.'+key))}catch{return null}}
function put(key,value){try{localStorage.setItem('Bellwoods.1.'+key,JSON.stringify(value))}catch{/* Private browsing can disable persistence. */}}
let ko=get('ko')===true, sound=get('sound')!==false, saved=get('run');
const languageNames={en:'English',ko:'한국어',zh:'普通话',yue:'粵語',ar:'العربية',ja:'日本語',es:'Español',fr:'Français'};
let languageCode=get('language')||(ko?'ko':'en'),languageReturn='';
if(!languageNames[languageCode])languageCode='en';
ko=languageCode==='ko';
const languageKeys='Play|New game|Continue|2 players|Settings|How to play|Move|Jump|Attack|Slide|Inventory|Home|Back|Done|Yes|No|Cancel|Save|Paste|Load game|Save code|Choose your hero|Nickname|Room word|Join room|Wings|Boomerangs|Weapons|Suits|Hats|Charms|Keep walking|Check out the shop|Resume|Touch|Joystick|Move joystick|Throw|Power|Cleared|Owned|Out of stock|Equip|Equipped'.split('|');
const languageRows={
  zh:'开始|新游戏|继续|双人游戏|设置|游戏玩法|移动|跳跃|攻击|滑行|背包|主页|返回|完成|是|否|取消|保存|粘贴|读取游戏|存档码|选择角色|昵称|房间名称|加入房间|翅膀|回旋镖|武器|服装|帽子|饰品|继续前进|逛商店|继续游戏|触摸|摇杆|移动摇杆|投掷|攻击力|已通关|已拥有|缺货|装备|已装备',
  yue:'開始|新遊戲|繼續|雙人遊戲|設定|遊戲玩法|移動|跳躍|攻擊|滑行|背包|主頁|返回|完成|係|唔係|取消|儲存|貼上|載入遊戲|存檔碼|揀選角色|暱稱|房間名稱|加入房間|翅膀|迴旋鏢|武器|服裝|帽|飾物|繼續前行|逛商店|繼續遊戲|觸控|搖桿|移動搖桿|投擲|攻擊力|已過關|已擁有|缺貨|裝備|已裝備',
  ar:'العب|لعبة جديدة|متابعة|لاعبان|الإعدادات|طريقة اللعب|تحرك|اقفز|هجوم|انزلاق|الحقيبة|الرئيسية|رجوع|تم|نعم|لا|إلغاء|حفظ|لصق|تحميل اللعبة|رمز الحفظ|اختر شخصيتك|الاسم|اسم الغرفة|انضم للغرفة|أجنحة|عصا مرتدة|أسلحة|أزياء|قبعات|إكسسوارات|واصل السير|زيارة المتجر|استئناف|لمس|عصا التحكم|انقل عصا التحكم|ارمِ|القوة|المراحل المكتملة|مملوك|نفد المخزون|تجهيز|مجهز',
  ja:'あそぶ|はじめから|つづける|ふたりであそぶ|せってい|あそびかた|いどう|ジャンプ|こうげき|スライド|もちもの|ホーム|もどる|かんりょう|はい|いいえ|キャンセル|ほぞん|はりつけ|ゲームをよみこむ|セーブコード|キャラクターをえらぼう|なまえ|へやのことば|へやにはいる|つばさ|ブーメラン|ぶき|ふく|ぼうし|アクセサリー|すすむ|おみせをみる|さいかい|タッチ|ジョイスティック|ジョイスティックをうごかす|なげる|パワー|クリア|もっている|うりきれ|そうび|そうびちゅう',
  es:'Jugar|Juego nuevo|Continuar|2 jugadores|Ajustes|Cómo jugar|Mover|Saltar|Atacar|Deslizarse|Inventario|Inicio|Volver|Listo|Sí|No|Cancelar|Guardar|Pegar|Cargar partida|Código de guardado|Elige tu personaje|Apodo|Nombre de sala|Unirse a la sala|Alas|Bumeranes|Armas|Trajes|Sombreros|Accesorios|Seguir caminando|Visitar la tienda|Reanudar|Táctil|Palanca|Mover palanca|Lanzar|Poder|Superado|Comprado|Agotado|Equipar|Equipado',
  fr:'Jouer|Nouvelle partie|Continuer|2 joueurs|Réglages|Comment jouer|Bouger|Sauter|Attaquer|Glisser|Inventaire|Accueil|Retour|Terminé|Oui|Non|Annuler|Enregistrer|Coller|Charger la partie|Code de sauvegarde|Choisis ton personnage|Surnom|Nom de la salle|Rejoindre la salle|Ailes|Boomerangs|Armes|Tenues|Chapeaux|Accessoires|Continuer à marcher|Visiter la boutique|Reprendre|Tactile|Joystick|Déplacer le joystick|Lancer|Puissance|Terminé|Possédé|Rupture de stock|Équiper|Équipé'
};
const languageTables=Object.fromEntries(Object.entries(languageRows).map(([code,row])=>[code,Object.fromEntries(languageKeys.map((key,i)=>[key,row.split('|')[i]]))]));
// Additional game text translated automatically. The original hand-written labels take priority.
const moreTranslations={"zh":{" +1 spare heart":"+1 条备用心"," coins":" 金币"," ✦ Epic":" ✦ 史诗级"," ✦ Flight":" ✦ 飞行"," ✦ Mythic":" ✦ 神话级","15 bosses cleared":"已击败 15 个 Boss","2 players":"2名玩家","Above a boss? Jump!":"在老大上方？跳跃！","Attack":"攻击","Attack moves to the other side.":"攻击移至另一侧。","Back":"返回","Back to treasure":"返回宝藏","Be a mushroom":"成为蘑菇","Be the boss":"成为老大","Beat 15 food bosses to find the treasure!":"击败15个美食大BOSS，找到宝藏！","Beat the sweets first!":"先打败糖果！","Bigger screen":"更大的屏幕","Blocked!":"被挡住了！","Boss cleared!":"大BOSS已击败！","Boss form! +18 power":"大BOSS形态！+18点能量","Both players need to reach the edge":"两位玩家都需要到达边缘","Cancel":"取消","Check Wi-Fi and try Join room again.":"请检查 Wi-Fi，然后再次尝试加入房间。","Check out the shop":"查看商店","Check the play code and try again.":"请检查游戏代码，然后重试。","Check your code and try again.":"请检查您的代码，然后重试。","Choose Continue on both devices and use the same room word.":"在两台设备上都选择“继续”，并使用相同的房间词。","Choose Rejoin on both devices to continue from your checkpoint.":"在两台设备上选择“重新加入”，以从您的检查点继续。","Choose your gear, then resume.":"选择您的装备，然后继续。","Choose your hero":"选择你的英雄","Cleared":"已通关","Click a sweet to aim!":"点击一颗糖果来瞄准！","Connect the Mac to Wi-Fi.":"将 Mac 连接到 Wi-Fi。","Connected! Both players need to choose Continue.":"已连接！两位玩家都需要选择“继续”。","Connected! Your friend needs to tap Join room.":"已连接！您的好友需要轻点“加入房间”。","Connecting to the Mac…":"正在连接到Mac……","Connecting… Choose your hero next.":"正在连接……接下来请选择您的英雄。","Connection lost. Join the same room again.":"连接已断开。请再次加入同一房间。","Continue":"继续","Continue together?":"一起继续？","Copied!":"已复制！","Copy":"复制","Copy a Bellwoods save code first.":"请先复制一个Bellwoods存档码。","Copy link":"复制链接","Ctrl/Cmd+C":"Ctrl/Cmd+C","Done":"完成","Don’t worry!":"别担心！","Drag":"拖动","Drag anywhere on the right. Swipe up to jump or down to slide.":"拖动到右侧的任意位置。向上滑动以跳跃，或向下滑动以滑行。","Drag on the right to move":"向右拖动以移动","Drag on the right to move. Swipe up twice to flip or down to slide.":"向右拖动以移动。向上滑动两次以翻转，或向下滑动以滑动。","Drag the joystick":"拖动摇杆","Equip":"装备","Equip ":"装备 ","Equipped":"已装备","Extra hearts heal you every 4 seconds.":"额外的心形图标每4秒为你恢复一次生命值。","Face the sweets and hold Attack!":"面对糖果，长按攻击！","Face the sweets. Hold Space to attack!":"面对糖果。按住空格键进行攻击！","Fast taps may show the warning.":"快速点击可能会显示警告。","Fight with me":"和我一起战斗","Fill up 1 heart":"补满1颗心","Fill up 3 hearts":"充满3颗心","Friend":"好友","Friend disconnected":"好友已断开连接","Full screen":"全屏","Game link":"游戏链接","Go alone":"独自前往","Go back":"返回","Go on alone":"独自前进","Got it!":"知道了！","Harry":"哈利","Harry’s Shop":"哈利的商店","Hearts filled!":"心已填满！","Help me find the Treasure of Bellwoods! 15 food bosses guard the chest.":"帮我找到贝尔伍兹的宝藏！15个食物老大守卫着宝箱。","Hey, <bdi id=\"greeting\"></bdi>! Can you help now?":"嘿， <bdi id=\"greeting\"></bdi>！你现在能帮忙吗？","Hi, <bdi id=\"greeting\"></bdi>! I’m Rohani. Can you help me?":"嗨， <bdi id=\"greeting\"></bdi>！我是罗哈尼。你能帮我吗？","Hold Attack":"长按攻击","Hold code":"长按代码","Hold the box and choose Paste.":"按住方框并选择“粘贴”。","Hold to attack":"长按以攻击","Hold ↑ to fly for 4s":"长按↑以飞行4秒","Hold ↑ to fly. Land to recharge!":"长按↑以飞行。落地即可充电！","Home":"主页","How to play":"如何游玩","In Safari, tap Share → Add to Home Screen. Turn on Open as Web App if shown. Tap Add, then open the mushroom icon.":"在 Safari 中，轻点“分享”→“添加到主屏幕”。如果显示“以 Web 应用形式打开”，请将其打开。轻触“添加”，然后打开蘑菇图标。","Inventory":"库存","Join":"加入","Join room":"加入房间","Joystick":"摇杆","Jump":"跳跃","Jump twice to flip":"跳跃两次以翻转","Keep a copy of your save code before switching.":"在切换之前，请保留一份您的存档代码。","Keep going? The bosses get stronger!":"要继续吗？Boss会变得更强！","Keep walking":"继续前进","Keep your gear and face stronger bosses!":"保留你的装备，迎战更强大的头目！","Lead the way":"带路","Let’s go!":"我们走吧！","Load game":"载入游戏","Low on hearts? Visit the shop!":"红心不足？快去商店看看！","Minky":"貂皮绒","More items":"更多物品","Move":"移动","Move joystick":"移动摇杆","Move the joystick. Push up twice to flip or down to slide.":"移动摇杆。向上推两次以翻转，或向下推以滑动。","Movement controls":"移动控制","Mushroom cap":"蘑菇帽","Mushroom form":"蘑菇形状","Mute":"静音","New adventure?":"新冒险？","New game":"新游戏","New gear adds an empty heart, up to 15.":"新装备增加一个空心，最多15个。","Next":"下一个","Nickname":"昵称","No":"否","On the same Wi-Fi, open Bellwoods, tap 2 players and enter this play code.":"在同一Wi-Fi网络下，打开Bellwoods，轻触“2名玩家”，然后输入此游戏代码。","One last boss!":"最后一个大BOSS！","One more try?":"再试一次？","Open inventory":"打开物品栏","Optional QR code":"可选二维码","Out of stock":"已售罄","Owned":"已拥有","Paste":"粘贴","Paste code":"粘贴代码","Paste your save code":"粘贴您的保存代码","Pause":"暂停","Pick a room word to share.":"选择一个房间词语来分享。","Pick saves from the same checkpoint.":"从同一个检查点选择存档。","Play":"游玩","Play code":"游玩代码","Play here":"在此处播放","Play on iPad":"在 iPad 上播放","Play on this Mac":"在此 Mac 上游玩","Play solo":"单人游戏","Play together":"一起玩","Player ":"玩家 ","Power":"力量","Press N to throw. Catch it and throw again!":"按N键投掷。接住它，再投掷一次！","Press ↑ to jump!":"按↑键跳跃！","Press ↑ twice to flip. Press H for inventory.":"按两次↑键翻转。按H查看物品栏。","Previous":"上一个","Previous items":"上一个物品","Push the joystick to move":"推动操纵杆即可移动","Push up and hold to fly!":"向上推并按住即可飞行！","Push up to jump or down to slide.":"向上推以跳跃，或向下推以滑行。","Push up twice to flip":"向上推两次以翻转","Ready! Tap Load game.":"准备就绪！轻触“加载游戏”。","Reconnecting… Game paused":"正在重新连接……游戏已暂停","Rejoin":"重新加入","Reset":"重置","Resume":"继续","Rohani":"罗哈尼","Rohani will":"罗哈尼将","Rohani!":"鲁哈尼！","Room word":"房间词","Round ":"圆形 ","Run faster":"跑快点","Same on both devices":"两台设备上相同","Save":"保存","Save code":"保存代码","See ! above a boss? Jump! Catch flying hearts to heal. Stop attacking to walk past the right edge.":"看到Boss头顶上的“！”了吗？跳跃！抓住飞来飞去的心形来治愈。停止攻击，走过右边缘。","Settings":"设置","Shield ":"盾牌 ","Shop shelves":"商店货架","Show my code":"显示我的代码","Skip to title":"跳至标题","Slide":"滑行","Slide under a jumping boss":"在跳跃的Boss下穿行","Sorry":"抱歉","Spare ":"备用 ","Stage ":"关卡 ","Start":"开始","Start over":"重新开始","Start with 6 hearts":"以6颗红心开始","Start with a shield":"以护盾开始","Starter":"新手","Still waiting? Check the Mac and Wi-Fi, then open ":"还在等待？请检查Mac和Wi-Fi，然后打开 ","Stop attacking":"停止攻击","Stronger hits":"更强力的打击","Sure!":"当然！","Sweets left  ":"剩余糖果  ","Swipe up":"向上滑动","Swipe up and hold to fly":"向上滑动并按住即可飞行","Swipe up to jump!":"向上滑动即可跳跃！","Tap Play here to keep throwing without the full-screen typing warning.":"在此处轻点“开始游戏”，即可继续投掷，而不会出现全屏输入警告。","Tap a sweet to aim!":"轻触糖果以瞄准！","Tap the boomerang beside Attack. It comes back!":"轻触“攻击”旁边的回旋镖。它会飞回来！","That room is full. Pick another word.":"该房间已满。请选择另一个单词。","This code includes your latest gear and hearts.":"此代码包含您最新的装备和红心。","This will replace your saved adventure.":"这将替换您已保存的冒险。","Throw":"投掷","Throw a boomerang":"投掷回旋镖","Time for a break":"是时候休息一下了","To get the code, open Play Together.command on the Mac.":"要获取代码，请在 Mac 上打开 Play Together.command。","Total":"总计","Touch":"触摸","Try again":"请重试","Turn on sound":"开启声音","Turn your phone sideways. If your browser cannot go full screen, use Share and choose Add to Home Screen, then open the game from your home screen.":"将手机横过来。如果您的浏览器无法全屏显示，请使用“分享”并选择“添加到主屏幕”，然后从主屏幕打开游戏。","Turn your screen sideways to play.":"将屏幕横过来即可开始游戏。","Two players · 5 hearts each":"双人游戏 · 每人5颗红心","Use browser full screen":"使用浏览器全屏模式","Use the arrows to pick your gear.":"使用箭头选择您的装备。","Use the same Wi-Fi as the Mac.":"使用与Mac相同的Wi-Fi。","Waiting for a friend…":"正在等待好友……","Waiting for the other player…":"正在等待另一名玩家……","Want a bigger screen?":"想要更大的屏幕吗？","What’s up?":"怎么了？","Would you like to keep going?":"您想继续吗？","Would you like to wait?":"您想等待吗？","Yes":"是","You":"您","You did it!":"你成功了！","You found the treasure!":"你找到了宝藏！","You keep your gear. This time the monsters will move a bit slower.":"你保留了自己的装备。这次怪物会移动得慢一点。","Your friend is still shopping. Choose No to face the next boss on your own.":"你的朋友还在购物。选择“否”，独自面对下一个老大。","Your friend paused":"您的好友已暂停","Your room is ready. Pick a hero and tap Join room.":"您的房间已准备就绪。选择一个英雄，然后轻触“加入房间”。","coins":"金币","iPad screen options":"iPad屏幕选项","★ New ":"★ 新"},"yue":{" +1 spare heart":"+1 備用心臟"," coins":"硬幣"," ✦ Epic":"✦ 史詩級"," ✦ Flight":"✦ 飛行"," ✦ Mythic":"✦ 神話","15 bosses cleared":"15個老闆清咗","2 players":"2 個玩家","Above a boss? Jump!":"喺老闆上面？跳！","Attack":"攻擊","Attack moves to the other side.":"攻擊會移到另一邊。","Back":"返回","Back to treasure":"返去寶藏","Be a mushroom":"做個蘑菇","Be the boss":"做老闆","Beat 15 food bosses to find the treasure!":"打敗 15 位美食老闆尋寶！","Beat the sweets first!":"打啲甜品先！","Bigger screen":"大啲嘅螢幕","Blocked!":"封鎖咗！","Boss cleared!":"老闆清咗！","Boss form! +18 power":"老闆形態！ +18功率","Both players need to reach the edge":"兩個玩家都需要去到邊緣","Cancel":"取消","Check Wi-Fi and try Join room again.":"檢查 Wi-Fi ，然後再試一次加入房間。","Check out the shop":"去睇下間舖頭","Check the play code and try again.":"檢查播放代碼，然後試多一次。","Check your code and try again.":"檢查你嘅代碼，然後試多一次。","Choose Continue on both devices and use the same room word.":"喺兩部裝置上面揀繼續，然後用同一個房間字詞。","Choose Rejoin on both devices to continue from your checkpoint.":"喺兩部裝置上面揀「重新加入」就可以喺你嘅檢查站繼續。","Choose your gear, then resume.":"揀你嘅裝備，然後繼續。","Choose your hero":"揀你嘅英雄","Cleared":"清咗","Click a sweet to aim!":"撳個甜蜜嚟瞄準！","Connect the Mac to Wi-Fi.":"將 Mac 連接到 Wi-Fi 。","Connected! Both players need to choose Continue.":"連接咗！兩個玩家都需要選擇繼續。","Connected! Your friend needs to tap Join room.":"連接咗！你朋友需要㩒一下加入房間。","Connecting to the Mac…":"連接緊 Mac ...","Connecting… Choose your hero next.":"連接緊⋯下一個揀你嘅英雄。","Connection lost. Join the same room again.":"連線斷咗。再次加入同一個房間。","Continue":"繼續","Continue together?":"繼續一齊？","Copied!":"複製咗！","Copy":"複製","Copy a Bellwoods save code first.":"先複製一個貝爾伍德斯嘅儲存代碼。","Copy link":"複製連結","Ctrl/Cmd+C":"按壓/厘米 + C","Done":"搞掂","Don’t worry!":"唔使擔心！","Drag":"拉","Drag anywhere on the right. Swipe up to jump or down to slide.":"拖曳右邊任何位置。向上滑動就可以跳躍，或者向下滑動就可以滑動。","Drag on the right to move":"拖到右邊就可以移動","Drag on the right to move. Swipe up twice to flip or down to slide.":"拖到右邊就可以移動。向上滑動兩次就可以翻轉，向下滑動就可以滑動。","Drag the joystick":"拖曳操縱桿","Equip":"裝備","Equip ":"裝備","Equipped":"裝備咗","Extra hearts heal you every 4 seconds.":"額外嘅心每4秒就會治癒你。","Face the sweets and hold Attack!":"面對甜品，然後抱住攻擊！","Face the sweets. Hold Space to attack!":"面對啲甜品。抱住空間去攻擊！","Fast taps may show the warning.":"快速撳一下可能會顯示警告。","Fight with me":"同我打","Fill up 1 heart":"填滿 1 個心","Fill up 3 hearts":"填滿 3 個心","Friend":"朋友","Friend disconnected":"朋友斷線","Full screen":"全螢幕","Game link":"遊戲連結","Go alone":"一個人去","Go back":"返去","Go on alone":"一個人繼續","Got it!":"明白！","Harry":"哈利","Harry’s Shop":"哈利嘅舖頭","Hearts filled!":"心充滿！","Help me find the Treasure of Bellwoods! 15 food bosses guard the chest.":"幫我搵到鐘木之寶！ 15個美食老闆守住胸口。","Hey, <bdi id=\"greeting\"></bdi>! Can you help now?":"喂，<bdi id=\"greeting\"></bdi> ！你而家可唔可以幫手？","Hi, <bdi id=\"greeting\"></bdi>! I’m Rohani. Can you help me?":"你好，<bdi id=\"greeting\"></bdi> ！我係羅哈尼。你可唔可以幫我？","Hold Attack":"按住攻擊","Hold code":"保留代碼","Hold the box and choose Paste.":"拎住個盒，然後揀「貼上」。","Hold to attack":"撳住嚟攻擊","Hold ↑ to fly for 4s":"按住 ↑ 就可以飛4秒","Hold ↑ to fly. Land to recharge!":"按住 ↑ 就可以飛。土地充電！","Home":"屋企","How to play":"點樣玩","In Safari, tap Share → Add to Home Screen. Turn on Open as Web App if shown. Tap Add, then open the mushroom icon.":"喺 Safari 入面，㩒一下 [ 分享 ] → [ 新增到主畫面 ] 。如果顯示，請開啟「開啟為網絡應用程式」。㩒一下 [ 新增 ] , 然後打開蘑菇圖示。","Inventory":"存貨","Join":"加入","Join room":"加入房間","Joystick":"操縱桿","Jump":"跳","Jump twice to flip":"跳兩次就可以翻轉","Keep a copy of your save code before switching.":"喺切換之前保留你嘅儲存代碼副本。","Keep going? The bosses get stronger!":"繼續行落去？啲老闆越嚟越勁！","Keep walking":"繼續行","Keep your gear and face stronger bosses!":"保留你嘅裝備，面對更強嘅老闆！","Lead the way":"帶頭","Let’s go!":"我哋走啦！","Load game":"載入遊戲","Low on hearts? Visit the shop!":"心低？去間舖頭啦！","Minky":"明基","More items":"更多項目","Move":"喐動","Move joystick":"移動操縱桿","Move the joystick. Push up twice to flip or down to slide.":"移動操縱桿。向上推兩次就可以翻轉，或者向下推就可以滑動。","Movement controls":"動作控制","Mushroom cap":"蘑菇帽","Mushroom form":"蘑菇形式","Mute":"靜音","New adventure?":"新冒險？","New game":"新遊戲","New gear adds an empty heart, up to 15.":"新裝備增加咗個空心，最多15個。","Next":"下一個","Nickname":"綽號","No":"唔得","On the same Wi-Fi, open Bellwoods, tap 2 players and enter this play code.":"喺同一個 Wi-Fi 上面，打開 Bellwoods ，㩒一下 2 個玩家，然後輸入呢個播放代碼。","One last boss!":"最後一個老闆！","One more try?":"再試一次？","Open inventory":"打開庫存","Optional QR code":"可選嘅二維碼","Out of stock":"缺貨","Owned":"擁有","Paste":"貼上","Paste code":"貼上代碼","Paste your save code":"貼上你嘅儲存碼","Pause":"暫停","Pick a room word to share.":"揀一個房間字嚟分享。","Pick saves from the same checkpoint.":"喺同一個檢查點揀儲存。","Play":"玩","Play code":"播放代碼","Play here":"喺呢度玩","Play on iPad":"喺 iPad 上面玩","Play on this Mac":"喺呢部 Mac 上面玩","Play solo":"獨奏","Play together":"一齊玩","Player ":"玩家","Power":"力量","Press N to throw. Catch it and throw again!":"撳 N 就可以拋。捉住佢再拋！","Press ↑ to jump!":"撳 ↑ 就可以跳！","Press ↑ twice to flip. Press H for inventory.":"按 ↑ 兩次就可以翻轉。撳 H 嚟攞庫存。","Previous":"之前","Previous items":"之前嘅項目","Push the joystick to move":"撳操縱桿嚟移動","Push up and hold to fly!":"向上推同按住就可以飛！","Push up to jump or down to slide.":"向上推就可以跳，或者向下推就可以滑動。","Push up twice to flip":"向上推兩次就可以翻轉","Ready! Tap Load game.":"準備好啦！㩒一下載入遊戲。","Reconnecting… Game paused":"重新連線緊⋯遊戲暫停咗","Rejoin":"重新加入","Reset":"重設","Resume":"繼續","Rohani":"羅哈尼","Rohani will":"羅哈尼會","Rohani!":"羅哈尼！","Room word":"房間字","Round ":"一輪","Run faster":"跑快啲","Same on both devices":"兩部裝置都一樣","Save":"保存","Save code":"儲存代碼","See ! above a boss? Jump! Catch flying hearts to heal. Stop attacking to walk past the right edge.":"睇 ！上面有個老闆？跳！捉住飛緊嘅心嚟治癒。停止攻擊，行過右邊。","Settings":"設定","Shield ":"盾","Shop shelves":"商店貨架","Show my code":"顯示我嘅代碼","Skip to title":"跳到標題","Slide":"滑行","Slide under a jumping boss":"滑落跳躍老闆下面","Sorry":"對唔住","Spare ":"後備","Stage ":"階段","Start":"開始","Start over":"重新開始","Start with 6 hearts":"由6個心開始","Start with a shield":"由盾牌開始","Starter":"入門","Still waiting? Check the Mac and Wi-Fi, then open ":"仲等緊？檢查 Mac 同 Wi-Fi ，然後打開","Stop attacking":"停止攻擊","Stronger hits":"更強嘅命中率","Sure!":"梗係！","Sweets left  ":"甜品剩低","Swipe up":"向上滑動","Swipe up and hold to fly":"向上滑動同按住就可以飛","Swipe up to jump!":"向上滑動就可以跳！","Tap Play here to keep throwing without the full-screen typing warning.":"㩒一下呢度嘅播放就可以繼續投擲，而唔使全螢幕打字警告。","Tap a sweet to aim!":"撳一個甜品嚟瞄準！","Tap the boomerang beside Attack. It comes back!":"㩒一下攻擊旁邊嘅回旋彈。佢返嚟喇！","That room is full. Pick another word.":"嗰間房滿咗。揀另一個字。","This code includes your latest gear and hearts.":"呢個代碼包括你最新嘅裝備同心臟。","This will replace your saved adventure.":"呢個會取代你儲存咗嘅冒險。","Throw":"掟","Throw a boomerang":"扔個回旋彈","Time for a break":"係時候休息一下","To get the code, open Play Together.command on the Mac.":"如果要攞到個代碼，喺 Mac 上面打開一齊玩 . 命令。","Total":"全部","Touch":"摸","Try again":"再試多次","Turn on sound":"開聲音","Turn your phone sideways. If your browser cannot go full screen, use Share and choose Add to Home Screen, then open the game from your home screen.":"將你部手機側轉。如果你嘅瀏覽器唔可以全螢幕，用分享同選擇加入主畫面，然後喺你嘅主畫面打開遊戲。","Turn your screen sideways to play.":"將螢幕側轉就可以玩。","Two players · 5 hearts each":"兩個玩家 · 每個5個心","Use browser full screen":"用瀏覽器全螢幕","Use the arrows to pick your gear.":"用箭頭嚟揀你嘅裝備。","Use the same Wi-Fi as the Mac.":"用同 Mac 一樣嘅 Wi-Fi 。","Waiting for a friend…":"等緊朋友 … …","Waiting for the other player…":"等緊另一個玩家 … …","Want a bigger screen?":"想要大啲嘅螢幕？","What’s up?":"你最近點呀？","Would you like to keep going?":"你想唔想繼續行落去？","Would you like to wait?":"你想唔想等下？","Yes":"係","You":"你","You did it!":"你做到喇！","You found the treasure!":"你搵到寶啦！","You keep your gear. This time the monsters will move a bit slower.":"你保留你嘅裝備。今次啲怪物會行得慢啲。","Your friend is still shopping. Choose No to face the next boss on your own.":"你朋友仲買緊嘢。揀唔係就可以自己面對下一個老闆。","Your friend paused":"你朋友暫停咗","Your room is ready. Pick a hero and tap Join room.":"你間房準備好喇。揀一個英雄，然後㩒一下加入房間。","coins":"硬幣","iPad screen options":"iPad 螢幕選項","★ New ":"★ 新"},"ar":{" +1 spare heart":"+1 قلب احتياطي"," coins":" عملات معدنية"," ✦ Epic":" ✦ ملحمي"," ✦ Flight":" ✦ الطيران"," ✦ Mythic":" ✦ أسطوري","15 bosses cleared":"تم التغلب على 15 رئيسًا","2 players":"لاعبان","Above a boss? Jump!":"فوق زعيم؟ اقفز!","Attack":"هجوم","Attack moves to the other side.":"ينتقل الهجوم إلى الجانب الآخر.","Back":"رجوع","Back to treasure":"العودة إلى الكنز","Be a mushroom":"كن فطرًا","Be the boss":"كن الزعيم","Beat 15 food bosses to find the treasure!":"اهزم 15 زعيمًا من أكلة الطعام للعثور على الكنز!","Beat the sweets first!":"اهزم الحلوى أولاً!","Bigger screen":"شاشة أكبر","Blocked!":"تم الحظر!","Boss cleared!":"تم التغلب على الزعيم!","Boss form! +18 power":"شكل الزعيم! +18 قوة","Both players need to reach the edge":"يجب على كلا اللاعبين الوصول إلى الحافة","Cancel":"إلغاء","Check Wi-Fi and try Join room again.":"تحقق من شبكة Wi-Fi وحاول الانضمام إلى الغرفة مرة أخرى.","Check out the shop":"ألقِ نظرة على المتجر","Check the play code and try again.":"تحقق من رمز اللعب وحاول مرة أخرى.","Check your code and try again.":"تحقق من رمزك وحاول مرة أخرى.","Choose Continue on both devices and use the same room word.":"اختر \"متابعة\" على كلا الجهازين واستخدم كلمة الغرفة نفسها.","Choose Rejoin on both devices to continue from your checkpoint.":"اختر \"الانضمام مرة أخرى\" على كلا الجهازين للمتابعة من نقطة التحقق الخاصة بك.","Choose your gear, then resume.":"اختر معداتك، ثم استأنف.","Choose your hero":"اختر بطلك","Cleared":"تم التخليص","Click a sweet to aim!":"انقر على حلوى للتصويب!","Connect the Mac to Wi-Fi.":"قم بتوصيل جهاز Mac بشبكة Wi-Fi.","Connected! Both players need to choose Continue.":"تم الاتصال! يجب على كلا اللاعبين اختيار \"متابعة\".","Connected! Your friend needs to tap Join room.":"تم الاتصال! يجب على صديقك النقر على \"الانضمام إلى الغرفة\".","Connecting to the Mac…":"جارٍ الاتصال بجهاز Mac…","Connecting… Choose your hero next.":"جارٍ الاتصال… اختر بطلك بعد ذلك.","Connection lost. Join the same room again.":"انقطع الاتصال. انضم إلى نفس الغرفة مرة أخرى.","Continue":"متابعة","Continue together?":"هل تريدان المتابعة معًا؟","Copied!":"تم النسخ!","Copy":"نسخ","Copy a Bellwoods save code first.":"انسخ رمز حفظ Bellwoods أولاً.","Copy link":"نسخ الرابط","Ctrl/Cmd+C":"Ctrl/Cmd+C","Done":"تم","Don’t worry!":"لا تقلق!","Drag":"اسحب","Drag anywhere on the right. Swipe up to jump or down to slide.":"اسحب إلى أي مكان على اليمين. اسحب لأعلى للقفز أو لأسفل للانزلاق.","Drag on the right to move":"اسحب إلى اليمين للتحريك","Drag on the right to move. Swipe up twice to flip or down to slide.":"اسحب إلى اليمين للتحريك. اسحب لأعلى مرتين للقلب أو لأسفل للانزلاق.","Drag the joystick":"اسحب عصا التحكم","Equip":"تجهيز","Equip ":"تجهيز ","Equipped":"مجهز","Extra hearts heal you every 4 seconds.":"تعمل القلوب الإضافية على شفائك كل 4 ثوانٍ.","Face the sweets and hold Attack!":"واجه الحلوى واستمر في الهجوم!","Face the sweets. Hold Space to attack!":"واجه الحلوى. اضغط مع الاستمرار على مفتاح المسافة للهجوم!","Fast taps may show the warning.":"قد تؤدي النقرات السريعة إلى عرض التحذير.","Fight with me":"قاتل معي","Fill up 1 heart":"املأ قلبًا واحدًا","Fill up 3 hearts":"املأ 3 قلوب","Friend":"صديق","Friend disconnected":"تم قطع اتصال الصديق","Full screen":"ملء الشاشة","Game link":"رابط اللعبة","Go alone":"اذهب بمفردك","Go back":"عد إلى الوراء","Go on alone":"تابع بمفردك","Got it!":"فهمت!","Harry":"هاري","Harry’s Shop":"متجر هاري","Hearts filled!":"القلوب ممتلئة!","Help me find the Treasure of Bellwoods! 15 food bosses guard the chest.":"ساعدني في العثور على كنز بيلوودز! يحرس الصندوق 15 رئيسًا من رؤساء الطعام.","Hey, <bdi id=\"greeting\"></bdi>! Can you help now?":"مرحبًا،<bdi id=\"greeting\"></bdi>! هل يمكنك المساعدة الآن؟","Hi, <bdi id=\"greeting\"></bdi>! I’m Rohani. Can you help me?":"مرحبًا،<bdi id=\"greeting\"></bdi>! أنا روهاني. هل يمكنك مساعدتي؟","Hold Attack":"الضغط باستمرار على الهجوم","Hold code":"الضغط باستمرار على الرمز","Hold the box and choose Paste.":"اضغط مع الاستمرار على المربع واختر لصق.","Hold to attack":"اضغط مع الاستمرار للهجوم","Hold ↑ to fly for 4s":"اضغط مع الاستمرار على ↑ للطيران لمدة 4 ثوانٍ","Hold ↑ to fly. Land to recharge!":"اضغط مع الاستمرار على ↑ للطيران. اهبط لإعادة الشحن!","Home":"الصفحة الرئيسية","How to play":"كيفية اللعب","In Safari, tap Share → Add to Home Screen. Turn on Open as Web App if shown. Tap Add, then open the mushroom icon.":"في Safari، اضغط على مشاركة → إضافة إلى الشاشة الرئيسية. قم بتشغيل \"فتح كتطبيق ويب\" إذا ظهر. اضغط على \"إضافة\"، ثم افتح أيقونة الفطر.","Inventory":"المخزون","Join":"انضمام","Join room":"الانضمام إلى الغرفة","Joystick":"عصا التحكم","Jump":"قفز","Jump twice to flip":"اقفز مرتين للانقلاب","Keep a copy of your save code before switching.":"احتفظ بنسخة من رمز الحفظ الخاص بك قبل التبديل.","Keep going? The bosses get stronger!":"هل تريد الاستمرار؟ يصبح الزعماء أقوى!","Keep walking":"واصل السير","Keep your gear and face stronger bosses!":"احتفظ بمعداتك وواجه زعماء أقوى!","Lead the way":"تقدّم","Let’s go!":"هيا بنا!","Load game":"تحميل اللعبة","Low on hearts? Visit the shop!":"هل نفدت القلوب لديك؟ تفضل بزيارة المتجر!","Minky":"مينكي","More items":"المزيد من العناصر","Move":"تحريك","Move joystick":"تحريك عصا التحكم","Move the joystick. Push up twice to flip or down to slide.":"حرّك عصا التحكم. ادفع لأعلى مرتين للقلب أو للأسفل للانزلاق.","Movement controls":"عناصر التحكم في الحركة","Mushroom cap":"غطاء على شكل فطر","Mushroom form":"شكل الفطر","Mute":"كتم الصوت","New adventure?":"مغامرة جديدة؟","New game":"لعبة جديدة","New gear adds an empty heart, up to 15.":"تضيف المعدات الجديدة قلبًا فارغًا، بحد أقصى 15.","Next":"التالي","Nickname":"الاسم المستعار","No":"لا","On the same Wi-Fi, open Bellwoods, tap 2 players and enter this play code.":"على نفس شبكة Wi-Fi، افتح Bellwoods، وانقر على لاعبين واكتب رمز اللعب هذا.","One last boss!":"زعيم أخير واحد!","One more try?":"هل تريد محاولة أخرى؟","Open inventory":"فتح المخزون","Optional QR code":"رمز الاستجابة السريعة (QR) اختياري","Out of stock":"نفد من المخزون","Owned":"مملوك","Paste":"لصق","Paste code":"لصق الرمز","Paste your save code":"الصق رمز الحفظ الخاص بك","Pause":"إيقاف مؤقت","Pick a room word to share.":"اختر كلمة غرفة لمشاركتها.","Pick saves from the same checkpoint.":"اختر عمليات الحفظ من نقطة التحقق نفسها.","Play":"تشغيل","Play code":"تشغيل الرمز","Play here":"العب هنا","Play on iPad":"العب على جهاز iPad","Play on this Mac":"العب على جهاز Mac هذا","Play solo":"العب منفردًا","Play together":"العب مع الآخرين","Player ":"اللاعب ","Power":"الطاقة","Press N to throw. Catch it and throw again!":"اضغط على N للرمي. امسكها وارمِها مرة أخرى!","Press ↑ to jump!":"اضغط على ↑ للقفز!","Press ↑ twice to flip. Press H for inventory.":"اضغط على ↑ مرتين للقلب. اضغط على H لعرض المخزون.","Previous":"السابق","Previous items":"العناصر السابقة","Push the joystick to move":"ادفع عصا التحكم للتحرك","Push up and hold to fly!":"ادفع لأعلى واستمر في الضغط للطيران!","Push up to jump or down to slide.":"ادفع لأعلى للقفز أو لأسفل للانزلاق.","Push up twice to flip":"ادفع لأعلى مرتين للقلب","Ready! Tap Load game.":"جاهز! اضغط على تحميل اللعبة.","Reconnecting… Game paused":"جارٍ إعادة الاتصال… تم إيقاف اللعبة مؤقتًا","Rejoin":"الانضمام مرة أخرى","Reset":"إعادة تعيين","Resume":"استئناف","Rohani":"روحاني","Rohani will":"روحاني سوف","Rohani!":"روحاني!","Room word":"كلمة الغرفة","Round ":"دائري ","Run faster":"اركض بشكل أسرع","Same on both devices":"نفس الشيء على كلا الجهازين","Save":"حفظ","Save code":"حفظ الرمز","See ! above a boss? Jump! Catch flying hearts to heal. Stop attacking to walk past the right edge.":"هل ترى ! فوق رئيس؟ اقفز! امسك القلوب الطائرة للشفاء. توقف عن الهجوم للمرور بجانب الحافة اليمنى.","Settings":"الإعدادات","Shield ":"درع ","Shop shelves":"أرفف المتجر","Show my code":"إظهار رمزي","Skip to title":"الانتقال إلى العنوان","Slide":"شريحة","Slide under a jumping boss":"انزلق تحت رئيس يقفز","Sorry":"عذرًا","Spare ":"احتياطي ","Stage ":"المرحلة ","Start":"ابدأ","Start over":"ابدأ من جديد","Start with 6 hearts":"ابدأ بـ 6 قلوب","Start with a shield":"ابدأ بدرع","Starter":"المبتدئ","Still waiting? Check the Mac and Wi-Fi, then open ":"هل ما زلت تنتظر؟ تحقق من جهاز Mac وشبكة Wi-Fi، ثم افتح ","Stop attacking":"توقف عن الهجوم","Stronger hits":"ضربات أقوى","Sure!":"بالتأكيد!","Sweets left  ":"الحلويات المتبقية  ","Swipe up":"اسحب لأعلى","Swipe up and hold to fly":"اسحب لأعلى واستمر في السحب للطيران","Swipe up to jump!":"اسحب لأعلى للقفز!","Tap Play here to keep throwing without the full-screen typing warning.":"اضغط على \"تشغيل\" هنا لمواصلة الرمي دون ظهور تحذير الكتابة بملء الشاشة.","Tap a sweet to aim!":"اضغط على حلوى للتصويب!","Tap the boomerang beside Attack. It comes back!":"اضغط على البوميرانغ بجانب الهجوم. إنه يعود!","That room is full. Pick another word.":"هذه الغرفة ممتلئة. اختر كلمة أخرى.","This code includes your latest gear and hearts.":"يتضمن هذا الرمز أحدث معداتك وقلوبك.","This will replace your saved adventure.":"سيحل هذا محل مغامرتك المحفوظة.","Throw":"ارمِ","Throw a boomerang":"ارمِ البوميرانج","Time for a break":"حان وقت الاستراحة","To get the code, open Play Together.command on the Mac.":"للحصول على الرمز، افتح الأمر Play Together.command على جهاز Mac.","Total":"الإجمالي","Touch":"المس","Try again":"حاول مرة أخرى","Turn on sound":"تشغيل الصوت","Turn your phone sideways. If your browser cannot go full screen, use Share and choose Add to Home Screen, then open the game from your home screen.":"أدر هاتفك إلى الوضع الأفقي. إذا كان متصفحك لا يستطيع الانتقال إلى وضع ملء الشاشة، فاستخدم \"مشاركة\" واختر \"إضافة إلى الشاشة الرئيسية\"، ثم افتح اللعبة من شاشتك الرئيسية.","Turn your screen sideways to play.":"أدر شاشتك جانبيًا للعب.","Two players · 5 hearts each":"لاعبان · 5 قلوب لكل منهما","Use browser full screen":"استخدم المتصفح بوضع ملء الشاشة","Use the arrows to pick your gear.":"استخدم الأسهم لاختيار معداتك.","Use the same Wi-Fi as the Mac.":"استخدم شبكة Wi-Fi نفسها المستخدمة في جهاز Mac.","Waiting for a friend…":"بانتظار صديق…","Waiting for the other player…":"بانتظار اللاعب الآخر..."},"ja":{" +1 spare heart":"スペアハート+1"," coins":" コイン"," ✦ Epic":" ✦ エピック"," ✦ Flight":" ✦ フライト"," ✦ Mythic":" ✦ 神話級","15 bosses cleared":"15体のボスを倒しました","2 players":"プレイヤー2人","Above a boss? Jump!":"ボスの真上にいますか？ジャンプしましょう！","Attack":"攻撃","Attack moves to the other side.":"攻撃が反対側に移動します。","Back":"戻る","Back to treasure":"宝物に戻る","Be a mushroom":"キノコになる","Be the boss":"ボスになろう","Beat 15 food bosses to find the treasure!":"15人のフードボスを倒して宝物を見つけよう！","Beat the sweets first!":"まずお菓子を倒しましょう！","Bigger screen":"より大きな画面","Blocked!":"ブロックされました！","Boss cleared!":"ボスをクリアしました！","Boss form! +18 power":"ボスフォーム！パワー+18","Both players need to reach the edge":"両方のプレイヤーが端に到達する必要があります","Cancel":"キャンセル","Check Wi-Fi and try Join room again.":"Wi-Fiを確認し、もう一度「ルームに参加」を試してください。","Check out the shop":"ショップをチェックする","Check the play code and try again.":"プレイコードを確認して、もう一度お試しください。","Check your code and try again.":"コードを確認して、もう一度お試しください。","Choose Continue on both devices and use the same room word.":"両方のデバイスで「続行」を選択し、同じルームワードを使用してください。","Choose Rejoin on both devices to continue from your checkpoint.":"両方のデバイスで「再参加」を選択して、チェックポイントから続行します。","Choose your gear, then resume.":"装備を選択してから再開してください。","Choose your hero":"ヒーローを選択してください","Cleared":"クリア済み","Click a sweet to aim!":"お菓子をクリックして狙いを定めてください！","Connect the Mac to Wi-Fi.":"MacをWi-Fiに接続します。"},"es":{" +1 spare heart":"+1 vida extra"," coins":" monedas"," ✦ Epic":" ✦ Épico"," ✦ Flight":" ✦ Vuelo"," ✦ Mythic":" ✦ Mítico","15 bosses cleared":"15 jefes derrotados","2 players":"2 jugadores","Above a boss? Jump!":"¿Encima de un jefe? ¡Salta!","Attack":"Atacar","Attack moves to the other side.":"El ataque se desplaza al otro lado.","Back":"Atrás","Back to treasure":"Volver al tesoro","Be a mushroom":"Sé una seta","Be the boss":"Sé el jefe","Beat 15 food bosses to find the treasure!":"¡Vence a 15 jefes de comida para encontrar el tesoro!","Beat the sweets first!":"¡Vence primero a los dulces!","Bigger screen":"Pantalla más grande","Blocked!":"¡Bloqueado!","Boss cleared!":"¡Jefe derrotado!","Boss form! +18 power":"¡Forma de jefe! +18 de poder","Both players need to reach the edge":"Ambos jugadores deben llegar al borde","Cancel":"Cancelar"}};
for(const [code,items] of Object.entries(moreTranslations))languageTables[code]={...items,...languageTables[code]};
// Hand-translated gameplay instructions.
const directTranslations={"ja":{"Stronger hits":"こうげきアップ","Run faster":"はやくはしる","Swipe up and hold to fly":"うえにおしてとびつづける","Start with 6 hearts":"ハート6こではじまる","Start with a shield":"シールドではじまる","Fight with me":"いっしょにたたかう","Lead the way":"みちをあんない","Movement controls":"いどうのせってい","Push up to jump or down to slide.":"うえでジャンプ、したでスライド。","Drag anywhere on the right. Swipe up to jump or down to slide.":"みぎがわをスワイプしていどう。うえでジャンプ、したでスライド。","Move the joystick. Push up twice to flip or down to slide.":"ジョイスティックをうごかそう。うえに2かいでかいてん、したでスライド。","Your room is ready. Pick a hero and tap Join room.":"キャラクターをえらび、へやにはいろう。","Use the same Wi-Fi as the Mac.":"MacとおなじWi-Fiにつなごう。","Connecting to the Mac…":"Macにつないでいます…","Connection lost. Join the same room again.":"せつぞくがきれました。おなじへやにはいってね。","Waiting for a friend…":"ともだちをまっています…","Waiting for the other player…":"もうひとりをまっています…","Reconnecting… Game paused":"さいせつぞくちゅう…ゲームをいちじていし","Your friend paused":"ともだちがきゅうけいちゅう","Beat the sweets first!":"まずはおかしをたおそう！","Above a boss? Jump!":"ボスのうえに！がでたらジャンプ！","Beat 15 food bosses to find the treasure!":"15たいのたべものボスをたおしてたからものをさがそう！","See ! above a boss? Jump! Catch flying hearts to heal. Stop attacking to walk past the right edge.":"ボスのうえに！がでたらジャンプ！ハートをとってかいふく。こうげきをやめてみぎへすすもう。","Time for a break":"ちょっときゅうけい","You did it!":"やったね！","You found the treasure!":"たからものをみつけた！","Keep going? The bosses get stronger!":"つづける？ボスがつよくなるよ！","Would you like to wait?":"まちますか？","Your friend is still shopping. Choose No to face the next boss on your own.":"ともだちはまだおかいものちゅう。「いいえ」でひとりでつぎのボスへすすむよ。","New gear adds an empty heart, up to 15.":"あたらしいそうびでからのハートがふえるよ。さいだい15こ。","Extra hearts heal you every 4 seconds.":"よびのハートで4びょうごとにかいふく。","Fill up 1 heart":"ハートを1こかいふく","Fill up 3 hearts":"ハートを3こかいふく","Hearts filled!":"ハートがかいふくしたよ！","Out of stock":"うりきれ","Copied!":"コピーしたよ！","Try again":"もういちど","Go alone":"ひとりですすむ","Full screen":"ぜんがめん","Pause":"いちじていし","New adventure?":"あたらしいぼうけん？","This will replace your saved adventure.":"いまのぼうけんはうわがきされます。","Paste your save code":"セーブコードをはりつけ","This code includes your latest gear and hearts.":"さいしんのそうびとハートがはいっています。","Check your code and try again.":"コードをかくにんしてね。","Hold the box and choose Paste.":"らんをながくおして、はりつけをえらぼう。"},"es":{"Stronger hits":"Golpes más fuertes","Run faster":"Corre más rápido","Swipe up and hold to fly":"Desliza hacia arriba y mantén para volar","Start with 6 hearts":"Empieza con 6 corazones","Start with a shield":"Empieza con un escudo","Fight with me":"Lucha conmigo","Lead the way":"Guía el camino","Movement controls":"Controles de movimiento","Push up to jump or down to slide.":"Arriba para saltar y abajo para deslizarte.","Drag anywhere on the right. Swipe up to jump or down to slide.":"Desliza a la derecha para moverte. Arriba saltas y abajo te deslizas.","Move the joystick. Push up twice to flip or down to slide.":"Mueve la palanca. Dos veces arriba para girar y abajo para deslizarte.","Your room is ready. Pick a hero and tap Join room.":"Elige un personaje y toca Unirse a la sala.","Use the same Wi-Fi as the Mac.":"Usa la misma red Wi-Fi que la Mac.","Connecting to the Mac…":"Conectando con la Mac…","Connection lost. Join the same room again.":"Se perdió la conexión. Vuelve a entrar en la misma sala.","Waiting for a friend…":"Esperando a un amigo…","Waiting for the other player…":"Esperando al otro jugador…","Reconnecting… Game paused":"Reconectando… Juego en pausa","Your friend paused":"Tu amigo está en pausa","Beat the sweets first!":"¡Vence primero a los dulces!","Above a boss? Jump!":"¿Ves ! sobre un jefe? ¡Salta!","Beat 15 food bosses to find the treasure!":"¡Vence a 15 jefes de comida para encontrar el tesoro!","See ! above a boss? Jump! Catch flying hearts to heal. Stop attacking to walk past the right edge.":"¿Ves ! sobre un jefe? ¡Salta! Atrapa corazones para curarte. Deja de atacar para avanzar por la derecha.","Time for a break":"Hora de descansar","You did it!":"¡Lo lograste!","You found the treasure!":"¡Encontraste el tesoro!","Keep going? The bosses get stronger!":"¿Seguir? ¡Los jefes serán más fuertes!","Would you like to wait?":"¿Quieres esperar?","Your friend is still shopping. Choose No to face the next boss on your own.":"Tu amigo sigue comprando. Elige No para enfrentarte al siguiente jefe a solas.","New gear adds an empty heart, up to 15.":"Cada objeto nuevo añade un corazón vacío, hasta 15.","Extra hearts heal you every 4 seconds.":"Los corazones de reserva curan cada 4 segundos.","Fill up 1 heart":"Llenar 1 corazón","Fill up 3 hearts":"Llenar 3 corazones","Hearts filled!":"¡Corazones llenos!","Out of stock":"Agotado","Copied!":"¡Copiado!","Try again":"Intentar de nuevo","Go alone":"Ir solo","Full screen":"Pantalla completa","Pause":"Pausa","New adventure?":"¿Nueva aventura?","This will replace your saved adventure.":"Esto reemplazará tu aventura guardada.","Paste your save code":"Pega tu código de guardado","This code includes your latest gear and hearts.":"Este código incluye tu equipo y corazones actuales.","Check your code and try again.":"Revisa tu código e inténtalo de nuevo.","Hold the box and choose Paste.":"Mantén pulsado el campo y elige Pegar."},"fr":{"Stronger hits":"Coups plus forts","Run faster":"Cours plus vite","Swipe up and hold to fly":"Glisse vers le haut et maintiens pour voler","Start with 6 hearts":"Commence avec 6 cœurs","Start with a shield":"Commence avec un bouclier","Fight with me":"Combats avec moi","Lead the way":"Montre le chemin","Movement controls":"Commandes de déplacement","Push up to jump or down to slide.":"Vers le haut pour sauter, vers le bas pour glisser.","Drag anywhere on the right. Swipe up to jump or down to slide.":"Glisse à droite pour bouger. Vers le haut pour sauter et vers le bas pour glisser.","Move the joystick. Push up twice to flip or down to slide.":"Bouge le joystick. Deux fois vers le haut pour tourner, vers le bas pour glisser.","Your room is ready. Pick a hero and tap Join room.":"Choisis un personnage et touche Rejoindre la salle.","Use the same Wi-Fi as the Mac.":"Utilise le même Wi-Fi que le Mac.","Connecting to the Mac…":"Connexion au Mac…","Connection lost. Join the same room again.":"Connexion perdue. Rejoins la même salle.","Waiting for a friend…":"En attente d’un ami…","Waiting for the other player…":"En attente de l’autre joueur…","Reconnecting… Game paused":"Reconnexion… Jeu en pause","Your friend paused":"Ton ami a mis le jeu en pause","Beat the sweets first!":"Bats d’abord les bonbons !","Above a boss? Jump!":"Un ! au-dessus du boss ? Saute !","Beat 15 food bosses to find the treasure!":"Bats 15 boss de nourriture pour trouver le trésor !","See ! above a boss? Jump! Catch flying hearts to heal. Stop attacking to walk past the right edge.":"Un ! au-dessus du boss ? Saute ! Attrape des cœurs pour te soigner. Arrête d’attaquer pour avancer à droite.","Time for a break":"Petite pause","You did it!":"Bravo !","You found the treasure!":"Tu as trouvé le trésor !","Keep going? The bosses get stronger!":"Continuer ? Les boss seront plus forts !","Would you like to wait?":"Veux-tu attendre ?","Your friend is still shopping. Choose No to face the next boss on your own.":"Ton ami fait encore ses achats. Choisis Non pour affronter le prochain boss seul.","New gear adds an empty heart, up to 15.":"Chaque nouvel objet ajoute un cœur vide, jusqu’à 15.","Extra hearts heal you every 4 seconds.":"Les cœurs de réserve soignent toutes les 4 secondes.","Fill up 1 heart":"Remplir 1 cœur","Fill up 3 hearts":"Remplir 3 cœurs","Hearts filled!":"Cœurs remplis !","Out of stock":"Rupture de stock","Copied!":"Copié !","Try again":"Réessayer","Go alone":"Partir seul","Full screen":"Plein écran","Pause":"Pause","New adventure?":"Nouvelle aventure ?","This will replace your saved adventure.":"Cela remplacera ton aventure enregistrée.","Paste your save code":"Colle ton code de sauvegarde","This code includes your latest gear and hearts.":"Ce code contient ton équipement et tes cœurs actuels.","Check your code and try again.":"Vérifie ton code et réessaie.","Hold the box and choose Paste.":"Maintiens le champ et choisis Coller."}};
for(const [code,items] of Object.entries(directTranslations))Object.assign(languageTables[code],items);
function translateEnglish(en){
  if(typeof en!=='string')return en;
  const known=languageTables[languageCode]?.[en];
  if(known)return known;
  const number=en.match(/^(Power |Speed \+|Faster hits \+)(\d+)$/);
  if(number&&languageCode!=='en'){
    const labels={zh:['攻击力 ','速度 +','攻击速度 +'],yue:['攻擊力 ','速度 +','攻擊速度 +'],ar:['القوة ','السرعة +','سرعة الهجوم +'],ja:['パワー ','スピード +','こうげきそくど +'],es:['Poder ','Velocidad +','Ataque rápido +'],fr:['Puissance ','Vitesse +','Attaque rapide +']};
    const index={'Power ':0,'Speed +':1,'Faster hits +':2}[number[1]];
    if(labels[languageCode])return labels[languageCode][index]+number[2];
  }
  return en;
}
const tr=(en,kr)=>ko?kr:Array.isArray(en)?en.map(translateEnglish):translateEnglish(en);
const bossNames=['토스트','딸기','달걀','쿠키','젤리','감자튀김','사과','컵케이크','아보카도','김밥','아이스크림','햄버거','파인애플','피자','베이컨'];
const bossName=i=>tr(FoodArt.names[i],bossNames[i]+' 보스');
const heroName=()=>run.name||archetypes()[run.hero][ko?1:0];
function cleanName(raw){
  if(typeof raw!=='string')return '';
  return Array.from(raw.replace(/[\u0000-\u001f\u202a-\u202e\u2066-\u2069]/g,'').trim()).slice(0,12).join('');
}
const place=zone=>tr(['Bellwoods','Honey Falls','Moonbell Grove','Cherry Brook','Candy Orchard','Crystal Hollow'][zone],['벨우즈 숲','꿀빛 폭포','달방울 숲','벚꽃 시냇가','사탕 과수원','수정 동굴'][zone]);
const itemData={
  weapon:{names:['Silver Sword','Chicken Wing','Bubble Popper','Magic Wand','Moon Blade','Rainbow Blade'],
    kr:['은빛 검','닭 날개','비눗방울 팡팡','마법 지팡이','달빛 검','무지개 검'],prices:[70,110,165,215,290,355]},
  hat:{names:['Cat Ears','Bunny Ears','Clover','Golden','Mooncap','Rainbow Cap'],
    kr:['고양이 귀','토끼 귀','클로버버섯','황금버섯','달빛 모자','무지개 모자'],prices:[45,70,100,150,185,240]},
  skin:{names:['Dinosaur','Cat Costume','Knight','Royal','Moon Mage','Rainbow Knight'],
    kr:['공룡 옷','고양이 옷','기사','왕족','달빛 마법사','무지개 기사'],prices:[65,95,140,185,235,285]},
  charm:{names:['Sprout','Daisy','Lucky Star','Crown','Moon Pin','Rainbow Wings'],
    kr:['새싹','데이지','행운의 별','왕관','달빛 핀','무지개 날개'],prices:[40,65,90,130,190,245]}
};
const rareGear={
  weapon:[['Meteor Mallet','유성 망치',420],['Frost Staff','얼음 지팡이',580],['Sun Trident','태양 삼지창',780],['Star Comet','별똥별 완드',1080]],
  hat:[['Dragon Cap','용의 모자',330],['Jellyfish','해파리 모자',490],['Saturn Cap','토성 모자',690],['Phoenix Cap','불사조 모자',920]],
  skin:[['Red Panda','레서판다',380],['Mermaid','인어 공주',540],['Space Pilot','우주 비행사',740],['Storm Dragon','폭풍의 용',980]],
  charm:[['Ruby Heart','루비 하트',310],['Snowflake','눈꽃 결정',455],['Mini Planet','작은 행성',640],['Sun Fairy','햇빛 요정',855]]
};
const slots=Object.keys(itemData);
for(const k of slots)for(const [en,kr,cost] of rareGear[k]){
  itemData[k].names.push(en);itemData[k].kr.push(kr);itemData[k].prices.push(cost);
}
const flightGear=[
  ['Bee Wings','꿀벌 날개',105,2],['Bubble Jets','비눗방울 제트',295,3],
  ['Fairy Wings','요정 날개',620,5],['Star Wings','별빛 날개',1150,7]
];
const flightTime={6:4};
const flyGrades=flightGear.map(([en,kr,price,seconds])=>{
  const grade=itemData.charm.names.push(en);
  itemData.charm.kr.push(kr);itemData.charm.prices.push(price);
  flightTime[grade]=seconds;return grade;
});
const wingShelf=[6,...flyGrades].sort((a,b)=>flightTime[a]-flightTime[b]);
const rangedGear=[3,4,8,10];
// Boomerangs occupy a separate slot so the hero can keep their regular gear.
itemData.boom={names:['Honey Loop','Frost Fin','Solar Spin','Star Spiral'],
  kr:['꿀벌 부메랑','얼음 지느러미','태양 회오리','별빛 소용돌이'],prices:[100,255,465,750],
  power:[0,7,13,22,35],speed:[0,780,890,1000,1120]};
const gearSlots=[...slots,'boom'];
const flightLimit=(s,grade=s.wear.charm)=>Math.max(s.hero===2?4:0,flightTime[grade]||0);
const gradesFor=k=>itemData[k].names.map((_,i)=>i+1);
const shelves=['fly','boom','weapon','skin','hat','charm'];
let shelf='fly',shopPage=0;
function shelfGrades(){
  if(shelf==='fly')return wingShelf;
  return gradesFor(shelf).filter(grade=>shelf!=='charm'||!wingShelf.includes(grade));
}
function currentOffer(k,grade){
  if(k!==(shelf==='fly'?'charm':shelf)||!shelfGrades().includes(grade))return null;
  const delivery=run.stock?.[k];
  return {grade,sold:shelf!=='fly'&&delivery?.grade===grade&&delivery.sold};
}
const initialGear=()=>({weapon:0,hat:0,skin:0,charm:0,boom:0});
const fresh=()=>({cleared:0,coins:25,name:'',wear:initialGear(),owned:{weapon:[0],hat:[0],skin:[0],charm:[0],boom:[0]},
  cycle:0,hero:0,lead:false,duo:false,unlocked:false,boss:false,hp:5,reserve:0,part:0,face:1,stock:null});
const keys=new Set(), fingers=new Map();
let state='welcome', overlay='', sceneT=0, t=0, active=false, zone=0, surroundZone=-1;
let run=fresh(), player, enemies=[], shots=[], effects=[], phase='', delay=0, banner=0, enemySerial=0;
let reward=0, fails=0, assist=0, shopPurchase='', pendingJump=0, pendingHit=0;
let obstacles=[],pickups=[],slide=null,roomTip=0;
let heartTimer=6;
let shopChoice={},miniTotal=0,miniLeft=0,miniWaiting=0;
let partner=null,ally=null,friendX=122,friendHit=0,friendFace=1;
let profile={duo:false,hero:0,lead:false},guestWord='';
const archetypes=()=>[
  ['Minky','밍키',tr('Stronger hits','더 강한 공격'),{}],
  ['Pip','핍',tr('Run faster','더 빠른 달리기'),{hat:3,charm:1}],
  ['Luna','루나',touchMode?tr('Swipe up and hold to fly','위로 밀고 꾹 눌러 비행'):tr('Hold ↑ to fly for 4s','↑를 꾹 눌러 4초 비행'),{hat:5,charm:6}],
  ['Coco','코코',profile.duo?tr('Start with a shield','방패로 시작'):tr('Start with 6 hearts','하트 6개로 시작'),{hat:1,skin:2}]
];
function appearance(s){
  const base=archetypes()[s.hero][3];
  return Object.fromEntries(slots.map(k=>[k,s.wear[k]||base[k]||0]));
}
const earnedCapacity=s=>s.duo?5:(s.hero===3?6:5)+gearSlots.reduce((a,k)=>a+s.owned[k].length-1,0);
const capacity=(s=run)=>Math.min(15,earnedCapacity(s));
// Keep purchased gear useful after the first treasure. The starting stick stays a stick.
function gearPower(grade,s=run){
  const base=[2,5,8,10,13,18,23,29,36,44,54][grade];
  const extra=Math.max(0,s.cycle*15+s.cleared-14);
  return grade?base+Math.floor(base*extra/30):base;
}
const power=(s=run)=>gearPower(s.wear.weapon,s)+Number(s.hero===0)+(s.boss?18:0)+Math.min(fails,5);
const level=()=>run.cleared+run.cycle*15;
function newRun(name,opts){
  const s=fresh();s.name=cleanName(name);s.duo=!!opts.duo;
  s.lead=s.duo||!!opts.lead;
  s.hero=[0,1,2,3].includes(opts.hero)?opts.hero:0;
  s.hp=capacity(s);return s;
}
const gestures=new Map();
const touchMode=matchMedia('(any-pointer:coarse)').matches || (typeof navigator!=='undefined'&&navigator.maxTouchPoints>0);
const tablet=touchMode&&Math.min(window.screen.width,window.screen.height)>=600;
// iPadOS can mistake rapid game taps for typing in browser fullscreen.
// A Home Screen launch gives the game its own window without that API.
const onIPad=touchMode&&(/iPad/i.test(navigator.userAgent)||
  /MacIntel|Macintosh/.test(navigator.platform+' '+navigator.userAgent)&&navigator.maxTouchPoints>1);
const homeApp=onIPad&&(navigator.standalone===true||matchMedia('(display-mode: standalone)').matches);
let showStick=get('joystick')===true;
// Save the center in game coordinates so resizing doesn't move the controls.
const defaultStick={x:1127,y:588};
function stickPoint(point){
  if(!Number.isFinite(point?.x)||!Number.isFinite(point?.y))return {...defaultStick};
  const x=clamp(Math.round(point.x),112,1168);
  // Keep the upper-right pause and audio buttons clear.
  return {x,y:clamp(Math.round(point.y),x>925?198:112,608)};
}
let stickPosition=stickPoint(get('stickPosition')),draftStick,stickMenu,stickDrag;
const holding=k=>keys.has(k)||[...fingers.values()].includes(k)||[...gestures.values()].some(v=>v.dir===k||(k==='ArrowUp'&&v.up)||(k==='ArrowDown'&&v.vertical>0));
const gameplayKeys=['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space','KeyN'];
const gameKeys=[...gameplayKeys,'KeyH','Enter','Escape','Tab'];
let pendingSlide=false;
function keyName(e){
  if(gameKeys.includes(e.code))return e.code;
  if(e.key===' ')return 'Space';
  return /^[hn]$/i.test(e.key)?'Key'+e.key.toUpperCase():e.key;
}
// Each route has two or three walking screens and a separate clearing.
// The destination at the end of a row is never shown before entry.
const routes=[
  [0,3,4,1],[5,0,3],[4,1,5,2],[3,0,4,5],[1,3,0],
  [2,4,3,1],[0,5,1,4],[3,1,2],[4,3,0,5],[1,4,5,3],
  [2,0,1],[3,2,5,4],[1,5,3,0],[4,1,5],[0,3,5,2]
];
const trailLength=()=>routes[run.cleared].length-1;
// Every victory adds one chocolate and one candy, including the next loop.
const sweetCount=()=>8+2*level();
let wavePattern=0;
function nextStock(s=run){
  // Each delivery brings a new selection. Browsing or reloading cannot reroll it.
  const round=s.cleared-1;
  const deliveries=['1111','2212','3121','1323','4232','3415','2543','5334','4152','6245','3563','5624','4366','6554','5666'];
  const sold=[-1,2,-1,3,1,-1,0,-1,3,-1,1,-1,2,-1,-1][round];
  return Object.fromEntries(slots.map((k,i)=>{
    let grade=Number(deliveries[(round+s.cycle*2)%deliveries.length][i]);
    const choices=[grade,...[1,2,3,4,5,6].filter(v=>v<=Math.min(6,round+2)).sort((a,b)=>Math.abs(a-grade)-Math.abs(b-grade))];
    if(s.cycle)choices.push(6,5,4,3,2,1);
    grade=choices.find(v=>!s.owned[k].includes(v))||grade;
    return [k,{grade,sold:i===sold}];
  }));
}
function cleanKeys(){
  stickDrag=null;
  keys.clear();fingers.clear();gestures.clear();pendingJump=pendingHit=0;pendingSlide=false;
  if(player){player.aimId=0;player.throwPending=false;player.mark=0}
  canvas.style.cursor='';
  if(byId('knob'))byId('knob').style.transform='';
  ui.querySelectorAll('.held').forEach(b=>b.classList.remove('held'));
}
function storeRun(screen){
  if(run.cleared===15)screen='win';
  saved=JSON.parse(JSON.stringify({...run,screen,reward}));
  put('run',saved);
}
function readRun(s){
  if(!s||!Number.isInteger(s.cleared)||s.cleared<0||s.cleared>15||
    !['battle','reward','inventory','shop','win'].includes(s.screen)||
    (s.screen!=='battle'&&!s.cleared)||(s.screen==='win')!==(s.cleared===15)||!Number.isInteger(s.coins)||s.coins<0||s.coins>1000000000||
    s.name!==cleanName(s.name)||!s.wear)return null;
  s={...fresh(),owned:null,...s};
  if(!['duo','lead','boss','unlocked'].every(k=>typeof s[k]==='boolean')||
    (s.duo&&!s.lead)||(s.boss&&!s.unlocked))return null;
  if(![0,1,2,3].includes(s.hero)||!Number.isInteger(s.cycle)||s.cycle<0||s.cycle>10000)return null;
  // Import an adventure saved before gear could be bought in any order.
  if(!s.owned){
    if(!slots.every(k=>Number.isInteger(s[k])&&s[k]>=0&&s[k]<=4))return null;
    s.owned=Object.fromEntries(slots.map(k=>[k,Array.from({length:s[k]+1},(_,i)=>i)]));
    s.owned.boom=[0];s.hp=earnedCapacity(s);s.part=0;s.face=1;
  }
  if(typeof s.owned!=='object'||typeof s.wear!=='object')return null;
  s.owned={boom:[0],...s.owned};s.wear={boom:0,...s.wear};
  if(!gearSlots.every(k=>Array.isArray(s.owned[k])&&s.owned[k][0]===0&&s.owned[k].length<=itemData[k].names.length+1&&new Set(s.owned[k]).size===s.owned[k].length&&
    s.owned[k].every(v=>Number.isInteger(v)&&v>=0&&v<=itemData[k].names.length)&&s.owned[k].includes(s.wear[k])))return null;
  if(!(s.hp>0&&Number.isFinite(s.hp)&&s.hp<=earnedCapacity(s))||!Number.isInteger(s.part)||
    s.part<0||s.part>3||![1,-1].includes(s.face))return null;
  // Older saves may have more than 15 filled hearts. Preserve the excess.
  if(!Number.isFinite(s.reserve)||s.reserve<0||s.reserve>510000000||!Number.isInteger(s.reserve*8))return null;
  if(s.duo)s.reserve=0;
  if(s.hp>15){s.reserve+=s.hp-15;s.hp=15}
  if(s.screen==='battle'&&s.part>=routes[s.cleared].length)return null;
  if(!Number.isInteger(s.reward))s.reward=0;
  if(!slots.every(k=>Number.isInteger(s.stock?.[k]?.grade)&&s.stock[k].grade>=1&&s.stock[k].grade<=6))s.stock=null;
  return s;
}
saved=readRun(saved);
function music(){
  const rest=overlay||state==='retry';
  const browse=['reward','inventory','shop'].includes(state);
  audio.setMode(rest?'pause':state==='battle'&&phase==='boss'?'battle':browse?'shop':
    state==='win'?'win':['title','welcome'].includes(state)?'title':'walk');
}
function change(next){
  if(next==='shop'){shelf='fly';shopPage=0}
  cleanKeys();state=next;sceneT=0;overlay='';
  active=state==='walk'||state==='battle';
  if(link&&state==='battle'){link.sentEnd=false;link.finalFrame=null;netPaused=false}
  music();renderUI();
}
function modal(next){
  cleanKeys();overlay=next;
  if(link?.paired&&state==='battle'){
    if(link.role==='guest')sendInput();
    else {link.lastSent=0;broadcast(performance.now())}
  }
  music();renderUI();
}
function heroAt(s,x){
  return {x,y:576,z:0,vz:0,face:s.face,moving:false,swing:0,cooldown:0,invul:0,
    hp:s.hp,reserve:s.reserve,recharge:0,hurt:0,shields:Math.min(fails,8)+Number(s.duo&&s.hero===3)+Math.max(0,s.wear.hat-6),
    grounded:true,flight:0,rolled:false,spin:0,spinDir:1,skid:0,skidWait:0,skidDir:1};
}
function makePlayer(x=153){
  player=heroAt(run,x);
  if(ally){partner=heroAt(ally,x+105);partner.y=608;player.y=545}
}
function start(name='',opts=profile){
  run=newRun(name,opts);put('name',run.name);
  zone=0;fails=reward=0;makePlayer(362);effects=[];enemies=[];shots=[];
  slide=null;obstacles=[];pickups=[];phase='';ally=partner=null;
  audio.play('start');change('meet');
}
function resume(other=null){
  const {screen,reward:r,...gear}=JSON.parse(JSON.stringify(saved));
  run=gear;reward=r;fails=0;
  ally=other;partner=null;
  if(link)link.sentEnd=screen!=='battle';
  if(screen==='battle')startRound();
  else{
    zone=routes[run.cleared-1].at(-1);shopPurchase='';
    if(!run.stock)run.stock=nextStock();
    shopChoice={...run.wear};change(screen);
  }
}
function startRound(){
  change('battle');enterRoom(false);
}
function enterRoom(scroll){
  const oldZone=zone;
  zone=routes[run.cleared][run.part];
  const arena=run.part===trailLength();
  makePlayer(scroll?85:153);
  friendX=run.lead?415:65;friendHit=0;friendFace=1;
  enemies=[];effects=[];shots=[];obstacles=[];pickups=[];assist=1.1;
  heartTimer=6;
  slide=scroll&&!reduced?{zone:oldZone,time:0}:null;
  banner=2.6;roomTip=0;delay=0;
  phase=arena?'boss':'trail';
  if(arena){
    if(run.cleared===14){
      phase='party';delay=3;player.x=partner?118:205;
      if(partner)partner.x=261;
      audio.play('clear');
    }else spawn(run.cleared,1130,572);
  }else{
    const round=run.cleared,part=run.part,length=trailLength();
    const total=sweetCount();
    wavePattern=Math.floor(Math.random()*4);
    miniTotal=miniLeft=miniWaiting=Math.floor((part+1)*total/length)-Math.floor(part*total/length);
    const variant=(round+part+run.cycle)%3;
    const positions=round>=4&&variant===2?[389,715,1040]:[[429,956],[382,885],[465,1008]][variant];
    positions.forEach((x,i)=>{
      const shape=(round+part+i+2)%3;
      obstacles.push({x,w:i===1?106:118,h:shape===1?66:72,variant:shape});
      for(const offset of [-82,0,82])pickups.push({x:x+offset,z:offset?84:133});
    });
    spawnSweets();
  }
  if(ally)ally.checkpointCoins=ally.coins;
  storeRun('battle');music();syncSurround();
}
function spawnSweets(){
  const count=Math.min(3,miniWaiting);
  const first=miniTotal-miniWaiting;
  // Aim the falling sweets at clear stretches of path, with space between landings.
  const spots=obstacles.slice(1).map((o,i)=>(o.x+obstacles[i].x)/2);
  if(spots.length===1)spots.push(obstacles[1].x-127);
  spots.push(1155);
  const fromLeft=first>0&&player.x>850;
  if(!fromLeft)spots.reverse();
  const start=Math.floor(run.part*sweetCount()/trailLength())+first;
  // Runner with a drop, staggered rain, a pair of drops, or a pincer.
  // Rotate the formation on each wave and keep the openings readable.
  const pattern=wavePattern;
  wavePattern=(wavePattern+1+Math.floor(Math.random()*3))%4;
  for(let i=0;i<count;i++){
    const sequence=start+i;
    const kind=sequence%2===0?-1:(level()+Math.floor(sequence/2))%3;
    const x=spots[i];
    spawn(-1,x,[560,597,547][i],i,kind);
    const e=enemies.at(-1);
    if(count===1||pattern===1||(pattern===2?i>0:pattern===3?i===0:i===count-1)||
       heroes().some(p=>Math.abs(x-p.x)<160)){
      e.mode='fall';e.dy=660;e.fallTime=-.28-i*(pattern===1?.32:.18);e.cool=.55;
    }else{
      e.cool+=i*.13;
      if(pattern===3&&i===1&&first>0&&heroes().every(p=>p.x>obstacles[0].x+320)){
        e.x=obstacles[0].x+105;e.face=1;
      }
    }
  }
  miniWaiting-=count;
}
function spawn(index,x,y,order=0,candy=-1){
  const mini=index===-1,n=run.cleared,h=mini?84:index===14?234:148+index*2;
  const scale=level();
  // Two heroes can strike independently. Boss armor also tempers very large single hits.
  const vitality=Math.ceil(54+30*scale+.79*scale*scale);
  const hp=mini?Math.ceil((4+n+run.cycle*4)*(ally?1.35:1)):vitality*(ally?2:1);
  const hitLimit=mini?hp:Math.floor(vitality/18);
  const speed=mini?112+n*5+(candy===1?22:0):118+scale*7;
  const strength=mini?1:1+scale/8;
  const r=(candy>=0?1:FoodArt.aspect(index))*h*.43;
  enemies.push({id:++enemySerial,index,x,y,h,r,mini,candy,hp,max:hp,hitLimit,speed,strength,face:x>player.x?-1:1,hit:0,
    mode:'seek',timer:0,turn:order,action:'',cool:mini?.28+order*.28:.25,dy:0,knock:0});
}
function burst(x,y,n,kind='star'){
  // Keep combat effects bounded as later stages become busier.
  if(link&&effects.length>=48)return;
  if(link)n=Math.min(n,Math.max(0,48-effects.length));
  for(let i=0;i<n;i++){
    const a=Math.random()*Math.PI*2,v=55+Math.random()*198;
    effects.push({kind,x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-115,life:.5+Math.random()*.4,size:4+Math.random()*7,color:['#fff9b2','#ffba18','#f96875','#85f2eb','#fefffe'][i%5]});
  }
}
function flyText(x,y,text,color='#fff3a6'){
  effects.push({kind:'label',x,y,vx:0,vy:-80,text,color,life:.83});
}
function stepEffects(dt){
  for(const p of effects){
    p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=dt;
    if(p.kind!=='label')p.vy+=475*dt;
  }
  effects=effects.filter(p=>p.life>0);
}
function hurt(dir,amount,p=player,base=0){
  if(p.invul>0||p.z>base+42||p.hp<=0)return;
  p.invul=1.5+Math.min(fails,3)*.27;
  if(p.shields>0){
    p.shields--;burst(p.x,p.y-64,10);
    flyText(p.x,p.y-132,tr('Blocked!','방어!'),'#91fcff');return;
  }
  p.hp=Math.max(0,p.hp-amount);p.hurt=.31;
  const before=p.x;
  p.x=clamp(p.x+dir*42,75,1205);
  limitObstacle(before,p);
  burst(p.x,p.y-55,5);audio.play('hurt');
  if(p.hp===0){
    fails++;run.coins=saved.coins;
    if(ally)ally.coins=ally.checkpointCoins;
    change('retry');
  }
}
function damage(e,d,dir,fromFriend=false,aimed=false){
  if(e.hp<=0||(e.mode==='fall'&&!aimed))return;
  d=Math.min(d,fromFriend?Math.ceil(e.hitLimit*.48):e.hitLimit);
  e.hit=.19;e.hp=Math.max(0,e.hp-d);
  if(e.mode==='seek'||e.mode==='rest')e.knock=dir*(e.mini?180:80);
  const y=e.y-e.dy-(e.lift||0);
  burst(e.x-dir*e.r*.6,y-e.h*.5,fromFriend?12:5);
  flyText(e.x,y-e.h*.88,String(d),fromFriend?'#b4ffff':'#fff3a6');
  audio.play('hit');
  if(e.hp===0){
    burst(e.x,y-e.h*.4,18,e.mini?'star':'coin');
    if(e.mini){miniLeft--;run.coins+=5;if(ally)ally.coins+=5;audio.play('coin');flyText(e.x,y-32,'+5')}
  }
}
const enemyCenter=e=>e.y-e.dy-(e.lift||0)-e.h*.5;
const livingTarget=id=>id&&enemies.find(e=>e.id===id&&e.hp>0);
function strike(p=player,s=run,selected=null){
  const grade=s.wear.weapon,reach=127+grade*12+(s.boss?80:0);
  const ranged=rangedGear.includes(grade);
  const haste=flyGrades.includes(s.wear.charm)?0:s.wear.charm;
  p.cooldown=(ranged?(grade>=8?.455:.54):.405)-.011*Math.min(6,haste)-.008*Math.max(0,haste-6);p.swing=.26;
  audio.play('swing');
  const ahead=(x,r)=>((x-p.x)*p.face>=0&&(x-p.x)*p.face<reach+r);
  if(ranged&&selected){
    const dir=Math.sign(selected.x-p.x)||p.face;
    shots.push({good:true,magic:grade,wand:grade!==3,x:p.x,y:p.y-p.z-26,v:dir*940,vy:0,dir,
      target:selected.id,strength:power(s),life:2});
  }else if(ranged){
    // Start at the hero so a shot also reaches a sweet standing right beside them.
    const target=enemies.filter(e=>e.hp>0&&e.mode!=='fall'&&ahead(e.x,620-reach))
      .sort((a,b)=>Math.abs(a.x-p.x)-Math.abs(b.x-p.x))[0];
    const y=p.y-p.z-15;
    const aim=target?target.y-(target.lift||0)-target.dy-Math.min(target.h*.46,76)+35:y;
    const vy=target?clamp((aim-y)*720/Math.max(60,Math.abs(target.x-p.x)),-460,460):0;
    shots.push({good:true,wand:grade!==3,magic:grade,x:p.x,y,v:p.face*720,vy,strength:power(s),life:.94});
  }else for(const e of enemies){
    const rise=e.dy+(e.lift||0);
    if(ahead(e.x,e.r)&&Math.abs(e.y-p.y)<=75&&p.z<e.h+rise+24&&rise<p.z+116)
      damage(e,power(s),p.face);
  }
  if(s.boss)burst(p.x+p.face*140,p.y-p.z-51,8);
  for(const shot of shots)if(!shot.good&&ahead(shot.x,4)&&Math.abs(shot.y-(p.y-p.z-24))<55){
    shot.gone=true;burst(shot.x,shot.y-25,6);audio.play('coin');
  }
}
function throwBoom(p,s){
  const grade=s.wear.boom;
  if(!grade||p.boomOut)return;
  const target=livingTarget(p.mark);
  const dir=target?Math.sign(target.x-p.x)||p.face:p.face;
  p.boomOut=true;p.cooldown=.4;p.swing=.26;
  const speed=itemData.boom.speed[grade];
  shots.push({good:true,boom:grade,guest:p===partner,target:target?.id||0,
    x:p.x,y:p.y-p.z-26,v:dir*speed,vy:0,dir,speed,age:0,life:2,hitIds:[],
    turnX:clamp(p.x+dir*(500+grade*75),20,1260),strength:itemData.boom.power[grade]});
  audio.play('swing');
}
function guideShot(s,x,y,speed,dt){
  const dx=x-s.x,dy=y-s.y,d=Math.hypot(dx,dy);
  const scale=Math.min(speed/Math.max(d,.01),1/dt);
  s.v=dx*scale;s.vy=dy*scale;s.x+=s.v*dt;s.y+=s.vy*dt;
  return d<=speed*dt;
}
function stepAimedShot(s,dt){
  const target=livingTarget(s.target);
  s.life-=dt;
  if(!s.boom){
    if(!target||s.life<=0){s.gone=true;return}
    guideShot(s,target.x,enemyCenter(target)+28,940,dt);
    if(Math.hypot(s.x-target.x,s.y-28-enemyCenter(target))<Math.min(target.r,target.h*.44)+14){
      damage(target,s.strength,Math.sign(s.v)||s.dir,false,true);s.gone=true;
    }
    return;
  }
  const owner=s.guest?partner:player;
  if(!owner){s.gone=true;return}
  s.age+=dt;
  if(!s.returning&&((s.target&&!target)||s.life<=0))s.returning=true;
  if(s.returning){
    // Follow the thrower even while jumping, flying or changing direction.
    if(guideShot(s,owner.x+owner.face*24,owner.y-owner.z-26,s.speed+420,dt)){
      s.gone=true;owner.boomOut=false;burst(s.x,s.y-28,4);return;
    }
  }else if(target){
    guideShot(s,target.x,enemyCenter(target)+28,s.speed,dt);
  }else if(guideShot(s,s.turnX,s.y,s.speed,dt))s.returning=true;
  for(const e of enemies){
    if(e.hp<=0||s.hitIds.includes(e.id)||(e.mode==='fall'&&e!==target))continue;
    if(Math.abs(s.x-e.x)>e.r+15||Math.abs(s.y-28-enemyCenter(e))>e.h*.5+12)continue;
    damage(e,s.strength,Math.sign(s.v)||s.dir,false,e===target);
    s.hitIds.push(e.id);
    if(e===target)s.returning=true;
  }
}
function limitObstacle(previous,p=player){
  let floor=0;
  for(const o of obstacles){
    const dx=o.w*.5+24;
    if(Math.abs(p.x-o.x)>=dx)continue;
    if(p.z>=o.h-1)floor=o.h;
    else {p.x=o.x+Math.sign(previous-o.x||-1)*dx;roomTip=.7}
  }
  return floor;
}
function move(dt,p=player,s=run,remote=false){
  const down=remote?k=>remoteInput.keys.includes(k):holding;
  const prev=p.x;
  const dx=Number(down('ArrowRight'))-Number(down('ArrowLeft'));
  for(const k of ['swing','cooldown','invul','hurt','spin','skid','skidWait'])p[k]=Math.max(0,p[k]-dt);
  if(dx&&!p.skid)p.face=dx;
  if(remote?remoteInput.slide:pendingSlide){
    if(remote)remoteInput.slide=false;else pendingSlide=false;
    if(p.grounded&&!p.skidWait){
      p.skid=.46;p.skidWait=.9;p.skidDir=p.face;
      burst(p.x,p.y-5,5);audio.play('swing');
    }
  }
  const speed=p.skid?p.skidDir*(500+410*p.skid/.46):dx*(320+s.wear.skin*10+Number(s.hero===1)*94);
  p.x=clamp(p.x+speed*dt,75,1205);
  const jumping=remote?remoteInput.jump:pendingJump>0;
  if(jumping){
    if(remote)remoteInput.jump=false;else pendingJump=0;
    if(p.grounded||!p.rolled){
      p.skid=0;
      p.rolled=!p.grounded;
      p.vz=p.rolled?Math.max(625,Math.sqrt(3040*Math.max(0,224-p.z))):665;
      p.flight=p.rolled?0:flightLimit(s);
      if(p.rolled){p.spin=.48;p.spinDir=p.face}
      audio.play('jump');burst(p.x,p.y-p.z-4,p.rolled?10:3);
    }
  }
  const floor=limitObstacle(prev,p);
  if(p.flight>0)p.flight=Math.min(p.flight,flightLimit(s));
  if(p.flight>0&&down('ArrowUp')&&!down('ArrowDown')&&p.z>=128){
    p.flight=Math.max(0,p.flight-dt);p.vz=0;
  }else{
    if(!down('ArrowUp')||down('ArrowDown'))p.flight=0;
    p.z+=p.vz*dt;p.vz-=1520*dt;
  }
  p.grounded=p.z<=floor&&p.vz<=0;
  if(p.grounded){p.z=floor;p.vz=0;p.rolled=false;p.spin=0}
  p.moving=p.x!==prev;
  const selected=rangedGear.includes(s.wear.weapon)&&livingTarget(p.aimId);
  if(!selected)p.aimId=0;
  if(!s.wear.boom)p.throwPending=false;
  if(p.cooldown<=0){
    if(p.throwPending&&s.wear.boom&&!p.boomOut){
      throwBoom(p,s);p.throwPending=false;
    }else if(selected||down('Space')||(remote?remoteInput.hit:pendingHit>0)){
      strike(p,s,selected);p.aimId=0;
      if(remote)remoteInput.hit=false;else pendingHit=0;
    }
  }
  if(!remote){pendingHit-=dt;pendingJump-=dt}
}
function attacking(){return player.boomOut||player.throwPending||holding('Space')||player.swing>0||pendingHit>0}
function leaving(){
  if(attacking()||player.x<1204)return false;
  if(partner)return partner.x>=1204&&!partner.boomOut&&!partner.throwPending&&!partner.swing&&!remoteInput.keys.includes('Space')&&!remoteInput.hit;
  return holding('ArrowRight');
}
function heroes(){return partner?[player,partner]:[player]}
function stepTrail(){
  for(const c of pickups){
    if(c.taken||!heroes().some(p=>Math.abs(p.x-c.x)<=52&&Math.abs(p.z-c.z)<=67))continue;
    run.coins++;if(ally)ally.coins++;
    c.taken=true;audio.play('coin');burst(c.x,526-c.z,3);
  }
  if(!enemies.length&&!miniWaiting&&leaving()){
    run.part++;run.face=player.face;run.hp=player.hp;run.reserve=player.reserve;fails=0;
    if(ally){ally.part=run.part;ally.hp=partner.hp;ally.face=partner.face}
    audio.play('talk');enterRoom(true);
  }
}
// Reserve use belongs to this attempt until the next checkpoint.
function rechargeHeart(dt){
  if(run.duo||!player.reserve||player.hp>=capacity()){player.recharge=0;return}
  player.recharge+=dt;
  if(player.recharge<4-1e-8)return;
  const amount=Math.min(1,player.reserve,capacity()-player.hp);
  player.hp+=amount;player.reserve-=amount;player.recharge=0;
  flyText(player.x,player.y-player.z-130,'+'+amount+' ♥','#ffbccc');audio.play('coin');
}
function stepBossHearts(dt){
  heartTimer-=dt;
  if(heartTimer<=0){
    heartTimer=14+Math.random()*6;
    const fromLeft=Math.random()<.5;
    pickups.push({kind:'heart',x:fromLeft?120:1160,z:135,v:fromLeft?95:-95,life:11});
  }
  for(const c of pickups){
    if(c.kind!=='heart'||c.taken)continue;
    c.x+=c.v*dt;c.life-=dt;
    if(c.x<90||c.x>1190)c.v=-c.v;
    for(const [p,s] of partner?[[player,run],[partner,ally]]:[[player,run]]){
      if(p.hp<capacity(s)&&p.z>55&&Math.abs(p.x-c.x)<53&&Math.abs(p.z-c.z)<78){
        p.hp=Math.min(capacity(s),p.hp+1);c.taken=true;flyText(c.x,400,'+1 ♥','#ffabb4');
        audio.play('coin');burst(c.x,p.y-c.z,7);break;
      }
    }
  }
  pickups=pickups.filter(c=>c.kind!=='heart'||(!c.taken&&c.life>0));
}
function sweetFloor(x){
  // Sweets hop up onto a log and come back down on the other side.
  for(const o of obstacles){
    const edge=Math.abs(x-o.x)-o.w*.5;
    if(edge<58)return o.h*clamp(1-edge/58,0,1);
  }
  return 0;
}
function chooseBossMove(e,rank,airborne,hasFlight){
  // Unpredictable timing, with a jump guaranteed within three turns
  // against flyers. Leave an opening after a leap.
  const jump=e.action==='hop'||e.action==='leap';
  const overdue=hasFlight&&(e.sinceJump||0)>=2;
  if(!jump&&(overdue||Math.random()<(airborne?.78:hasFlight?.54:.26))){
    e.sinceJump=0;
    return Math.random()<.58?'leap':'hop';
  }
  e.sinceJump=(e.sinceJump||0)+1;
  return rank>=3&&e.action!=='shoot'&&Math.random()<(airborne?.82:.46)?'shoot':'dash';
}
function throwFireball(e,p,pace,slow){
  // Aim once at release. Players can dodge by moving after the throw.
  const x=e.x,y=enemyCenter(e)+28;
  const dx=p.x-x,dy=p.y-p.z-24-y;
  const speed=(295+pace*8)*slow,scale=speed/Math.max(1,Math.hypot(dx,dy));
  e.face=Math.sign(dx)||e.face;
  shots.push({strength:e.strength,x,y,v:dx*scale,vy:dy*scale,life:5,gone:false});
}
function stepEnemy(e,dt){
  if(e.mode==='fall'){
    e.fallTime+=dt;
    e.dy=Math.max(0,660-720*Math.max(0,e.fallTime)**2);
    if(e.dy===0){e.mode='seek';burst(e.x,e.y-12,7)}
    return;
  }
  if(e.mini)e.lift=sweetFloor(e.x);
  const n=run.cleared;
  const rank=e.mini?n:level();
  const pace=rank<=14?rank:14+6*(1-Math.exp(-(rank-14)/18));
  const p=partner&&Math.abs(partner.x-e.x)<Math.abs(player.x-e.x)?partner:player;
  const dx=p.x-e.x,dy=p.y-e.y;
  const slow=Math.max(.63,1-fails*.11);
  e.hit=Math.max(0,e.hit-dt);e.timer-=dt*slow;
  e.x+=e.knock*dt;e.knock*=Math.pow(.005,dt);
  const close=e.r+57;

  if(e.mode==='seek'){
    e.cool-=dt*slow;e.face=Math.sign(dx)||e.face;
    const speed=e.speed*slow;
    // Trails with a jump give the player time to clear it before guards advance.
    if(e.mini&&obstacles.length&&heroes().every(q=>q.x<obstacles[0].x+60)&&e.x>obstacles[0].x+130)return;
    if(Math.abs(dx)>close+12)e.x+=speed*e.face*dt;
    e.y+=clamp(dy,-65*dt,65*dt);
    if(e.cool<=0&&Math.abs(dx)<(e.mini?152:282+pace*5)){
      e.mode='warn';e.turn++;
      const flying=!e.mini&&(flightLimit(run)>0||(ally&&flightLimit(ally)>0));
      e.action=e.mini?(e.candy===1?'dash':'hop'):chooseBossMove(e,rank,p.z>60,flying);
      if(!e.mini&&(e.action==='hop'||e.action==='leap')){
        e.jumpHeight=(e.action==='leap'?154:102)+Math.random()*36;
        if(flying||p.z>60)e.jumpHeight=Math.max(e.jumpHeight,143+Math.random()*54);
      }
      e.timer=(e.action==='dash'?.48:e.action==='hop'?.53:e.action==='leap'?.58:.76)-pace*.009;
      if(!e.mini&&e.action==='dash')audio.play('talk');
      const cross=e.action==='dash'?176:e.action==='leap'?182:0;
      e.targetX=clamp(p.x+e.face*cross,73,1207);e.targetY=p.y;
    }
  }else if(e.mode==='warn'&&e.action==='shoot'&&e.timer>0){
    e.face=Math.sign(dx)||e.face;e.targetX=p.x;e.targetY=p.y-p.z-52;
  }else if(e.mode==='warn'&&e.timer<=0){
    e.mode='go';e.startX=e.x;e.startY=e.y;
    e.timer=e.duration=e.action==='dash'&&!e.mini?.193/(1+level()*.027):(e.action==='leap'?.71:e.action==='hop'?.52:.51)-pace*.006;
    if(e.action==='shoot'){
      throwFireball(e,p,pace,slow);
      e.secondShot=rank>=10;
    }
  }else if(e.mode==='go'){
    const f=clamp(1-e.timer/e.duration,0,1);
    if(e.action==='shoot'){
      if(e.secondShot&&f>=.7){throwFireball(e,p,pace,slow);e.secondShot=false}
    }else{
      e.x=e.startX+(e.targetX-e.startX)*f;e.y=e.startY+(e.targetY-e.startY)*f;
      e.dy=Math.sin(f*Math.PI)*(e.action==='dash'?0:e.mini?56:e.jumpHeight||150);
      // A jumping boss can intercept a flying hero. Ground slides still
      // pass safely beneath it, and landing damage is checked below.
      if(!e.mini&&e.dy>48)for(const target of heroes()){
        if(target.z>42&&Math.abs(target.x-e.x)<close&&Math.abs(target.y-e.y)<44&&
          Math.abs(target.y-target.z-52-enemyCenter(e))<e.h*.46+28)
          hurt(e.face,e.strength,target,target.z);
      }
      if(e.action==='dash'||f>.73)for(const target of heroes()){
        if(target.skid&&!e.mini&&e.action!=='dash'&&e.dy>16)continue;
        if(Math.abs(target.x-e.x)<close&&Math.abs(target.y-e.y)<33)
          hurt(e.face,e.action==='dash'&&!e.mini?2:e.strength,target,e.lift);
      }
    }
    if(e.timer<=0){e.dy=0;e.mode='rest';e.timer=e.mini?.82:1.04-pace*.032}
  }else if(e.mode==='rest'&&e.timer<=0){
    e.mode='seek';e.cool=.2;
  }
  // Step apart after contact, even when one character is against the edge.
  if(e.mode!=='go'&&p.z<32&&Math.abs(e.y-p.y)<52){
    const gap=e.x-p.x, space=e.r+56;
    if(Math.abs(gap)<space){
      const side=Math.sign(gap)||-e.face;
      const diff=Math.min(dt*470,space-Math.abs(gap));
      const push=clamp(e.x+side*diff,65,1215)-e.x;
      e.x+=push;
      p.x=clamp(p.x-side*(diff-Math.abs(push)),75,1205);
    }
  }
  if(!e.mini||e.mode!=='seek')e.x=clamp(e.x,65,1215);
  if(e.mini&&obstacles.length&&p.x>=obstacles[0].x+60)e.x=Math.max(e.x,obstacles[0].x+92);
}
function clearBoss(){
  shots=shots.filter(s=>s.boom&&!s.gone);
  for(const s of shots)s.returning=true;
  enemies=[];phase='clear';delay=1.3;
  reward=100+25*run.cleared;run.coins+=reward;run.cleared++;
  run.hp=player.hp;run.reserve=player.reserve;run.face=player.face;run.part=0;run.stock=nextStock();
  if(ally){
    ally.coins+=reward;ally.cleared=run.cleared;ally.hp=partner.hp;ally.part=0;ally.face=partner.face;
    ally.stock=nextStock(ally);
  }
  fails=0;
  for(const p of heroes())Object.assign(p,{moving:false,swing:0,hurt:0,invul:0,z:0,vz:0,
    spin:0,spinDir:1,rolled:false,skid:0,grounded:true,flight:0,throwPending:false});
  audio.play('clear');burst(player.x,player.y-115,18,'coin');
  storeRun('reward');
}
function stepBattle(dt){
  if(slide){
    slide.time+=dt;
    if(slide.time>=.46)slide=null;
    return;
  }
  banner-=dt;roomTip-=dt;
  if(phase==='clear'){
    for(const s of shots)stepAimedShot(s,dt);
    shots=shots.filter(s=>!s.gone);
    delay-=dt;
    if(delay<=0){
      shopPurchase='';shopChoice={...run.wear};
      if(run.cleared===15){change('win');audio.play('chest');burst(640,398,52,'coin')}
      else change('reward');
    }
    return;
  }
  if(phase==='party'){
    delay-=dt;
    if(delay<=0){
      phase='boss';banner=0;spawn(14,891,574);assist=1.1;
      audio.play('start');music();
    }
    return;
  }
  move(dt);
  if(partner)move(dt,partner,ally,true);
  if(phase==='boss')stepBossHearts(dt);
  rechargeHeart(dt);
  for(const e of enemies){
    if(e.hp>0)stepEnemy(e,dt);
    if(!active)return;
  }
  for(const s of shots){
    if(s.gone)continue;
    if(s.good&&(s.target||s.boom)){stepAimedShot(s,dt);continue}
    s.x+=s.v*dt;
    if(s.good){
      s.life-=dt;s.y+=s.vy*dt;
      const enemy=enemies.find(e=>{
        if(e.mode==='fall'||e.hp<=0||Math.abs(s.x-e.x)>=e.r+25||(e.x-s.x)*Math.sign(s.v)<-13)return false;
        const feet=e.y-e.dy-(e.lift||0);
        return s.y-35>=feet-e.h-27&&s.y-35<=feet+45;
      });
      if(enemy){damage(enemy,s.strength,Math.sign(s.v));s.gone=true}
      if(s.life<=0)s.gone=true;
    }else{
      s.y+=s.vy*dt;s.life-=dt;
      if(s.life<=0||s.y<0||s.y>780){s.gone=true;continue}
      for(const target of heroes()){
        const center=target.y-target.z-(target.skid?0:24);
        if(Math.abs(target.x-s.x)<45&&Math.abs(center-s.y)<(target.skid?35:50)){
          s.gone=true;hurt(Math.sign(s.v),s.strength,target,target.z);
          if(!active)return;
          break;
        }
      }
    }
    if(s.x<-110||s.x>1390)s.gone=true;
  }
  shots=shots.filter(s=>!s.gone);
  assist-=dt;friendHit=Math.max(0,friendHit-dt);
  const foe=!run.lead&&enemies.find(e=>e.mode!=='fall'&&e.hp>0&&Math.abs(e.x-player.x)<395);
  const leadX=Math.max(...heroes().map(p=>p.x));
  const goal=run.lead?Math.min(1162,leadX+290):foe?foe.x+Math.sign(player.x-foe.x||-1)*(foe.r+60):player.x-122;
  friendX=clamp(friendX+clamp(goal-friendX,-410*dt,410*dt),64,1210);
  friendFace=run.lead?1:foe?Math.sign(foe.x-friendX)||1:player.face;
  if(!run.lead&&!run.duo&&foe&&assist<=0&&Math.abs(foe.x-friendX)<foe.r+105){
    assist=2.85;friendHit=.4;
    // Rohani helps, but the player always gets the finishing hit.
    if(foe.hp>1)damage(foe,Math.min(foe.hp-1,Math.ceil(power()*.48)),friendFace,true);
    flyText(clamp(foe.x,152,1125),foe.y-foe.h-62,tr('Rohani!','로하니!'),'#9bffff');
  }
  enemies=enemies.filter(e=>e.hp>0);
  if(!enemies.length){
    if(phase==='trail'&&miniWaiting>0)spawnSweets();
    else if(phase==='boss')clearBoss();
  }
  if(phase==='trail')stepTrail();
}
function step(dt){
  if(overlay||netPaused||link?.reconnecting)return;

  if(link?.role==='guest'&&state==='battle'){t+=dt;stepEffects(dt);return}
  t+=dt;sceneT+=dt;
  stepEffects(dt);
  if(state==='sorry'&&sceneT>1.5)change('walk');
  if(state==='walk'){
    move(dt);
    if(leaving()){zone=3;run.face=player.face;makePlayer(538);change('again');audio.play('talk')}
  }else if(state==='battle')stepBattle(dt);
  else if(state==='win'&&sceneT<3.8&&Math.floor((sceneT-dt)*6)!==Math.floor(sceneT*6))burst(640,395,5,'coin');
}
// Compact checkpoints carry progress, owned gear and remaining hearts. No room word is stored.
function checksum(data){
  let n=0x8da7;
  for(const x of data)n=((n*31)^x)&65535;
  return n;
}
function codeFor(s){
  const hp=Math.round(s.hp*8),masks=slots.map(k=>s.owned[k].reduce((a,n)=>a|(1<<n),0));
  // Version 5 extends v4 with the reserve in eighths of a heart.
  const bank=Math.round(s.reserve*8);
  const extra=bank||s.owned.boom.length>1?[(s.wear.boom<<4)|s.owned.boom.reduce((m,n)=>n?m|(1<<(n-1)):m,0)]:[];
  if(bank)extra.push(bank&255,bank>>>8&255,bank>>>16&255,bank>>>24);
  const data=[bank?5:extra.length?4:3,s.cleared,s.cycle&255,s.cycle>>8,s.coins&255,s.coins>>8&255,s.coins>>16&255,s.coins>>>24,
    hp&255,s.hero,+s.lead+2*s.duo+4*s.unlocked+8*s.boss,
    ...masks.map(m=>m&255),...slots.map(k=>s.wear[k]),
    ...slots.map(k=>s.stock[k].grade+(s.stock[k].sold?8:0)),hp>>>8,...masks.map(m=>m>>>8),...extra,...new TextEncoder().encode(s.name)];
  const sum=checksum(data);
  return 'BW-'+btoa(String.fromCharCode(...data,sum&255,sum>>>8)).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'');
}
function decode(raw){
  try{
    const code=raw.replace(/\s/g,'');
    if(!code.startsWith('BW-')||code.length>200)return null;
    const bytes=Array.from(atob(code.slice(3).replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0));
    const high=bytes.pop(),low=bytes.pop();
    const extended=bytes[0]>=3,offset=bytes[0]===5?33:bytes[0]===4?29:extended?28:23;
    if(bytes.length<offset||![2,3,4,5].includes(bytes[0])||checksum(bytes)!==(high*256+low))return null;
    const s=fresh(),flags=bytes[10];
    s.screen=bytes[1]===15?'win':'reward';s.cleared=bytes[1];s.reward=100+25*(s.cleared-1);
    s.cycle=bytes[2]+bytes[3]*256;s.coins=bytes[4]+bytes[5]*256+bytes[6]*65536+bytes[7]*16777216;
    s.hp=(bytes[8]+(extended?bytes[23]*256:0))/8;s.hero=bytes[9];s.lead=!!(flags&1);s.duo=!!(flags&2);s.unlocked=!!(flags&4);s.boss=!!(flags&8);
    s.name=new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(bytes.slice(offset)));
    if(bytes[0]===5)s.reserve=(bytes[29]+256*bytes[30]+65536*bytes[31]+16777216*bytes[32])/8;
    if(bytes[0]>=4){
      s.wear.boom=bytes[28]>>4;
      s.owned.boom=[0,...gradesFor('boom').filter(n=>bytes[28]&(1<<(n-1)))];
    }
    s.stock={};
    slots.forEach((k,i)=>{
      const mask=bytes[11+i]+(extended?bytes[24+i]*256:0);
      s.owned[k]=[0,...gradesFor(k)].filter(n=>mask&(1<<n));
      s.wear[k]=bytes[15+i];s.stock[k]={grade:bytes[19+i]&7,sold:!!(bytes[19+i]&8)};
    });
    return readRun(s);
  }catch{return null}
}
function codeView(){
  return `<div class="saveLine"><span>${tr('Save code','저장 코드')}</span><code id="savecode">${codeFor(run)}</code>${btn('copy',tr('Copy','복사'),'wood small')}</div>`;
}
async function copyCode(invite=false){
  const box=byId(invite?'inviteLink':'savecode'),button=ui.querySelector(invite?'[data-act="copyInvite"]':'[data-act="copy"]');
  const text=invite?box.value:box.textContent;
  let ok=false;
  // Focusing an input can dismiss iPad fullscreen, even for a readonly code.
  try{await navigator.clipboard.writeText(text);ok=true}catch{
    if(!box.isConnected)return;
    const copy=document.createElement('span'),selection=window.getSelection();
    copy.className='copyText';copy.textContent=text;ui.append(copy);
    try{
      const range=document.createRange();range.selectNodeContents(copy);
      selection.removeAllRanges();selection.addRange(range);
      ok=document.execCommand('copy');
    }catch{}finally{selection?.removeAllRanges();copy.remove()}
  }
  button.textContent=ok?tr('Copied!','복사 완료'):touchMode?tr('Hold code','코드 꾹 누르기'):tr('Ctrl/Cmd+C','직접 복사');
  if(!ok&&!touchMode){
    if(invite)box.select();
    else window.getSelection()?.selectAllChildren(box);
  }
}
async function pasteCode(){
  const field=byId('import'),message=byId('message');
  try{
    const text=(await navigator.clipboard.readText()).replace(/\s/g,'');
    if(!field.isConnected)return;
    if(!decode(text)){message.textContent=tr('Copy a Bellwoods save code first.','벨우즈 저장 코드를 먼저 복사해요.');return}
    field.value=text;
    message.textContent=tr('Ready! Tap Load game.','불러오기를 누르세요.');
  }catch{
    if(field.isConnected)message.textContent=tr('Hold the box and choose Paste.','입력 칸을 꾹 누르고 붙여넣기를 선택해요.');
  }
}
function openBag(){
  if(state!=='battle'||phase==='clear'||(overlay&&overlay!=='pause'))return;
  shopChoice={...run.wear};shopPurchase='';
  modal('bag');
}
function commit(){
  if(overlay==='bag'){
    // Keep the original room checkpoint, including its hearts and uncollected coins.
    saved.wear={...run.wear};saved.boss=run.boss;put('run',saved);
    if(link?.role==='guest'){
      link.gear={wear:{...run.wear},boss:run.boss,revision:link.inputSeq+1};
      sendInput();
    }
  }else storeRun(state);
  renderUI();
}
function shopAction(k,offerGrade){
  const bag=state==='inventory'||overlay==='bag';
  if(!bag&&state!=='shop')return;
  const offer=bag?null:currentOffer(k,offerGrade);
  if(!bag&&!offer)return;
  const grade=bag?shopChoice[k]:offer.grade;
  const owned=run.owned[k].includes(grade);
  if(bag?!owned:owned||offer.sold)return;
  const bonus=!bag&&!run.duo&&capacity()===15;
  if(!bag){
    const price=itemData[k].prices[grade-1];
    if(run.coins<price)return;
    if(bonus)run.reserve++;
    run.coins-=price;run.owned[k].push(grade);run.owned[k].sort((a,b)=>a-b);audio.play('buy');
  }
  run.wear[k]=grade;shopChoice[k]=grade;
  const title=gearName(k,grade);
  shopPurchase=tr(`${title} equipped!`,`${title} 장착!`)+(bonus?tr(' +1 spare heart',' 여분 하트 +1'):'');
  commit();
}
function refill(n){
  const price=n===1?10:25;
  if(state!=='shop'||run.coins<price||(run.duo&&run.hp>=capacity()))return;
  const fill=Math.min(n,capacity()-run.hp),extra=run.duo?0:n-fill;
  run.coins-=price;run.hp+=fill;run.reserve+=extra;
  audio.play('buy');
  shopPurchase=extra?tr(`Saved ${extra} ♥! Spares heal you every 4 seconds.`,`여분 하트 ${extra}개! 4초마다 자동으로 회복해요.`):tr('Hearts filled!','하트를 채웠어요!');
  commit();
}
function bossForm(){
  if(!run.unlocked){
    if(state!=='shop'||run.coins<1500)return;
    run.coins-=1500;run.unlocked=true;audio.play('buy');
  }
  run.boss=!run.boss;
  shopPurchase=run.boss?tr('Boss form! +18 power','보스 변신! 공격력 +18'):tr('Mushroom form','버섯으로 돌아왔어요.');
  commit();
}
// One browser runs the shared fight. The other sends controls and draws the same world.
// Shopping stays local, so neither player can spend the other player's coins.
let link=null,netPaused=false,roomAddress=location.origin,remoteInput={keys:[],jump:false,hit:false};
let joinAttempt=0;
function connectionStatus(text,busy=false){
  const el=byId('message');
  if(el){el.classList.toggle('connecting',busy);el.textContent=text}
}
function reconnecting(current,waiting){
  if(current!==link)return;
  current.reconnecting=waiting;
  if(waiting){
    cleanKeys();remoteInput={keys:[]};
    current.actions={};current.aim=null;
    clearTimeout(current.timer);
  }
  const badge=byId('connection');
  if(badge)badge.hidden=!waiting;
}
function retryStream(current){
  if(link!==current||current.retrying)return;
  reconnecting(current,true);
  current.stream?.close();
  current.retrying=setTimeout(()=>{
    if(link!==current)return;
    current.retrying=0;current.listen();
  },1000);
}
const post=async(path,data)=>{
  const controller=new AbortController();
  const timer=setTimeout(()=>controller.abort(),8000);
  let response;
  try{
    response=await fetch('/'+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:controller.signal,keepalive:path==='leave'});
  }finally{clearTimeout(timer)}
  if(!response.ok)throw Error(String(response.status));
  return response.json();
};
function send(message){
  const current=link;
  if(!current?.paired||current.reconnecting)return;
  return post('send',{id:current.id,message}).catch(e=>{
    if(link!==current)return;
    if(e.message==='404')lostPartner();
    else retryStream(current);
  });
}
function sendInput(tap){
  if(link?.role!=='guest'||!link.paired||state!=='battle')return;
  if(['KeyN','ArrowUp','ArrowDown','Space'].includes(tap)){
    link.actions??={};link.actions[tap]=link.inputSeq+1;
  }
  send({type:'input',paused:!!overlay,actions:link.actions,seq:++link.inputSeq,keys:gameplayKeys.filter(holding),tap,gear:link.gear,aim:link.aim});
}
function leaveRoom(){
  const old=link;link=null;joinAttempt++;
  if(old)refit();
  if(old){
    clearTimeout(old.timer);
    clearTimeout(old.retrying);
    post('leave',{id:old.id}).catch(()=>{});
    old.stream?.close();
  }
  netPaused=false;ally=partner=null;remoteInput={keys:[],jump:false,hit:false};
}
function lostPartner(){
  if(!link)return;
  const inLobby=overlay==='lobby';
  leaveRoom();
  if(inLobby){
    modal(saved?.duo?'rejoin':'nickname');
    connectionStatus(tr('Connection lost. Join the same room again.','연결이 끊겼어요. 같은 방으로 다시 참가하세요.'));
  }else modal('separated');
}
function keepPlaying(){
  if(saved.duo&&location.protocol==='http:')modal('rejoin');
  else resume();
}
async function joinRoom(name,word,restoring=false){
  guestWord=word.trim().slice(0,30);
  if(!guestWord){byId('message').textContent=tr('Pick a room word to share.','같은 방 이름을 입력해요.');return}
  const local=restoring?saved:newRun(name,profile);
  const attempt=++joinAttempt;
  modal('lobby');
  connectionStatus(tr('Connecting to the Mac…','Mac에 연결 중…'),true);
  try{
    const joined=await post('join',{word:(restoring?'R/':'N/')+guestWord,name:local.name,hero:local.hero});
    if(attempt!==joinAttempt||overlay!=='lobby'){post('leave',{id:joined.id}).catch(()=>{});return}
    const current={...joined,restoring,closedCount:0,inputSeq:0,seq:0,last:0,ready:false,paired:false};
    link=current;refit();
    current.listen=()=>{
      const events=new EventSource('/events?id='+joined.id);current.stream=events;
      current.lastContact=Date.now();
      events.onopen=()=>{
        if(link!==current||events!==current.stream)return;
        current.closedCount=0;
        if(!current.paired){
          reconnecting(current,false);
          connectionStatus(restoring?tr('Connected! Both players need to choose Continue.','연결됐어요! 두 기기 모두 이어하기를 눌러요.'):
            tr('Connected! Your friend needs to tap Join room.','연결됐어요! 친구도 방 참가를 눌러야 해요.'));
        }
      };
      events.onmessage=event=>{
        if(link!==current||events!==current.stream)return;
        current.lastContact=Date.now();
        const data=JSON.parse(event.data);
        switch(data.type){
          case 'offline':reconnecting(current,true);break;
          case 'online':
            reconnecting(current,false);
            if(current.paired){
              // The host may already be shopping if the reward frame was lost.
              if(current.finalFrame)send(current.finalFrame);
              if(current.restoring)send({type:'ready',run:local});
              else if(current.ready){current.ready=false;readyUp()}
              else if(current.role==='guest')sendInput();
              else current.lastSent=0;
              break;
            }
            // A dropped stream may have missed the very first pairing.
          case 'paired':
            current.paired=true;
            if(current.restoring){send({type:'ready',run:local});break}
            run=local;ally=newRun(data.peer.name,{duo:true,hero:data.peer.hero});
            run.name=run.name||tr('Player ','플레이어 ')+(link.role==='host'?1:2);
            ally.name=ally.name||tr('Player ','플레이어 ')+(link.role==='host'?2:1);
            put('name',local.name);fails=reward=0;audio.play('start');startRound();break;
          case 'input':
            if(data.seq<=current.last||!Array.isArray(data.keys))return;
            current.last=data.seq;remoteInput.keys=data.keys;netPaused=!!data.paused;
            const gear=data.gear;
            if(gear&&ally&&state==='battle'&&phase!=='clear'&&gearSlots.every(k=>ally.owned[k].includes(gear.wear?.[k]))){
              ally.wear=Object.fromEntries(gearSlots.map(k=>[k,gear.wear[k]]));
              ally.boss=ally.unlocked&&gear.boss===true;
            }
            if(data.aim?.seq>(current.lastAim||0)&&data.aim.seq<=data.seq&&partner){
              current.lastAim=data.aim.seq;
              queueAim(partner,ally,data.aim.id);
            }
            // Include quick presses until a host frame acknowledges them, even
            // if the release reaches the Mac before the press.
            current.handled??={};
            for(const action of ['ArrowUp','ArrowDown','Space','KeyN']){
              const revision=data.actions?.[action];
              if(!(revision>(current.handled[action]||0)&&revision<=data.seq))continue;
              current.handled[action]=revision;
              if(action==='KeyN'&&partner&&ally.wear.boom&&!partner.boomOut)partner.throwPending=true;
              if(action==='ArrowUp')remoteInput.jump=true;
              if(action==='ArrowDown')remoteInput.slide=true;
              if(action==='Space')remoteInput.hit=true;
            }
            if(partner&&phase!=='clear'&&(data.tap==='ArrowLeft'||data.tap==='ArrowRight'))partner.face=data.tap==='ArrowLeft'?-1:1;
            break;
          case 'frame':receiveFrame(data);break;
          case 'pause':netPaused=!!data.paused;break;
          case 'retry':if(state==='retry')startRound();break;
          case 'ready':{
            const update=readRun(data.run);
            if(current.restoring){
              if(!update?.duo||update.cleared!==local.cleared||update.cycle!==local.cycle||
                 update.part!==local.part||(update.screen==='battle')!==(local.screen==='battle')){
                leaveRoom();modal('rejoin');
                byId('message').textContent=tr('Pick saves from the same checkpoint.','같은 지점의 저장 코드를 골라 주세요.');
                break;
              }
              current.restoring=false;
              resume(update);break;
            }
            if(!update?.duo||update.cleared!==run.cleared||update.cycle!==run.cycle)break;
            current.otherReady=update;
            if(current.ready)launchTogether();
            break;
          }
          case 'depart':case 'left':lostPartner();break;
        }
      };
      events.onerror=()=>{
        if(link!==current||events!==current.stream)return;
        // Some mobile browsers report CLOSED even for a suspended stream.
        if(events.readyState===EventSource.CLOSED&&navigator.onLine!==false&&++current.closedCount>=5)lostPartner();
        else retryStream(current);
      };
    };
    current.listen();
  }catch(e){
    if(attempt!==joinAttempt||overlay!=='lobby')return;
    modal(restoring?'rejoin':'nickname');
    byId('word').value=guestWord;
    if(!restoring)byId('nickname').value=name;
    connectionStatus(e.message==='409'?tr('That room is full. Pick another word.','이미 두 명이에요. 다른 단어를 골라요.'):tr('Check Wi-Fi and try Join room again.','와이파이를 확인하고 방 참가를 다시 눌러요.'));
  }
}
function broadcast(now){
  if(!link?.paired||link.reconnecting||link.role!=='host'||link.restoring)return;
  const current=link,paused=!!overlay&&state==='battle';
  if(state==='battle'&&current.lastPaused===paused&&
     (current.pendingFrames>=2||now-current.lastSent<(paused||netPaused?500:40)))return;
  current.lastPaused=paused;
  const end=['reward','win'].includes(state);
  if(state!=='battle'&&state!=='retry'&&!end)return;
  if(end&&link.sentEnd)return;
  if(end)link.sentEnd=true;
  if(state==='retry'&&now-current.lastSent<300)return;
  link.lastSent=now;current.pendingFrames=(current.pendingFrames||0)+1;
  const snapshot={type:'frame',seq:++link.seq,seenInput:link.last,state,player,partner,run,ally,zone,sceneT,phase,delay,banner,
    enemies,shots,obstacles,pickups,slide,miniTotal,miniLeft,miniWaiting,reward,friendX,friendFace,roomTip,
    effects:effects.slice(-16),fails,paused};
  if(end)current.finalFrame=JSON.parse(JSON.stringify(snapshot));
  send(snapshot).finally(()=>current.pendingFrames--);
}
function receiveFrame(data){
  if(!link||data.seq<=link.last)return;
  link.last=data.seq;
  const changed=state!==data.state,newRoom=run.part!==data.ally.part;
  const oldHP=player.hp;
  const justWon=phase!=='clear'&&data.phase==='clear';
  run=data.ally;ally=data.run;player=data.partner;partner=data.player;
  for(const [action,revision] of Object.entries(link.actions||{})){
    if(data.seenInput>=revision)delete link.actions[action];
  }
  if(link.aim&&data.seenInput>=link.aim.seq)link.aim=null;
  if(link.gear){
    // An earlier frame can arrive while the guest is equipping an item.
    if(data.seenInput>=link.gear.revision||changed)link.gear=null;
    else {run.wear={...link.gear.wear};run.boss=link.gear.boss}
  }
  zone=data.zone;phase=data.phase;banner=data.banner;slide=data.slide;
  enemies=data.enemies;shots=data.shots;pickups=data.pickups;obstacles=data.obstacles;
  miniTotal=data.miniTotal;miniLeft=data.miniLeft;miniWaiting=data.miniWaiting;effects=data.effects;
  friendX=data.friendX;friendFace=data.friendFace;reward=data.reward;roomTip=data.roomTip;delay=data.delay;fails=data.fails;
  netPaused=data.paused;
  if(changed){
    if(data.state==='battle'){
      link.ready=false;link.otherReady=null;clearTimeout(link.timer);
    }
    shopPurchase='';shopChoice={...run.wear};change(data.state);
    if(data.state==='reward'||data.state==='win')audio.play('clear');
  }
  if((changed||newRoom||justWon)&&data.state!=='retry')storeRun(phase==='clear'?'reward':state);
  if(oldHP>player.hp)audio.play('hurt');
  sceneT=data.sceneT;syncSurround();music();
}
function waitView(wrapper){
  if(overlay==='askWait')return wrapper(`<h1>${tr('Would you like to wait?','친구를 기다릴까요?')}</h1>
    <p>${tr('Your friend is still shopping. Choose No to face the next boss on your own.','친구가 아직 쇼핑 중이에요. 아니요를 고르면 혼자 다음 보스와 싸워요.')}</p>
    <div class="actions">${btn('yesWait',tr('Yes','네'),'mint')}${btn('noWait',tr('No','아니요'),'wood')}</div>`);
  return `<div class="veil"><span class="badge waitingTop">${tr('Waiting for the other player…','친구를 기다리는 중…')}</span>
    ${btn('noWait',tr('Go on alone','혼자 계속하기'),'wood')}</div>`;
}
function readyUp(){
  if(link.ready)return;
  link.ready=true;
  send({type:'ready',run:{...run,screen:run.cleared===15?'win':'reward',reward}});
  if(link.otherReady){launchTogether();return}
  modal('waiting');
  link.timer=setTimeout(()=>{if(link?.ready&&!link.otherReady)modal('askWait')},6500);
}
function launchTogether(){
  clearTimeout(link.timer);
  if(link.role==='guest'){modal('waiting');return}
  ally=link.otherReady;link.ready=false;link.otherReady=null;link.sentEnd=false;
  remoteInput={keys:[],jump:false,hit:false};continueTrail();
}
function departEarly(){
  leaveRoom();continueTrail(true);
}
addEventListener('pagehide',e=>{if(!e.persisted)leaveRoom()});
function checkConnection(){
  if(link&&!document.hidden&&Date.now()-link.lastContact>15000)retryStream(link);
}
addEventListener('pageshow',checkConnection);
addEventListener('online',()=>{if(link)retryStream(link)});
document.addEventListener('visibilitychange',checkConnection);

// QR version 2-L, byte mode, mask 0. A private IPv4 game link is at most
// 32 ASCII bytes. Generate it here so no Wi-Fi details leave the house.
function drawWifiCode(canvas,url){
  if(url.length>32||/[^\x20-\x7e]/.test(url))return;
  const data=[0x40|(url.length>>4),url.length<<4&255];
  for(const char of url){
    const byte=char.charCodeAt(0);
    data[data.length-1]|=byte>>4;
    data.push((byte&15)<<4);
  }
  for(let pad=0;data.length<34;pad++)data.push(pad%2?17:236);
  // One Reed-Solomon block with ten parity bytes in GF(256).
  function multiply(a,b){
    let value=0;
    while(b){
      if(b&1)value^=a;
      a=(a<<1)^((a&128)?0x11d:0);b>>=1;
    }
    return value;
  }
  const generator=[216,194,159,111,199,94,95,113,157,193];
  const parity=Array(10).fill(0);
  for(const byte of data){
    const lead=byte^parity.shift();parity.push(0);
    for(let i=0;i<10;i++)parity[i]^=multiply(generator[i],lead);
  }
  data.push(...parity);
  const side=25,grid=Array.from({length:side},()=>Array(side).fill(null));
  for(let i=0;i<side;i++)grid[6][i]=grid[i][6]=i%2===0;
  for(const [cx,cy] of [[3,3],[21,3],[3,21],[18,18]]){
    const size=cx===18?2:4;
    for(let y=-size;y<=size;y++)for(let x=-size;x<=size;x++){
      const d=Math.max(Math.abs(x),Math.abs(y));
      if(grid[cy+y]?.[cx+x]!==undefined)grid[cy+y][cx+x]=size===2?d!==1:d!==2&&d!==4;
    }
  }
  for(let i=0;i<15;i++){
    const bit=(0x77c4>>i)&1;
    if(i<8)grid[8][24-i]=bit;else grid[10+i][8]=bit;
    if(i<8)grid[i<6?i:i+1][8]=bit;else grid[8][i===8?7:14-i]=bit;
  }
  grid[17][8]=true;
  let index=0,up=true;
  for(let right=24;right>0;right-=2){
    if(right===6)right--;
    for(let row=0;row<side;row++){
      const y=up?24-row:row;
      for(const x of [right,right-1])if(grid[y][x]===null){
        grid[y][x]=((data[index>>3]>>(7-index%8))&1)^((x+y)%2===0);
        index++;
      }
    }
    up=!up;
  }
  const g=canvas.getContext('2d'),size=canvas.width/33;
  g.fillStyle='white';g.fillRect(0,0,canvas.width,canvas.height);
  g.fillStyle='#271609';
  grid.forEach((row,y)=>row.forEach((dark,x)=>{if(dark)g.fillRect((x+4)*size,(y+4)*size,size,size)}));
}
function wifiHost(value){
  const match=/^(?:http:\/\/)?(\d{1,3}(?:\.\d{1,3}){3})(?::8765)?\/?(?:#duo|#wifi)?$/i.exec(value.trim());
  if(!match)return '';
  const ip=match[1].split('.').map(Number),[a,b]=ip;
  if(ip.some(n=>n>255)||!(a===10||a===192&&b===168||a===172&&b>=16&&b<=31))return '';
  return 'http://'+ip.join('.')+':8765';
}
// Encode the Mac's private address locally. The most common home subnets fit
// in three digits plus one check digit. This is a shortcut, not a password.
function playCode(address){
  const host=wifiHost(address);
  if(!host)return '';
  const [a,b,c,d]=host.slice(7,-5).split('.').map(Number);
  const subnet=a===192?1+c:a===172?257+(b-16)*256+c:
    b===0&&c===0?0:4352+b*256+c;
  const digits=String(subnet*256+d).padStart(3,'0');
  const check=[...digits].reduce((v,n)=>v*3+Number(n),0)%10;
  return digits+check;
}
function codeHost(input){
  const digits=input.trim().replace(/[ -]/g,'');
  if(!/^\d{4,9}$/.test(digits))return '';
  const value=Number(digits.slice(0,-1)),n=Math.floor(value/256),d=value%256;
  const prefix=n===0?'10.0.0':n<=256?'192.168.'+(n-1):
    n<=4352?'172.'+(16+Math.floor((n-257)/256))+'.'+((n-257)%256):
    '10.'+Math.floor((n-4352)/256)+'.'+((n-4352)%256);
  const host=wifiHost(prefix+'.'+d);
  return host&&playCode(host)===digits?host:'';
}
function updateInvite(){
  const address=wifiHost(roomAddress),code=playCode(roomAddress);
  if(byId('playCode'))byId('playCode').textContent=code||'…';
  if(byId('address'))byId('address').textContent=address?'':tr('Connect the Mac to Wi-Fi.','Mac을 와이파이에 연결해 주세요.');
  if(byId('inviteLink')){
    const word=overlay==='lobby'&&guestWord!==code?'='+encodeURIComponent(guestWord):'';
    byId('inviteLink').value=address?address+'/#duo'+word:'';
    byId('inviteLink').parentElement.hidden=!address;
  }
  const qr=byId('invite');
  if(qr){
    qr.hidden=!address;
    if(address)drawWifiCode(qr,address+'/#duo');
  }
}
// Public Pages and the Wi-Fi game have separate storage. Forward only
// explicit control and language choices when switching to the Mac.
function localGameUrl(address,fragment){
  const prefs=new URLSearchParams();
  prefs.set('language',languageCode);
  for(const key of ['joystick','ko']){
    const choice=get(key);
    if(typeof choice==='boolean')prefs.set(key,choice?'1':'0');
  }
  if(get('stickPosition'))prefs.set('pad',stickPosition.x+','+stickPosition.y);
  return address+'/'+(prefs.toString()?'?'+prefs:'')+'#'+fragment;
}
function roomDefault(){
  if(location.hash?.startsWith('#duo=')){
    try{return decodeURIComponent(location.hash.slice(5)).trim().slice(0,28)}catch{}
  }
  return playCode(roomAddress);
}
if(location.protocol==='http:'){
  fetch('/address').then(r=>r.json()).then(value=>{
    roomAddress=value.address;updateInvite();
    if(byId('word')&&!byId('word').value)byId('word').value=roomDefault();
  }).catch(()=>{});
}
const icons={
  full:'<path d="M4 9V4H9M15 4H20V9M20 15V20H15M9 20H4V15" stroke-width="2.5"/>',
  play:'<path d="M6 4Q6 1 9 3L21 10Q24 12 21 14L9 21Q6 23 6 20Z" fill="currentColor"/>',
  sound:'<path fill="currentColor" d="M3 8H7L13 3V21L7 16H3Z"/><path d="M16 8Q20 12 16 16M19 5Q26 12 19 19"/>',
  mute:'<path fill="currentColor" d="M2 8H6L12 3V21L6 16H2Z"/><path d="M16 9L22 15M16 15L22 9"/>',
  help:'<path d="M6 7C6 0 19 0 18 8Q18 11 14 12Q12 13 12 15M12 20V20.5" stroke-width="3.8"/>',
  pause:'<path d="M7 5V19M17 5V19" stroke-width="6"/>',
  close:'<path d="M5 5L19 19M19 5L5 19" stroke-width="4"/>',
  world:'<circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.4" ry="10"/><path d="M2 12H22"/>',
  arrow:'<path d="M3 12H21M13 4L21 12L13 20" stroke-width="3.6"/>',
  heart:'<path d="M12 21C-9 7 6 -2 12 6C18 -2 33 7 12 21Z" fill="#ff485b" stroke="#782638"/><path d="M5 10Q5 6 8 7" stroke="#ffc6ac"/>',
  back:'<path d="M2 12L12 3L22 12M5 10V21H19V10M10 21V14H14V21"/>'
};
function icon(type,rot=0){return `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" style="transform:rotate(${rot}deg)" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">${icons[type]}</svg>`}
function btn(id,html,cls='gold',label='',extra=''){
  return `<button type="button" class="${cls}" data-act="${id}" ${label?`aria-label="${label}" title="${label}"`:''} ${extra}>${html}</button>`;
}
const round=(id,img,label)=>btn(id,icon(img),'wood round',label);
const kbd=s=>`<b class="key">${s}</b>`;
const arrows=()=>[180,0].map(a=>kbd(icon('arrow',a))).join('');
const keyMove=()=>tr('Move','이동'),keyJump=()=>tr('Jump','점프'),keyHit=()=>tr('Attack','공격');
const speaker=()=>`<span class="badge speaker">${tr('Rohani','로하니')} <small>Lv. 21</small></span>`;
const coin=()=>'<canvas width="72" height="72" data-art="coin"></canvas>';
const audioButton=()=>round('audio',sound?'sound':'mute',sound?tr('Mute','소리 끄기'):tr('Turn on sound','소리 켜기'));
const fullButton=()=>homeApp?'':round('fullscreen','full',onIPad?tr('iPad screen options','아이패드 화면 설정'):tr('Full screen','전체화면'));
const language=()=>btn('lang',icon('world')+languageNames[languageCode],'wood lang');
function mobileSettings(){
  if(!touchMode)return '';
  return `<section class="padSettings">
    <h2>${tr('Movement controls','이동 설정')}</h2>
    <div class="actions">${['swipe','joystick'].map((mode,i)=>btn(mode,
      i?tr('Joystick','조이스틱'):tr('Touch','손터치'),'toggle'+(showStick===!!i?' chosen':''),'',`aria-pressed="${showStick===!!i}"`)).join('')}</div>
    <p>${showStick?tr('Push up to jump or down to slide.','조이스틱을 위로 밀면 점프, 아래로 밀면 슬라이드해요.'):tr('Drag anywhere on the right. Swipe up to jump or down to slide.','오른쪽 화면에서 손가락을 밀어 이동해요. 위로 점프, 아래로 슬라이드!')}</p>
    <div class="actions">${btn('placeStick',tr('Move joystick','조이스틱 위치 변경'),'wood')}</div>
  </section>`;
}
function touchControls(boom,preview=false){
  const pos=preview?draftStick:showStick&&touchMode?stickPosition:null;
  return `<div class="touch${pos&&pos.x<640?' leftStick':''}" ${preview?'inert':''}>
    ${pos?`<div id="stick" style="left:${pos.x-108}px;bottom:${612-pos.y}px" aria-hidden="true">${[0,90,180,270].map(d=>icon('arrow',d)).join('')}<span id="knob"></span></div>`:''}
    <button class="gold" data-key="Space">${keyHit()}</button>
    ${boom?`<button class="wood toss" data-key="KeyN" aria-label="${tr('Throw','던지기')}"><canvas width="254" height="170" data-art="boom" data-grade="${boom}"></canvas></button>`:''}
  </div>`;
}
function controls(){
  const boom=state==='battle'&&run.wear.boom;
  const toss=tr('Throw','던지기');
  const bag=state==='battle'?btn('bag',kbd('H')+' '+tr('Inventory','내 가방'),'bagButton'):'';
  return `<div class="controls"><span>${arrows()} ${keyMove()}</span><span>${kbd(icon('arrow',-90))} ${keyJump()}</span><span>${kbd(icon('arrow',90))} ${tr('Slide','슬라이드')}</span><span>${kbd('Space')} ${keyHit()}</span>${boom?`<span>${kbd('N')} ${toss}</span>`:''}${bag}<span>${kbd('Esc')} ${tr('Pause','멈춤')}</span></div>
   ${touchControls(boom)}`;
}
const gearTranslations={"ja":{"weapon":["ぎんのけん","チキンウィング","しゃぼんだま","まほうのつえ","つきのけん","にじのけん","いんせきハンマー","こおりのつえ","たいようのやり","ほしのすいせい"],"hat":["ねこみみ","うさみみ","クローバー","きんいろ","つきのぼうし","にじのぼうし","ドラゴンぼうし","クラゲ","どせいのぼうし","ふしちょうのぼうし"],"skin":["きょうりゅう","ねこコスチューム","きし","おうぞく","つきのまほうつかい","にじのきし","レッサーパンダ","にんぎょ","うちゅうパイロット","あらしのドラゴン"],"charm":["わかば","デイジー","ラッキースター","おうかん","つきのピン","にじのつばさ","ルビーのハート","ゆきのけっしょう","ちいさなわくせい","たいようのようせい","はちのつばさ","しゃぼんジェット","ようせいのつばさ","ほしのつばさ"],"boom":["はちみつループ","こおりのひれ","たいようスピン","ほしのうず"]},"es":{"weapon":["Espada de plata","Ala de pollo","Lanzaburbujas","Varita mágica","Espada lunar","Espada arcoíris","Mazo meteoro","Bastón de hielo","Tridente solar","Cometa estelar"],"hat":["Orejas de gato","Orejas de conejo","Trébol","Dorado","Gorro lunar","Gorro arcoíris","Gorro de dragón","Medusa","Gorro de Saturno","Gorro fénix"],"skin":["Dinosaurio","Traje de gato","Caballero","Realeza","Mago lunar","Caballero arcoíris","Panda rojo","Sirena","Piloto espacial","Dragón de tormenta"],"charm":["Brote","Margarita","Estrella de la suerte","Corona","Alfiler lunar","Alas arcoíris","Corazón rubí","Copo de nieve","Miniplaneta","Hada solar","Alas de abeja","Propulsores de burbujas","Alas de hada","Alas de estrella"],"boom":["Aro de miel","Aleta helada","Giro solar","Espiral estelar"]},"fr":{"weapon":["Épée d’argent","Aile de poulet","Lance-bulles","Baguette magique","Lame lunaire","Lame arc-en-ciel","Marteau météore","Bâton de glace","Trident solaire","Comète étoilée"],"hat":["Oreilles de chat","Oreilles de lapin","Trèfle","Doré","Chapeau lunaire","Chapeau arc-en-ciel","Chapeau dragon","Méduse","Chapeau Saturne","Chapeau phénix"],"skin":["Dinosaure","Costume de chat","Chevalier","Royal","Mage lunaire","Chevalier arc-en-ciel","Panda roux","Sirène","Pilote spatial","Dragon de tempête"],"charm":["Pousse","Marguerite","Étoile porte-bonheur","Couronne","Épingle lunaire","Ailes arc-en-ciel","Cœur rubis","Flocon","Mini-planète","Fée solaire","Ailes d’abeille","Jets de bulles","Ailes de fée","Ailes étoilées"],"boom":["Anneau de miel","Aileron de glace","Tourbillon solaire","Spirale étoilée"]},"zh":{"weapon":["银剑","鸡翅","泡泡枪","魔法棒","月亮剑","彩虹剑","流星锤","冰霜法杖","太阳三叉戟","星星彗星"],"hat":["猫耳朵","兔耳朵","三叶草","金色帽","月亮帽","彩虹帽","龙帽","水母帽","土星帽","凤凰帽"],"skin":["恐龙装","猫咪装","骑士","王室","月亮法师","彩虹骑士","小熊猫","美人鱼","太空飞行员","风暴龙"],"charm":["嫩芽","雏菊","幸运星","皇冠","月亮别针","彩虹翅膀","红宝石心","雪花","迷你星球","太阳仙子","蜜蜂翅膀","泡泡喷射器","仙子翅膀","星星翅膀"],"boom":["蜂蜜环","冰霜鳍","太阳旋转","星星螺旋"]},"yue":{"weapon":["銀劍","雞翼","泡泡槍","魔法棒","月亮劍","彩虹劍","流星錘","冰霜法杖","太陽三叉戟","星星彗星"],"hat":["貓耳","兔耳","三葉草","金色帽","月亮帽","彩虹帽","龍帽","水母帽","土星帽","鳳凰帽"],"skin":["恐龍衫","貓咪裝","騎士","皇室","月亮法師","彩虹騎士","小熊貓","美人魚","太空飛行員","風暴龍"],"charm":["嫩芽","雛菊","幸運星","皇冠","月亮襟針","彩虹翅膀","紅寶石心","雪花","迷你星球","太陽仙子","蜜蜂翅膀","泡泡噴射器","仙子翅膀","星星翅膀"],"boom":["蜜糖環","冰霜鰭","太陽旋轉","星星螺旋"]},"ar":{"weapon":["السيف الفضي","جناح الدجاج","مطلق الفقاعات","العصا السحرية","سيف القمر","سيف قوس قزح","مطرقة النيزك","عصا الجليد","رمح الشمس","مذنب النجوم"],"hat":["أذنا القطة","أذنا الأرنب","البرسيم","القبعة الذهبية","قبعة القمر","قبعة قوس قزح","قبعة التنين","قنديل البحر","قبعة زحل","قبعة العنقاء"],"skin":["ديناصور","زي القطة","فارس","زي ملكي","ساحر القمر","فارس قوس قزح","الباندا الأحمر","حورية البحر","طيار الفضاء","تنين العاصفة"],"charm":["برعم","زهرة الأقحوان","نجمة الحظ","تاج","دبوس القمر","أجنحة قوس قزح","قلب الياقوت","ندفة ثلج","كوكب صغير","جنية الشمس","أجنحة النحلة","نافث الفقاعات","أجنحة الجنية","أجنحة النجوم"],"boom":["حلقة العسل","زعنفة الجليد","دوامة الشمس","لولب النجوم"]}};
function gearName(k,grade){
  if(!grade)return tr({weapon:'Stick',hat:'Red cap',skin:'Classic',charm:'None',boom:'None'}[k],
    {weapon:'나뭇가지',hat:'빨강 모자',skin:'기본 옷',charm:'없음',boom:'없음'}[k]);
  return gearTranslations[languageCode]?.[k]?.[grade-1]||tr(itemData[k].names,itemData[k].kr)[grade-1];
}
function welcomeView(){
  const settings=touchMode?btn('settings','⚙ '+tr('Settings','설정'),'wood lang'):'';
  const pair=(key,words)=>`<div class="lesson"><div>${key}</div><strong>${words}</strong></div>`;
  return `<div class="corner left">${language()}${settings}</div><div class="corner">${fullButton()}${audioButton()}${round('title','close',tr('Skip to title','제목 화면'))}</div>
    <section class="card welcome">
      <h1 class="badge">${tr('How to play','게임 방법')}</h1>
      <div class="lessons">
        ${pair(arrows(),touchMode?(showStick?tr('Joystick','조이스틱'):tr('Drag','밀기')):keyMove())}
        ${pair(kbd(icon('arrow',-90)),touchMode?tr('Swipe up','점프'):keyJump())}
        ${pair(kbd(icon('arrow',90)),tr('Slide','슬라이드'))}
        ${pair(touchMode?kbd(keyHit()):kbd('Space'),touchMode?tr('Hold to attack','꾹 눌러 공격'):keyHit())}
        ${pair('<span class="alert">!</span>',tr('Above a boss? Jump!','보스 위에 뜨면 점프!'))}
      </div>
      <p>${touchMode?(showStick?tr('Move the joystick. Push up twice to flip or down to slide.','조이스틱으로 이동해요. 위로 두 번 밀면 공중회전, 아래로 밀면 슬라이드!'):tr('Drag on the right to move. Swipe up twice to flip or down to slide.','오른쪽에서 손가락을 밀어 이동해요. 위로 두 번 밀면 공중회전, 아래로 밀면 슬라이드!')):tr('Press ↑ twice to flip. Press H for inventory.','↑ 두 번은 공중회전, H는 가방 열기!')}</p>
    </section>
    <div class="goWelcome">
     ${saved?btn('play',icon('play')+tr('Continue','이어하기'),'mint'):''}
     ${btn('solo',icon('play')+(saved?tr('New game','새로 시작'):tr('Play solo','혼자 하기')),'gold')}
     ${btn('duo',tr('2 players','둘이 하기'),'wood')}
     ${btn('paste',tr('Paste code','코드 붙여넣기'),'wood')}
    </div>`;
}
function healthText(){
  const current=overlay==='bag'?player:run;
  return `${current.hp} / ${capacity()}`+(current.reserve?tr(` · Spare ${current.reserve}`,` · 여분 ${current.reserve}`):'');
}
const browseButton=()=>btn('shop',tr('Check out the shop','상점 구경하기'));
const inventoryButton=()=>btn('inventory',tr('Inventory','내 가방'),'wood');
const rewardActions=()=>`<div class="actions rewardActions">${browseButton()}${btn('next',tr('Keep walking','계속 가기')+icon('arrow'),'mint')}${inventoryButton()}</div>`;
function rewardView(){
  return `<div class="veil"><section class="card reward">
    <span class="badge speaker">${tr('Cleared','완료')} ${run.cleared} / 15</span>
    <h1>${tr('You did it!','해냈어요!')}</h1>
    <p>${tr(`${bossName(run.cleared-1)} defeated!`,`${bossName(run.cleared-1)}를 이겼어요!`)}</p>
    <div class="prize display">${coin()} +${reward} <span>${icon('heart')} ${healthText()}</span></div>
    ${codeView()}
    ${run.hp<=2?'<p class="low">'+tr('Low on hearts? Visit the shop!','하트가 부족해요! 상점에 들러요.')+'</p>':''}
    ${rewardActions()}
  </section></div>`;
}
function shelfButtons(){
  const labels=tr(['Wings','Boomerangs','Weapons','Suits','Hats','Charms'],['날개','부메랑','무기','수트','모자','액세서리']);
  const buttons=shelves.map((n,i)=>{
    const art=n==='fly'?'charm':n,grade=[13,1,8,1,7,4][i];
    const preview=`<canvas width="254" height="170" data-art="${art}" data-grade="${grade}" aria-hidden="true"></canvas>`;
    return btn('shelf-'+n,preview+labels[i],'display',labels[i],`aria-pressed="${shelf===n}"`);
  });
  return `<div class="shelves" role="group" aria-label="${tr('Shop shelves','상점 진열대')}">${buttons.join('')}</div>`;
}
function shopView(){
  const inFight=overlay==='bag',bag=state==='inventory'||inFight;
  const flying=!bag&&shelf==='fly';
  const throwing=!bag&&shelf==='boom',five=bag&&run.owned.boom.length>1;
  const all=bag?[]:shelfGrades();
  const entries=bag?(five?gearSlots:slots):all.slice(5*shopPage,5*shopPage+5);
  const pages=all.length>5?`<div class="shopPages">
    ${btn('page-0',icon('arrow',180),'wood round',tr('Previous items','앞 상품'),shopPage?'':'disabled')}
    ${btn('page-1',icon('arrow'),'wood round',tr('More items','다음 상품'),shopPage?'disabled':'')}
  </div>`:'';
  const cards=entries.map(entry=>{
    const k=bag?entry:flying?'charm':shelf,i=gearSlots.indexOf(k);
    const option=bag?null:currentOffer(k,entry),grade=bag?shopChoice[k]:option.grade;
    const owned=run.owned[k].includes(grade),worn=grade===run.wear[k];
    const price=itemData[k].prices[grade-1],canBuy=!bag&&!owned&&!option.sold&&run.coins>=price;
    const flight=k==='charm'&&flightTime[grade];
    const perk=k==='boom'?tr(`Power ${itemData.boom.power[grade]}`,`공격력 ${itemData.boom.power[grade]}`):flight?tr(`Fly for ${flightLimit(run,grade)}s`,`${flightLimit(run,grade)}초 비행`):[tr(`Power ${gearPower(grade)}`,`공격력 ${gearPower(grade)}`),grade>=7?tr(`+${grade-6} shields per room`,`매 장면 방패 +${grade-6}`):tr('Mushroom cap','버섯 모자'),
      tr(`Speed +${grade}`,`속도 +${grade}`),tr(`Faster hits +${grade}`,`공격 속도 +${grade}`)][i];
    const title=gearName(k,grade),epic=grade>=5;
    const buy=bag?(worn?tr('Equipped','장착 중'):tr('Equip','장착')):
      owned?tr('Owned','보유 중'):option.sold?tr('Out of stock','품절'):`${coin()} ${price}`;
    const disabled=bag?worn:!canBuy;
    const action=bag?tr('Equip ','장착 ')+title:canBuy?tr(`Buy ${title} for ${price} coins`,`${title} 구매 ${price}코인`):'';
    const pos=run.owned[k].indexOf(grade),total=run.owned[k].length;
    const prev=bag?btn('prev-'+k,icon('arrow',180),'pager',tr('Previous','이전'),pos<=0?'disabled':''):'';
    const next=bag?btn('next-'+k,icon('arrow'),'pager',tr('Next','다음'),pos>=total-1?'disabled':''):'';
    const tag=tr(['Weapon','Hat','Suit','Charm','Boomerang'],['무기','모자','수트','액세서리','부메랑'])[i];
    return `<div class="shopItem ${k==='boom'?'boomGear':flight?'airGear':grade>=7?'mythic':epic?'epic':''}">
      <div class="tag">${!bag&&!owned&&!option.sold&&!flying&&run.stock?.[k]?.grade===grade?tr('★ New ','★ 신상 '):''}${tag}${flight?tr(' ✦ Flight',' ✦ 비행'):grade>=7?tr(' ✦ Mythic',' ✦ 신화'):epic?tr(' ✦ Epic',' ✦ 에픽'):''}${bag?` · ${pos+1}/${total}`:''}</div>
      <div class="browsing">${prev}<canvas width="254" height="170" data-art="${k}" data-grade="${grade}"></canvas>${next}</div>
      <strong>${title}</strong>
      <div class="bonus">${grade===0&&i>0?tr('Starter','처음 장비'):perk}</div>
      ${btn(bag?k:shelf+'-'+grade,buy,bag?'mint':'gold',action,disabled?'disabled':'')}
    </div>`;
  }).join('');
  const refill=(n,cost)=>btn(`heal-${n}`,`${icon('heart')} ${!run.duo&&run.hp>=capacity()?tr(n===1?'Save 1 heart':'Save 3 hearts',`여분 하트 ${n}개`):n===1?tr('Fill up 1 heart','하트 1개 채우기'):tr('Fill up 3 hearts','하트 3개 채우기')} ${coin()} ${cost}`,'wood heal','',(run.duo&&run.hp>=capacity())||run.coins<cost?'disabled':'');
  const desc=throwing?(touchMode?tr('Tap the boomerang beside Attack. It comes back!','공격 옆의 부메랑을 누르면 날아갔다 돌아와요!'):tr('Press N to throw. Catch it and throw again!','N으로 던져요. 돌아오면 또 던질 수 있어요!')):flying?(touchMode?tr('Push up and hold to fly!','위로 밀고 꾹 누르면 날아요!'):tr('Hold ↑ to fly. Land to recharge!','↑를 꾹 누르면 날아요. 착지하면 충전돼요!')):inFight?tr('Choose your gear, then resume.','장비를 고르고 계속하기를 눌러요.'):bag?tr('Use the arrows to pick your gear.','화살표로 장비를 골라요.'):run.duo?tr('Two players · 5 hearts each','2인 모드 · 한 명당 하트 5개'):capacity()===15?tr('Extra hearts heal you every 4 seconds.','여분 하트로 4초마다 자동 회복해요.'):tr('New gear adds an empty heart, up to 15.','새 장비를 사면 빈 하트가 15개까지 늘어요.');
  return `<div class="veil"><section class="card shop">
    <canvas class="keeper" data-art="harry" width="372" height="264"></canvas><span class="keeperLevel display">Lv. 5</span>
    <canvas class="outfit" width="352" height="240" data-art="outfit"></canvas>
    <h1>${bag?tr('Inventory','내 가방'):tr('Harry’s Shop','해리의 상점')}</h1>
    <div class="tip" role="status">${pages?`<b class="pageCount">${shopPage+1} / 2</b> `:''}${shopPurchase||desc}</div>
    <div class="summary"><span>${coin()} ${run.coins}</span><span>${icon('heart')} ${healthText()} &nbsp; ${tr('Power','공격력')} ${power()}</span><span>${tr('Cleared','완료')} ${run.cleared} / 15</span></div>
    ${bag?'':shelfButtons()}
    <div class="shopRow">
      <div class="shopGrid${five?' fullBag':entries.length===5?' wingShelf':''}">${cards}</div>${pages}
    </div>
    <div class="refills">
      ${bag?'':refill(1,10)+refill(3,25)}
      ${!run.unlocked&&bag?'':btn('become',run.unlocked?(run.boss?tr('Be a mushroom','버섯으로 변신'):tr('Be the boss','보스로 변신')):tr('Be the boss','보스로 변신')+' '+coin()+' 1500','wood heal royal','',!run.unlocked&&run.coins<1500?'disabled':'')}
    </div>
    ${inFight?`<div class="actions">${btn('close',icon('play')+tr('Resume','계속하기'),'mint')}</div>`:`
    <div class="actions">${bag?browseButton():inventoryButton()}
      ${btn('showCode',tr('Save code','저장 코드'),'wood')}
      ${btn('next',(run.cleared===15?tr('Back to treasure','보물로 돌아가기'):tr('Keep walking','계속 가기'))+icon('arrow'),'mint')}
    </div>`}
  </section></div>`;
}
function setupView(){
  const cards=archetypes().map(([en,kr,perk],i)=>btn('pick-'+i,
    `<canvas data-art="pick" data-hero="${i}" width="286" height="196"></canvas><strong>${tr(en,kr)}</strong><span>${perk}</span>`,
    'pick'+(profile.hero===i?' chosen':''),'',`aria-pressed="${profile.hero===i}"`)).join('');
  return `<h1>${tr('Choose your hero','주인공을 골라요')}</h1>
    <div class="names"><label>${tr('Nickname','이름')}<input id="nickname" class="field" placeholder="${tr('Minky','밍키')}" maxlength="12" autocomplete="off"></label>
    ${profile.duo?`<label>${tr('Room word','방 이름')}<input id="word" class="field" maxlength="28" placeholder="${tr('Same on both devices','같은 단어')}" autocomplete="off"></label>`:''}</div>
    <div class="picks">${cards}</div>
    ${profile.duo?`<p class="roomNote">${tr('Your room is ready. Pick a hero and tap Join room.','주인공을 고르고 방 참가를 눌러요.')} <b id="address"></b></p>`:
    `<div class="role"><span>${tr('Rohani will','로하니의 역할')}</span>${btn('fight',tr('Fight with me','함께 싸우기'),'toggle'+(!profile.lead?' chosen':''))}${btn('lead',tr('Lead the way','길 안내하기'),'toggle'+(profile.lead?' chosen':''))}</div>`}
    <div class="actions">${btn('close',tr('Back','뒤로'),'wood')}${btn('accept',icon('play')+(profile.duo?tr('Join room','방 참가'):tr('Start','시작')))}</div>
    <div id="message" role="status"></div>`;
}
function overlayView(){
  if(overlay==='languages')return `<div class="veil"><section class="card languageCard"><h1>Language · 언어</h1><div class="languageGrid">${Object.entries(languageNames).map(([code,name])=>btn('language-'+code,name,'toggle'+(languageCode===code?' chosen':''))).join('')}</div><p>Some game text is in English.</p>${btn('language-back',tr('Back','뒤로'),'wood')}</section></div>`;
  if(overlay==='placeStick')return `<div class="stickEditor${draftStick.y<300?' nearTop':''}" role="dialog" aria-modal="true" aria-labelledby="moveTitle">
    ${touchControls(run?.wear?.boom||1,true)}
    <section class="card layoutBar">
      <h2 id="moveTitle">${tr('Drag the joystick','조이스틱을 끌어 옮겨요')}</h2>
      <p>${tr('Attack moves to the other side.','공격 버튼은 반대쪽으로 옮겨져요.')}</p>
      <div class="actions">${btn('cancelStick',tr('Cancel','취소'),'wood')}${btn('resetStick',tr('Reset','기본 위치'),'wood')}${btn('saveStick',tr('Save','저장'))}</div>
    </section>
  </div>`;
  if(overlay==='fullscreenHelp')return `<div class="veil"><section role="dialog" aria-modal="true" class="card"><h1>${tr('Bigger screen','크게 보기')}</h1><p>${tr('Turn your phone sideways. If your browser cannot go full screen, use Share and choose Add to Home Screen, then open the game from your home screen.','휴대폰을 가로로 돌려요. 전체화면을 지원하지 않는 브라우저에서는 공유 버튼을 누르고 홈 화면에 추가한 다음 홈 화면에서 게임을 열어 보세요.')}</p><div class="actions">${btn('close',tr('Got it!','알겠어요!'))}</div></section></div>`;
  if(overlay==='bag')return shopView();
  const wrapper=(content,cls='')=>`<div class="veil"><section role="dialog" aria-modal="true" class="card ${cls}">${content}</section></div>`;
  if(overlay==='ipadScreen')return wrapper(`
    <h1>${tr('Play on iPad','아이패드로 놀아요')}</h1>
    <p>${tr('Tap Play here to keep throwing without the full-screen typing warning.','여기서 계속하기를 누르면 전체화면 입력 경고 없이 부메랑을 던질 수 있어요.')}</p>
    <div class="ipadGuide">
      <h2>${tr('Want a bigger screen?','더 크게 보려면')}</h2>
      <p>${tr('In Safari, tap Share → Add to Home Screen. Turn on Open as Web App if shown. Tap Add, then open the mushroom icon.','Safari에서 공유 → 홈 화면에 추가를 선택해요. 웹 앱으로 열기가 보이면 켜세요. 추가를 누른 뒤 버섯 아이콘으로 열어요.')}</p>
      ${saved?`<p class="saveNote">${tr('Keep a copy of your save code before switching.','옮기기 전에 저장 코드를 복사해 두세요.')}</p>`:''}
    </div>
    <div class="actions">${btn('close',icon('play')+tr('Play here','여기서 계속하기'))}</div>
    ${byId('screen').requestFullscreen||byId('screen').webkitRequestFullscreen?`<div class="nativeOption">${btn('nativeFull',tr('Use browser full screen','브라우저 전체화면'),'wood small')}<span>${tr('Fast taps may show the warning.','빠르게 누르면 입력 경고가 뜰 수 있어요.')}</span></div>`:''}`,'ipadCard');
  if(overlay==='separated')return wrapper(`
    <h1>${tr('Friend disconnected','친구와 연결이 끊겼어요')}</h1>
    <p>${tr('Choose Rejoin on both devices to continue from your checkpoint.','두 기기에서 다시 참가를 누르면 저장한 곳부터 함께 시작해요.')}</p>
    <div class="actions">${btn('home',tr('Home','홈'),'wood')}${btn('without',tr('Go alone','혼자 하기'),'wood')}${btn('reconnect',tr('Rejoin','다시 참가'))}</div>`);
  if(overlay==='loop')return wrapper(`<h1>${tr('Would you like to keep going?','모험을 계속할까요?')}</h1>
    <p>${tr('Keep your gear and face stronger bosses!','지금 장비로 더 강해진 보스들과 다시 만나요!')}</p>
    <div class="actions">${btn('again',tr('Yes','네'),'mint')}${btn('home',tr('No','아니요'),'wood')}</div>`);
  if(overlay==='nickname')return wrapper(setupView(),'setup');
  if(overlay==='rejoin')return wrapper(`<h1>${tr('Continue together?','함께 이어할까요?')}</h1>
    <p>${tr('Choose Continue on both devices and use the same room word.','두 사람 모두 이어하기를 누르고 같은 방 이름을 입력해요.')}</p>
    <div id="address"></div>
    <div class="names"><label>${tr('Room word','방 이름')}<input id="word" class="field" maxlength="28" autocomplete="off"></label></div>
    <div id="message" role="status"></div>
    <div class="actions">${btn('close',tr('Back','뒤로'),'wood')}${btn('without',tr('Go alone','혼자 하기'),'wood')}${btn('rejoin',tr('Join room','방 참가'))}</div>`,'reward');
  if(overlay==='save')return wrapper(`<h1>${tr('Save code','저장 코드')}</h1>
    <p>${tr('This code includes your latest gear and hearts.','방금 고른 장비와 하트가 포함돼요.')}</p>
    ${codeView()}<div class="actions">${btn('close',tr('Back','뒤로'),'wood')}</div>`,'reward');
  if(overlay==='paste')return wrapper(`<h1>${tr('Paste your save code','저장 코드를 붙여넣어요')}</h1>
    <div class="importLine"><input class="field" placeholder="BW-…" id="import" maxlength="200" spellcheck="false" autocomplete="off" autocapitalize="off" autocorrect="off" enterkeyhint="done" aria-label="Save code">
    ${touchMode&&navigator.clipboard?.readText?btn('pasteNow',tr('Paste','붙여넣기'),'mint'):''}</div>
    <div id="message" role="status"></div><div class="actions">${btn('close',tr('Back','뒤로'),'wood')}${btn('load',tr('Load game','불러오기'))}</div>`);
  if(overlay==='webDuo'||overlay==='lan'){
    return wrapper(`
      <h1>${tr('Play together','둘이 하기')}</h1>
      <p>${tr('Use the same Wi-Fi as the Mac.','Mac과 같은 와이파이에 연결해요.')}</p>
      <label class="codeLabel" for="wifiAddress">${tr('Play code','게임 번호')}</label>
      <div class="joinLine">
        <input id="wifiAddress" class="field" inputmode="numeric" autocomplete="off" maxlength="350" placeholder="••••" spellcheck="false">
        ${btn('wifiJoin',icon('play')+tr('Join','참가'))}
      </div>
      <div id="message" role="status"></div>
      <p class="wifiHint">${tr('To get the code, open Play Together.command on the Mac.','Mac에서 Play Together.command를 열면 번호가 나와요.')}</p>
      <div class="actions">${btn('close',tr('Back','뒤로'),'wood')}${touchMode?'':btn('local',tr('Show my code','내 번호 보기'),'mint')}</div>`,'wifiHelp');
  }
  if(overlay==='wifi'||overlay==='lobby')return wrapper(`
    <h1>${overlay==='wifi'?tr('Play together','둘이 하기'):tr('Waiting for a friend…','친구를 기다려요…')}</h1>
    <p>${tr('On the same Wi-Fi, open Bellwoods, tap 2 players and enter this play code.','같은 와이파이에서 게임을 열고 둘이 하기를 누른 뒤 이 번호를 입력해요.')}</p>
    <div class="inviteRow">
      <strong class="display" id="playCode"></strong>
      <canvas id="invite" width="396" height="396" aria-label="${tr('Optional QR code','QR 코드')}"></canvas>
    </div>
    <div id="address"></div>
    <div class="saveLine"><input id="inviteLink" readonly aria-label="${tr('Game link','게임 주소')}">${btn('copyInvite',tr('Copy link','링크 복사'),'wood small')}</div>
    ${overlay==='wifi'?'':`<p>${tr('Room word','방 이름')} <strong id="roomName"></strong></p><div id="message" role="status"></div>`}
    <div class="actions">${overlay==='wifi'?btn('close',tr('Back','뒤로'),'wood')+btn('duoHere',tr('Play on this Mac','이 Mac으로 참가')):btn('leave',tr('Cancel','취소'),'wood')}</div>`,'inviteCard');
  if(overlay==='waiting'||overlay==='askWait')return waitView(wrapper);
  if(overlay==='help')return wrapper(`
    <h1>${tr('How to play','게임 방법')}</h1>
    <p>${tr('Beat 15 food bosses to find the treasure!','음식 보스 15명을 이기고 보물을 찾아요!')}</p>
    <div class="guide">
      <span>${arrows()}</span>${touchMode?(showStick?tr('Push the joystick to move','조이스틱으로 이동'):tr('Drag on the right to move','오른쪽에서 밀어 이동')):keyMove()}
      <span>${kbd(icon('arrow',-90))}</span>${touchMode?tr('Push up twice to flip','위로 두 번 밀어 공중회전'):tr('Jump twice to flip','두 번 점프해 공중회전')}
      <span>${kbd(icon('arrow',90))}</span>${tr('Slide under a jumping boss','점프한 보스 밑으로 슬라이드')}
      <span>${kbd(touchMode?keyHit():'Space')}</span>${touchMode?tr('Hold Attack','공격 버튼 꾹 누르기'):tr('Hold to attack','꾹 눌러 공격')}
      <span>${kbd(touchMode?tr('Throw','던지기'):'N')}</span>${tr('Throw a boomerang','부메랑 던지기')}
      <span>${kbd(touchMode?'Ⅱ':'H')}</span>${tr('Open inventory','가방 열기')}
    </div>
    <p>${tr('See ! above a boss? Jump! Catch flying hearts to heal. Stop attacking to walk past the right edge.','보스 위에 !가 뜨면 점프! 날아오는 하트를 잡으면 회복돼요. 공격을 멈추고 오른쪽 끝까지 걸어가요.')}</p>
    <div class="actions">${btn('close',tr('Got it!','알겠어요!'))}</div>`,'help');
  if(overlay==='settings')return wrapper(`${mobileSettings()}<div class="actions">${btn('close',tr('Done','완료'))}</div>`);
  if(overlay==='pause')return wrapper(`
    <h1>${tr('Time for a break','잠깐 쉬어요')}</h1>
    <div class="actions">${language()}${audioButton()}${round('help','help',tr('How to play','게임 방법'))}</div>
    ${mobileSettings()}
    <div class="actions">${state==='battle'&&phase!=='clear'?btn('bag',tr('Inventory','내 가방'),'mint'):''}${btn('home',icon('back')+tr('Home','홈'),'wood')}${btn('close',icon('play')+tr('Resume','계속하기'))}</div>`);
  if(overlay==='reset')return wrapper(`
    <h1>${tr('New adventure?','새로 시작할까요?')}</h1>
    <p>${tr('This will replace your saved adventure.','저장한 모험이 사라지고 처음부터 시작해요.')}</p>
    <div class="actions">${btn('close',tr('Go back','돌아가기'),'wood')}${profile.duo&&saved?.duo?btn('play',tr('Continue','이어하기'),'mint'):''}${btn('reset',tr('Start over','새로 시작'))}</div>`);
  if(state==='retry')return wrapper(`
    <h1>${tr('One more try?','한 번 더 도전해 볼까요?')}</h1>
    <p>${tr('You keep your gear. This time the monsters will move a bit slower.','장비는 그대로예요. 이번엔 몬스터가 조금 더 천천히 움직여요.')}</p>
    <div class="actions">${btn('home',tr('Home','홈'),'wood')}${btn('retry',tr('Try again','다시 도전'))}</div>`);
  return '';
}
// Keep hero selection and room messages independent of large scenery downloads.
function requestArt(img){
  if(img&&!img.hasAttribute('src')){img.decoding='async';img.src=img.dataset.src}
}
function syncSurround(){
  const bg=forest[zone];
  if(surroundZone!==zone){
    surroundZone=zone;
    const paint=()=>{
      if(forest[zone]===bg&&bg.naturalWidth)
        byId('surround').getContext('2d').drawImage(bg,0,0,320,180);
    };
    if(bg.naturalWidth)paint();else bg.addEventListener('load',paint,{once:true});
    requestArt(bg);
  }
  if(state==='battle')requestArt(forest[routes[run.cleared]?.[run.part+1]]);
  if(state==='title'||(state==='welcome'&&!overlay)){
    requestArt(byId('mark'));requestArt(byId('logo'));
  }
}
function renderUI(){
  document.documentElement.lang=languageCode==='yue'?'zh-HK':languageCode;
  byId('portrait').textContent=tr('Turn your screen sideways to play.','화면을 옆으로 돌리면 더 크게 보여요.');
  syncSurround();
  let html='';
  if(state==='welcome')html=welcomeView();
  else if(state==='title'){
    html=`<div class="corner left">${language()}</div><div class="corner">${fullButton()}${audioButton()}${round('help','help',tr('How to play','게임 방법'))}</div>
      <div class="playbox ${saved?'saveOptions':''}">
        ${btn('titleBack',icon('play')+tr('Play','시작'),'gold play')}
        ${saved?btn('new',tr('New game','새로 시작'),'wood'):''}
      </div>`;
  }else if(state==='sorry')html=`<section class="card speech">${speaker()}<p>${tr('Don’t worry!','걱정 마!')}</p></section>`;
  else if(state==='meet'||state==='again'||state==='story'){
    const story=state==='story';
    const text=story?tr('Help me find the Treasure of Bellwoods! 15 food bosses guard the chest.','벨우즈의 보물을 같이 찾아 줘! 음식 보스 15명이 보물상자를 지키고 있어.')
    :state==='again'?tr('Hey, <bdi id="greeting"></bdi>! Can you help now?','<bdi id="greeting"></bdi>! 이제 나 좀 도와줄 수 있어?'):tr('Hi, <bdi id="greeting"></bdi>! I’m Rohani. Can you help me?','안녕, <bdi id="greeting"></bdi>! 나는 로하니야. 나 좀 도와줄래?');
    const options=story?btn('begin',tr('Let’s go!','출발!')+icon('arrow')):
      (state==='meet'?btn('sorry',tr('Sorry','미안해'),'wood'):'')+btn('ask',tr('What’s up?','무슨 일이야?'),'wood')+btn('sure',tr('Sure!','좋아!'));
    html=`<section class="card speech">${speaker()}<p>${text}</p><div class="actions">${options}</div></section>`;
  }else if(active)html=controls();
  else if(state==='reward')html=rewardView();
  else if(state==='shop'||state==='inventory')html=shopView();
  else if(state==='win')html=`<div class="wintext"><h1>${tr('You found the treasure!','보물을 찾았어요!')}</h1>
    <span class="badge">${tr('15 bosses cleared','보스 15명 완료')} &nbsp; · &nbsp; +${reward} ${tr('coins','코인')} &nbsp; · &nbsp; ${tr('Total','모은 코인')} ${run.coins}</span></div>
    ${codeView()}
    <div class="finalQuestion"><span class="badge">${tr('Keep going? The bosses get stronger!','계속할까요? 보스가 더 강해져요!')}</span>
    ${rewardActions()}</div>`;
  if(!['welcome','title','retry','reward'].includes(state))html+=`<div class="corner">${fullButton()}${audioButton()}${state!=='win'?round('pause','pause',tr('Pause','일시 정지')):''}</div>`;
  ui.innerHTML=overlay==='placeStick'?overlayView():(overlay?`<div inert>${html}</div>`:html)+overlayView();
  if(link)ui.insertAdjacentHTML('beforeend',`<span id="connection" class="badge connecting" role="status" ${link.reconnecting?'':'hidden'}>${tr('Reconnecting… Game paused','다시 연결하는 중… 게임을 잠시 멈췄어요')}</span>`);
  if(byId('greeting'))byId('greeting').textContent=heroName();
  for(const c of ui.querySelectorAll('canvas')){
    if(c.id==='invite')continue;
    const g=c.getContext('2d'),what=c.dataset.art;
    g.scale(2,2);
    if(what==='coin')Props.coin(g,18,18,16,0);
    else if(what==='harry')Mushrooms.draw(g,71,126,112,.3,{kind:1,happy:true,tilt:-.13});
    else if(what==='name')Mushrooms.draw(g,85,141,133,.3,{happy:true,tilt:-.08});
    else if(what==='outfit')avatar(g,63,111,102,.2,run,{happy:true});
    else if(what==='pick')Mushrooms.draw(g,62,94,81,.3,{...archetypes()[+c.dataset.hero][3],happy:true});
    else if((what==='charm'||what==='boom')&&c.dataset.grade==='0'){
      g.lineWidth=4;g.strokeStyle='#dbbd80';g.setLineDash([6,5]);g.beginPath();g.arc(63,42,28,0,2*Math.PI);g.stroke();
    }else Mushrooms.item(g,63,44,what,Number(c.dataset.grade),0);
  }
  if(byId('address'))updateInvite();
  if(byId('wifiAddress')){
    const last=get('wifiCode');
    if(typeof last==='string'&&codeHost(last))byId('wifiAddress').value=last;
    byId('wifiAddress').addEventListener('focus',e=>e.target.select());
    byId('wifiAddress').addEventListener('input',()=>connectionStatus(''));
  }
  if(byId('word'))byId('word').value=roomDefault();
  if(byId('roomName'))byId('roomName').textContent=guestWord;
  if(overlay==='nickname'){
    const input=byId('nickname');input.value=cleanName(get('name'));
    if(!touchMode){input.focus({preventScroll:true});input.select()}
  }
  if(!touchMode&&overlay==='paste')byId('import').focus();
  if(!touchMode&&overlay==='rejoin')byId('word').focus();
}
function act(id){
  audio.wake();
  if(id!=='audio')audio.play('click');
  if(state==='shop'&&shelves.includes(id.slice(6))&&id.startsWith('shelf-')){
    shelf=id.slice(6);shopPage=0;shopPurchase='';renderUI();return;
  }
  if(state==='shop'&&(id==='page-0'||id==='page-1')&&shelfGrades().length>5){
    shopPage=Number(id.slice(-1));shopPurchase='';renderUI();return;
  }
  if(state==='shop'&&id.startsWith(shelf+'-')){
    shopAction(shelf==='fly'?'charm':shelf,Number(id.split('-')[1]));return;
  }
  if(id.startsWith('prev-')||id.startsWith('next-')){
    const [dir,k]=id.split('-'),owns=run.owned[k];
    shopChoice[k]=owns[clamp(owns.indexOf(shopChoice[k])+(dir==='prev'?-1:1),0,owns.length-1)];
    shopPurchase='';renderUI();return;
  }
  if(id.startsWith('pick-')||id==='fight'||id==='lead'){
    if(id.startsWith('pick-'))profile.hero=+id.slice(5);
    else profile.lead=id==='lead';
    byId('nickname').placeholder=archetypes()[profile.hero][ko?1:0];
    ui.querySelectorAll('.pick,.toggle').forEach(b=>{
      const selected=['pick-'+profile.hero,profile.lead?'lead':'fight'].includes(b.dataset.act);
      b.classList.toggle('chosen',selected);b.setAttribute('aria-pressed',String(selected));
    });return;
  }
  if(id.startsWith('language-')){
    const choice=id.slice(9);
    if(choice!=='back'&&languageNames[choice]){
      languageCode=choice;ko=choice==='ko';put('language',choice);put('ko',ko);
    }
    modal(languageReturn);return;
  }
  switch(id){
    case 'lang':languageReturn=overlay;modal('languages');break;
    case 'audio':sound=!sound;put('sound',sound);audio.setEnabled(sound);if(sound)audio.play('coin');renderUI();break;
    case 'nativeFull':case 'fullscreen':{
      const screen=byId('screen');
      const exit=document.fullscreenElement||document.webkitFullscreenElement;
      if(onIPad&&!exit&&id==='fullscreen'){modal('ipadScreen');break}
      if(id==='nativeFull')modal('');
      const toggle=exit?(document.exitFullscreen||document.webkitExitFullscreen):
        (screen.requestFullscreen||screen.webkitRequestFullscreen);
      if(!toggle){modal('fullscreenHelp');break}
      try{Promise.resolve(toggle.call(exit?document:screen)).then(settleScreen,()=>modal('fullscreenHelp'))}
      catch{modal('fullscreenHelp')}
      break;
    }
    case 'bag':openBag();break;
    case 'settings':modal('settings');break;
    case 'placeStick':stickMenu=overlay;draftStick={...stickPosition};modal('placeStick');break;
    case 'resetStick':draftStick={...defaultStick};stickDrag=null;renderUI();break;
    case 'cancelStick':modal(stickMenu);break;
    case 'saveStick':
      stickPosition=draftStick;put('stickPosition',stickPosition);
      showStick=true;put('joystick',true);modal(stickMenu);break;
    case 'joystick':case 'swipe':showStick=id==='joystick';put('joystick',showStick);renderUI();break;
    case 'pause':modal('pause');break;
    case 'help':modal('help');break;
    case 'close':
      if(overlay==='paste'){byId('import').blur();settleScreen()}
      modal(overlay==='help'&&state!=='title'?'pause':'');break;
    case 'title':zone=0;change('title');break;
    case 'titleBack':case 'home':leaveRoom();zone=0;effects=[];slide=null;change('welcome');break;
    case 'play':if(saved)keepPlaying();else act('solo');break;
    case 'without':resume();break;
    case 'reconnect':joinRoom(saved.name,guestWord,true);break;
    case 'rejoin':joinRoom(saved.name,byId('word').value,true);break;
    case 'solo':case 'new':profile={duo:false,hero:0,lead:false};modal(saved?'reset':'nickname');break;
    case 'duo':profile={duo:true,hero:0,lead:true};modal(location.hostname.endsWith('github.io')?'webDuo':location.protocol==='file:'?'lan':saved?'reset':'nickname');break;
    case 'copyInvite':copyCode(true);break;
    case 'wifiJoin':{
      const [value,word]=byId('wifiAddress').value.trim().split('#duo=');
      const address=codeHost(value)||wifiHost(value);
      if(!address){byId('message').textContent=tr('Check the play code and try again.','게임 번호를 확인하고 다시 입력해요.');break}
      put('wifiCode',playCode(address));
      const input=byId('wifiAddress');
      input.blur();
      connectionStatus(tr('Connecting… Choose your hero next.','연결 중… 곧 캐릭터를 고를 수 있어요.'),true);
      const url=localGameUrl(address,'duo'+(word?'='+word:''));
      setTimeout(()=>{
        if(input!==byId('wifiAddress')||!byId('message').classList.contains('connecting'))return;
        connectionStatus(tr('Still waiting? Check the Mac and Wi-Fi, then open ','Mac과 와이파이를 확인하고 이 주소로 접속하세요. '));
        const direct=document.createElement('a');direct.href=url;direct.textContent=address;
        byId('message').append(direct);
      },4500);
      location.href=url;break;
    }
    case 'local':location.href=localGameUrl('http://127.0.0.1:8765','wifi');break;
    case 'duoHere':{
      const host=wifiHost(roomAddress);
      if(host&&host!==location.origin)location.href=localGameUrl(host,'duo');
      else act('duo');
      break;
    }
    case 'reset':modal('nickname');break;
    case 'accept':{
      const name=byId('nickname').value;
      if(profile.duo){joinRoom(name,byId('word').value);break}
      start(name);break;
    }
    case 'leave':leaveRoom();modal('');break;
    case 'yesWait':modal('waiting');break;
    case 'noWait':departEarly();break;
    case 'paste':modal('paste');break;
    case 'pasteNow':pasteCode();break;
    case 'load':{
      const data=decode(byId('import').value);
      if(!data){byId('message').textContent=tr('Check your code and try again.','코드를 다시 확인해 주세요.');break}
      byId('import').blur();settleScreen();
      saved=data;put('run',saved);keepPlaying();break;
    }
    case 'showCode':modal('save');break;
    case 'copy':copyCode();break;
    case 'sorry':audio.play('talk');change('sorry');break;
    case 'ask':case 'sure':audio.play('talk');change('story');break;
    case 'begin':startRound();break;
    case 'retry':if(link?.role==='guest')send({type:'retry'});else startRound();break;
    case 'shop':case 'inventory':
      shopChoice={...run.wear};shopPurchase='';change(id);storeRun(id);break;
    case 'next':case 'again':{
      if(run.cleared===15&&id==='next'){
        if(state==='win')modal('loop');else change('win');
        break;
      }
      if(link)readyUp();else continueTrail();
      break;
    }
    case 'weapon':case 'skin':case 'hat':case 'charm':case 'boom':shopAction(id);break;
    case 'heal-1':refill(1);break;
    case 'heal-3':refill(3);break;
    case 'become':bossForm();break;
  }
}
function continueTrail(skip=false){
  for(const s of [run,ally])if(s){
    if(s.cleared===15){s.cycle++;s.cleared=0}
    s.part=skip?routes[s.cleared].length-1:0;
  }
  startRound();
}
const primary=()=>({placeStick:'saveStick',ipadScreen:'close',settings:'close',separated:'reconnect',loop:'again',bag:'close',rejoin:'rejoin',save:'close',nickname:'accept',paste:'load',pause:'close',help:'close',reset:'close',lan:'wifiJoin',webDuo:'wifiJoin',wifi:'duoHere',askWait:'yesWait'}[overlay]||
  (!overlay&&({welcome:saved?'play':'solo',title:'titleBack',meet:'sure',again:'sure',story:'begin',reward:'next',shop:'next',inventory:'next',retry:'retry',win:'next'})[state]));
function press(key){
  if(key==='ArrowUp')pendingJump=.15;
  if(key==='ArrowDown')pendingSlide=true;
  if(key==='Space')pendingHit=.18;
  if(key==='KeyN'&&state==='battle'&&run.wear.boom&&!player.boomOut)player.throwPending=true;
  if((key==='ArrowLeft'||key==='ArrowRight')&&phase!=='clear')player.face=key==='ArrowRight'?1:-1;
  if(link?.role==='guest'&&(key!=='KeyN'||!player.boomOut))sendInput(key);
}
function navigate(key){
  const buttons=[...ui.querySelectorAll('button[data-act]:not(:disabled)')].filter(b=>!b.closest('[inert]'));
  if(key==='Enter'||key==='Space'){
    const chosen=buttons.find(b=>b===document.activeElement);
    const action=chosen?chosen.dataset.act:primary();
    if(action)act(action);
  }else {
    const choices=key.endsWith('Tab')?buttons:buttons.filter(b=>!b.closest('.corner'));
    if(!choices.length)return;
    const idx=choices.indexOf(document.activeElement),back=key==='ArrowLeft'||key==='ArrowUp'||key==='ShiftTab';
    const focus=idx<0?(back?choices.length-1:0):(idx+choices.length+(back?-1:1))%choices.length;
    choices[focus].focus({preventScroll:true});
  }
}
window.addEventListener('keydown',e=>{
  if(e.isComposing||e.keyCode===229)return;
  const k=keyName(e);
  if(e.target.tagName==='INPUT'&&k!=='Enter'&&k!=='Escape')return;
  if(e.metaKey||e.ctrlKey||e.altKey||!gameKeys.includes(k))return;
  e.preventDefault();
  if(e.repeat)return;
  audio.wake();
  if((overlay==='separated'&&k==='Escape')||((netPaused||link?.reconnecting)&&active&&gameplayKeys.includes(k)&&!overlay))return;
  if(k==='KeyH'){
    if(overlay==='bag')act('close');
    else openBag();
  }else if(k==='Escape'){
    if(overlay==='placeStick')act('cancelStick');
    else if(overlay==='lobby')act('leave');
    else if(overlay==='askWait'||overlay==='waiting')return;
    else if(overlay)act('close');
    else if(!['welcome','title','retry','win'].includes(state))act('pause');
    else if(state==='win'||state==='title')act('home');
  }else if(!overlay&&active&&gameplayKeys.includes(k)){
    keys.add(k);press(k);
  }else if(k!=='Space'||document.activeElement?.matches('button[data-act]'))navigate(k==='Tab'&&e.shiftKey?'ShiftTab':k);
});
window.addEventListener('keyup',e=>{if(keys.delete(keyName(e)))sendInput()});
ui.addEventListener('input',e=>{
  if(touchMode&&e.target.id==='import'&&decode(e.target.value)){
    e.target.blur();settleScreen();
  }
});
ui.addEventListener('click',e=>{
  const b=e.target.closest('[data-act]');if(b&&!b.disabled)act(b.dataset.act);
});
// Only the layout editor moves the base. Dragging from the rim keeps
// the thumb's original offset, while tapping open space places the center.
function editorPoint(e,board){
  const box=board.getBoundingClientRect();
  return {x:(e.clientX-box.left)*1280/box.width,y:(e.clientY-box.top)*720/box.height};
}
function moveStick(e){
  if(stickDrag?.id!==e.pointerId||overlay!=='placeStick')return;
  const board=stickDrag.board,point=editorPoint(e,board);
  draftStick=stickPoint({x:point.x-stickDrag.dx,y:point.y-stickDrag.dy});
  const stick=byId('stick');
  stick.style.left=(draftStick.x-108)+'px';
  stick.style.bottom=(612-draftStick.y)+'px';
  stick.parentElement.classList.toggle('leftStick',draftStick.x<640);
  board.classList.toggle('nearTop',draftStick.y<300);
}
ui.addEventListener('pointerdown',e=>{
  const board=e.target.closest('.stickEditor');
  if(!board||stickDrag||e.button!==0||e.target.closest('.layoutBar'))return;
  e.preventDefault();board.setPointerCapture(e.pointerId);
  const point=editorPoint(e,board),dx=point.x-draftStick.x,dy=point.y-draftStick.y;
  const inside=Math.hypot(dx,dy)<=108;
  stickDrag={board,id:e.pointerId,dx:inside?dx:0,dy:inside?dy:0};
  moveStick(e);
});
ui.addEventListener('pointermove',moveStick);
for(const name of ['pointerup','pointercancel','lostpointercapture'])ui.addEventListener(name,e=>{
  if(stickDrag?.id===e.pointerId)stickDrag=null;
});
ui.addEventListener('pointerdown',e=>{
  const b=e.target.closest('[data-key]');
  if(!b||overlay||netPaused||link?.reconnecting)return;
  e.preventDefault();audio.wake();b.setPointerCapture(e.pointerId);
  fingers.set(e.pointerId,b.dataset.key);press(b.dataset.key);b.classList.add('held');
});
function release(e){if(fingers.delete(e.pointerId))sendInput();e.target.closest('[data-key]')?.classList.remove('held')}
for(const name of ['pointerup','pointercancel','lostpointercapture'])ui.addEventListener(name,release);
function canAim(){
  return state==='battle'&&!overlay&&!netPaused&&!slide&&(rangedGear.includes(run.wear.weapon)||run.wear.boom);
}
function pickEnemy(e,bounds){
  if(!canAim())return 0;
  const x=(e.clientX-bounds.left)*1280/bounds.width,y=(e.clientY-bounds.top)*720/bounds.height;
  const pad=e.pointerType==='mouse'?9:21;
  let best=Infinity,id=0;
  for(const enemy of enemies){
    const dx=Math.abs(x-enemy.x),dy=Math.abs(y-enemyCenter(enemy));
    if(enemy.hp<=0||dx>enemy.r+pad||dy>enemy.h*.5+pad)continue;
    const distance=dx*dx+dy*dy;
    if(distance<best){best=distance;id=enemy.id}
  }
  return id;
}
function queueAim(p,s,id){
  if(!livingTarget(id))return;
  p.mark=id;
  if(rangedGear.includes(s.wear.weapon))p.aimId=id;
  else if(s.wear.boom)p.throwPending=true;
}
canvas.addEventListener('pointermove',e=>{
  if(e.pointerType==='mouse')canvas.style.cursor=canAim()&&pickEnemy(e,canvas.getBoundingClientRect())?'pointer':'';
});
// A moving anchor keeps reversing direction quick even after a long drag.
canvas.addEventListener('pointerdown',e=>{
  if(!active||overlay||e.button!==0||netPaused||link?.reconnecting)return;
  const bounds=canvas.getBoundingClientRect();
  const pad=byId('stick')?.getBoundingClientRect();
  if(pad&&pad.width&&Math.hypot((e.clientX-pad.left)/pad.width-.5,(e.clientY-pad.top)/pad.height-.5)<=.56){
    if([...gestures.values()].some(v=>v.pad))return;
    e.preventDefault();audio.wake();canvas.setPointerCapture(e.pointerId);
    gestures.set(e.pointerId,{pad,dir:'',up:false,vertical:0});
    dragHero(e);return;
  }
  const joystick=!pad&&e.pointerType!=='mouse'&&e.clientX>=bounds.left+bounds.width/2;
  const aim=pickEnemy(e,bounds);
  if(!joystick&&!aim)return;
  e.preventDefault();audio.wake();canvas.setPointerCapture(e.pointerId);
  gestures.set(e.pointerId,{joystick,aim,x:e.clientX,y:e.clientY,dir:'',up:false,vertical:0,at:0});
});
// Keep the base fixed. A short thumb movement should feel the same on a
// small phone and on an iPad, even when the game canvas is much larger.
function steerStick(dx,dy,radius,oldDir,oldVertical){
  const x=Math.abs(dx),y=Math.abs(dy);
  const travel=clamp(radius*.6,24,46);
  const dead=clamp(radius*.16,7,12);
  // A smaller release threshold keeps tiny thumb tremors from stopping a run.
  const side=dx<0?'ArrowLeft':'ArrowRight',sameSide=oldDir===side;
  const direction=x>=(sameSide ? dead*.55 : dead)&&x>=y*(sameSide ? .14 : .34)?side:'';
  // Jump and slide need a deliberate vertical push. Ease back toward the
  // middle to re-arm a second jump without lifting the thumb.
  const sign=Math.sign(dy);
  const sustained=sign===oldVertical;
  const vertical=y>=Math.max(travel*(sustained ? .34 : .55),x*(sustained ? .48 : .68))?sign:0;
  const range=Math.max(travel,Math.hypot(dx,dy));
  return {direction,vertical,knobX:64*dx/range,knobY:64*dy/range};
}
function dragHero(e){
  const v=gestures.get(e.pointerId);
  if(!v||!active||overlay)return;
  if(v.pad){
    const pad=v.pad;
    const old=v.dir,prev=v.vertical;
    const {direction,vertical,knobX,knobY}=steerStick(
      e.clientX-pad.left-pad.width/2,e.clientY-pad.top-pad.height/2,
      Math.min(pad.width,pad.height)/2,old,prev);
    byId('knob').style.transform=`translate(${knobX}px,${knobY}px)`;
    v.dir=direction;v.up=vertical<0;v.vertical=vertical;
    if(direction!==old&&direction)press(direction);
    if(vertical!==prev&&vertical)press(v.up?'ArrowUp':'ArrowDown');
    if((old&&!direction)||(prev&&!vertical))sendInput();
    return;
  }
  const x=e.clientX,y=e.clientY,dx=x-v.x,dy=y-v.y;
  const threshold=clamp(Math.min(innerWidth,innerHeight)*.06,17,32);
  if(Math.hypot(dx,dy)>threshold*.62)v.aim=0;
  if(!v.joystick)return;
  if(Math.abs(dx)>threshold*.64){
    const direction=dx>0?'ArrowRight':'ArrowLeft';
    v.x=x-Math.sign(dx)*threshold*.42;
    if(v.dir!==direction){v.dir=direction;press(direction)}
  }
  // A pause, a new finger, or a reversal can begin a second upward stroke.
  if(v.vertical&&e.timeStamp-v.at>150){v.vertical=0;v.y=v.lastY}
  if(v.vertical&&Math.sign(y-v.y)!==v.vertical&&Math.abs(y-v.y)>threshold*.4)v.vertical=0;
  if(!v.vertical&&Math.abs(y-v.y)>=threshold){
    v.vertical=Math.sign(y-v.y);v.up=v.vertical<0;
    press(v.up?'ArrowUp':'ArrowDown');
  }
  if(v.vertical)v.y=y;
  v.lastY=y;v.at=e.timeStamp;
}
canvas.addEventListener('pointermove',dragHero);
for(const name of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(name,e=>{
  const touch=gestures.get(e.pointerId);
  if(!touch)return;
  if(touch.pad&&byId('knob'))byId('knob').style.transform='';
  if(name==='pointerup'&&!touch.pad){
    dragHero(e);
    if(touch.aim&&!overlay&&active&&!netPaused){
      if(link?.role==='guest')link.aim={id:touch.aim,seq:link.inputSeq+1};
      else queueAim(player,run,touch.aim);
    }
  }
  gestures.delete(e.pointerId);sendInput();
});
function pauseLost(){cleanKeys();if(active&&!overlay)modal('pause')}
window.addEventListener('blur',pauseLost);
document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseLost()});


// World coordinates are shared by the artwork, shadows and hit effects.
const g=ctx, pi=Math.PI, dark='#4a230f';
function oval(x,y,rx,ry,color){
  g.fillStyle=color;g.beginPath();g.ellipse(x,y,rx,ry,0,0,pi*2);g.fill();
}
function rect(x,y,w,h,r,color,stroke,width=3){
  g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=color;g.fill();
  if(stroke){g.strokeStyle=stroke;g.lineWidth=width;g.stroke()}
}
function gradient(y1,y2,a,b){
  const v=g.createLinearGradient(0,y1,0,y2);v.addColorStop(0,a);v.addColorStop(1,b);return v;
}
function glow(x,y,r,color){
  const c=g.createRadialGradient(x,y,0,x,y,r);c.addColorStop(0,color);c.addColorStop(1,'#fff98100');
  oval(x,y,r,r,c);
}
function shadow(x,y,r){
  oval(x,y+3,r*1.14,r*.2,'#81352821');oval(x,y+2,r*.87,r*.16,'#772a223b');
  oval(x,y+1,r*.58,r*.1,'#76291e35');
}
const diamond=new Path2D('M0 -1.3 Q.1 -.16 1 0 Q.1 .16 0 1.3 Q-.13 .13 -1 0 Q-.13 -.13 0 -1.3');
function shine(x,y,s,color='#fffbd4',angle=0){
  g.save();g.translate(x,y);g.rotate(angle);g.scale(s,s);g.fillStyle=color;g.fill(diamond);g.restore();
}
function star(x,y,s,c,a=0){
  g.save();g.translate(x,y);g.rotate(a);g.beginPath();
  for(let i=0;i<10;i++){let r=i%2?s*.56:s;g.lineTo(Math.sin(i*pi/5)*r,-Math.cos(i*pi/5)*r)}
  g.closePath();g.fillStyle=c;g.fill();g.restore();
}
function type(size,body=false){
  g.font=(ko||body?'1000 ':'400 ')+size+'px '+(body?'':'Lilita,')+'Nunito,"Apple SD Gothic Neo","Malgun Gothic",sans-serif';
  g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';
}
function label(s,x,y,size=26,c='#fff4c5',outline=dark,w=5,body=false){
  type(size,body);
  if(w){g.strokeStyle=outline;g.lineWidth=w;g.strokeText(s,x,y)}
  g.fillStyle=c;g.fillText(s,x,y);
}
function pill(s,x,y,size=24,fill='#603015',c='#fff9d3'){
  type(size);const w=g.measureText(s).width+38,h=size+21;
  x=clamp(x,w/2+6,1274-w/2);
  rect(x-w/2,y-h/2+3,w,h,h/2,'#4b2210',dark,3);
  rect(x-w/2,y-h/2,w,h,h/2,fill,'#ffcb5f',2.3);
  label(s,x,y+1,size,c,dark,2);
}
function heart(x,y,s,full){
  g.save();g.translate(x,y);g.scale(s,s);g.lineJoin='round';g.lineCap='round';
  const p=new Path2D('M0 13C-4 10 -18 1 -13 -8Q-8 -16 0 -8Q8 -16 13 -8C18 1 4 10 0 13Z');
  g.fillStyle='#361b16';g.strokeStyle='#b57b47';g.lineWidth=2.4;g.fill(p);g.stroke(p);
  if(full>0){
    g.clip(p);g.fillStyle=gradient(-12,12,'#ff827d','#ed193f');
    g.fillRect(-15,-14,30*clamp(full,0,1),28);
    if(full>.3)oval(-6,-6,3.4,2.5,'#ffdccc');
  }
  g.restore();
}
function background(){
  const bg=forest[zone].naturalWidth?forest[zone]:forest.find(img=>img.naturalWidth);
  const follow=active&&!tablet;
  const pan=follow?(player.x-640)*.086:0;
  const width=follow?1392:1280;
  if(!bg){
    const sky=g.createLinearGradient(0,0,0,720);
    sky.addColorStop(0,'#195f65');sky.addColorStop(.78,'#78baa0');sky.addColorStop(.79,'#62a35d');sky.addColorStop(1,'#624322');
    g.fillStyle=sky;g.fillRect(0,0,1280,720);
  }else if(slide&&active&&forest[slide.zone].naturalWidth){
    const f=slide.time/.46,offset=1280*f*f*(3-2*f);
    g.drawImage(forest[slide.zone],-offset,0,1281,720);
    g.drawImage(bg,1280-offset,0,1280,720);
  }else g.drawImage(bg,(1280-width)/2-pan,0,width,720);
  const anim=reduced?0:t;
  const nocturnal=zone===2;
  for(let i=0;i<47;i++){
    const x=((i*237+Math.sin(i*4+anim*.47)*20)+1280)%1280;
    const y=(i*77.21+480-(anim*10+i*9)%480+480)%480+33;
    const f=.5+.5*Math.sin(anim*1.87+i*12.98);
    if(f<.11)continue;
    g.globalAlpha=f*.79;
    const col=nocturnal?'#aafff9':'#fff9ac';
    glow(x,y,7+f*8,nocturnal?'#52fffbaa':'#fffa85aa');
    if(i%5===1)shine(x,y,5*f+1,'#fffcec');
    else oval(x,y,2.4*f+.4,2.4*f+.4,col);
    g.globalAlpha=1;
  }
  if(!reduced)for(let i=0;i<6;i++){
    const f=(t*.055+i*.233)%1,x=(i*371+80+f*210+Math.sin(i+f*15)*44)%1280;
    g.save();g.translate(x,594*f-28);g.rotate(4*f+i+Math.sin(f*11));g.scale(1,.4+.36*Math.sin(f*33));
    g.globalAlpha=.76;g.fillStyle=['#8fca23','#ffb72a','#cb90f7'][zone];
    g.fill(new Path2D('M-11 0Q-2 -12 12 0Q6 13 -11 0Z'));g.restore();
  }
}
function littleOwl(){
  // The branch echoes the perch in the sketch.
  g.save();g.translate(1104,268);
  const branch=new Path2D('M203 53Q152 35 100 12Q53 17 -16 5L-47 5Q-56 0 -44 -5Q24 -2 80 -16Q142 -20 196 -62Z');
  g.lineWidth=4;g.strokeStyle='#6b3119';g.fillStyle=gradient(-18,23,'#d98134','#6a3420');g.fill(branch);g.stroke(branch);
  g.lineWidth=4;g.strokeStyle='#ffbc56';g.beginPath();g.moveTo(-40,-2);g.quadraticCurveTo(73,1,184,-44);g.stroke();
  g.strokeStyle='#93461c';g.lineWidth=3;g.stroke(new Path2D('M99 -5Q130 -4 159 -21M115 2Q156 25 202 13M136 2Q163 -8 190 -31'));
  for(let i=0;i<9;i++){
    g.save();g.translate(64+i*15,-10-i*4);g.rotate(i%2?.41:-.8);
    const leaf=new Path2D('M0 0Q-23 0 -25 -23Q-3 -25 0 0Z');
    g.fillStyle=i%2?'#91cf32':'#74b62b';g.strokeStyle='#43731a';g.lineWidth=2;g.fill(leaf);g.stroke(leaf);g.restore();
  }
  Props.owl(g,0,-2,96,t);g.restore();
}
function friend(x,y,h,kind,opts={}){
  shadow(x,y,h*.48);Mushrooms.draw(g,x,y,h,t,{kind,...opts});
}
function titleScene(){
  const bob=reduced?0:Math.sin(t*2)*2;
  littleOwl();
  if(byId('logo').naturalWidth)g.drawImage(byId('logo'),240,25+bob,800,266);
  glow(640,329,130,'#ffffceef');
  if(byId('mark').naturalWidth)g.drawImage(byId('mark'),492,271+bob,296,130);
  for(const [i,x,y] of [[1,367,92],[2,1040,184],[3,246,181],[4,952,280],[5,708,340]]){
    const f=Math.max(0,Math.sin(t*2.5+i*4));if(f>.1)shine(x,y,f*11,'white',.18);
  }
  shadow(1062,566,111);glow(1059,467,156,'#ffde22bc');Props.chest(g,1062,566,194,false,t);
  for(const [i,x,y] of [[0,968,441],[1,1064,391],[2,1174,513],[3,1116,442],[4,999,563]]){
    const f=.5+.5*Math.sin(t*3+i*4);glow(x,y,24*f+1,'#ffee36ef');shine(x,y,12*f+2);
  }
  shadow(850,570,72);
  FoodArt.draw(g,14,850,569,237,t,{facing:-1});
  friend(147,561,144,1,{tilt:-.03,pose:.6,raise:true});
  friend(593,565,145,2,{tilt:.08,pose:-.45,happy:true});
  friend(371,587,200,0,{tilt:-.17,happy:true,pose:.91});
}
function castLabel(name,level,x,y){
  type(29);const size=Math.min(29,29*254/g.measureText(name).width);
  label(name,x,y,size,'#fffceb',dark,6);
  label('Lv. '+level,x,y+27,21,'#ffdf57',dark,5);
}
function talkScene(){
  const x=player.x;
  littleOwl();shadow(x,586,76);avatar(g,x,586,158,t,run,{tilt:-.08,happy:true});
  friend(874,586,163,2,{facing:-1,tilt:.04,happy:true});
  castLabel(heroName(),1,x,365);castLabel(tr('Rohani','로하니'),21,874,365);
  rect(29,25,145,54,27,'#5d311a',dark);Props.coin(g,62,52,20,t);
  label('25',114,54,31);
}
function welcomeScene(){
  const shift=reduced?0:Math.sin(t*2)*2;
  if(byId('logo').naturalWidth)g.drawImage(byId('logo'),377,9+shift,526,175);
  if(byId('mark').naturalWidth)g.drawImage(byId('mark'),556,154+shift,168,74);
  littleOwl();
  shadow(157,568,87);
  const offset=reduced?0:Math.pow(Math.max(0,Math.sin(t*2.5)),2)*82;
  Mushrooms.draw(g,143,552-offset,165,t,{tilt:-.13,happy:true,jump:offset});
  TrailArt.obstacle(g,0,164,613,149,74,t);
  shadow(1138,518,62);TrailArt.candy(g,0,1138,518,126,t,{});
  shadow(1081,603,49);FoodArt.draw(g,-1,1081,603,101,t);
  shadow(1193,595,48);TrailArt.candy(g,1,1193,595,97,t,{});
  for(const [x,y] of [[367,102],[928,142],[206,314],[1093,346]])shine(x,y,7+Math.sin(t*3+x)*5);
}
function avatar(c,x,y,h,time,s,opts){
  const twin=!!ally&&s===ally&&ally.hero===run.hero;
  if(s.boss){
    const n=(s.cleared+14)%15;
    FoodArt.draw(c,n,x,y,h*1.07,time,{facing:opts.facing||1,hurt:opts.hurt,attack:opts.hit});
    c.save();c.translate(x,y-h*1.04);c.scale(.4,.4);Mushrooms.item(c,0,0,'charm',twin?3:4,time);c.restore();
    if(h>70){
      c.save();c.translate(x,y);c.scale((opts.facing||1)*h/124,h/124);
      c.translate(47,-43);c.rotate(-.79+(opts.hit||0)*1.18);
      Mushrooms.held(c,s.wear.weapon,time);c.restore();
    }
  }else Mushrooms.draw(c,x,y,h,time,{...appearance(s),...opts,twin});
}
function hudCard(p,s,x,name){
  const count=capacity(s),text=name+'   Lv. '+Math.min(15,run.cleared+1);
  type(24);const w=clamp(Math.max(258,128+g.measureText(text).width,112+count*22),258,partner?305:421);
  rect(x,22,w,86,28,'#4b2213ed','#38170d',4);rect(x+3,25,w-6,80,25,'#65331e','#f6b851',3);
  avatar(g,x+48,94,54,t,s,{});
  type(24);const size=Math.min(24,(w-122)*24/g.measureText(text).width);
  label(text,x+(w+84)/2,49,size,'#fff5cf',dark,2);
  const gap=Math.min(25,(w-106)/count);
  for(let i=0;i<count;i++)heart(x+(w+84)/2+(i-(count-1)/2)*gap,81,gap*.034,p.hp-i);
}
function renderHud(){
  hudCard(player,run,25,heroName());
  if(partner)hudCard(partner,ally,748,ally.name||tr('Friend','친구'));
  rect(31,117,140,47,22,'#633117',dark);
  Props.coin(g,57,140,19,t);label(String(run.coins),115,143,27,'#ffe799',dark,2);
  if(player.reserve){
    pill(tr('Spare ','여분 ')+player.reserve+' ♥',391,139,19,'#9e3855');
    if(player.recharge>0){
      rect(341,161,100,7,3,dark);
      rect(342,162,98*player.recharge/4,5,2,'#ffb7cb');
    }
  }
  if(player.shields)pill(tr('Shield ','방패 ')+player.shields,241,139,19,'#137f8d');
  if(state==='battle'){
    pill(place(zone),618,51,26);
    const stage=run.cleared+(phase==='clear'?0:1);
    label((run.cycle?tr('Round ','회차 ')+(run.cycle+1)+' · ':'')+tr('Stage ','단계 ')+stage+' / 15',618,104,22,'#fffad5',dark,5);
  }
}
function drawHero(p=player,s=run){
  const h=115+(p.y-570)*.14,y=p.y-p.z;
  shadow(p.x,p.y,51-p.z*.08);
  if(partner&&ally.hero===run.hero){
    const color=p===player?'#ffdf55':'#66f6ff';
    oval(p.x,p.y+1,54,11,color+'88');g.strokeStyle=color;g.lineWidth=3;g.stroke();
    if(s.boss)glow(p.x,y-h*.54,99,color);
  }
  g.save();
  if(p.invul>.1)g.globalAlpha=.67+Math.cos(t*20)*.25;
  const f=Math.sin(Math.min(pi,pi*(p.swing/.26)));
  if(p.spin){
    const u=1-p.spin/.48;
    g.translate(p.x,y-h*.51);g.rotate(p.spinDir*2*pi*u*u*(3-2*u));g.translate(-p.x,h*.51-y);
  }else if(p.skid){
    const dir=p.skidDir;
    for(let i=0;i<3;i++)oval(p.x-dir*(59+i*23),y-8-i*9,19-i*4,3,'#fff3bbca');
    g.translate(p.x,y);g.rotate(-dir*.48);g.scale(1,.56);g.translate(-p.x,-y);
  }
  avatar(g,p.x,y,h,t,s,{facing:p.face,jump:p.z,moving:p.moving,hit:f,hurt:p.hurt});
  if(s.wear.boom&&!p.boomOut){
    g.save();g.translate(p.x-36*p.face,y-43);g.scale(.44*p.face,.44);g.rotate(-.8);
    Mushrooms.item(g,0,0,'boom',s.wear.boom,t);g.restore();
  }
  if(p.swing>.02&&!p.boomOut){
    g.translate(p.x,y-49);g.scale(p.face*(1+s.wear.weapon*.07),1);
    g.rotate(-.6+p.swing*2);g.globalAlpha=f;
    const arc=new Path2D('M66 -96Q200 -39 107 61Q171 -29 66 -96Z');
    g.fillStyle='#ffffec';g.strokeStyle=s.wear.weapon>=3?'#62ffff':'#ffd633';g.lineWidth=3;g.fill(arc);g.stroke(arc);
    shine(125,-47,13,'#ffff8c');
  }
  g.restore();
  if(partner)label(p===player?tr('You','나'):tr('Friend','친구'),p.x,y-h-22,20,p===player?'#fffc67':'#c8fcff');
  if(p.flight>0&&p.z>=120){rect(p.x-35,y+8,70,9,5,dark);rect(p.x-33,y+10,66*Math.min(1,p.flight/Math.max(1,flightLimit(s))),5,3,'#9affff')}
}
function rohani(){
  if(phase==='party'||phase==='clear'||state!=='battle')return;
  const y=536-(run.lead?8*Math.sin(t*4):0);
  if(run.lead&&phase==='boss')return;
  g.save();g.globalAlpha=.92;
  shadow(friendX,y,36);
  Mushrooms.draw(g,friendX,y,84,t,{kind:2,moving:player.moving,hit:Math.sin(friendHit/.4*Math.PI),facing:friendFace});
  g.restore();
  if(run.lead)label('›',friendX+40,y-119,49,'#ffeb45');
}
function drawEnemy(e){
  const warn=e.mode==='warn',y=e.y-e.dy-(e.lift||0);
  if(e.mode==='fall'){
    const size=e.r+8;
    shadow(e.x,e.y,size);
    oval(e.x,e.y,size,10,'#ffbe3561');
    oval(e.x,e.y,size*(1-e.dy/660),8,'#fff9bc');
    if(y>0){
      for(let j=-1;j<=1;j++){
        const tail=y-e.h+15+14*Math.sin(t*10+j);
        rect(e.x+j*20-3,tail-43,6,42,3,'#fff6c6bd');
        shine(e.x+j*27,tail-53,7,'#ffe777');
      }
    }
  }else shadow(e.x,e.y-(e.lift||0),e.r+12);
  if(warn){
    g.save();g.globalAlpha=.64;
    if(e.action==='shoot'){
      g.strokeStyle='#ffeda6';g.lineWidth=4;
      g.beginPath();g.arc(e.targetX,e.targetY,34+Math.sin(t*9)*4,0,2*pi);g.stroke();
      g.strokeStyle='#fa5327';g.lineWidth=5;
      for(let i=0;i<4;i++){
        const x=Math.cos(i*pi/2),y=Math.sin(i*pi/2);
        g.beginPath();g.moveTo(e.targetX+24*x,e.targetY+24*y);g.lineTo(e.targetX+45*x,e.targetY+45*y);g.stroke();
      }
    }else{
      oval(e.targetX,e.targetY,83,16,'#e6462899');
      oval(e.targetX,e.targetY,64,11,'#ffdda585');
    }
    g.restore();
  }
  const pose={attack:warn?.6:e.mode==='go'?1:0,hurt:e.hit/.19,facing:e.face};
  if(e.mini&&e.candy>=0)TrailArt.candy(g,e.candy,e.x,y,e.h,t,pose);
  else{
    if(!e.mini&&run.cycle){
      glow(e.x,y-e.h*.48,e.h,'#fb2badd9');
      for(let i=0;i<8;i++)shine(e.x+Math.sin(t*3+i)*e.r*1.3,y-e.h*((t*.6+i*.39)%1),11,'#e557ff');
    }
    FoodArt.draw(g,e.index,e.x,y,e.h,t,pose);
    if(!e.mini&&run.cycle)Mushrooms.item(g,e.x,y-e.h+8,'charm',4,t);
  }
  if(e.mode==='fall')return;
  const x=clamp(e.x,e.mini?74:155,e.mini?1206:1125);
  const top=Math.max(188,y-e.h)-(run.cycle&&!e.mini?39:0);
  if(warn&&(e.mini||e.action==='dash')){
    const f=Math.sin(t*14)*3;
    oval(e.x,top-87,23+f,23+f,'#692117');oval(e.x,top-87,20+f,20+f,'#fe4c29');
    label('!',e.x,top-86,32,'#fffed2',dark,2);
  }
  const candyName=tr(['Chocolate','Bonbon','Mint','Gummy Bear'],['초콜릿','딸기 사탕','민트 사탕','곰돌이 젤리'])[e.candy+1];
  if(!e.mini||miniTotal===1)label(e.mini?candyName:bossName(e.index)+'   Lv. '+(e.index+1+15*run.cycle)*2,x,top-47,e.mini?20:25,'#fffbe6',dark,5);
  if(e.mini&&miniTotal>1&&e.hp===e.max)return;
  const w=e.mini?68:196;
  rect(x-w/2,top-30,w,16,8,'#642426','#452313',3);
  rect(x-w/2+2,top-28,Math.max(1,(w-4)*e.hp/e.max),12,6,gradient(top-27,top-16,'#ffa772','#f34040'));
}
function paintEffects(){
  for(const a of effects){
    g.save();g.globalAlpha=clamp(a.life*3,0,1);
    if(a.kind==='coin')Props.coin(g,a.x,a.y,a.size,t);
    else if(a.kind==='label')label(a.text,a.x,a.y,26,a.color,dark,5);
    else star(a.x,a.y,a.size,a.color,a.life*8);
    g.restore();
  }
}
function playScene(){
  if(slide&&active){
    const f=slide.time/.46;
    g.save();g.translate((1205-player.x)*(1-f*f*(3-2*f)),0);drawHero();if(partner)drawHero(partner,ally);g.restore();
    renderHud();return;
  }
  if(state==='battle'||state==='retry'){
    if(phase==='trail'){
      let hint='';
      const done=!miniLeft;
      if(roomTip>0)hint=touchMode?tr('Swipe up to jump!','위로 밀어 점프!'):tr('Press ↑ to jump!','↑로 점프!');
      else if(done&&attacking()&&player.x>1020)hint=tr('Stop attacking','공격을 멈춰요');
      else if(partner&&player.x>=1195&&partner.x<1204)hint=tr('Both players need to reach the edge','친구도 끝까지 와야 해요');
      else if(miniLeft&&player.x>1110)hint=tr('Beat the sweets first!','간식 몬스터부터 이겨요!');
      else if(miniLeft&&banner>0&&canAim())hint=touchMode?tr('Tap a sweet to aim!','간식을 눌러 조준해요!'):tr('Click a sweet to aim!','간식을 클릭해 조준해요!');
      else if(miniLeft&&run.cleared===0&&banner>0)hint=touchMode?tr('Face the sweets and hold Attack!','간식 쪽을 보고 공격을 꾹 눌러요!'):tr('Face the sweets. Hold Space to attack!','간식 쪽을 보고 Space를 꾹 눌러요!');
      else if(miniLeft>0&&miniTotal>1)hint=tr('Sweets left  ','남은 간식  ')+miniLeft;
      if(hint)pill(hint,640,170,24);
      for(const o of obstacles){
        shadow(o.x,590,o.w*.5);TrailArt.obstacle(g,o.variant,o.x,590,o.w,o.h,t);
      }
      for(const c of pickups)if(!c.taken)Props.coin(g,c.x,524-c.z+Math.sin(t*3+c.x)*5,16,t);
      if(done){
        const x=1211+8*Math.sin(t*4);
        label('›',x,423,86,'#fff485',dark,7);
      }
    }
    if(phase==='party'){
      littleOwl();
      shadow(1100,576,89);Props.chest(g,1100,576,169,false,t);
      friend(396,577,126,1,{tilt:-.04});
      friend(594,578,126,2,{happy:true});
      if(!partner)castLabel(heroName(),15,205,395);
      castLabel(tr('Harry','해리'),5,396,395);
      castLabel(tr('Rohani','로하니'),21,594,395);
      shadow(891,574,74);
      FoodArt.draw(g,14,891,574,234,t,{facing:-1});
      castLabel(bossName(14),30*(run.cycle+1),891,276);
      pill(tr('One last boss!','마지막 보스예요!'),640,186,34);
    }
    if(run.cleared===14&&phase==='boss') {shadow(1190,537,69);Props.chest(g,1190,537,126,false,t)}
    rohani();enemies.forEach(drawEnemy);
    const marked=livingTarget(link?.aim?.id||player.mark);
    if(marked&&canAim()){
      const x=marked.x,y=enemyCenter(marked),r=Math.max(marked.h/2,marked.r)+11;
      g.save();g.translate(x,y);g.rotate(reduced?0:t*1.6);g.lineCap='round';
      for(let i=0;i<4;i++){
        g.rotate(pi/2);g.beginPath();g.arc(0,0,r,-.25,.25);
        g.lineWidth=8;g.strokeStyle='#71451f';g.stroke();
        g.lineWidth=4;g.strokeStyle='#fff56d';g.stroke();
      }
      g.restore();
    }
    for(const s of shots){
      if(s.boom){
        const x=s.x,y=s.y-28,angle=Math.atan2(s.vy,s.v);
        for(let j=1;j<=5;j++)shine(x-j*13*Math.cos(angle),y-j*13*Math.sin(angle)+Math.sin(j+s.age*16)*4,7-j,'#fff8ae');
        glow(x,y,51,s.returning?'#70fbff':'#ffe57e');
        g.save();g.translate(x,y);g.rotate(s.age*19*s.dir);g.scale(.73,.73);
        Mushrooms.item(g,0,0,'boom',s.boom,t);g.restore();continue;
      }
      if(s.good){
        glow(s.x,s.y-28,44,'#88ffff');if(s.wand)star(s.x,s.y-28,21,s.magic===8?'#93fbff':s.magic===10?'#ff87eb':'#fff57d',t*5);
        else{oval(s.x,s.y-28,19,19,'#5cd7ffcd');oval(s.x-6,s.y-35,6,6,'#fff')}
        continue;
      }
      glow(s.x,s.y-28,43,'#ff8540');oval(s.x,s.y-28,20,20,'#b53121');
      oval(s.x,s.y-28,17,17,'#ff864e');shine(s.x,s.y-28,12);
    }
    if(phase==='clear'){
      label(tr('Boss cleared!','보스를 이겼어요!'),640,206,58,'#fffddd',dark,8);
      pill('+'+reward+tr(' coins','코인'),640,277,35,'#714018','#ffe947');
    }
  }
  if(partner)drawHero(partner,ally);drawHero();
  if(phase==='boss')for(const c of pickups)if(c.kind==='heart'){
    const y=576-c.z+Math.sin(t*5)*7;
    glow(c.x,y,46,'#fff4bd');heart(c.x,y,1.55,1);
    shine(c.x-21,y-14,6);shine(c.x+22,y+8,5);
  }
  renderHud();paintEffects();
}
function victoryScene(){
  glow(640,380,256,'#fff4a5ee');
  for(let i=0;i<14;i++){
    const a=i*2*pi/14+t*.23;
    shine(640+Math.cos(a)*198,401+Math.sin(a)*144,Math.sin(i+t*3)*5+9);
  }
  friend(163,541,133,1,{happy:true,tilt:-.13});
  shadow(355,558,78);avatar(g,355,558,176,t,run,{happy:true,tilt:-.05});
  if(ally){
    shadow(921,560,78);avatar(g,921,560,176,t,ally,{happy:true,facing:-1});
    friend(1083,566,115,2,{happy:true,facing:-1,tilt:-.06});
  }else friend(941,560,176,2,{happy:true,facing:-1,tilt:-.06});
  Props.owl(g,ally?1170:1129,ally?410:537,120,t);
  shadow(640,551,150);
  Props.chest(g,640,551,302,true,t);paintEffects();
}
function draw(){
  g.setTransform(canvas.width/1280,0,0,canvas.height/720,0,0);
  background();
  if(state==='welcome')welcomeScene();
  else if(state==='title')titleScene();
  else if(state==='win')victoryScene();
  else if(['meet','again','story','sorry'].includes(state))talkScene();
  else if(!['reward','shop','inventory'].includes(state))playScene();
  if(!overlay&&state==='battle'){
    if(netPaused)pill(tr('Your friend paused','친구가 잠시 멈췄어요'),640,223);

  }
}
// A tablet can change its visual viewport several times during fullscreen,
// rotation or Safari smart zoom. Fit the whole game inside the visible rect.
function fit(){
  const screen=byId('screen'),stage=byId('stage');
  const viewport=window.visualViewport,style=getComputedStyle(screen);
  const left=parseFloat(style.paddingLeft)||0,right=parseFloat(style.paddingRight)||0;
  const top=parseFloat(style.paddingTop)||0,bottom=parseFloat(style.paddingBottom)||0;
  // Keep the game at its pre-keyboard size while a save code is being
  // entered. Only the compact paste dialog moves above the keyboard.
  const entering=touchMode&&document.activeElement?.tagName==='INPUT';
  stage.classList.toggle('enteringCode',entering&&document.activeElement?.id==='import');
  if(entering&&stage.style.transform)return;
  const width=Math.min(screen.clientWidth,viewport?.width||innerWidth)-left-right;
  const height=Math.min(screen.clientHeight,viewport?.height||innerHeight)-top-bottom;
  if(width<1||height<1)return;
  const scale=Math.min(width/1280,height/720);
  // Preserve the phone layout. Tablets and desktop screens keep square pixels.
  const phone=touchMode&&!tablet;
  const sx=phone?Math.min(width/1280,height/630):scale;
  const sy=phone?Math.min(height/720,width/1060):scale;
  const x=(viewport?.offsetLeft||0)+left+(width-1280*sx)/2;
  const y=(viewport?.offsetTop||0)+top+(height-720*sy)/2;
  stage.style.transform=`translate(${x}px,${y}px) scale(${sx},${sy})`;
  const ratio=clamp(Math.max(sx,sy)*devicePixelRatio,1,touchMode&&link?1.25:2);
  const w=Math.round(1280*ratio),h=Math.round(720*ratio);
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
}
let resizeFrame=0,settleTimer=0;
function refit(){
  if(!resizeFrame)resizeFrame=requestAnimationFrame(()=>{resizeFrame=0;fit()});
}
function settleScreen(){
  refit();clearTimeout(settleTimer);settleTimer=setTimeout(refit,400);
}
// Combat reads pointer events. Consume only the browser's own game gestures,
// leaving form fields and ordinary menu buttons with native touch behaviour.
function stopGameZoom(event){
  if(!event.cancelable||event.target.closest?.('input'))return;
  if(event.target.closest?.('.shelves,#savecode'))return;
  if(event.type==='touchmove'){event.preventDefault();return}
  if(!active||overlay)return;
  if(event.target===canvas||event.target.closest?.('.touch')||event.type.startsWith('gesture'))
    event.preventDefault();
}
for(const type of ['gesturestart','gesturechange','dblclick','touchstart','touchmove','touchend'])
  document.addEventListener(type,stopGameZoom,{passive:false,capture:true});
let last=0,carry=0,lastDraw=0;
function frame(now){
  const dt=Math.min(.075,(now-(last||now))/1000);last=now;carry+=dt;
  while(carry>=1/60){step(1/60);carry-=1/60}
  // Simulation and network keep running at full speed. Draw fewer frames
  // on touch devices during multiplayer to leave time for input and Wi-Fi.
  if(!touchMode||!link||now-lastDraw>=31){draw();lastDraw=now}
  broadcast(now);
  if(link){
    checkConnection();
    if(link.role==='guest'&&!link.reconnecting&&now-(link.lastControl||0)>350){link.lastControl=now;sendInput()}
  }
  requestAnimationFrame(frame);
}
addEventListener('resize',refit);
addEventListener('orientationchange',settleScreen);
document.addEventListener('focusin',e=>{if(touchMode&&e.target.tagName==='INPUT')fit()});
document.addEventListener('focusout',e=>{if(e.target.tagName==='INPUT')settleScreen()});
addEventListener('pageshow',settleScreen);
window.visualViewport?.addEventListener('resize',refit);
window.visualViewport?.addEventListener('scroll',refit);
for(const name of ['fullscreenchange','webkitfullscreenchange'])
  document.addEventListener(name,()=>{cleanKeys();sendInput();settleScreen()});
addEventListener('DOMContentLoaded',()=>{
  fit();audio.setEnabled(sound);
  const invite=location.protocol==='http:'?location.hash:'';
  if(invite&&location.search){
    const prefs=new URLSearchParams(location.search);
    for(const key of ['joystick','ko']){
      const value=prefs.get(key);
      if(value==='0'||value==='1')put(key,value==='1');
    }
    const pad=prefs.get('pad');
    if(/^\d{1,4},\d{1,3}$/.test(pad)){
      const [x,y]=pad.split(',').map(Number);
      stickPosition=stickPoint({x,y});put('stickPosition',stickPosition);
    }
    const selectedLanguage=prefs.get('language');
    if(languageNames[selectedLanguage]){languageCode=selectedLanguage;put('language',languageCode)}
    else languageCode=get('ko')===true?'ko':'en';
    ko=languageCode==='ko';showStick=get('joystick')===true;
    history.replaceState(null,'',location.pathname+invite);
  }
  if(invite==='#wifi')modal('wifi');
  else if(invite==='#duo'||invite.startsWith('#duo='))act('duo');
  else renderUI();
  requestAnimationFrame(frame);
});

})();
