const fs = require('fs');
const html = fs.readFileSync('d:/igebra_assesment/scraped.html', 'utf8');

const names = ['Mansi', 'Shraddha', 'Sandeep', 'Ankit', 'Vrishali', 'Kinaisha', 'Shaurya', 'Jayesh', 'Agrawal'];

names.forEach(name => {
  const regex = new RegExp('.{0,300}' + name + '.{0,300}', 'i');
  const match = html.match(regex);
  if (match) {
    const urls = match[0].match(/https:\/\/[^\s"'<>]+\.(png|jpg|jpeg|webp)/g);
    if(urls) {
      console.log(`${name}: ${[...new Set(urls)]}`);
    } else {
      console.log(`${name}: NONE`);
    }
  }
});
