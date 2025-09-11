import {renderOrderSummary} from './checkout/orderSummary.js';
import { renderPaymentSummary } from './checkout/paymentSummary.js';
import '../data/cart-class.js';
import { loadProducts,loadProductsFetch} from '../data/products.js';
// import '../data/backend-practice.js';
import { loadCart } from '../data/cart.js';

// new Promise((resolve) => {
//    loadProducts(() =>{
//     resolve();
//    });
// }).then(() =>{
//  renderOrderSummary();
//  renderPaymentSummary();
// });


// loadProducts(() => {
//    loadCart(() =>{
//       renderOrderSummary();
//       renderPaymentSummary();
//    });

//0 });

async function loadPage(){
   

    await loadProductsFetch();
    const val=await new Promise((resolve) =>{
      loadCart(() =>{
         resolve('val3');
      });
   });
    renderOrderSummary();
   renderPaymentSummary();
   return 'val2';
}
 loadPage();
// Promise.all([
//    loadProductsFetch(),

//    new Promise((resolve) =>{
//       loadCart(() =>{
//          resolve();
//       });
//    })

//  ]).then((values) =>{
//    console.log(values);
//     renderOrderSummary();
//    renderPaymentSummary();

//  });
// new Promise((resolve) =>{
//    loadProducts(() =>{
//       resolve('val1');
//    });

// }).then((val) =>{
//    console.log(val);
//    return new Promise((resolve) =>{
//       loadCart(() =>{
//          resolve();
//       });
//    })
   
// }).then(() =>{
//    renderOrderSummary();
//    renderPaymentSummary();
// })