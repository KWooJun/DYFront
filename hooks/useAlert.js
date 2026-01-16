import { useCallback } from 'react';
import Swal from 'sweetalert2';

export const useAlert = () => {
  const showSuccess = useCallback((message) => {
    return Swal.fire({
      title: '성공!',
      text: message,
      icon: 'success',
      timer: 3000,
      toast: true,
      showConfirmButton: false,
      position: 'top-end',
      timerProgressBar: true,
      confirmButtonColor: '#10b981',
      customClass: {
        popup: 'custom-toast-popup',
        title: 'custom-toast-title',
        content: 'custom-toast-content',
        icon: 'custom-toast-icon',
      },
      didOpen: (toast) => {
        toast.style.top = '0px';
        toast.addEventListener('mouseenter', Swal.stopTimer);
        toast.addEventListener('mouseleave', Swal.resumeTimer);
      },
    });
  }, []);

  const showError = useCallback((message) => {
    return Swal.fire({
      title: '오류!',
      html: message,
      icon: 'error',
      toast: true,
      showConfirmButton: false,
      position: 'top-end',
      timer: 3000,
      timerProgressBar: true,
      customClass: {
        popup: 'custom-toast-popup',
        title: 'custom-toast-title',
        content: 'custom-toast-content',
        icon: 'custom-toast-icon',
      },
      didOpen: (toast) => {
        toast.style.top = '0px';
        toast.addEventListener('mouseenter', Swal.stopTimer);
        toast.addEventListener('mouseleave', Swal.resumeTimer);
      },
    });
  }, []);

  const showWarning = useCallback((message) => {
    return Swal.fire({
      title: '입력값 확인',
      toast: true,
      html: message,
      icon: 'warning',
      confirmButtonText: '확인',
      confirmButtonColor: '#f59e0b',
      timer: 3000,
      showConfirmButton: false,
      position: 'top-end',
      timerProgressBar: true,
      customClass: {
        popup: 'custom-toast-popup',
        title: 'custom-toast-title',
        content: 'custom-toast-content',
        icon: 'custom-toast-icon',
      },
      didOpen: (toast) => {
        toast.style.top = '0px';
        toast.addEventListener('mouseenter', Swal.stopTimer);
        toast.addEventListener('mouseleave', Swal.resumeTimer);
      },
    });
  }, []);

  const showInfo = useCallback((message) => {
    return Swal.fire({
      icon: 'info',
      title: '정보',
      text: message,
      confirmButtonText: '확인',
    });
  }, []);

  const showConfirm = useCallback((message) => {
    return Swal.fire({
      icon: 'question',
      text: message,
      showCancelButton: true,
      confirmButtonText: '확인',
      cancelButtonText: '취소',
      // toast: true,
      // position: 'top',
      customClass: {
        popup: 'custom-modal-popup',
        title: 'custom-modal-title',
        content: 'custom-modal-content',
        actions: 'custom-modal-actions',
        confirmButton: 'custom-modal-button',
        cancelButton: 'custom-modal-button',
        // didOpen: (modal) => {
        //   modal.style.top = '0px';
        // },
      },
    });
  }, []);

  return {
    showSuccess,
    showError,
    showWarning,
    showInfo,
    showConfirm,
  };
};

// import { useCallback } from 'react';
// import Swal from 'sweetalert2';

// // 알림 큐와 실행 상태 관리
// let alertQueue = [];
// let isProcessing = false;

// // 큐 처리 함수
// const processQueue = async () => {
//   if (isProcessing || alertQueue.length === 0) {
//     return;
//   }

//   isProcessing = true;

//   while (alertQueue.length > 0) {
//     const alertConfig = alertQueue.shift();

//     try {
//       await Swal.fire(alertConfig);
//     } catch (error) {
//       console.error('Alert error:', error);
//     }

//     // 다음 알림을 보여주기 전에 잠깐 대기 (선택사항)
//     if (alertQueue.length > 0) {
//       await new Promise(resolve => setTimeout(resolve, 100));
//     }
//   }

//   isProcessing = false;
// };

// // 큐에 알림 추가하는 함수
// const addToQueue = (alertConfig) => {
//   alertQueue.push(alertConfig);
//   processQueue();
// };

// export const useAlert = () => {
//   const showSuccess = useCallback((message) => {
//     const alertConfig = {
//       title: '성공!',
//       text: message,
//       icon: 'success',
//       timer: 3000,
//       toast: true,
//       showConfirmButton: false,
//       position: 'top-end',
//       timerProgressBar: true,
//       confirmButtonColor: '#10b981',
//       customClass: {
//         popup: 'custom-toast-popup',
//         title: 'custom-toast-title',
//         content: 'custom-toast-content',
//         icon: 'custom-toast-icon',
//       },
//       didOpen: (toast) => {
//         toast.style.top = '0px';
//         toast.addEventListener('mouseenter', Swal.stopTimer);
//         toast.addEventListener('mouseleave', Swal.resumeTimer);
//       },
//     };

//     addToQueue(alertConfig);
//   }, []);

//   const showError = useCallback((message) => {
//     const alertConfig = {
//       title: '오류!',
//       html: message,
//       icon: 'error',
//       toast: true,
//       showConfirmButton: false,
//       position: 'top-end',
//       timer: 3000,
//       timerProgressBar: true,
//       customClass: {
//         popup: 'custom-toast-popup',
//         title: 'custom-toast-title',
//         content: 'custom-toast-content',
//         icon: 'custom-toast-icon',
//       },
//       didOpen: (toast) => {
//         toast.style.top = '0px';
//         toast.addEventListener('mouseenter', Swal.stopTimer);
//         toast.addEventListener('mouseleave', Swal.resumeTimer);
//       },
//     };

//     addToQueue(alertConfig);
//   }, []);

//   const showWarning = useCallback((message) => {
//     const alertConfig = {
//       title: '입력값 확인',
//       toast: true,
//       html: message,
//       icon: 'warning',
//       confirmButtonText: '확인',
//       confirmButtonColor: '#f59e0b',
//       timer: 3000,
//       showConfirmButton: false,
//       position: 'top-end',
//       timerProgressBar: true,
//       customClass: {
//         popup: 'custom-toast-popup',
//         title: 'custom-toast-title',
//         content: 'custom-toast-content',
//         icon: 'custom-toast-icon',
//       },
//       didOpen: (toast) => {
//         toast.style.top = '0px';
//         toast.addEventListener('mouseenter', Swal.stopTimer);
//         toast.addEventListener('mouseleave', Swal.resumeTimer);
//       },
//     };

//     addToQueue(alertConfig);
//   }, []);

//   const showInfo = useCallback((message) => {
//     return Swal.fire({
//       icon: 'info',
//       title: '정보',
//       text: message,
//       confirmButtonText: '확인',
//     });
//   }, []);

//   const showConfirm = useCallback((message) => {
//     return Swal.fire({
//       icon: 'question',
//       text: message,
//       showCancelButton: true,
//       confirmButtonText: '확인',
//       cancelButtonText: '취소',
//       customClass: {
//         popup: 'custom-modal-popup',
//         title: 'custom-modal-title',
//         content: 'custom-modal-content',
//         actions: 'custom-modal-actions',
//         confirmButton: 'custom-modal-button',
//         cancelButton: 'custom-modal-button',
//       },
//     });
//   }, []);

//   // 큐 상태 확인 함수들 (디버깅용)
//   const getQueueLength = useCallback(() => {
//     return alertQueue.length;
//   }, []);

//   const clearQueue = useCallback(() => {
//     alertQueue = [];
//     isProcessing = false;
//   }, []);

//   return {
//     showSuccess,
//     showError,
//     showWarning,
//     showInfo,
//     showConfirm,
//     getQueueLength,
//     clearQueue,
//   };
// };
