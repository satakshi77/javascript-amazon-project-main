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
    try{
      // throw 'error1';
   await loadProductsFetch();
   const val=await new Promise((resolve,reject) =>{
      // throw 'error2';
      loadCart(() =>{
        // reject('error3');
         resolve('val3');
      });
   });

    }catch(error){
       console.log('Unexpected error. Please try again later.');
    }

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