const fs = require('fs');
const path = require('path');

const basePath = 'c:\\Users\\nimal\\.gemini\\antigravity-ide\\scratch\\abu-bhai-briyani-rn';

const files = [
  'src/screens/admin/AdminApp.jsx',
  'src/screens/billing/BillingApp.jsx',
  'src/screens/delivery/DeliveryApp.jsx',
  'src/screens/kitchen/KitchenApp.jsx'
];

files.forEach(f => {
  const filePath = path.join(basePath, f);
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');
    content = content.replace(/SlideInView/g, 'FadeInView');
    fs.writeFileSync(filePath, content);
    console.log(`Updated ${f}`);
  } else {
    console.log(`Not found: ${f}`);
  }
});
