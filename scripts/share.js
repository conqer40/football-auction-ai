import localtunnel from 'localtunnel';
import http from 'node:http';

console.log('\n============================================================');
console.log('  🏆 مزاد أساطير كرة القدم AI - إنشاء رابط أونلاين عام');
console.log('============================================================\n');
console.log('⏳ جاري إنشاء رابط إنترنت عام مشفر مجاناً...\n');

// Get public IP for localtunnel friendly prompt
http.get('http://api.ipify.org', (res) => {
  let ip = '';
  res.on('data', c => ip += c);
  res.on('end', async () => {
    try {
      const tunnel = await localtunnel({ port: 3000 });
      console.log('✅ تم إنشاء الرابط بنجاح! 🎉\n');
      console.log('------------------------------------------------------------');
      console.log('🔗 رابط اللعبة أونلاين (شاركه مع أصدقائك):');
      console.log(`👉  ${tunnel.url}  👈`);
      console.log('------------------------------------------------------------\n');
      if (ip) {
        console.log(`💡 ملاحظة: إذا طلب الموقع "Tunnel Password" عند الدخول، اكتب IP جهازك:`);
        console.log(`   🔑 الباسورد هو: ${ip.trim()}\n`);
      }
      console.log('⚠️ اترك هذه الشاشة مفتوحة طوال فترة اللعب مع أصدقائك.');
      console.log('============================================================\n');

      tunnel.on('close', () => {
        console.log('تم إغلاق النفق.');
      });
    } catch (e) {
      console.error('حدث خطأ أثناء إنشاء الرابط:', e.message);
    }
  });
}).on('error', async () => {
  try {
    const tunnel = await localtunnel({ port: 3000 });
    console.log('🔗 رابط اللعبة أونلاين: ' + tunnel.url);
  } catch (e) {
    console.error(e.message);
  }
});
