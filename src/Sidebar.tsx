import React, { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClipboard, faFolder } from '@fortawesome/free-regular-svg-icons';
import { faCaretRight, faCaretDown, faCircleXmark } from '@fortawesome/free-solid-svg-icons';

interface Note {
  noteTitle: string;
}

interface Task {
  taskValue: string;
}

interface SidebarProps {
  t: (key: string) => string;
  direction: 'rtl' | 'ltr';
  sidebar: boolean;
  mode: boolean;
  reSetsidebar: () => void;
  desplayAllNoteInSidebar: boolean;
  showNotes: () => void;
  noteArray: Note[];
  editIndex: number | null;
  displayNoteToUpdate: (index: number) => void;
  taskArray: Task[];
  displayTaskToUpdate: (index: number) => void;
}

const Sidebar: React.FC<SidebarProps> = (props) => {
  const [desplayAllTasksInSidebar, setDisplayAllTasksInSidebar] = useState<boolean>(() => {
    const restoredAllTasks = localStorage.getItem('restoredAllTasks');
    return restoredAllTasks === 'true';
  });

  useEffect(() => {
    localStorage.setItem('restoredAllTasks', desplayAllTasksInSidebar.toString());
  }, [desplayAllTasksInSidebar]);

  const showTasks = () => {
    setDisplayAllTasksInSidebar(prev => !prev);
  };

  const {
    t,
    direction,
    sidebar,
    mode,
    reSetsidebar,
    desplayAllNoteInSidebar,
    showNotes,
    noteArray,
    editIndex,
    displayNoteToUpdate,
    taskArray,
    displayTaskToUpdate,
  } = props;

  return (
    <div
      className={`sidebar position-relative col-2 shadow-sm text-start pt-3 ${
        direction === 'rtl' ? 'rtl text-end' : 'ltr'
      } ${sidebar ? "d-block" : "d-none"} ${!mode && "dark-mode"}`}
    >
      <FontAwesomeIcon
        icon={faCircleXmark}
        className='exit-sidebar btn position-absolute end-0 me-1 top-0 fs-4'
        onClick={reSetsidebar}
      />
      <div className="container ps-0 pt-3 pe-0 d-flex justify-content-between flex-wrap">
        <div>
          <h4
            className={`fs-6 btn text-start ps-2 pe-1 pt-1 pb-1 mb-1 mt-3 ${
              desplayAllNoteInSidebar && "active"
            } ${direction === 'rtl' ? 'arabic ps-5 pe-0' : ''}`}
            onClick={showNotes}
          >
            <FontAwesomeIcon
              icon={desplayAllNoteInSidebar ? faCaretDown : faCaretRight}
              className='me-2'
            />
            <FontAwesomeIcon icon={faFolder} className='me-2 ms-2' />
            {t("All Notes")}
          </h4>
          <ul className="note-list d-flex flex-column justify-content-start">
            {noteArray.map((item, index) => (
              <li
                className={`btn text-start ps-2 pe-1 pt-0 pb-0 ${
                  editIndex === index && "active"
                } ${desplayAllNoteInSidebar ? "d-block" : "d-none"} ${
                  direction === 'rtl' ? 'arabic text-end' : ''
                }`}
                key={index}
                onClick={() => displayNoteToUpdate(index)}
              >
                <FontAwesomeIcon icon={faClipboard} className="li-icon fs-6 me-2 ms-2" />
                {item.noteTitle}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4
            className={`fs-6 btn text-start ps-2 pe-1 pt-1 pb-1 mb-1 mt-3 ${
              desplayAllTasksInSidebar && "active"
            } ${direction === 'rtl' ? 'arabic ps-5 pe-0' : ''}`}
            onClick={showTasks}
          >
            <FontAwesomeIcon
              icon={desplayAllTasksInSidebar ? faCaretDown : faCaretRight}
              className='me-2 ms-1'
            />
            <FontAwesomeIcon icon={faFolder} className='me-2 ms-2' />
            {t("All Tasks")}
          </h4>
          <ul className="note-list d-flex flex-column justify-content-start">
            {taskArray.map((item, index) => (
              <li
                className={`btn text-start ps-2 pe-1 pt-0 pb-0 ${
                  editIndex === index && "active"
                } ${desplayAllTasksInSidebar ? "d-block" : "d-none"} ${
                  direction === 'rtl' ? 'rtl arabic text-end' : 'ltr'
                }`}
                key={index}
                onClick={() => displayTaskToUpdate(index)}
              >
                <FontAwesomeIcon icon={faClipboard} className="li-icon fs-6 me-2 ms-2" />
                {item.taskValue.split(' ').slice(0, 4).join(' ')} ...
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;