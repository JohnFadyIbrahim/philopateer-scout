// الصق هنا إعدادات Firebase الخاصة بمشروعك (الخطوة 3 في README)
export const firebaseConfig = {
  apiKey: "AIzaSyBvXNszLWK5n5O5QXAngVWHr0-NvLNjrls",
  authDomain: "philopateer-scout.firebaseapp.com",
  projectId: "philopateer-scout",
  storageBucket: "philopateer-scout.firebasestorage.app",
  messagingSenderId: "1027971542503",
  appId: "1:1027971542503:web:b309bef36bfb24ac122142"
};
// بريد الأدمن (من يستطيع تسجيل الحضور وإدارة كل شيء). يمكنك وضع أكثر من بريد.
export const ADMIN_EMAILS = ["johnfadyj2006@gmail.com"];
// أسماء الرهوط (20 رهط) - عدّلها كما تريد
export const RAHAT = Array.from({length: 20}, (_, i) => "رهط " + (i + 1));
