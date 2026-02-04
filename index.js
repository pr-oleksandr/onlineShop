import"./assets/styles-JE8YjOlG.js";import{a,i as s}from"./assets/vendor-4yCzdkXl.js";const L="https://dummyjson.com/",n=12,i={categories:"products/category-list",products:"products",productsByCategory:"products/category/",productById:"products/"};a.defaults.baseURL=L;async function b(){const{data:t}=await a(i.categories);return t}async function y(t){const o=(t-1)*n,c={params:{limit:n,skip:o}},{data:r}=await a(i.products,c);return r}async function h(t){const{data:o}=await a(`${i.productsByCategory}${t}`);return o}async function v(t){const{data:o}=await a(`${i.productById}${t}`);return o}const e={categoryList:document.querySelector("ul.categories"),productList:document.querySelector(".products"),loadMoreBtn:document.querySelector(".load-more-btn"),notFound:document.querySelector(".not-found"),modal:document.querySelector("div.modal"),modalProduct:document.querySelector("div.modal-product"),closeModalBtn:document.querySelector(".modal__close-btn")};function B(t){const o=t.map(c=>`
    <li class="categories__item">
      <button class="categories__btn" type="button">${c}</button>
    </li>
  `).join("");e.categoryList.innerHTML=o}function g(t){const o=t.map(({id:c,title:r,thumbnail:d,brand:l,category:u,price:p})=>`<li class="products__item" data-id="${c}">
    <img class="products__image" src="${d}" alt="${r}"/>
    <p class="products__title">${r}</p>
    <p class="products__brand"><span class="products__brand--bold">Brand: ${l}</span></p>
    <p class="products__category">Category: ${u}</p>
    <p class="products__price">Price: ${p}$</p>
 </li>`).join("");e.productList.insertAdjacentHTML("beforeend",o)}function $(t){const{title:o,thumbnail:c,description:r,shippingInformation:d,returnPolicy:l,price:u}=t,p=`<img class="modal-product__img" src="${c}" alt="${o}" />
      <div class="modal-product__content">
        <p class="modal-product__title">${o}</p>
        <ul class="modal-product__tags"></ul>
        <p class="modal-product__description">${r}</p>
        <p class="modal-product__shipping-information">Shipping: ${d}</p>
        <p class="modal-product__return-policy">Return Policy: ${l}</p>
        <p class="modal-product__price">Price: ${u}$</p>
        <button class="modal-product__buy-btn" type="button">Buy</button>
      </div>
`;e.modalProduct.innerHTML=p}function C(){e.productList.innerHTML=""}function M(t){t.classList.remove("is-hidden")}function _(t){t.classList.add("is-hidden")}function P(){e.modal.classList.add("modal--is-open")}function k(){e.modal.classList.remove("modal--is-open")}function S(){const t=document.querySelector(".categories__btn");t&&t.classList.add("categories__btn--active")}let m=1;async function w(){try{const t=await b();B(["All",...t]),S()}catch(t){console.log(t),s.error({message:"error"})}}async function f(){try{const t=await y(m);g(t.products),t.total>n?M(e.loadMoreBtn):_(e.loadMoreBtn)}catch(t){console.log(t),s.error({message:"error"})}}async function E(t){try{const o=await y(m+=1);g(o.products),Math.ceil(o.total/n)===m&&(_(e.loadMoreBtn),s.info({message:"you reach the end of colection"}))}catch(o){console.log(o),s.error({message:"error"})}}async function q(t){try{if(t.target.classList.value==="categories__btn"){document.querySelector(".categories__btn--active").classList.remove("categories__btn--active"),t.target.classList.add("categories__btn--active"),e.notFound.classList.remove("not-found--visible"),C(),_(e.loadMoreBtn);const c=t.target.textContent;if(c==="All"){f();return}const r=await h(c);if(r.total===0){e.notFound.classList.add("not-found--visible");return}g(r.products)}}catch(o){console.log(o),s.error({message:"something goes wrong"})}}async function A(t){try{const o=t.target.closest(".products__item");if(!o)return;const c=o.dataset.id,r=await v(c);P(),$(r)}catch(o){console.log(o),s.error({message:"error"})}}function T(t){k()}e.loadMoreBtn.addEventListener("click",E);e.categoryList.addEventListener("click",q);e.productList.addEventListener("click",A);e.closeModalBtn.addEventListener("click",T);w();f();
//# sourceMappingURL=index.js.map
