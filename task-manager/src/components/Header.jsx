export default function Header({ openModal }) {
  return (
    <div className="header">
      <h1>Task Manager</h1>
      <button onClick={openModal}>+ Add Task</button>
    </div>
  );
}
