import { useState, useEffect } from 'react'
import styles from './ToDoList.module.css'
import { FaAngleDoubleDown, FaAngleDoubleUp, FaTrashAlt } from 'react-icons/fa'

const ToDoList = () => {
    const [tasks, setTasks] = useState([])
    const [selectMode, setSelectMode] = useState(false)
    const [newTask, setNewTask] = useState('')

    const anySelected = tasks.some(task => task.checked)

    useEffect(() => {
        if (tasks.length < 1 && selectMode) {
            setSelectMode(false);
        }
    }, [tasks, selectMode]);

    const addTask = () => {
        if (newTask.trim() !== '') {
            setTasks([...tasks, { text: newTask, checked: false }])
            setNewTask('')
        }
    }

    const deleteTask = (index) => {
        const updatedTasks = tasks.filter((_, i) => i !== index)
        setTasks(updatedTasks)
    }

    const moveTaskUp = (index) => {
        if (index > 0) {
            const updatedTasks = [...tasks];
            [updatedTasks[index - 1], updatedTasks[index]] = [updatedTasks[index], updatedTasks[index - 1]]
            setTasks(updatedTasks)
        }
    }

    const moveTaskDown = (index) => {
        if (index < tasks.length - 1) {
            const updatedTasks = [...tasks];
            [updatedTasks[index + 1], updatedTasks[index]] = [updatedTasks[index], updatedTasks[index + 1]]
            setTasks(updatedTasks)
        }
    }

    const handleInputChange = (event) => {
        setNewTask(event.target.value)
    }

    const sortTasks = () => {
        const sortedTasks = [...tasks].sort((a, b) => a.text.localeCompare(b.text))
        setTasks(sortedTasks)
    }

    const deleteSelectedTasks = (selectedTasks) => {
        selectedTasks = tasks
            .map((task, index) => task.checked ? index : null)
            .filter(index => index !== null);

        const updatedSelectedTasks = tasks.filter((_, index) => !selectedTasks.includes(index))
        setTasks(updatedSelectedTasks)
    }

    const toggleTaskChecked = (index) => {
        const checkedTasks = tasks.map((task, i) =>
            i === index ? { ...task, checked: !task.checked } : task
        );
        setTasks(checkedTasks);
    }

    const deleteAllTasks = () => {
        setTasks([])
    }

    return (
        <div className={styles.toDoList}>

            <h1>To-Do List</h1>

            <div>
                <input className={styles.inputField}
                    type="text"
                    placeholder="Enter new task..."
                    value={newTask}
                    onChange={handleInputChange} 
                />

                <button onClick={addTask}>
                    Add Task
                </button>

                {tasks.length > 1 && (
                    <button onClick={sortTasks}>
                        Sort Tasks
                    </button>
                )}

                {tasks.length > 1 && (
                    <button
                        onClick={() => setSelectMode((prev) => !prev)}>
                        {selectMode 
                        ? 'Cancel selection'
                        : 'Select Tasks'}
                    </button>
                )}

                {anySelected && (
                    <button
                        onClick={() => deleteSelectedTasks()}
                        className={styles.deleteButton}>
                        Delete Selected Tasks
                    </button>
                )}

                {tasks.length > 1 && (
                    <button
                        onClick={() => deleteAllTasks([0])}
                        className={styles.deleteButton}
                        disabled={tasks.length === 0}>
                        Delete All
                    </button>
                )}
            </div>

            <ol>
                {tasks.map((task, index) => 
                    <li key={index}>
                        {selectMode && (
                            <input
                                type="checkbox"
                                className={styles.taskCheckbox}
                                checked={task.checked}
                                onChange={() => toggleTaskChecked(index)}
                            />
                        )}
                        <span className={styles.text}>{task.text}</span>
                        <button 
                            className={styles.deleteButton}
                            onClick={deleteTask.bind(null, index)}>
                            <FaTrashAlt color='black'/>
                        </button>
                        <button 
                            className={styles.moveButton}
                            onClick={moveTaskUp.bind(null, index)}
                            disabled={index === 0}>
                            <FaAngleDoubleUp />
                        </button>
                        <button
                            className={styles.moveButton}
                            onClick={moveTaskDown.bind(null, index)}
                            disabled={index === tasks.length - 1}>
                            <FaAngleDoubleDown />
                        </button>
                    </li>
                )}
            </ol>

        </div>
    )
}

export default ToDoList