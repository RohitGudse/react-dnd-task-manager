import { useDroppable } from "@dnd-kit/core";
import TaskCard from "./TaskCard";
import { motion } from "framer-motion";

export default function Column({ id, title, tasks, openEdit }) {
  const { setNodeRef, isOver } = useDroppable({ id });

  return (
    <motion.div
      ref={setNodeRef}
      className="column"
      animate={{ scale: isOver ? 1.05 : 1 }}
    >
      <h2>{title}</h2>

      {tasks.map(task => (
        <TaskCard key={task.id} task={task} openEdit={openEdit} />
      ))}
    </motion.div>
  );
}
