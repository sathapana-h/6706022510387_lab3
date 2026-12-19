import { useState } from "react";
import type { Equipment } from "./types";
import {
  addItem,
  borrowItem,
  listAvailable,
  removeItem,
  returnItem,
} from "./domain/borrowRules";
import { loadItems, saveItems } from "./data/store";
import { AddForm } from "./components/AddForm";
import { EquipmentList } from "./components/EquipmentList";
import { useDocumentTitle } from "./hooks/useDocumentTitle";

const USER_ID = "ก้อง";

export default function App() {
  const [items, setItems] = useState<Equipment[]>(loadItems);
  const [message, setMessage] = useState("");
  const [open, setOpen] = useState(true);

  const available = listAvailable(items).length;

  // CP4: เปลี่ยนชื่อแท็บของ browser ตามจำนวนที่ว่าง
  useDocumentTitle(`ว่าง ${available} ชิ้น`);

  function handleAdd(name: string): boolean {
    try {
      const next = addItem(items, name);
      setItems(next);
      saveItems(next);
      setMessage("");
      return true;
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "ผิดพลาด");
      return false;
    }
  }

  function handleBorrow(id: number) {
    try {
      const next = borrowItem(items, id, USER_ID);
      setItems(next);
      saveItems(next);
      setMessage("");
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "ผิดพลาด");
    }
  }

  function handleReturn(id: number) {
    try {
      const next = returnItem(items, id);
      setItems(next);
      saveItems(next);
      setMessage("");
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "ผิดพลาด");
    }
  }

  function handleRemove(id: number) {
    try {
      const next = removeItem(items, id);
      setItems(next);
      saveItems(next);
      setMessage("");
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "ผิดพลาด");
    }
  }

  return (
    <main>
      <h1>ระบบยืม-คืนอุปกรณ์</h1>

      <button onClick={() => setOpen((v) => !v)}>
        {open ? "ซ่อนฟอร์ม" : "เปิดฟอร์ม"}
      </button>

      {open && <AddForm onAdd={handleAdd} />}

      {message && <p role="alert">{message}</p>}

      <p>
        มีอุปกรณ์ {items.length} รายการ • ว่าง {available}
      </p>

      <EquipmentList
        items={items}
        onBorrow={handleBorrow}
        onReturn={handleReturn}
        onRemove={handleRemove}
      />
    </main>
  );
}