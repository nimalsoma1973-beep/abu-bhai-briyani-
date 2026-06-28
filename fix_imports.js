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
    // Replace duplicate FadeInView in the import statement
    content = content.replace(/FadeInView,\s*ScaleInView,\s*PressableScale,\s*FadeInView/g, 'FadeInView, ScaleInView, PressableScale');
    content = content.replace(/FadeInView,\s*FadeInView/g, 'FadeInView');
    fs.writeFileSync(filePath, content);
    console.log(`Fixed imports in ${f}`);
  }
});
