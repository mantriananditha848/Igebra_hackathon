const fs = require('fs');
const html = fs.readFileSync('d:/igebra_assesment/scraped.html', 'utf8');

// The images are likely .webp, .png, or .jpg. We can find all links matching these
// or we can extract the whole testimonial block
const regex = /.{0,500}Jayesh.{0,500}/g;
const match = html.match(regex);
if (match) {
  fs.writeFileSync('d:/igebra_assesment/matches.txt', match.join('\n\n---NEXT---\n\n'));
}

// Let's also extract all image urls from the site
const imgs = html.match(/https:\/\/[^\s"'<>]+\.(png|jpg|jpeg|webp)/g);
if(imgs) {
  fs.writeFileSync('d:/igebra_assesment/imgs.txt', [...new Set(imgs)].join('\n'));
}
