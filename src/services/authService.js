import { taskService } from './taskService';

const USERS = [
  {
    email: 'admin@gmail.com',
    password: '123456',
    name: 'Administrador',
    role: 'admin',
    joined: '01/01/2026'
  },
  {
    email: 'manuel@gmail.com',
    password: '123456',
    name: 'Manuel',
    role: 'user',
    joined: '20/02/2026'
  },
  {
    email: 'juan@gmail.com',
    password: '123456',
    name: 'Juan',
    role: 'user',
    joined: '12/03/2026'
  }
];

const STORAGE_KEY_USERS = 'kanban-users';

const loadUsers = () => JSON.parse(localStorage.getItem(STORAGE_KEY_USERS)) ?? USERS;

let users = loadUsers();

const saveUsers = (data) => {
  users = data;
  localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(users));
};

export const authService = {

  login: (email, password) => {
    const currentUsers = loadUsers();
    const user = currentUsers.find(
      account =>
        account.email === email &&
        account.password === password
    );

    if (user) {
      return {
        success: true,
        user: {
          name: user.name,
          email: user.email,
          role: user.role,
          joined: user.joined
        }
      };
    }

    return {
      success: false,
      message: 'Correo o contraseña incorrectos'
    };
  },

  register: (name, email, password) => {
    const currentUsers = loadUsers();
    const existing = currentUsers.find(user => user.email === email);
    if (existing) {
      return {
        success: false,
        message: 'Este correo ya está registrado'
      };
    }

    const newUser = {
      name,
      email,
      password,
      role: 'user', // Todos los usuarios nuevos son 'user' por defecto
      joined: new Date().toLocaleDateString()
    };

    saveUsers([...currentUsers, newUser]);

    return {
      success: true,
      user: {
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        joined: newUser.joined
      }
    };
  },

  changeUserRole: (targetEmail, newRole, currentUser) => {
    const currentUsers = loadUsers();

    // Solo el admin puede cambiar roles
    if (currentUser.role !== 'admin') {
      return {
        success: false,
        message: 'Solo el administrador puede cambiar roles'
      };
    }

    // No se puede cambiar el rol del propio admin
    if (targetEmail === currentUser.email) {
      return {
        success: false,
        message: 'No puedes cambiar tu propio rol'
      };
    }

    const userIndex = currentUsers.findIndex(user => user.email === targetEmail);
    if (userIndex === -1) {
      return {
        success: false,
        message: 'Usuario no encontrado'
      };
    }

    const adminCount = currentUsers.filter(user => user.role === 'admin').length;
    if (newRole === 'user' && adminCount <= 1) {
      return {
        success: false,
        message: 'Debe quedar al menos un administrador activo en el sistema.'
      };
    }

    const updatedUsers = currentUsers.map(user => {
      if (newRole === 'admin' && user.role === 'admin' && user.email !== targetEmail) {
        return { ...user, role: 'user' };
      }
      return user;
    });

    updatedUsers[userIndex] = { ...updatedUsers[userIndex], role: newRole };
    saveUsers(updatedUsers);

    const targetUser = updatedUsers.find(u => u.email === targetEmail);
    const message = newRole === 'admin'
      ? `${targetUser.name} ahora es administrador. El administrador anterior bajó a usuario.`
      : `${targetUser.name} ya no es administrador y ahora es usuario.`;

    return {
      success: true,
      message
    };
  },

  updateUser: (targetEmail, updatedData, currentUser) => {
    const currentUsers = loadUsers();

    if (currentUser.role !== 'admin') {
      return {
        success: false,
        message: 'Solo el administrador puede editar usuarios.'
      };
    }

    const userIndex = currentUsers.findIndex(user => user.email === targetEmail);
    if (userIndex === -1) {
      return {
        success: false,
        message: 'Usuario no encontrado.'
      };
    }

    const existingEmailUser = currentUsers.find(user => user.email === updatedData.email && user.email !== targetEmail);
    if (existingEmailUser) {
      return {
        success: false,
        message: 'Ya existe un usuario con ese correo.'
      };
    }

    const targetUser = currentUsers[userIndex];
    const updatedUser = {
      ...targetUser,
      name: updatedData.name,
      email: updatedData.email,
      joined: updatedData.joined || targetUser.joined,
      password: updatedData.password || targetUser.password
    };

    const updatedUsers = [...currentUsers];
    updatedUsers[userIndex] = updatedUser;
    saveUsers(updatedUsers);

    if (targetEmail !== updatedData.email) {
      taskService.updateOwnerContact(targetEmail, updatedData.email, updatedData.name);
    } else if (targetUser.name !== updatedData.name) {
      taskService.updateOwnerName(updatedData.email, updatedData.name);
    }

    return {
      success: true,
      message: `Usuario ${updatedData.name} actualizado correctamente.`,
      user: {
        name: updatedData.name,
        email: updatedData.email,
        role: updatedUser.role,
        joined: updatedUser.joined
      }
    };
  },

  deleteUser: (targetEmail, currentUser) => {
    const currentUsers = loadUsers();

    if (currentUser.role !== 'admin') {
      return {
        success: false,
        message: 'Solo el administrador puede eliminar usuarios.'
      };
    }

    if (targetEmail === currentUser.email) {
      return {
        success: false,
        message: 'No puedes eliminar tu propia cuenta mientras estás conectado.'
      };
    }

    const targetUser = currentUsers.find(user => user.email === targetEmail);
    if (!targetUser) {
      return {
        success: false,
        message: 'Usuario no encontrado.'
      };
    }

    const adminCount = currentUsers.filter(user => user.role === 'admin').length;
    if (targetUser.role === 'admin' && adminCount <= 1) {
      return {
        success: false,
        message: 'Debe quedar al menos un administrador activo en el sistema.'
      };
    }

    const updatedUsers = currentUsers.filter(user => user.email !== targetEmail);
    saveUsers(updatedUsers);
    taskService.deleteTasksByUser(targetEmail);

    return {
      success: true,
      message: `Usuario ${targetUser.name} eliminado correctamente.`
    };
  },

  getUsers: () => {
    const currentUsers = loadUsers();
    return currentUsers.map(({ password, ...user }) => user);
  }

};