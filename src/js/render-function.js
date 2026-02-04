import { refs } from './refs';

export function renderCategories(data) {
  const markup = data
    .map(
      category => `
    <li class="categories__item">
      <button class="categories__btn" type="button">${category}</button>
    </li>
  `
    )
    .join('');

  refs.categoryList.innerHTML = markup;
}

export function renderProducts(data) {
  const markup = data
    .map(
      ({
        id,
        title,
        thumbnail,
        brand,
        category,
        price,
      }) => `<li class="products__item" data-id="${id}">
    <img class="products__image" src="${thumbnail}" alt="${title}"/>
    <p class="products__title">${title}</p>
    <p class="products__brand"><span class="products__brand--bold">Brand: ${brand}</span></p>
    <p class="products__category">Category: ${category}</p>
    <p class="products__price">Price: ${price}$</p>
 </li>`
    )
    .join('');

  refs.productList.insertAdjacentHTML('beforeend', markup);
}

export function renderModalProduct(data) {
  const {
    title,
    thumbnail,
    description,
    shippingInformation,
    returnPolicy,
    price,
  } = data;

  const markup = `<img class="modal-product__img" src="${thumbnail}" alt="${title}" />
      <div class="modal-product__content">
        <p class="modal-product__title">${title}</p>
        <ul class="modal-product__tags"></ul>
        <p class="modal-product__description">${description}</p>
        <p class="modal-product__shipping-information">Shipping: ${shippingInformation}</p>
        <p class="modal-product__return-policy">Return Policy: ${returnPolicy}</p>
        <p class="modal-product__price">Price: ${price}$</p>
        <button class="modal-product__buy-btn" type="button">Buy</button>
      </div>
`;

  refs.modalProduct.innerHTML = markup;
}

export function clearProductsList() {
  refs.productList.innerHTML = '';
}

export function showEl(el) {
  el.classList.remove('is-hidden');
}

export function hideEl(el) {
  el.classList.add('is-hidden');
}

export function openModal() {
  refs.modal.classList.add('modal--is-open');
}

export function closeModal() {
  refs.modal.classList.remove('modal--is-open');
}
