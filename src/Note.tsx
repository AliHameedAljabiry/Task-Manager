import React, { useState, useEffect, useMemo } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleLeft, faCircleRight, faTrashCan, faCirclePlus, faRotate, faPenToSquare } from '@fortawesome/free-solid-svg-icons';

interface NoteData {
  noteTitle: string;
  noteText: string;
  noteTime?: number;
}

interface NoteProps {
  editIndex: number | null;
  noteArray: NoteData[];
  sidebar: boolean;
  mode: boolean;
  direction: 'rtl' | 'ltr';
  alertConfirmDeleteNote: boolean;
  title: string;
  text: string;
  t: (key: string) => string;
  goBag: () => void;
  handleSubmit: (event: React.FormEvent) => void;
  handleNoteTitleChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  handleNoteTextChange: (event: React.ChangeEvent<HTMLTextAreaElement>) => void;
  handleDeleteNote: () => void;
  displayNoteFromSlide: (index: number) => void;
  confirmDelete: () => void;
  noDelete: () => void;
}

const Note: React.FC<NoteProps> = (props) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [rotated, setRotated] = useState(false);
  const [opacity, setOpacity] = useState(0);

  const colors = useMemo(() => ['#101824', '#16423C', '#343131', '#3C3D37', '#405D72', '#1A2130'], []);
  const [bgColor, setBgColor] = useState(colors[0]);

  // Calculate note time
let notetime = '';
if (props.editIndex !== null) {
  const timestamp = props.noteArray[props.editIndex].noteTime;

  // Ensure timestamp is defined and is a valid number
  if (timestamp !== undefined && !isNaN(timestamp)) {
    const date = new Date(timestamp);

    const years = date.getFullYear();
    const months = date.getMonth() + 1;
    const days = date.getDate();
    const hours = date.getHours();
    const hoursOn12 = hours % 12;
    const minutes = date.getMinutes();
    const seconds = date.getSeconds();
    const ampm = hours >= 12 ? 'PM' : 'AM';

    notetime = `Updated in: ${years}-${months}-${days} ${hoursOn12}:${minutes}:${seconds} ${ampm}`;
  } else {
    console.error("Invalid timestamp:", timestamp);
  }
}

  // Handle slide interval
  useEffect(() => {
    if (props.noteArray.length !== 0) {
      const interval = setInterval(() => {
        setCurrentSlide(prev => (prev + 1) % props.noteArray.length);
        setBgColor(prevColor => {
          const currentIndex = colors.indexOf(prevColor);
          return colors[(currentIndex + 1) % colors.length];
        });
      }, 3000);

      return () => clearInterval(interval);
    }
  }, [colors, props.noteArray.length]);

  // Handle rotation animation
  const rotate = () => {
    setRotated(prev => !prev);
    setTimeout(() => {
      setRotated(prev => !prev);
    }, 5000);
  };

  // Handle alert opacity
  useEffect(() => {
    if (props.alertConfirmDeleteNote) {
      setTimeout(() => {
        setOpacity(1);
      }, 1000);
    }
  }, [props.alertConfirmDeleteNote]);

  const {
    t,
    sidebar,
    mode,
    direction,
    editIndex,
    noteArray,
    title,
    text,
    goBag,
    handleSubmit,
    handleNoteTitleChange,
    handleNoteTextChange,
    handleDeleteNote,
    displayNoteFromSlide,
    alertConfirmDeleteNote,
    confirmDelete,
    noDelete,
  } = props;

  return (
    <div
      className={`note col-12 col-md-12 ${
        !sidebar ? "col-lg-6" : "col-lg-5"
      } p-3 pt-0 mt-0 rounded-3 position-relative ${!mode && "dark-mode"}`}
    >
      <form onSubmit={handleSubmit} className="form p-4 pt-2 pb-3 rounded-3">
        <div className="mb-3">
          <div className="note-icons float-start">
            <FontAwesomeIcon
              icon={faCircleLeft}
              className="go-bag ms-3 fs-3 btn"
              onClick={goBag}
            />
            <button
              aria-label="submit"
              type="submit"
              className={`btn add-note fw-bold ${title === '' && "pe-none"}`}
            >
              <FontAwesomeIcon
                icon={editIndex !== null ? faRotate : faCirclePlus}
                className={`fs-3 ${rotated && "rotated"}`}
                onClick={rotate}
              />
            </button>
            {editIndex !== null && (
              <FontAwesomeIcon
                icon={faTrashCan}
                className="delete-note btn fs-3"
                onClick={handleDeleteNote}
              />
            )}
          </div>
          <label htmlFor="exampleInputEmail1" className="form-label note-label fs-3 fw-bold float-end pe-3">
            {t('Notes')}
          </label>
          <input
            className={`form-control me-2 mb-3 title text-black outline-info ${
              direction === 'rtl' ? 'rtl text-end pe-3 ps-1' : 'ltr'
            }`}
            type="text"
            placeholder={t("Note Title")}
            value={title || ''}
            onChange={handleNoteTitleChange}
          />
          <textarea
            id="exampleInputEmail1"
            value={text || ''}
            className={`form-control note-input ${
              direction === 'rtl' ? 'rtl text-end pe-3 ps-1' : 'ltr'
            }`}
            placeholder={t("Write your note")}
            onChange={handleNoteTextChange}
          />
        </div>
        <p className={`time text-start ${!mode ? "text-white" : "text-black"}`}>
          {notetime}
        </p>
      </form>

      {noteArray.length !== 0 && (
        <div className="slide p-3 pt-0 position-relative mt-0 rounded-3">
          <FontAwesomeIcon
            icon={faCircleLeft}
            className={`btn left-slide fs-3 position-absolute start-0 ms-0 ms-md-1 ms-lg-4 ${
              currentSlide === 0 && "pe-none"
            }`}
            onClick={() => setCurrentSlide(prev => prev - 1)}
          />
          <div
            className="d-flex flex-column text-black justify-content-start align-items-center p-3 pt-2 rounded-4 user-select-none slide-note w-75 h-75 m-auto mt-0 mb-3"
            style={{
              backgroundColor: `${bgColor}99`,
              transition: 'background-color 0.5s ease',
            }}
          >
            <div className="d-float w-75 m-0 m-md-auto mt-0 mb-1">
              <FontAwesomeIcon
                icon={faPenToSquare}
                className="btn float-start edit-slide fs-4 p-0"
                onClick={() => displayNoteFromSlide(currentSlide)}
              />
              <h3 className={`text-black user-select-none fs-6 float-end ${
                direction === 'rtl' ? 'rtl text-end' : 'ltr'
              }`}>
                {t('Title :')} {noteArray[currentSlide].noteTitle}
              </h3>
            </div>
            <pre className={`w-100 h-75 text-start p-2 ${
              direction === 'rtl' ? 'rtl text-end' : 'ltr'
            }`}>
              <code>{noteArray[currentSlide].noteText}</code>
            </pre>
          </div>

          <FontAwesomeIcon
            icon={faCircleRight}
            className={`btn right-slide fs-3 position-absolute end-0 me-0 me-md-1 me-lg-4 ${
              currentSlide === noteArray.length - 1 && "pe-none"
            }`}
            onClick={() => setCurrentSlide(prev => prev + 1)}
          />
          <div className="slide-control d-flex gap-2 justify-content-center">
            {noteArray.slice(0, 5).map((_, index) => (
              <button
                aria-label="setCurrentSlide"
                key={index}
                type="button"
                className={`btn slide-num ${
                  !mode ? "btn-light" : "btn-dark"
                } ${currentSlide === index && "slid-bg"}`}
                onClick={() => setCurrentSlide(index)}
              >
                {index + 1}
              </button>
            ))}
            {currentSlide >= 5 && (
              <>
                <button
                  aria-label="setCurrentSlide"
                  type="button"
                  className={`btn slide-num slid-bg ${
                    currentSlide === noteArray.length - 1 && "d-none"
                  }`}
                  onClick={() => setCurrentSlide(currentSlide)}
                >
                  {currentSlide + 1}
                </button>
                <button
                  aria-label="setCurrentSlide"
                  type="button"
                  className={`btn slide-num ${
                    !mode ? "btn-light" : "btn-dark"
                  } ${currentSlide === noteArray.length - 1 && "slid-bg"}`}
                  onClick={() => setCurrentSlide(noteArray.length - 1)}
                >
                  {noteArray.length}
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {alertConfirmDeleteNote && (
        <div
          style={{ opacity }}
          className="game container text-center d-flex justify-content-center position-absolute top-0 mt-5"
        >
          <div className={`alert alert-warning`} role="alert">
            <p className={`alert-heading fw-bold fs-6 fs-sm-2 ${
              direction === 'rtl' ? 'rtl text-end pe-3 ps-1' : 'ltr'
            }`}>
              {t("Are you sure you want to delete this note?")}
            </p>
            <hr />
            <div className="d-flex justify-content-between">
              <button type="button" aria-label="confirmDelete" className="btn btn-danger fs-6" onClick={confirmDelete}>
                {t("Delete")}
              </button>
              <button type="button" aria-label="noDelete" className="btn btn-info fs-6" onClick={noDelete}>
                {t("Cancel")}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Note;