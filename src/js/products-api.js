import axios from 'axios';
import { BASE_URL, ENDPOINTS, PRODUCTS_PER_PAGE } from './constants';

axios.defaults.baseURL = BASE_URL;

export async function fetchCategories() {
  const { data } = await axios(ENDPOINTS.categories);
  return data;
}

export async function fetchAllProducts(currentPage) {
  const skip = (currentPage - 1) * PRODUCTS_PER_PAGE;

  const options = {
    params: {
      limit: PRODUCTS_PER_PAGE,
      skip,
    },
  };

  const { data } = await axios(ENDPOINTS.products, options);

  //   const { data } = await axios(
  //     `${ENDPOINTS.products}limit=${PRODUCTS_PER_PAGE}&skip=${skip}`
  //   );
  return data;
}

export async function fetchChoosenCategories(category) {
  const { data } = await axios(`${ENDPOINTS.productsByCategory}${category}`);
  return data;
}

export async function fetchProductCard(id) {
  const { data } = await axios(`${ENDPOINTS.productById}${id}`);
  return data;
}
