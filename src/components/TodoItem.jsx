import { useState } from "react";

function TodoItem({ todo, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(todo.text);

  const save = () => {
    if (!text.trim()) return;
    onUpdate(todo.id, text);
    setIsEditing(false);
  };

  return (
    <div style={styles.item}>
      {isEditing ? (
        <input
          style={styles.editInput}
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      ) : (
        <span>{todo.text}</span>
      )}

      <div>
        {isEditing ? (
          <button style={styles.icon} onClick={save}>💾</button>
        ) : (
          <button style={styles.icon} onClick={() => setIsEditing(true)}>✏️</button>
        )}
        <button style={styles.icon} onClick={() => onDelete(todo.id)}>❌</button>
      </div>
    </div>
  );
}

const styles = {
  item: {
    background: "#f7f7f7",
    padding: "10px",
    borderRadius: "8px",
    marginBottom: "10px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },
  editInput: {
    flex: 1,
    marginRight: "10px"
  },
  icon: {
    border: "none",
    background: "transparent",
    cursor: "pointer",
    fontSize: "16px",
    marginLeft: "5px"
  }
};

export default TodoItem;
