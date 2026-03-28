import React from "react";

interface Props {
  title: string;
  columns: string[];
  children: React.ReactNode;
}

export const AdminTable: React.FC<Props> = ({ title, columns, children }) => (
  <div className="bg-white shadow rounded-xl p-6">
    <h2 className="text-2xl font-bold mb-4 text-blue-600">{title}</h2>
    <table className="w-full border-collapse">
      <thead>
        <tr className="text-left border-b">
          {columns.map((col) => (
            <th key={col} className="py-2 px-3 font-semibold text-gray-700">
              {col}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>{children}</tbody>
    </table>
  </div>
);
