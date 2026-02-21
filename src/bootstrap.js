import { mount } from 'products/ProductsIndex';
import { mount as cartMount } from 'cart/CartIndex';

mount(document.querySelector('#dev-products'));
cartMount(document.querySelector('#dev-cart'));

console.log('Container!');