const images = [
  "assets/image-product-1.jpg",
  "assets/image-product-2.jpg",
  "assets/image-product-3.jpg",
  "assets/image-product-4.jpg"
];

const thumbImages = [
  "assets/image-product-1-thumbnail.jpg",
  "assets/image-product-2-thumbnail.jpg",
  "assets/image-product-3-thumbnail.jpg",
  "assets/image-product-4-thumbnail.jpg"
];

let currentImg = 0;
let num = 0;
let cartQty = 0;

const mainImage = document.getElementById('mainImage');
const numCount = document.getElementById('numCount');
const numMinus = document.getElementById('numMinus');
const numPlus = document.getElementById('numPlus');
const cartBadge = document.getElementById('cartBadge');
const cartContents = document.getElementById('cartContents');
const checkoutBtn = document.getElementById('checkoutBtn');
const cartDropdown = document.getElementById('cartDropdown');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxThumbs = document.getElementById('lightboxThumbs');

function setImage(idx) {
  currentImg = idx;
  mainImage.src = images[idx];

  const thumbs = document.querySelectorAll('.thumb');
  for (let i = 0; i < thumbs.length; i++) {
    if (i === idx) {
      thumbs[i].classList.add('active');
    } else {
      thumbs[i].classList.remove('active');
    }
  }

  const lightboxThumbnails = document.querySelectorAll('.lightbox-thumb');
  for (let i = 0; i < lightboxThumbnails.length; i++) {
    if (i === idx) {
      lightboxThumbnails[i].classList.add('active');
    } else {
      lightboxThumbnails[i].classList.remove('active');
    }
  }

  lightboxImg.src = images[idx];
}

function buildLightboxThumbs() {
  for (let i = 0; i < thumbImages.length; i++) {
    const div = document.createElement('div');
    div.className = 'lightbox-thumb';
    div.setAttribute('data-index', i);
    if (i === 0) {
      div.classList.add('active');
    }

    const img = document.createElement('img');
    img.src = thumbImages[i];
    img.alt = '';

    div.appendChild(img);
    lightboxThumbs.appendChild(div);
  }
}

buildLightboxThumbs();

function onThumbnailClick(e) {
  const thumb = e.target.closest('.thumb');
  if (thumb) {
    const idx = Number(thumb.getAttribute('data-index'));
    setImage(idx);
  }
}

function onMainImageClick() {
  if (window.innerWidth > 640) {
    lightbox.classList.add('open');
    lightboxImg.src = images[currentImg];
  }
}

function onLightboxThumbClick(e) {
  const thumb = e.target.closest('.lightbox-thumb');
  if (thumb) {
    const idx = Number(thumb.getAttribute('data-index'));
    setImage(idx);
  }
}

function closeLightbox() {
  lightbox.classList.remove('open');
}

function onLightboxBackdropClick(e) {
  if (e.target === lightbox) {
    closeLightbox();
  }
}

function onPrevClick(e) {
  e.stopPropagation();
  const prev = (currentImg - 1 + images.length) % images.length;
  setImage(prev);
}

function onNextClick(e) {
  e.stopPropagation();
  const next = (currentImg + 1) % images.length;
  setImage(next);
}

function onMinusClick() {
  if (num > 0) {
    num--;
  }
  numCount.textContent = num;
  if (num === 0) {
    numMinus.disabled = true;
  }
}

function onPlusClick() {
  num++;
  numCount.textContent = num;
  numMinus.disabled = false;
}

function buildCartItem() {
  const total = (125 * cartQty).toFixed(2);

  const wrapper = document.createElement('div');
  wrapper.className = 'cart-item';

  const imgWrap = document.createElement('div');
  imgWrap.className = 'cart-item-img';
  const itemImg = document.createElement('img');
  itemImg.src = thumbImages[0];
  itemImg.alt = '';
  imgWrap.appendChild(itemImg);

  const info = document.createElement('div');
  info.className = 'cart-item-info';

  const name = document.createElement('div');
  name.className = 'cart-item-name';
  name.textContent = 'Fall Limited Edition Sneakers';

  const price = document.createElement('div');
  price.className = 'cart-item-price';
  price.textContent = '$125.00 x ' + cartQty + ' ';
  const strong = document.createElement('strong');
  strong.textContent = '$' + total;
  price.appendChild(strong);

  info.appendChild(name);
  info.appendChild(price);

  const delBtn = document.createElement('button');
  delBtn.className = 'cart-item-del';
  delBtn.id = 'deleteCartItem';
  delBtn.innerHTML = '<svg width="14" height="16" viewBox="0 0 14 16" fill="none"><path d="M1 4h12M5 4V2h4v2M2 4l1 10h8l1-10" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  wrapper.appendChild(imgWrap);
  wrapper.appendChild(info);
  wrapper.appendChild(delBtn);

  return wrapper;
}

function onAddToCart() {
  if (num === 0) {
    return;
  }

  cartQty = cartQty + num;
  cartBadge.textContent = cartQty;
  cartBadge.classList.add('visible');

  cartContents.innerHTML = '';
  cartContents.appendChild(buildCartItem());

  document.getElementById('deleteCartItem').addEventListener('click', clearCart);

  checkoutBtn.style.display = 'block';
  cartDropdown.classList.add('open');

  num = 0;
  numCount.textContent = 0;
  numMinus.disabled = true;
}

function clearCart() {
  cartQty = 0;
  cartBadge.classList.remove('visible');
  cartContents.innerHTML = '';
  const empty = document.createElement('p');
  empty.className = 'cart-empty';
  empty.textContent = 'Your cart is empty.';
  cartContents.appendChild(empty);
  checkoutBtn.style.display = 'none';
}

function onCartBtnClick(e) {
  e.stopPropagation();
  cartDropdown.classList.toggle('open');
}

function onHamburgerClick() {
  document.getElementById('mobileMenu').classList.add('open');
  document.getElementById('mobileOverlay').classList.add('show');
}

function closeMobileMenu() {
  document.getElementById('mobileMenu').classList.remove('open');
  document.getElementById('mobileOverlay').classList.remove('show');
}

function onDocumentClick(e) {
  if (!e.target.closest('.nav-actions-wrap')) {
    cartDropdown.classList.remove('open');
  }
}

document.getElementById('thumbnails').addEventListener('click', onThumbnailClick);
document.getElementById('mainImageWrap').addEventListener('click', onMainImageClick);
lightboxThumbs.addEventListener('click', onLightboxThumbClick);
document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', onLightboxBackdropClick);
document.getElementById('lightboxPrev').addEventListener('click', onPrevClick);
document.getElementById('lightboxNext').addEventListener('click', onNextClick);
document.getElementById('galleryPrev').addEventListener('click', onPrevClick);
document.getElementById('galleryNext').addEventListener('click', onNextClick);
document.getElementById('numMinus').addEventListener('click', onMinusClick);
document.getElementById('numPlus').addEventListener('click', onPlusClick);
document.getElementById('addToCartBtn').addEventListener('click', onAddToCart);
document.getElementById('cartBtn').addEventListener('click', onCartBtnClick);
document.getElementById('hamburgerBtn').addEventListener('click', onHamburgerClick);
document.getElementById('mobileClose').addEventListener('click', closeMobileMenu);
document.getElementById('mobileOverlay').addEventListener('click', closeMobileMenu);
document.addEventListener('click', onDocumentClick);
