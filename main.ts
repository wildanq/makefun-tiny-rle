f=require('fs'),i='/input/',o='/output/',d=f.readdirSync(i)[0],s=(f.readFileSync(i+d)+'').trim().split('\n').slice(1).map(x=>x.replace(/(.)\1*/g,(m,c)=>m.length+c)).join('\n')
f.mkdirSync(o,{recursive:true}),f.writeFileSync(o+d.slice(0,-3)+'.out',s)
