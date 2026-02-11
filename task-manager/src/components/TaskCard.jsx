import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { motion } from "framer-motion";

export default function TaskCard({ task, openEdit }) {
  const { attributes, listeners, setNodeRef, transform } =
    useDraggable({ id: task.id });

  const style = {
    transform: CSS.Translate.toString(transform)
  };

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className="task"
      whileHover={{ scale: 1.05 }}
      whileDrag={{ rotate: 3, scale: 1.1 }}
      onDoubleClick={() => openEdit(task)}
    >
      {task.title}
    </motion.div>
  );
}
