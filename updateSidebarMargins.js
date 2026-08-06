// Script to update all pages with dynamic sidebar margins
// This is a helper script - pages should be updated manually or use this as reference

const fs = require('fs');
const path = require('path');

const pagesDir = path.join(__dirname, 'src', 'pages');
const adminDir = path.join(pagesDir, 'admin');

const filesToUpdate = [
  'src/pages/CompanySelection.jsx',
  'src/pages/CompanyPreparation.jsx',
  'src/pages/PracticeTest.jsx',
  'src/pages/InterviewPractice.jsx',
  'src/pages/ResumeImprovement.jsx',
  'src/pages/ProgressAnalytics.jsx',
  'src/pages/admin/AdminCompanies.jsx',
  'src/pages/admin/AdminUsers.jsx',
  'src/pages/admin/AdminContent.jsx'
];

console.log('Files that need to be updated:');
filesToUpdate.forEach(file => console.log(`- ${file}`));
console.log('\nFor each file:');
console.log('1. Import useSidebar: import { useSidebar } from \'../context/SidebarContext\';');
console.log('2. Get isCollapsed: const { isCollapsed } = useSidebar();');
console.log('3. Replace ml-64 with: className={`... ${isCollapsed ? \'ml-20\' : \'ml-64\'}`}');
