module.exports = async function handler(req,res){
 if(req.method==='GET')return res.status(200).json({9078123509:AAHB3pUAqMkAPPBQ5rI8H0xW2Dtul0Ftac8:!!process.env.9078123509:AAHB3pUAqMkAPPBQ5rI8H0xW2Dtul0Ftac8,6365293130:!!process.env.6365293130});
 if(req.method!=='POST')return res.status(405).json({error:'Method not allowed'});
 const token=process.env.9078123509:AAHB3pUAqMkAPPBQ5rI8H0xW2Dtul0Ftac8,chat=process.env.6365293130;
 if(!token||!chat)return res.status(503).json({error:'Telegram is not configured'});
 const {id,order,status}=req.body||{};
 let message='';
 if(order){const items=(order.items||[]).map(x=>`• ${x.name} × ${x.qty} — ৳${Number(x.price)*Number(x.qty)}`).join('\n');message=`🛒 নতুন অর্ডার\nঅর্ডার: ${id}\nনাম: ${order.name}\nফোন: ${order.phone}\nঠিকানা: ${order.address}\nপণ্য:\n${items}\nমোট: ৳${order.total}\nপেমেন্ট: ${order.pay}\nসময়: ${new Date(order.at).toLocaleString('en-GB',{timeZone:'Asia/Dhaka'})}`;}
 else if(id&&status)message=`📦 অর্ডার আপডেট\nঅর্ডার: ${id}\nনতুন অবস্থা: ${status}`;
 else return res.status(400).json({error:'Invalid payload'});
 const r=await fetch(`https://api.telegram.org/bot${token}/sendMessage`,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({chat_id:chat,text:message})});
 const data=await r.json();return res.status(r.ok?200:502).json({ok:r.ok,telegram:data});
}
