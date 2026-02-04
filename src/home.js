import {
  getAllProducts,
  getCategories,
  onCategoryBtnCklick,
  onLoadMoreCLick,
  onProductClick,
} from './js/handlers';
import { onCLoseModalBtnCLick } from './js/modal';
import { refs } from './js/refs';

refs.loadMoreBtn.addEventListener('click', onLoadMoreCLick);
refs.categoryList.addEventListener('click', onCategoryBtnCklick);
refs.productList.addEventListener('click', onProductClick);
refs.closeModalBtn.addEventListener('click', onCLoseModalBtnCLick);

getCategories();
getAllProducts();
