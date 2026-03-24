const https = require('https');

https.get('https://www.aireadyschool.com/', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    const fs = require('fs');
    fs.writeFileSync('d:/igebra_assesment/scraped.html', data);
    console.log("Saved to scraped.html")
  });
});
