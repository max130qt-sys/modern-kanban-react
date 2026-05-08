import Swal from 'sweetalert2';

export const alerts = {

  success: (message) => {

    Swal.fire({
      icon: 'success',
      title: 'Éxito',
      text: message,
      background: '#0f172a',
      color: '#ffffff',
      confirmButtonColor: '#5b5cff'
    });

  },

  error: (message) => {

    Swal.fire({
      icon: 'error',
      title: 'Error',
      text: message,
      background: '#0f172a',
      color: '#ffffff',
      confirmButtonColor: '#ef4444'
    });

  },

  warning: (message) => {

    Swal.fire({
      icon: 'warning',
      title: 'Advertencia',
      text: message,
      background: '#0f172a',
      color: '#ffffff',
      confirmButtonColor: '#f59e0b'
    });

  },

  info: (message) => {

    Swal.fire({
      icon: 'info',
      title: 'Información',
      text: message,
      background: '#0f172a',
      color: '#ffffff',
      confirmButtonColor: '#06b6d4'
    });

  },

  confirm: async (message) => {

    return await Swal.fire({
      title: '¿Estás seguro?',
      text: message,
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#5b5cff',
      cancelButtonColor: '#ef4444',
      confirmButtonText: 'Sí',
      cancelButtonText: 'Cancelar',
      background: '#0f172a',
      color: '#ffffff'
    });

  }

};