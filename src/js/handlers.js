import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';
import {
  fetchAllProducts,
  fetchCategories,
  fetchChoosenCategories,
  fetchProductCard,
} from './products-api';
import {
  clearProductsList,
  hideEl,
  renderCategories,
  renderModalProduct,
  renderProducts,
  showEl,
} from './render-function';
import { activeFirstBtn } from './helpers';
import { PRODUCTS_PER_PAGE } from './constants';
import { refs } from './refs';
import { openModal } from './render-function';

let currentPage = 1;

export async function getCategories() {
  try {
    const data = await fetchCategories();
    renderCategories(['All', ...data]);
    activeFirstBtn();
  } catch (error) {
    console.log(error);
    iziToast.error({
      message: 'error',
    });
  }
}

export async function getAllProducts() {
  try {
    const data = await fetchAllProducts(currentPage);
    renderProducts(data.products);
    if (data.total > PRODUCTS_PER_PAGE) {
      showEl(refs.loadMoreBtn);
    } else {
      hideEl(refs.loadMoreBtn);
    }
  } catch (error) {
    console.log(error);
    iziToast.error({
      message: 'error',
    });
  }
}

export async function onLoadMoreCLick(event) {
  try {
    const data = await fetchAllProducts((currentPage += 1));
    renderProducts(data.products);
    if (Math.ceil(data.total / PRODUCTS_PER_PAGE) === currentPage) {
      hideEl(refs.loadMoreBtn);
      iziToast.info({
        message: 'you reach the end of colection',
      });
    }
  } catch (error) {
    console.log(error);
    iziToast.error({
      message: 'error',
    });
  }
}

export async function onCategoryBtnCklick(event) {
  try {
    if (event.target.classList.value === 'categories__btn') {
      const isActiveBtn = document.querySelector('.categories__btn--active');
      isActiveBtn.classList.remove('categories__btn--active');
      event.target.classList.add('categories__btn--active');
      refs.notFound.classList.remove('not-found--visible');

      clearProductsList();
      hideEl(refs.loadMoreBtn);

      const clickedCategotyBtn = event.target.textContent;

      if (clickedCategotyBtn === 'All') {
        getAllProducts();
        return;
      }

      const data = await fetchChoosenCategories(clickedCategotyBtn);

      if (data.total === 0) {
        refs.notFound.classList.add('not-found--visible');
        return;
      }
      renderProducts(data.products);
    }
  } catch (error) {
    console.log(error);
    iziToast.error({
      message: 'something goes wrong',
    });
  }
}

export async function onProductClick(event) {
  try {
    const item = event.target.closest('.products__item');

    if (!item) return;

    const productId = item.dataset.id;
    const data = await fetchProductCard(productId);
    openModal();
    renderModalProduct(data);
  } catch (error) {
    console.log(error);
    iziToast.error({
      message: 'error',
    });
  }
}
