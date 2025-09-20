// كود مقتصر على صفحة تسجيل الدخول فقط
if(document.body.classList.contains('login-page')) {

    const form = document.getElementById('login-form');
    const toast = document.getElementById('toast');

    // دالة Toast Notification
    function showToast(message, success = true) {
        toast.textContent = message;
        toast.style.backgroundColor = success ? "#ff6b81" : "#ff4757"; 
        toast.classList.add("show");
        setTimeout(() => toast.classList.remove("show"), 3000);
    }

    // حدث إرسال النموذج
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value.trim();

        // تحقق من المدخلات
        if(username === "" || password === "") {
            showToast("الرجاء ملء جميع الحقول", false);
            return;
        }

        // AJAX وهمي لتسجيل الدخول
        setTimeout(() => {
            showToast(`مرحباً، ${username}! تم تسجيل الدخول بنجاح`);
            form.reset();
        }, 500);
    });
}
// هنا يمكنك إضافة أي تأثيرات JS مستقبلية
console.log("الصفحة الرئيسية جاهزة وجميلة ✨");
let color=true
function changeColor(){
    if(color){
        document.body.style.backgroundColor="brown"
        color=true
    }
}
// simple-search.js
document.addEventListener('DOMContentLoaded', () => {
  const input = document.querySelector('.search-bar input[type="text"]');
  const items = Array.from(document.querySelectorAll('.menu-section .menu-grid .item'));
  let noResults = null;

  // خزّن النص الأصلي لكل عنوان/alt/price حتى نقدر نرجعهم بعد التمييز
  items.forEach(it => {
    const title = it.querySelector('h3');
    const img = it.querySelector('img');
    const price = it.querySelector('p');
    it.dataset.title = title ? title.textContent.trim() : '';
    it.dataset.alt = img ? (img.alt || '').trim() : '';
    it.dataset.price = price ? price.textContent.trim() : '';
  });

  function ensureNoResultsElement() {
    if (!noResults) {
      noResults = document.createElement('p');
      noResults.className = 'no-results';
      noResults.style.textAlign = 'center';
      noResults.style.padding = '18px';
      noResults.style.color = '#666';
      noResults.style.display = 'none';
      // ضعها بعد شريط البحث
      const searchBar = document.querySelector('.search-bar');
      if (searchBar && searchBar.parentNode) searchBar.parentNode.insertBefore(noResults, searchBar.nextSibling);
      else document.body.appendChild(noResults);
    }
  }

  function escapeRegExp(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function escapeHtml(unsafe) {
    return String(unsafe)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function highlightText(text, query) {
    if (!query) return escapeHtml(text);
    try {
      const q = escapeRegExp(query);
      const re = new RegExp(q, 'ig');
      return escapeHtml(text).replace(re, (m) => `<mark>${m}</mark>`);
    } catch (e) {
      return escapeHtml(text);
    }
  }

  function search(q) {
    ensureNoResultsElement();
    const raw = q.trim();
    if (raw === '') {
      items.forEach(it => {
        it.style.display = '';
        const h = it.querySelector('h3');
        if (h) h.innerHTML = escapeHtml(it.dataset.title);
      });
      noResults.style.display = 'none';
      return;
    }

    const qLower = raw.toLowerCase();
    let found = 0;

    items.forEach(it => {
      const title = (it.dataset.title || '').toLowerCase();
      const alt = (it.dataset.alt || '').toLowerCase();
      const price = (it.dataset.price || '').toLowerCase();

      if (title.includes(qLower) || alt.includes(qLower) || price.includes(qLower)) {
        it.style.display = '';
        found++;
        const h = it.querySelector('h3');
        if (h) h.innerHTML = highlightText(it.dataset.title, raw);
      } else {
        it.style.display = 'none';
        const h = it.querySelector('h3');
        if (h) h.innerHTML = escapeHtml(it.dataset.title);
      }
    });

    if (found === 0) {
      noResults.style.display = '';
      noResults.textContent = `لا توجد نتائج عن "${raw}"`;
    } else {
      noResults.style.display = 'none';
    }
  }

  if (input) {
    input.addEventListener('input', (e) => search(e.target.value));
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        search(e.target.value);
      }
    });
  }
});
