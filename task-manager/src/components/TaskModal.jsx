import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function TaskModal({ close, save, editing }) {
  const [title, setTitle] = useState("");

  useEffect(() => {
    if (editing) setTitle(editing.title);
  }, [editing]);

  const submit = () => {
    if (!title.trim()) return;
    save(title);
    setTitle("");
  };

  return (
    <div className="backdrop" onClick={close}>
      <motion.div
        className="modal"
        onClick={e => e.stopPropagation()}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
      >
        <h2>{editing ? "Edit Task" : "New Task"}</h2>

        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="Task title..."
        />

        <button onClick={submit}>Save</button>
      </motion.div>
    </div>
  );
}
