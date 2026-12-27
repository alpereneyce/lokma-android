const http=require('http'),fs=require('fs'),os=require('os')
const ip=Object.values(os.networkInterfaces()).flat().find(x=>x.family==='IPv4'&&x.address.startsWith('192.168.'))?.address||'127.0.0.1'
http.createServer((q,r)=>{
 if(q.url!=='/'||q.headers.host!==ip+':8765'){r.writeHead(404);return r.end()}
 r.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'})
 r.end(fs.readFileSync(__dirname+'/Lokma.html'))
}).listen(8765,ip,()=>console.log('Lokma http://'+ip+':8765/'))
