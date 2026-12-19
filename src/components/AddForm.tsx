import { useState, type SubmitEvent } from "react";

interface AddFormProps {
  onAdd: (name: string) => boolean;
}

export function AddForm({ onAdd }: AddFormProps) {
  const [name, setName] = useState("");

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (onAdd(name)) {
      setName("");
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="ชื่ออุปกรณ์"
      />
      <button type="submit">เพิ่ม</button>
    </form>
  );
}