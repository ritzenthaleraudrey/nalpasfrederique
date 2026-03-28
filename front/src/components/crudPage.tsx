/* eslint-disable */

import { useEffect, useState } from "react";
import {
  getItems,
  createItem,
  updateItem,
  deleteItem,
} from "../services/contentService";

interface Props {
  type: string;
}

export default function CrudPage({ type }: Props) {
  const [items, setItems] = useState<any[]>([]);
  const [form, setForm] = useState<any>({});
  const [editingId, setEditingId] = useState<string | null>(null);

  const load = () => {
    getItems(type).then((res: any) => setItems(res.items));
  };

  useEffect(() => {
    load();
  }, [type]);

  const handleSubmit = async () => {
    if (editingId) {
      await updateItem(editingId, form);
    } else {
      await createItem(type, form);
    }

    setForm({});
    setEditingId(null);
    load();
  };

  const handleEdit = (item: any) => {
    setForm(item);
    setEditingId(item.id);
  };

  const handleDelete = async (id: string) => {
    await deleteItem(id);
    load();
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-6 capitalize">{type}</h2>

      {/* FORM */}
      <div className="bg-white p-4 rounded shadow mb-6">
        <input
          placeholder="Titre"
          value={form.title || ""}
          onChange={(e) =>
            setForm({ ...form, title: e.target.value })
          }
          className="border p-2 mr-2"
        />

        <input
          placeholder="Description"
          value={form.description || ""}
          onChange={(e) =>
            setForm({ ...form, description: e.target.value })
          }
          className="border p-2 mr-2"
        />

        <button
          onClick={handleSubmit}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          {editingId ? "Modifier" : "Créer"}
        </button>
      </div>

      {/* LIST */}
      <div className="bg-white rounded shadow">
        {items.map((item) => (
          <div
            key={item.id}
            className="p-4 border-b flex justify-between"
          >
            <div>
              <p className="font-semibold">{item.title}</p>
              <p className="text-sm text-gray-500">
                {item.description}
              </p>
            </div>

            <div className="flex gap-2">
              <button onClick={() => handleEdit(item)}>✏️</button>
              <button onClick={() => handleDelete(item.id)}>
                🗑
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}