const fs = require('fs');
const path = require('path');

const directoryPath = path.join(__dirname, 'src', 'components');
const files = fs.readdirSync(directoryPath).filter(f => f.endsWith('.jsx'));
files.push('../App.jsx');

const replacements = [
  { regex: /bg-paper/g, replacement: 'bg-white dark:bg-black' },
  { regex: /text-ink/g, replacement: 'text-black dark:text-white' },
  { regex: /text-muted/g, replacement: 'text-black/50 dark:text-white/50' },
  { regex: /bg-glass-bg/g, replacement: 'bg-black/[0.03] dark:bg-white/[0.03]' },
  { regex: /border-glass-border/g, replacement: 'border-black/10 dark:border-white/10' },
  { regex: /shadow-\[0_8px_32px_var\(--glass-bg\)\]/g, replacement: 'shadow-xl dark:shadow-[0_8px_32px_rgba(0,0,0,0.6)]' },
  { regex: /shadow-\[0_0_15px_var\(--glass-border\)\]/g, replacement: 'shadow-md dark:shadow-[0_0_15px_rgba(255,255,255,0.2)]' },
  { regex: /shadow-\[0_0_10px_var\(--glass-border\)\]/g, replacement: 'shadow-md dark:shadow-[0_0_10px_rgba(255,255,255,0.2)]' },
  { regex: /drop-shadow-\[0_0_8px_var\(--glass-border\)\]/g, replacement: 'drop-shadow-md dark:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]' },
  { regex: /shadow-\[inset_0_4px_30px_var\(--glass-bg\)\]/g, replacement: 'shadow-inner' },
  { regex: /shadow-\[0_4px_15px_var\(--glass-bg\)\]/g, replacement: 'shadow-md' },
  { regex: /bg-ink/g, replacement: 'bg-black dark:bg-white' },
  { regex: /text-paper/g, replacement: 'text-white dark:text-black' },
  { regex: /var\(--ink\)/g, replacement: 'currentColor' },
  { regex: /var\(--glass-border\)/g, replacement: 'rgba(128,128,128,0.2)' },
  { regex: /var\(--muted\)/g, replacement: '#888' },
  { regex: /var\(--paper\)/g, replacement: 'transparent' },
  { regex: /var\(--warning\)/g, replacement: '#f59e0b' },
  { regex: /var\(--danger\)/g, replacement: '#ef4444' },
];

files.forEach(file => {
  const filePath = path.join(directoryPath, file);
  let content = fs.readFileSync(filePath, 'utf8');
  replacements.forEach(({ regex, replacement }) => {
    content = content.replace(regex, replacement);
  });
  
  // Specific fix for App.jsx seed key
  if (file === '../App.jsx') {
    content = content.replace(/'coffer_seeded_hackathon'/g, "'coffer_seeded_v5'");
  }
  
  fs.writeFileSync(filePath, content, 'utf8');
});
console.log('Script completed.');
