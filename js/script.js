(function ($) {

  "use strict";

  var initPreloader = function () {
    $(document).ready(function ($) {
      var Body = $('body');
      Body.addClass('preloader-site');
    });
    $(window).load(function () {
      $('.preloader-wrapper').fadeOut();
      $('body').removeClass('preloader-site');
    });
  }

  // background color when scroll 
  var initScrollNav = function () {
    var scroll = $(window).scrollTop();

    if (scroll >= 200) {
      $('.navbar.fixed-top').addClass("bg-primary is-scrolled");
    } else {
      $('.navbar.fixed-top').removeClass("bg-primary is-scrolled");
    }
  }

  $(window).scroll(function () {
    initScrollNav();
  });


  // init Chocolat light box
  var initChocolat = function () {
    if (typeof Chocolat === 'undefined' || !document.querySelector('.image-link')) return;
    Chocolat(document.querySelectorAll('.image-link'), {
      imageSize: 'contain',
      loop: true,
    })
  }


  var initProductQty = function () {

    $('.product-qty').each(function () {

      var $el_product = $(this);
      var quantity = 0;

      $el_product.find('.quantity-right-plus').click(function (e) {
        e.preventDefault();
      var quantity = parseInt($el_product.find('#quantity').val());
      $el_product.find('#quantity').val(quantity + 1);
      });

      $el_product.find('.quantity-left-minus').click(function (e) {
        e.preventDefault();
      var quantity = parseInt($el_product.find('#quantity').val());
        if (quantity > 1) {
          $el_product.find('#quantity').val(quantity - 1);
        }
      });

    });

  }

  var prefersReducedMotion = function () {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  var notifyAura = function (message) {
    if (typeof window.showAuraToast === 'function') {
      window.showAuraToast(message);
      return;
    }

    var toast = document.querySelector('.aura-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'aura-toast';
      document.body.appendChild(toast);
    }

    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(notifyAura.timer);
    notifyAura.timer = window.setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 2200);
  }

  var initRevealMotion = function () {
    var revealSelector = [
      '.product-card-modern',
      '.blog-card',
      '.category-card',
      '.value-card',
      '.contact-card',
      '.job-card',
      '.cart-item',
      '.summary-card',
      '.product-info-panel',
      '.ritual-step',
      '.texture-card',
      '.faq-accordion',
      '.faq-cta'
    ].join(',');

    var items = Array.prototype.slice.call(document.querySelectorAll(revealSelector));
    if (!items.length) return;

    if (!('IntersectionObserver' in window) || prefersReducedMotion()) {
      items.forEach(function (item) {
        item.classList.add('is-visible');
      });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        window.setTimeout(function () {
          entry.target.style.transitionDelay = '';
        }, 750);
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.16, rootMargin: '0px 0px -40px' });

    items.forEach(function (item, index) {
      item.classList.add('reveal-ready');
      item.style.transitionDelay = ((index % 4) * 70) + 'ms';
      observer.observe(item);
    });
  }

  var initTiltCards = function () {
    if (prefersReducedMotion() || !window.matchMedia || !window.matchMedia('(pointer: fine)').matches) return;

    var cards = document.querySelectorAll('.product-card-modern, .blog-card, .value-card, .contact-card, .job-card, .ritual-step, .texture-card');
    cards.forEach(function (card) {
      card.addEventListener('pointermove', function (event) {
        var rect = card.getBoundingClientRect();
        var x = ((event.clientX - rect.left) / rect.width - 0.5) * 5;
        var y = ((event.clientY - rect.top) / rect.height - 0.5) * -5;
        card.style.setProperty('--tilt-y', x.toFixed(2) + 'deg');
        card.style.setProperty('--tilt-x', y.toFixed(2) + 'deg');
      });

      card.addEventListener('pointerleave', function () {
        card.style.setProperty('--tilt-y', '0deg');
        card.style.setProperty('--tilt-x', '0deg');
      });
    });
  }

  var initParallaxHero = function () {
    var heroes = Array.prototype.slice.call(document.querySelectorAll('[data-parallax], .page-hero'));
    if (!heroes.length || prefersReducedMotion()) return;

    var ticking = false;
    var update = function () {
      heroes.forEach(function (hero) {
        var speed = parseFloat(hero.dataset.parallax || '0.1');
        var rect = hero.getBoundingClientRect();
        var offset = Math.max(-36, Math.min(36, rect.top * speed * -1));
        hero.style.setProperty('--parallax-y', offset.toFixed(1) + 'px');
      });
      ticking = false;
    }

    var requestUpdate = function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    }

    update();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
  }

  var initCounters = function () {
    var counters = Array.prototype.slice.call(document.querySelectorAll('[data-count]'));
    if (!counters.length) return;

    var runCounter = function (counter) {
      var target = parseFloat(counter.dataset.count || '0');
      var suffix = counter.dataset.suffix || '';
      var decimals = String(target).indexOf('.') >= 0 ? 1 : 0;
      var duration = prefersReducedMotion() ? 0 : 1300;
      var start = performance.now();

      var tick = function (now) {
        var progress = duration ? Math.min((now - start) / duration, 1) : 1;
        var eased = 1 - Math.pow(1 - progress, 3);
        var value = target * eased;
        counter.textContent = value.toFixed(decimals) + suffix;

        if (progress < 1) {
          window.requestAnimationFrame(tick);
        } else {
          counter.textContent = target.toFixed(decimals) + suffix;
        }
      }

      window.requestAnimationFrame(tick);
    }

    if (!('IntersectionObserver' in window)) {
      counters.forEach(runCounter);
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting || entry.target.dataset.counted) return;
        entry.target.dataset.counted = 'true';
        runCounter(entry.target);
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.55 });

    counters.forEach(function (counter) {
      observer.observe(counter);
    });
  }

  var initProductFilter = function () {
    var buttons = document.querySelectorAll('[data-filter-btn]');
    var items = document.querySelectorAll('[data-filter-item]');
    if (!buttons.length || !items.length) return;

    buttons.forEach(function (button) {
      button.addEventListener('click', function () {
        var filter = button.dataset.filterBtn;

        buttons.forEach(function (item) {
          item.classList.toggle('active', item === button);
        });

        items.forEach(function (item) {
          var match = filter === 'all' || item.dataset.filterItem === filter;
          item.classList.add('is-filtering');

          if (match) {
            item.classList.remove('is-filtered-out');
            window.requestAnimationFrame(function () {
              item.classList.remove('is-filtering');
            });
          } else {
            window.setTimeout(function () {
              item.classList.add('is-filtered-out');
            }, 180);
          }
        });
      });
    });
  }

  var initFormFeedback = function () {
    document.querySelectorAll('.footer-newsletter').forEach(function (form) {
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        notifyAura('Đã ghi nhận email nhận tin làm đẹp.');
        form.reset();
      });
    });

    document.querySelectorAll('.contact-form').forEach(function (form) {
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        notifyAura('Yêu cầu tư vấn đã được ghi nhận.');
        form.reset();
      });
    });

    document.querySelectorAll('.search-panel').forEach(function (form) {
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        var input = form.querySelector('input');
        var query = input ? input.value.trim() : '';
        window.location.href = query ? 'shop.html?search=' + encodeURIComponent(query) : 'shop.html';
      });
    });

    document.querySelectorAll('.coupon-input .btn, .coupon-input button').forEach(function (button) {
      button.addEventListener('click', function () {
        notifyAura('Mã ưu đãi đã được kiểm tra.');
      });
    });
  }

  var initCartControls = function () {
    document.querySelectorAll('.cart-qty').forEach(function (qty) {
      var buttons = qty.querySelectorAll('button');
      var input = qty.querySelector('input');
      if (!input || buttons.length < 2) return;

      buttons[0].addEventListener('click', function () {
        var value = Math.max(1, parseInt(input.value || '1', 10) - 1);
        input.value = value;
      });

      buttons[1].addEventListener('click', function () {
        var value = Math.max(1, parseInt(input.value || '1', 10) + 1);
        input.value = value;
      });
    });

    document.querySelectorAll('.remove-btn').forEach(function (button) {
      button.addEventListener('click', function () {
        var item = button.closest('.cart-item');
        if (!item) return;
        item.classList.add('is-removing');
        window.setTimeout(function () {
          item.remove();
          notifyAura('Đã xóa sản phẩm khỏi giỏ hàng.');
        }, 260);
      });
    });
  }

  // document ready
  $(document).ready(function () {

    if (typeof AOS !== 'undefined') {
      AOS.init({
        duration: 1200,
        once: true,
      })
    }

    // swiper slider home 2
    if (typeof Swiper !== 'undefined' && document.querySelector('.slideshow')) {
      new Swiper(".slideshow", {
        slidesPerView: 1,
        spaceBetween: 0,
        speed: 1000,
        loop: true,
        pagination: {
          el: ".swiper-pagination",
          clickable: true,
        },
        navigation: {
          nextEl: '.icon-arrow-right',
          prevEl: '.icon-arrow-left',
        }
      });
    }

    // product single page
    if (typeof Swiper !== 'undefined' && document.querySelector('.product-thumbnail-slider') && document.querySelector('.product-large-slider')) {
      var thumb_slider = new Swiper(".product-thumbnail-slider", {
        loop: true,
        slidesPerView: 3,
        autoplay: true,
        direction: "horizontal",
        spaceBetween: 0,
      });

      new Swiper(".product-large-slider", {
        loop: true,
        slidesPerView: 1,
        autoplay: true,
        effect: 'fade',
        thumbs: {
          swiper: thumb_slider,
        },
      });
    }

    if (typeof Swiper !== 'undefined' && document.querySelector('.testimonial-swiper')) {
      new Swiper(".testimonial-swiper", {
        effect: "fade",
        fadeEffect: {
          crossFade: true,
        },
        grabCursor: true,
        centeredSlides: true,
        loop: true,
        slidesPerView: 1,
        autoplay: {
          delay: 4000,
          disableOnInteraction: false,
        },
        pagination: {
          el: ".testimonial-swiper-pagination",
          clickable: true,
        },
      });
    }

    window.addEventListener("load", (event) => {

      if ($('.entry-container').length && $.fn.isotope) {
        $('.entry-container').isotope({
          itemSelector: '.entry-item',
          layoutMode: 'masonry'
        });
      }

    });



    initScrollNav();
    initPreloader();
    initChocolat();
    initProductQty();
    initRevealMotion();
    initTiltCards();
    initParallaxHero();
    initCounters();
    initProductFilter();
    initFormFeedback();
    initCartControls();




  }); // End of a document

})(jQuery);
