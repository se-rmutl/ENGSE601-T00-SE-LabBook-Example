// ESLint ของทีม T00 (ตัวอย่าง ENGSE601 ครั้งที่ 4)
// กฎที่ทีมตกลง: ใช้ชุดแนะนำ + เพิ่มกฎที่จับข้อบกพร่องบ่อยในโครงงาน และเพดานความซับซ้อน
// quality gate ใน workflow: ต้องไม่มี error และไม่มี warning (--max-warnings 0)
const js = require('@eslint/js');
const globals = require('globals');

module.exports = [
  { ignores: ['node_modules/', 'coverage/', 'docs/'] },
  js.configs.recommended,
  {
    files: ['**/*.js'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'commonjs',
      globals: { ...globals.node, ...globals.jest },
    },
    rules: {
      eqeqeq: 'error',                 // == แปลงชนิดให้เอง ทำให้เทียบผิดโดยไม่รู้ตัว
      'no-unused-vars': 'error',       // ตัวแปรหรือพารามิเตอร์ที่ไม่ได้ใช้ มักแปลว่าลืมใช้ค่าบางอย่าง
      'no-console': 'warn',            // log ที่หลงเหลือ อาจพิมพ์ข้อมูลส่วนบุคคล (NFR-06)
      complexity: ['error', 10],       // cyclomatic complexity ต่อฟังก์ชันไม่เกิน 10
      'max-depth': ['error', 3],       // if ซ้อนไม่เกิน 3 ชั้น
    },
  },
];
