import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { Role, User } from '../types';

const initialUser: Omit<User, 'id'> = {
  name: '',
  role: 'STUDENT',
  email: '',
};

export const UsersManagement: React.FC = () => {
  const [users, setUsers] = useState<User[]>([
    { id: 'u1', name: 'Admin User', role: 'ADMIN', email: 'admin@dbu.edu' },
    { id: 'u2', name: 'Cashier User', role: 'CASHIER', email: 'cashier@dbu.edu' },
    { id: 'u3', name: 'Kitchen User', role: 'KITCHEN', email: 'kitchen@dbu.edu' },
  ]);
  const [form, setForm] = useState(initialUser);

  const addUser = () => {
    if (!form.name || !form.email) return;
    setUsers(prev => [...prev, { id: `u${Date.now()}`, ...form }]);
    setForm(initialUser);
  };

  const deleteUser = (id: string) => setUsers(prev => prev.filter(u => u.id !== id));

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-3">Staff Management</h1>
      <p className="text-gray-500 mb-6">Create and manage system users (ready-only sample).</p>

      <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
          <h2 className="text-lg font-bold mb-3">Add Staff Member</h2>
          <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Name" className="w-full p-2 border rounded-lg mb-2" />
          <input value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="Email" className="w-full p-2 border rounded-lg mb-2" />
          <select value={form.role} onChange={e => setForm({ ...form, role: e.target.value as Role })} className="w-full p-2 border rounded-lg mb-2">
            <option value="ADMIN">Admin</option>
            <option value="CASHIER">Cashier</option>
            <option value="KITCHEN">Kitchen</option>
            <option value="STUDENT">Student</option>
          </select>
          <button onClick={addUser} className="w-full py-2 rounded-lg bg-blue-600 text-white font-semibold">Add User</button>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm overflow-auto max-h-[350px]">
          <h2 className="text-lg font-bold mb-3">User List</h2>
          {users.map(user => (
            <div key={user.id} className="flex justify-between items-center p-2 border-b border-gray-100">
              <div>
                <p className="text-sm font-medium">{user.name}</p>
                <p className="text-xs text-gray-500">{user.email} • {user.role}</p>
              </div>
              <button onClick={() => deleteUser(user.id)} className="text-xs text-red-600 hover:underline">Remove</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};