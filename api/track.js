module.exports = async function handler(req,res){
 const id=String(req.query.id||'').trim();if(!/^o[a-z0-9]{5,40}$/i.test(id))return res.status(400).json({error:'Invalid order number'});
 const base=process.env.FIREBASE_DATABASE_URL,secret=process.env.FIREBASE_DATABASE_SECRET;
 if(!base||!secret)return res.status(503).json({error:'Tracking service is not configured'});
 const u=new URL(`${base.replace(/\/$/,'')}/orders/${encodeURIComponent(id)}.json`);u.searchParams.set('auth',secret);
 const r=await fetch(u);if(!r.ok)return res.status(502).json({error:'Database error'});const order=await r.json();
 if(!order)return res.status(404).json({error:'Not found'});
 return res.status(200).json({order:{status:order.status,at:order.at,total:order.total,address:order.address}});
}
