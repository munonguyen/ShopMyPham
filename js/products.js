const AURA_PRODUCTS = [
  {
    id: 'vitamin-c',
    name: 'Serum Vitamin C Aura Glow 15%',
    category: 'Glow treatment',
    image: 'images/product-item15.jpg',
    price: '890.000đ',
    oldPrice: '1.050.000đ',
    intro: 'Vitamin C ổn định, ferulic acid và HA giúp da sáng trong, căng mướt và có độ bóng khỏe tự nhiên.',
    benefits: [
      'Hỗ trợ da đều màu và giảm vẻ xỉn mệt.',
      'Texture serum thấm nhanh, để lại bề mặt mượt.',
      'Đẹp nhất khi dùng buổi sáng trước kem chống nắng.'
    ],
    ingredients: '15% Vitamin C ổn định, Ferulic Acid, Hyaluronic Acid và chiết xuất cam ngọt.'
  },
  {
    id: 'moisture-cream',
    name: 'Hydra Veil Ceramide Cream',
    category: 'Barrier care',
    image: 'images/product-item14.jpg',
    price: '650.000đ',
    oldPrice: '780.000đ',
    intro: 'Kem dưỡng mịn nhẹ ôm da như một lớp veil, hỗ trợ phục hồi hàng rào ẩm và làm nền trang điểm mượt hơn.',
    benefits: [
      'Cấp ẩm sâu nhưng không tạo cảm giác bí.',
      'Làm dịu vùng da khô căng sau rửa mặt.',
      'Dùng được sáng, tối và trước lớp nền mỏng.'
    ],
    ingredients: 'Ceramide, Squalane, Panthenol và chiết xuất hoa cúc.'
  },
  {
    id: 'sunscreen',
    name: 'Silk Shield Sunscreen SPF50',
    category: 'Daily shield',
    image: 'images/product-item10.jpg',
    price: '450.000đ',
    oldPrice: '',
    intro: 'Chống nắng phổ rộng, finish ráo mịn, hạn chế vệt trắng và giữ da thoáng dưới nắng đô thị.',
    benefits: [
      'Bảo vệ da trước UVA và UVB.',
      'Ráo nhẹ, không nâng tông quá nhiều.',
      'Tệp tốt dưới lớp nền hằng ngày.'
    ],
    ingredients: 'Màng lọc UV thế hệ mới, Niacinamide, Vitamin E và chiết xuất rau má.'
  },
  {
    id: 'lip-balm',
    name: 'Petal Glow Tinted Balm',
    category: 'Lip glow',
    image: 'images/product-item6.jpg',
    price: '250.000đ',
    oldPrice: '320.000đ',
    intro: 'Sắc hồng trong trẻo, bơ hạt mỡ và dầu hoa trà cho đôi môi mềm, bóng khỏe và tươi tắn.',
    benefits: [
      'Dưỡng môi mềm trong nhiều giờ.',
      'Màu hồng nhẹ làm gương mặt tươi hơn.',
      'Bóng vừa đủ, không dày hay dính.'
    ],
    ingredients: 'Shea Butter, dầu hoa trà, Vitamin E và sáp thực vật.'
  },
  {
    id: 'perfume',
    name: 'Nước Hoa Aura Bloom',
    category: 'Clean floral',
    image: 'images/product-item13.jpg',
    price: '1.200.000đ',
    oldPrice: '1.450.000đ',
    intro: 'Hoa trắng, lê xanh và xạ hương sạch tạo dấu hương nữ tính, hiện đại và đủ tinh tế cho mọi ngày.',
    benefits: [
      'Hương đầu tươi sáng, dễ gây thiện cảm.',
      'Lưu hương ổn cho văn phòng và buổi tối nhẹ.',
      'Thiết kế chai tinh tế, hợp làm quà.'
    ],
    ingredients: 'Lê xanh, hoa nhài, mẫu đơn, gỗ tuyết tùng và xạ hương.'
  },
  {
    id: 'foundation',
    name: 'Satin Skin Soft Foundation',
    category: 'Soft focus',
    image: 'images/product-item8.jpg',
    price: '520.000đ',
    oldPrice: '',
    intro: 'Nền satin che phủ vừa đủ, làm mờ lỗ chân lông và giữ gương mặt tươi tắn mà không nặng mặt.',
    benefits: [
      'Che phủ vừa, dễ tán bằng tay hoặc mút.',
      'Hiệu ứng da mịn tự nhiên.',
      'Giữ nền ổn định trong ngày làm việc.'
    ],
    ingredients: 'Hyaluronic Acid, bột soft-focus và chiết xuất hoa sen.'
  }
];

document.addEventListener('DOMContentLoaded', () => {
  initWishlist();
  initProductDetail();
  initCartFeedback();
});

function getWishlist() {
  try {
    return JSON.parse(localStorage.getItem('auraWishlist') || '[]');
  } catch (error) {
    return [];
  }
}

function setWishlist(items) {
  localStorage.setItem('auraWishlist', JSON.stringify(items));
}

function initWishlist() {
  const wishlist = getWishlist();
  document.querySelectorAll('.wishlist-toggle').forEach((button) => {
    const productId = button.dataset.productId;
    updateWishlistButton(button, wishlist.includes(productId));

    button.addEventListener('click', () => {
      const current = getWishlist();
      const exists = current.includes(productId);
      const next = exists ? current.filter((item) => item !== productId) : [...current, productId];
      setWishlist(next);
      updateWishlistButton(button, !exists);
      showAuraToast(exists ? 'Đã xóa khỏi wishlist.' : 'Đã thêm vào wishlist.');
    });
  });
}

function updateWishlistButton(button, active) {
  button.classList.toggle('is-active', active);
  const icon = button.querySelector('iconify-icon');
  if (icon) {
    icon.setAttribute('icon', active ? 'mdi:heart' : 'mdi:heart-outline');
  }
}

function initProductDetail() {
  const title = document.getElementById('productDetailTitle');
  if (!title) return;

  const requestedId = new URLSearchParams(window.location.search).get('product');
  const product = AURA_PRODUCTS.find((item) => item.id === requestedId) || AURA_PRODUCTS[0];
  renderProductDetail(product);

  document.querySelectorAll('[data-thumb-product]').forEach((thumb) => {
    thumb.addEventListener('click', () => {
      const selected = AURA_PRODUCTS.find((item) => item.id === thumb.dataset.thumbProduct);
      if (!selected) return;
      renderProductDetail(selected);
      const url = new URL(window.location.href);
      url.searchParams.set('product', selected.id);
      window.history.replaceState({}, '', url);
    });
  });
}

function renderProductDetail(product) {
  const bindings = {
    productDetailTitle: product.name,
    productDetailCategory: product.category,
    productDetailPrice: product.price,
    productDetailOldPrice: product.oldPrice,
    productDetailIntro: product.intro,
    productDetailIngredients: product.ingredients
  };

  Object.entries(bindings).forEach(([id, value]) => {
    const element = document.getElementById(id);
    if (!element) return;
    element.textContent = value || '';
    element.style.display = value ? '' : 'none';
  });

  const image = document.getElementById('productDetailImage');
  if (image) {
    image.src = product.image;
    image.alt = product.name;
  }

  const benefits = document.getElementById('productDetailBenefits');
  if (benefits) {
    benefits.innerHTML = product.benefits.map((benefit) => `<li>${benefit}</li>`).join('');
  }

  document.querySelectorAll('[data-thumb-product]').forEach((thumb) => {
    thumb.classList.toggle('active', thumb.dataset.thumbProduct === product.id);
  });

  document.querySelectorAll('.single-product-section .wishlist-toggle').forEach((button) => {
    button.dataset.productId = product.id;
    updateWishlistButton(button, getWishlist().includes(product.id));
  });
}

function initCartFeedback() {
  document.querySelectorAll('[data-add-cart]').forEach((button) => {
    button.addEventListener('click', () => {
      showAuraToast('Sản phẩm đã được thêm vào giỏ hàng.');
    });
  });
}

function showAuraToast(message) {
  let toast = document.querySelector('.aura-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'aura-toast';
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.classList.add('is-visible');
  window.clearTimeout(showAuraToast.timer);
  showAuraToast.timer = window.setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 2200);
}

window.showAuraToast = showAuraToast;
