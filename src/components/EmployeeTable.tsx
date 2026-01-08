import React from 'react';
import type { Employee } from '../types';
import { Edit2, Trash2, ToggleLeft, ToggleRight, User as UserIcon } from 'lucide-react';

interface EmployeeTableProps {
  employees: Employee[];
  onEdit: (employee: Employee) => void;
  onDelete: (employee: Employee) => void;
  onToggleStatus: (employee: Employee) => void;
}

export const EmployeeTable: React.FC<EmployeeTableProps> = ({ 
  employees, 
  onEdit, 
  onDelete, 
  onToggleStatus 
}) => {
  
  if (employees.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <UserIcon className="text-gray-400" size={32} />
        </div>
        <h3 className="text-lg font-medium text-gray-900">No employees found</h3>
        <p className="text-gray-500 mt-1">Try adjusting your search or filters, or add a new employee.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">ID</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Employee</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Gender</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">DOB</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">State</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right no-print">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {employees.map((employee) => (
              <tr key={employee.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 text-sm text-gray-500 font-mono">
                  #{employee.id.split('_')[1] || employee.id.slice(0,6)}
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center">
                    <div className="h-10 w-10 flex-shrink-0">
                      {employee.profileImage ? (
                        <img className="h-10 w-10 rounded-full object-cover border border-gray-200" src={employee.profileImage} alt="" />
                      ) : (
                        <div className="h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500">
                           <span className="text-xs font-bold">{employee.fullName.charAt(0)}</span>
                        </div>
                      )}
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">{employee.fullName}</div>
                      <div className="text-xs text-gray-500">{employee.email}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-700">{employee.gender}</td>
                <td className="px-6 py-4 text-sm text-gray-700">{new Date(employee.dob).toLocaleDateString()}</td>
                <td className="px-6 py-4 text-sm text-gray-700">{employee.state}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span 
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                      employee.status === 'Active' 
                        ? 'bg-green-50 text-green-700 border-green-200' 
                        : 'bg-red-50 text-red-700 border-red-200'
                    }`}
                  >
                    {employee.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium no-print">
                  <div className="flex items-center justify-end space-x-2">
                    <button 
                      onClick={() => onToggleStatus(employee)}
                      className="text-gray-400 hover:text-indigo-600 transition-colors p-1"
                      title="Toggle Status"
                    >
                      {employee.status === 'Active' ? <ToggleRight size={20} className="text-green-600" /> : <ToggleLeft size={20} />}
                    </button>
                    <button 
                      onClick={() => onEdit(employee)}
                      className="text-gray-400 hover:text-blue-600 transition-colors p-1"
                      title="Edit"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button 
                      onClick={() => onDelete(employee)}
                      className="text-gray-400 hover:text-red-600 transition-colors p-1"
                      title="Delete"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
