import './index.css'

const TodoItem = props => {
  const {
    todoDetails,
    deleteTodo,
    toggleComplete,
    toggleEdit,
    updateTodoTitle,
  } = props
  const {id, title, isCompleted, isEditing} = todoDetails

  const onDelete = () => {
    deleteTodo(id)
  }

  const onToggleComplete = () => {
    toggleComplete(id)
  }

  const onToggleEdit = () => {
    toggleEdit(id)
  }

  const onChangeTitle = event => {
    updateTodoTitle(id, event.target.value)
  }

  return (
    <li className="todo-item">
      <input
        type="checkbox"
        className="todo-checkbox"
        checked={isCompleted}
        onChange={onToggleComplete}
      />

      {isEditing ? (
        <input
          type="text"
          className="todo-edit-input"
          value={title}
          onChange={onChangeTitle}
        />
      ) : (
        <p className={`todo-title ${isCompleted ? 'completed' : ''}`}>
          {title}
        </p>
      )}

      <button
        type="button"
        className="edit-button"
        onClick={onToggleEdit}
      >
        {isEditing ? 'Save' : 'Edit'}
      </button>

      <button
        type="button"
        className="delete-button"
        onClick={onDelete}
      >
        Delete
      </button>
    </li>
  )
}

export default TodoItem