import { useState } from "react";
import { DndContext } from "@dnd-kit/core";
import Header from "./components/Header";
import Board from "./components/Board";
import TaskModal from "./components/TaskModal";
import { createTask, moveTask } from "./utils/taskHelpers";

export default function App() {
  const [tasks, setTasks] = useState({
    todo: [],
    progress: [],
    done: []
  });

  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);

  const openModal = () => {
    setEditing(null);
    setShowModal(true);
  };

  const openEdit = task => {
    setEditing(task);
    setShowModal(true);
  };

  const saveTask = title => {
    if (editing) {
      setTasks(prev => {
        const updated = { ...prev };
        Object.keys(updated).forEach(col => {
          updated[col] = updated[col].map(t =>
            t.id === editing.id ? { ...t, title } : t
          );
        });
        return updated;
      });
    } else {
      setTasks(prev => ({
        ...prev,
        todo: [...prev.todo, createTask(title)]
      }));
    }
    setShowModal(false);
  };

  const handleDragEnd = e => {
    const { active, over } = e;
    if (!over) return;

    let from;
    for (let col in tasks) {
      if (tasks[col].find(t => t.id === active.id)) from = col;
    }

    const to = over.id;
    if (!from || from === to) return;

    setTasks(prev => moveTask(prev, from, to, active.id));
  };

  return (
    <DndContext onDragEnd={handleDragEnd}>
      <Header openModal={openModal} />

      <Board tasks={tasks} setTasks={setTasks} openEdit={openEdit} />

      {showModal && (
        <TaskModal
          close={() => setShowModal(false)}
          save={saveTask}
          editing={editing}
        />
      )}
    </DndContext>
  );
}
