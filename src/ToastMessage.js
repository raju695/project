// // ToastMessage.js
// import React from 'react';
// import { ToastContainer,toast } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';

// const ToastMessage = () => {
//   return (
//     <ToastContainer 
//       position="top-right"
//       autoClose={3000} // Closes after 3 seconds
//       hideProgressBar={false}
//       closeOnClick
//       draggable
//       pauseOnHover
//       theme="colored"
//     />
//   );
// };

// // Utility functions for triggering toasts
// export const showSuccessToast = (message) => {
//   console.log(message,"sdgfsghdvfbsidkjf")
//   toast.success(message, {
//     position: "top-right",
//     autoClose: 3000,
//     hideProgressBar: false,
//     closeOnClick: true,
//     pauseOnHover: true,
//     draggable: true,
//     progress: undefined,
//     theme: "colored",
//   });
// };

// export const showErrorToast = (message) => {

//   console.log(message,"messageessssssss")
//   toast.error(message, {
//     position: "top-right",
//     autoClose: 3000,
//     hideProgressBar: false,
//     closeOnClick: true,
//     pauseOnHover: true,
//     draggable: true,
//     progress: undefined,
//     theme: "colored",
//   });
// };

// export default ToastMessage;



import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export const showSuccessToast = (message) => {
  toast.success(message);
};

export const showErrorToast = (message) => {
  toast.error(message);
};

// ToastMessage Component
const ToastMessage = () => (
  <ToastContainer
    position="top-right"
    autoClose={3000}
    hideProgressBar={false}
    newestOnTop={false}
    closeOnClick
    rtl={false}
    pauseOnFocusLoss
    draggable
    pauseOnHover
  />
);

export default ToastMessage;
