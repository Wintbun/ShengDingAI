function record(item){
 if(!item) return null
 const url=item.source?.url||''
 return {at:item.announced_at,until:item.scheduled_for,
   text: String(item.translation?.stale ? item.text : item.translation?.text||item.text||'').slice(0,600),
   url:/^https:\/\/(x\.com|twitter\.com)\//i.test(url)?url:''}
}
export async function onRequestGet({request}){
 const history=new URL(request.url).searchParams.get('history')==='1'
 try {
  const r=await fetch('https://tibo.cc/api/v1/'+(history?'resets?limit=100':'status'),{redirect:'error'})
  if(!r.ok) throw Error()
  const s=await r.json(), d=s.data
  if(!d || (history?!Array.isArray(d):!d.latest_reset?.announced_at)) throw Error()
  const stale=!!s.stale||Date.parse(s.fresh_until)<Date.now()
  const result={stale,updated:s.last_successful_update,expires:s.fresh_until,
    rows:history?d.slice(0,100).map(record).filter(Boolean):[record(d.latest_reset)],
    notice:!history&&!stale?record(d.scheduled_reset):null}
  return new Response(JSON.stringify(result),{headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'public, max-age=30, s-maxage=60'}})
 }catch{return new Response('Unavailable',{status:502,headers:{'Cache-Control':'no-store'}})}
}
