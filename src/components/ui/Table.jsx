import React from 'react';
import { cn } from '../../utils/cn';

const Table = ({ headers, children, className }) => {
  return (
    <div className={cn("w-full overflow-x-auto rounded-lg shadow-custom bg-white", className)}>
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-gray-100 border-b border-gray-200">
            {headers.map((header, index) => (
              <th key={`header-${index}-${header.replace(/\s+/g, '').toLowerCase()}`} className="p-4 font-semibold text-gray-600 text-sm whitespace-nowrap">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {children}
        </tbody>
      </table>
    </div>
  );
};

export const TableRow = ({ children, className, ...props }) => (
  <tr className={cn("hover:bg-gray-50 transition-colors", className)} {...props}>
    {children}
  </tr>
);

export const TableCell = ({ children, className, ...props }) => (
  <td className={cn("p-4 text-sm text-gray-700 whitespace-nowrap", className)} {...props}>
    {children}
  </td>
);

export default Table;
