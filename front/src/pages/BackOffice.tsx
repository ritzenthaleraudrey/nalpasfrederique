/* eslint-disable */
import React, { useState } from 'react';
import { useQuery, useMutation } from '@apollo/client/react';

interface Props {
  entity: string; // ex. "video"
  fields: { key: string; label: string; hasUrl?: boolean }[];
  queries: {
    getAll: any;
    create: any;
    update: any;
    delete: any;
  };
}

export const AdminCrud: React.FC<Props> = ({ entity, fields, queries }) => {
  const { data, loading, refetch } = useQuery(queries.getAll);
  const [createItem] = useMutation(queries.create);
  const [updateItem] = useMutation(queries.update);
  const [deleteItem] = useMutation(queries.delete);

  const [form, setForm] = useState<any>({});
  const [editingId, setEditingId] = useState<string | null>(null);

  const items = data ? data[`${entity}s`] : [];

  if (loading) return <p>Chargement…</p>;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId)
      await updateItem({ variables: { id: editingId, input: form } });
    else await createItem({ variables: { input: form } });
    setForm({});
    setEditingId(null);
    refetch();
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow flex flex-wrap gap-3"
      >
        {fields.map((f) => (
          <input
            key={f.key}
            placeholder={f.label}
            value={form[f.key] || ''}
            onChange={(e) =>
              setForm({ ...form, [f.key]: e.target.value })
            }
            className="border p-2 rounded flex-grow"
          />
        ))}
        <button
          type="submit"
          className="bg-primary text-white px-4 py-2 rounded hover:bg-purple-700"
        >
          {editingId ? '✔️ Modifier' : '➕ Ajouter'}
        </button>
        {editingId && (
          <button
            type="button"
            onClick={() => {
              setEditingId(null);
              setForm({});
            }}
            className="bg-gray-300 text-gray-800 px-3 py-2 rounded"
          >
            Annuler
          </button>
        )}
      </form>

      <table className="w-full bg-white rounded-xl shadow overflow-hidden">
        <thead>
          <tr className="bg-gradient-to-r from-purple-100 to-pink-100 border-b font-semibold text-gray-700">
            {fields.map((f) => (
              <th key={f.key} className="py-3 px-3 text-left">
                {f.label}
              </th>
            ))}
            <th className="py-3 px-3 text-center">Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item: any) => (
            <tr
              key={item.id}
              className="border-b last:border-0 hover:bg-gray-50 transition"
            >
              {fields.map((f) => (
                <td key={f.key} className="py-2 px-3">
                  {f.hasUrl ? (
                    <a
                      href={item[f.key]}
                      className="text-blue-500 underline"
                      target="_blank"
                    >
                      {item[f.key]}
                    </a>
                  ) : (
                    item[f.key]
                  )}
                </td>
              ))}
              <td className="py-2 px-3 text-center flex gap-3 justify-center">
                <button
                  onClick={() => {
                    setForm(item);
                    setEditingId(item.id);
                  }}
                  className="text-blue-500 hover:text-blue-700"
                >
                  ✏️
                </button>
                <button
                  onClick={async () => {
                    await deleteItem({ variables: { id: item.id } });
                    refetch();
                  }}
                  className="text-red-500 hover:text-red-700"
                >
                  🗑️
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
