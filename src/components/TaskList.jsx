import PropTypes from 'prop-types';
import TaskItem from './TaskItem';
import '../css/TaskList.css';

export default function TaskList({ taskList, onChange, onDelete, onSave }) {
    return (
        <div>
            {taskList.map((task) => (
                <TaskItem
                    key={task.id}
                    task={task}
                    onChange={onChange}
                    onDelete={onDelete}
                    onSave={onSave}
                />
            ))}
        </div>
    );
}

TaskList.propTypes = {
    taskList: PropTypes.arrayOf(
        PropTypes.shape({
            id: PropTypes.string.isRequired,
            text: PropTypes.string.isRequired,
            isCompleted: PropTypes.bool.isRequired
        })
    ).isRequired,
    onChange: PropTypes.func.isRequired,
    onDelete: PropTypes.func.isRequired,
    onSave: PropTypes.func.isRequired
};
