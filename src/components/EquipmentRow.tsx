import type { Equipment } from "../types";
import "./EquipmentRow.css";

interface RowProps {
  item: Equipment;
  onBorrow: (id: number) => void;
  onReturn: (id: number) => void;
  onRemove: (id: number) => void;
}

export function EquipmentRow({
  item,
  onBorrow,
  onReturn,
  onRemove,
}: RowProps) {
  const free = item.status === "available";

  return (
    <li className={free ? "row free" : "row busy"}>
      <span>
        {item.name} • {free ? "ว่าง" : `${item.borrowedBy}ยืม`}
      </span>

      {free ? (
        <button onClick={() => onBorrow(item.id)}>ยืม</button>
      ) : (
        <button onClick={() => onReturn(item.id)}>คืน</button>
      )}

      <button onClick={() => onRemove(item.id)}>ลบ</button>
    </li>
  );
}