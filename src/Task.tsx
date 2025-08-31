import React, { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleLeft, faSquareCheck, faTrashCan, faCirclePlus, faRotate, faPenToSquare } from '@fortawesome/free-solid-svg-icons';

interface TaskOb {
  taskValue: string;
  taskTime: number;
  isCompleted: boolean;
  finshed?: string;
}

interface TaskProps {
  mode: boolean;
  sidebar: boolean;
  direction: 'rtl' | 'ltr';
  editTaskIndexFromSidebar: number | null;
  t: (key: string) => string;
}

const Task: React.FC<TaskProps> = (props) => {
  const [formTaskeData, setformTaskeData] = useState<{ taskValue: string }>({ taskValue: '' });
  const [editTaskIndex, setEditTaskIndex] = useState<number | null>(null);
  const [taskArray, setTaskArray] = useState<TaskOb[]>(() => {
    const task = localStorage.getItem('task');
    return task ? JSON.parse(task) : [];
  });
  const [allCompletedTasks, setAllCompletedTasks] = useState<number>(0);
  const [alertConfirmDeleteTask, setAlertConfirmDeleteTask] = useState<boolean>(false);
  const [confirmDeleteAllTasks, setConfirmDeleteAllTasks] = useState<boolean>(false);
  const [rotated, setRotated] = useState<boolean>(false);
  const [allObjectsState, setAllObjectsState] = useState<boolean>(() => {
    const restoredState = localStorage.getItem('allCompleted');
    return restoredState === 'true';
  });
  const [opacity, setOpacity] = useState<number>(0);

  // Handle task change
  const handleTaskChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setformTaskeData({ ...formTaskeData, taskValue: event.target.value });
  };

  // Handle task submission
  const handleTaskSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    const newTask: TaskOb = { ...formTaskeData, taskTime: Date.now(), isCompleted: false };

    if (editTaskIndex !== null) {
      const updatedTasks = taskArray.map((task, index) =>
        index === editTaskIndex ? newTask : task
      );

      localStorage.setItem('task', JSON.stringify(updatedTasks));
      setTaskArray(updatedTasks);

      setTimeout(() => {
        setEditTaskIndex(null);
      }, 2000);

      setformTaskeData({ taskValue: '' });
      window.location.reload();
    } else {
      const updatedTaskArray = [...taskArray, newTask];
      localStorage.setItem('task', JSON.stringify(updatedTaskArray));
      setTaskArray(updatedTaskArray);
      window.location.reload();
    }
  };

  // Handle delete task
  const handleDeleteTask = () => {
    setAlertConfirmDeleteTask(true);
  };

  // Go back
  const goBag = () => {
    setformTaskeData({ taskValue: '' });
    setEditTaskIndex(null);
  };

  // Rotate animation
  const rotate = () => {
    setRotated(prev => !prev);
    setTimeout(() => {
      setRotated(prev => !prev);
    }, 5000);
  };

  // Update all completed tasks count
  useEffect(() => {
    const completedTasksArray = taskArray.filter(item => item.isCompleted === true);
    setAllCompletedTasks(completedTasksArray.length);
  }, [taskArray]);

  // Set opacity for alert
  useEffect(() => {
    if (alertConfirmDeleteTask) {
      setTimeout(() => {
        setOpacity(1);
      }, 1000);
    }
  }, [alertConfirmDeleteTask]);

  // Display task to update when clicked from sidebar
  useEffect(() => {
    if (props.editTaskIndexFromSidebar !== null) {
      setEditTaskIndex(props.editTaskIndexFromSidebar);
      setformTaskeData({ ...formTaskeData, taskValue: taskArray[props.editTaskIndexFromSidebar].taskValue });
    }
  }, [props.editTaskIndexFromSidebar]);

  // Handle task date
  const taskDateStart = (timestamp: number): string => {
    const date = new Date(timestamp);
    const years = date.getFullYear();
    const months = date.getMonth() + 1;
    const days = date.getDate();
    const hours = date.getHours();
    const hoursOn12 = hours % 12;
    const minutes = date.getMinutes();
    const seconds = date.getSeconds();
    const ampm = hours >= 12 ? 'PM' : 'AM';

    return ` ${years}-${months}-${days} ${hoursOn12}:${minutes}:${seconds} ${ampm}`;
  };

  const taskDateFinsh = (timestamp: number): string => {
    const date = new Date(timestamp);
    const years = date.getFullYear();
    const months = date.getMonth() + 1;
    const days = date.getDate();
    const hours = date.getHours();
    const hoursOn12 = hours % 12;
    const minutes = date.getMinutes();
    const seconds = date.getSeconds();
    const ampm = hours >= 12 ? 'PM' : 'AM';

    return `${years}-${months}-${days} ${hoursOn12}:${minutes}:${seconds} ${ampm}`;
  };

  const { t, mode, sidebar, direction } = props;

  return (
    <div
      className={`task ${!mode && "dark-mode"} col-12 col-sm-11 col-md-12 col-lg-4 position-relative ${
        !sidebar ? "col-lg-5" : "col-lg-5"
      } mt-5 mt-sm-5 mt-md-5 mt-lg-0 mb-5 rounded-3 p-3 pt-0`}
    >
      <form onSubmit={handleTaskSubmit} className="form p-4 pt-2 pb-3 rounded-3">
        <div className="mb-1">
          <div className="note-icons float-start">
            <FontAwesomeIcon
              icon={faCircleLeft}
              className="go-bag ms-3 fs-3 btn"
              onClick={goBag}
            />
            <button
              aria-label="submit"
              type="submit"
              className={`btn add-note fw-bold ${formTaskeData.taskValue === '' && "pe-none"}`}
            >
              <FontAwesomeIcon
                icon={editTaskIndex !== null ? faRotate : faCirclePlus}
                className={`fs-3 ${rotated && "rotated"}`}
                onClick={rotate}
              />
            </button>
            {editTaskIndex !== null && (
              <FontAwesomeIcon
                icon={faTrashCan}
                className="delete-note btn fs-3"
                onClick={handleDeleteTask}
              />
            )}
          </div>
          <label htmlFor="exampleInputEmail1" className="form-label note-label fs-3 fw-bold float-end pe-3">
            {t("Tasks")}
          </label>
          <textarea
            id="exampleInputEmail1"
            value={formTaskeData.taskValue || ''}
            className={`form-control bg-gradien shadow-sm fs-6 ${
              direction === 'rtl' ? 'rtl text-end pe-3 ps-1' : 'ltr'
            }`}
            placeholder={t("Write your task")}
            onChange={handleTaskChange}
          />
        </div>
      </form>

      {/* Display all tasks */}
      <div className="all-tasks rounded-3 pt-3 d-flex align-items-center flex-column gap-5 justify-content-start">
        {taskArray.map((item, index) => (
          <div className={`task-item p-2 position-relative rounded-3`} key={index}>
            <pre className={`task-text text-start opacity-100 ps-3 ${
              item.isCompleted && "completed"
            } ${direction === 'rtl' ? 'rtl text-end pe-3 ps-1' : 'ltr'}`}>
              <code>{item.taskValue}</code>
            </pre>
            <div className="task-icons d-flex align-items-center flex-column gap-0 justify-content-center position-absolute end-0 top-0 me-1">
              <FontAwesomeIcon
                icon={faSquareCheck}
                className={`check-icon fs-5 btn ${item.isCompleted && "green"}`}
                onClick={() => {
                  const updatedTasks = [...taskArray];
                  updatedTasks[index] = {
                    ...updatedTasks[index],
                    isCompleted: !updatedTasks[index].isCompleted,
                    finshed: taskDateFinsh(Date.now()),
                  };
                  setTaskArray(updatedTasks);
                  localStorage.setItem('task', JSON.stringify(updatedTasks));
                  window.location.reload();
                }}
              />
              <FontAwesomeIcon
                icon={faPenToSquare}
                className={`ediet-task fs-5 btn ${editTaskIndex === index && "edit"}`}
                onClick={() => {
                  setEditTaskIndex(index);
                  setformTaskeData({ ...formTaskeData, taskValue: taskArray[index].taskValue });
                }}
              />
              <FontAwesomeIcon
                icon={faTrashCan}
                className="fs-5 btn delet-task"
                onClick={() => {
                  setAlertConfirmDeleteTask(true);
                  setEditTaskIndex(index);
                }}
              />
            </div>
            <div className={`task-date position-absolute top-100 start-0 ms-4 d-flex justify-content-between flex-wrap ${
              direction === 'rtl' ? 'rtl me-5 pe-3' : 'ltr'
            }`}>
              <p className="m-0"> {t("Started in:")} {taskDateStart(item.taskTime)}</p>
              {item.isCompleted && <p className="finshedTaskDate m-0">{t("Finshed in:")} {taskArray[index].finshed}</p>}
            </div>
          </div>
        ))}
      </div>

      {/* Task info */}
      <div className="task-info d-float">
        <p className={`d-flex align-items-center float-start mt-2 me-1 m-sm-5 ${
          direction === 'rtl' ? 'rtl' : 'ltr'
        }`}>
          <span className="me-1 ms-1 fs-6 text-success">{allCompletedTasks}</span>
          {allCompletedTasks <= 1 ? t('Task') : t('more-tasks')} {t("completed from")}
          <span className="ms-1 me-1 fs-6">{taskArray.length}</span>
        </p>

        <div className="info-icons float-end me-1 m-sm-5">
          <FontAwesomeIcon
            icon={faSquareCheck}
            className={`check-icon fs-4 btn ${allCompletedTasks === taskArray.length && "green"}`}
            onClick={() => {
              const completeAllTasks = [...taskArray];
              completeAllTasks.forEach(item => (item.isCompleted = allObjectsState ? true : false));
              setTaskArray(completeAllTasks);
              localStorage.setItem('task', JSON.stringify(completeAllTasks));
              setAllObjectsState(prev => !prev);
              window.location.reload();
            }}
          />
          <FontAwesomeIcon
            icon={faTrashCan}
            className="fs-4 btn delet-task"
            onClick={() => {
              setAlertConfirmDeleteTask(true);
              setConfirmDeleteAllTasks(true);
            }}
          />
        </div>
      </div>

      {/* Delete confirmation alert */}
      {alertConfirmDeleteTask && (
        <div
          style={{ opacity }}
          className="game container text-center d-flex justify-content-center position-absolute top-50 mt-5"
        >
          <div className={`alert alert-warning`} role="alert">
            <p className={`alert-heading fw-bold fs-6 fs-sm-2 ${
              direction === 'rtl' ? 'rtl text-end pe-3 ps-1' : 'ltr'
            }`}>
              {t("Are you sure you want to delete")} {confirmDeleteAllTasks ? t('all tasks?') : t("this task?")}
            </p>
            <hr />
            <div className="d-flex justify-content-between">
              <button
                type="button"
                className="btn btn-info fs-6"
                onClick={() => {
                  if (confirmDeleteAllTasks) {
                    const deleteAllTasks: TaskOb[] = [];
                    setTaskArray(deleteAllTasks);
                    localStorage.setItem('task', JSON.stringify(deleteAllTasks));
                  } else {
                    const taskArrayWithoutTheDeletedTask = taskArray.filter((item, index) => index !== editTaskIndex);
                    localStorage.setItem('task', JSON.stringify(taskArrayWithoutTheDeletedTask));
                    setTaskArray(taskArrayWithoutTheDeletedTask);
                  }
                  setformTaskeData({ taskValue: '' });
                  setEditTaskIndex(null);
                  setAlertConfirmDeleteTask(false);
                  window.location.reload();
                }}
              >
                {t("Delete")}
              </button>
              <button
                type="button"
                className="btn btn-info fs-6"
                onClick={() => setAlertConfirmDeleteTask(false)}
              >
                {t("Cancel")}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Task;