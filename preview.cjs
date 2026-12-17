// Local development only. Only expose static public assets and the two read-only routes.
const http=require('node:http')
const fs=require('node:fs/promises')
const path=require('node:path')
const root=path.join(__dirname,'dist')
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css','.svg':'image/svg+xml','.txt':'text/plain; charset=utf-8','.xml':'application/xml'}
const server=http.createServer(async(req,res)=>{
 try{
  const url=new URL(req.url,'http://127.0.0.1')
  if(req.method!=='GET')return res.writeHead(405).end()
  if(['/api/goods','/api/resets'].includes(url.pathname)){
   const handler=await import('./edge-functions'+url.pathname+'.js')
   const response=await handler.onRequestGet({request:new Request(url)})
   res.writeHead(response.status,Object.fromEntries(response.headers))
   return res.end(Buffer.from(await response.arrayBuffer()))
  }
  const name=url.pathname.endsWith('/')?url.pathname+'index.html':url.pathname
  const mime=types[path.extname(name)]
  if(!mime||!/^\/(?:[a-z0-9_-]+\/)*[a-z0-9_-]+\.[a-z]+$/i.test(name))return res.writeHead(404).end()
  const bytes=await fs.readFile(path.join(root,name))
  res.writeHead(200,{'Content-Type':mime})
  res.end(bytes)
 }catch(e){res.writeHead(e.code==='ENOENT'?404:502).end()}
})
server.listen(4173,'127.0.0.1',()=>console.log('http://127.0.0.1:4173/'))
