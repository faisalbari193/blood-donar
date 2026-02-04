import React from 'react';
import { UserStatus, DonationStatus } from '../types';

export const Button: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'danger' | 'outline' }> = ({ className, variant = 'primary', ...props }) => {
  const baseStyle = "px-4 py-2 rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2";
  const variants = {
    primary: "bg-red-600 text-white hover:bg-red-700 focus:ring-red-500",
    secondary: "bg-gray-800 text-white hover:bg-gray-900 focus:ring-gray-500",
    danger: "bg-red-100 text-red-700 hover:bg-red-200 focus:ring-red-500",
    outline: "border border-gray-300 text-gray-700 hover:bg-gray-50 focus:ring-red-500"
  };

  return (
    <button className={`${baseStyle} ${variants[variant]} ${className || ''}`} {...props} />
  );
};

export const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement> & { label?: string, error?: string }> = ({ label, error, className, ...props }) => (
  <div className="mb-4">
    {label && <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>}
    <input className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-red-500 focus:border-red-500 ${error ? 'border-red-500' : 'border-gray-300'} ${className || ''}`} {...props} />
    {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
  </div>
);

export const Select: React.FC<React.SelectHTMLAttributes<HTMLSelectElement> & { label?: string, options: string[] | { label: string, value: string }[] }> = ({ label, options, className, ...props }) => (
  <div className="mb-4">
    {label && <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>}
    <select className={`w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-red-500 focus:border-red-500 ${className || ''}`} {...props}>
      <option value="">Select...</option>
      {options.map((opt, idx) => {
        const value = typeof opt === 'string' ? opt : opt.value;
        const text = typeof opt === 'string' ? opt : opt.label;
        return <option key={idx} value={value}>{text}</option>;
      })}
    </select>
  </div>
);

export const StatusBadge: React.FC<{ status: string; className?: string }> = ({ status, className }) => {
  let colorClass = "bg-gray-100 text-gray-800";
  
  if (status === DonationStatus.PENDING || status === 'draft') colorClass = "bg-yellow-100 text-yellow-800";
  else if (status === DonationStatus.INPROGRESS) colorClass = "bg-blue-100 text-blue-800";
  else if (status === DonationStatus.DONE || status === UserStatus.ACTIVE || status === 'published') colorClass = "bg-green-100 text-green-800";
  else if (status === DonationStatus.CANCELED || status === UserStatus.BLOCKED) colorClass = "bg-red-100 text-red-800";

  return (
    <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${colorClass} ${className || ''}`}>
      {status.toUpperCase()}
    </span>
  );
};

export const Spinner = () => (
  <div className="flex justify-center items-center">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-600"></div>
  </div>
);
