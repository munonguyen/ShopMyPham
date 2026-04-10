/**
 * nav-active.js - Đánh dấu trang hiện tại trên navigation
 * Tự động thêm class 'nav-active' vào nav-link phù hợp
 */
document.addEventListener('DOMContentLoaded', function () {
  const currentPage = getCurrentPage();

  // Map detail pages to the visible navigation item.
  const pageMap = {
    'index.html': 'Trang chủ',
    'about.html': 'Giới thiệu',
    'shop.html': 'Sản phẩm',
    'single-product.html': 'Sản phẩm',
    'blog.html': 'Blog',
    'single-post.html': 'Blog',
    'contact.html': 'Liên hệ',
    'faq.html': 'FAQ',
    'careers.html': 'Tuyển dụng'
  };

  document.querySelectorAll('.nav-link, .nav-icon-link').forEach(link => {
    link.classList.remove('active', 'nav-active');
    link.removeAttribute('aria-current');
  });

  const activeText = pageMap[currentPage];

  document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
    const linkText = link.textContent.trim();
    const linkHref = link.getAttribute('href');

    if (linkHref === currentPage || linkText === activeText) {
      link.classList.add('nav-active');
      link.setAttribute('aria-current', 'page');
    }
  });

  document.querySelectorAll('.nav-icon-link').forEach(link => {
    if (link.getAttribute('href') === currentPage) {
      link.classList.add('nav-active');
      link.setAttribute('aria-current', 'page');
    }
  });
});

function getCurrentPage() {
  const pathParts = window.location.pathname.split('/').filter(Boolean);
  let page = pathParts.pop() || 'index.html';

  page = page.split('?')[0].split('#')[0];

  if (!page.includes('.')) {
    page = `${page}.html`;
  }

  return page;
}
