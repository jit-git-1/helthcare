import Swal from 'sweetalert2';
import 'sweetalert2/dist/sweetalert2.min.css';

/**
 * Toastr notification mixin for normal/transient status messages
 * Positioned at top-end (top-right corner) with timer progress bar
 */
const Toast = Swal.mixin({
  toast: true,
  position: 'top-end',
  showConfirmButton: false,
  timer: 3500,
  timerProgressBar: true,
  showCloseButton: true,
  didOpen: (toast) => {
    toast.onmouseenter = Swal.stopTimer;
    toast.onmouseleave = Swal.resumeTimer;
  },
  customClass: {
    popup: 'swal2-toastr-card',
    title: 'swal2-toastr-title',
    htmlContainer: 'swal2-toastr-body',
    closeButton: 'swal2-toastr-close',
    timerProgressBar: 'swal2-toastr-progress'
  }
});

export const toastr = {
  success: (message, title = '') => {
    return Toast.fire({
      icon: 'success',
      title: title || message,
      text: title ? message : undefined,
      iconColor: '#059669' // Emerald
    });
  },
  error: (message, title = '') => {
    return Toast.fire({
      icon: 'error',
      title: title || message,
      text: title ? message : undefined,
      iconColor: '#e11d48' // Rose/Red
    });
  },
  warning: (message, title = '') => {
    return Toast.fire({
      icon: 'warning',
      title: title || message,
      text: title ? message : undefined,
      iconColor: '#d97706' // Amber
    });
  },
  info: (message, title = '') => {
    return Toast.fire({
      icon: 'info',
      title: title || message,
      text: title ? message : undefined,
      iconColor: '#00959e' // Brand Teal
    });
  }
};

/**
 * SweetAlert (Swal) utility for confirmation modals, alert dialogs, and errors
 */
export const swal = {
  fire: (options) => Swal.fire(options),

  /**
   * Confirmation dialog replacement for window.confirm
   * @param {string} title
   * @param {string} text
   * @param {string} confirmText
   * @param {'warning' | 'question' | 'info' | 'error'} icon
   * @returns {Promise<boolean>}
   */
  confirm: async (
    title = 'Are you sure?',
    text = 'This action cannot be undone.',
    confirmText = 'Yes, Delete',
    icon = 'warning'
  ) => {
    const isDanger = confirmText.toLowerCase().includes('delete') || confirmText.toLowerCase().includes('remove');
    const result = await Swal.fire({
      title,
      text,
      icon,
      showCancelButton: true,
      confirmButtonText: confirmText,
      cancelButtonText: 'Cancel',
      confirmButtonColor: isDanger ? '#dc2626' : '#00959e',
      cancelButtonColor: '#64748b',
      reverseButtons: true,
      focusCancel: true,
      customClass: {
        popup: 'swal-custom-modal',
        title: 'swal-custom-title',
        htmlContainer: 'swal-custom-text',
        confirmButton: 'swal-custom-btn-confirm',
        cancelButton: 'swal-custom-btn-cancel'
      }
    });
    return result.isConfirmed;
  },

  success: (title, text = '') => {
    return Swal.fire({
      title,
      text,
      icon: 'success',
      confirmButtonText: 'OK',
      confirmButtonColor: '#00959e',
      customClass: {
        popup: 'swal-custom-modal',
        confirmButton: 'swal-custom-btn-confirm'
      }
    });
  },

  error: (title = 'Error', text = '') => {
    return Swal.fire({
      title,
      text,
      icon: 'error',
      confirmButtonText: 'Close',
      confirmButtonColor: '#00959e',
      customClass: {
        popup: 'swal-custom-modal',
        confirmButton: 'swal-custom-btn-confirm'
      }
    });
  },

  warning: (title, text = '') => {
    return Swal.fire({
      title,
      text,
      icon: 'warning',
      confirmButtonText: 'OK',
      confirmButtonColor: '#00959e',
      customClass: {
        popup: 'swal-custom-modal',
        confirmButton: 'swal-custom-btn-confirm'
      }
    });
  },

  info: (title, text = '') => {
    return Swal.fire({
      title,
      text,
      icon: 'info',
      confirmButtonText: 'Got It',
      confirmButtonColor: '#00959e',
      customClass: {
        popup: 'swal-custom-modal',
        confirmButton: 'swal-custom-btn-confirm'
      }
    });
  }
};

// Global bindings for convenience in non-modular callbacks if needed
if (typeof window !== 'undefined') {
  window.swal = swal;
  window.toastr = toastr;
  window.Swal = Swal;
}

export default swal;
