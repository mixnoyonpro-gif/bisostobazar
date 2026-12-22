বিশ্বস্ত বাজার — GitHub ও Vercel সেটআপ

ফোল্ডারের গঠন এমনই রাখুন:
index.html
vercel.json
api/order.js
api/track.js

১) ZIP Extract করুন। Extract করা ফোল্ডারের ভেতরের index.html, vercel.json এবং api ফোল্ডারসহ সবকিছু GitHub repository-এর একদম Root-এ আপলোড করুন। এমন যেন না হয় bisostobazar/bisostobazar/index.html।
২) GitHub-এ Commit changes করুন।
৩) Vercel-এ একই GitHub repository Import/Connect করুন। Root Directory ফাঁকা বা ./ রাখুন; Framework Preset Other; Build Command ও Output Directory ফাঁকা রাখুন।
৪) Firebase Console → Authentication → Sign-in method-এ Google provider Enable করুন। Authentication → Settings → Authorized domains-এ আপনার Vercel domain যোগ করুন।
৫) Firebase Realtime Database Rules-এ নিরাপদ rules ও প্রকৃত Admin UID সেট করুন। index.html-এর ভেতরের comment-এ পুরনো rules-এর নমুনা আছে; ADMIN_UID placeholder রেখে দেবেন না।
৬) Telegram notification চালাতে Vercel Environment Variables-এ TELEGRAM_BOT_TOKEN ও TELEGRAM_CHAT_ID দিন। আগে প্রকাশিত bot token BotFather থেকে revoke করে নতুন token তৈরি করুন।
৭) Order tracking API চালাতে FIREBASE_DATABASE_URL এবং FIREBASE_DATABASE_SECRET লাগবে। Legacy Database Secret না থাকলে বর্তমান tracking API কাজ করবে না; Firebase Admin SDK-ভিত্তিক secure server setup প্রয়োজন হবে।
৮) Environment Variables যোগ/পরিবর্তনের পর Vercel-এ Redeploy করুন।

গুরুত্বপূর্ণ:
- Telegram token কখনো index.html বা GitHub-এ রাখবেন না।
- Firebase API key frontend config-এ থাকা স্বাভাবিক, কিন্তু Google sign-in-এর জন্য সঠিক Web App config এবং Authorized domains দরকার।
- শুধু index.html আপলোড করলে /api/order ও /api/track ফিচার কাজ করবে না; api ফোল্ডারটিও অবশ্যই আপলোড করুন।
