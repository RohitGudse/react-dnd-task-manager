import Column from "./Column";

export default function Board({ tasks, setTasks, openEdit }) {
  return (
    <div className="board">
      {Object.keys(tasks).map(col => (
        <Column
          key={col}
          id={col}
          title={col}
          tasks={tasks[col]}
          setTasks={setTasks}
          openEdit={openEdit}
        />
      ))}
    </div>
  );
}
