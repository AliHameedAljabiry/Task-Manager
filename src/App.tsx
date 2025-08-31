import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import './App.css';
import Header from './Header';
import Sidebar from './Sidebar';
import Note from './Note';
import Task from './Task';

interface NoteData {
  noteTitle: string;
  noteText: string;
  noteTime?: number;
}

interface TaskData {
  taskValue: string;
  taskTime: number;
  isCompleted: boolean;
  finshed?: string;
}

const App: React.FC = () => {
  const { t, i18n } = useTranslation();
  const [direction, setDirection] = useState<'rtl' | 'ltr'>('ltr');
  const [mode, setMode] = useState<boolean>(() => {
    const restoredMode = localStorage.getItem('mode');
    return restoredMode === 'true'; // converts string to boolean
  });
  const [sidebar, setSidebar] = useState<boolean>(() => {
    const restoredActiveSidebar = localStorage.getItem('sidebar');
    return restoredActiveSidebar === 'true';
  });
  const [formNoteData, setFormNoteData] = useState<NoteData>({ noteTitle: '', noteText: '' });
  const [editIndex, setEditIndex] = useState<number | null>(null);
  const [noteArray, setNoteArray] = useState<NoteData[]>(() => {
    const note = localStorage.getItem('note');
    return note ? JSON.parse(note) : [];
  });
  const [alertConfirmDeleteNote, setAlertConfirmDeleteNote] = useState<boolean>(false);
  const [search, setSearch] = useState<string>('');
  const [noResult, setNoResult] = useState<boolean>(false);
  const [desplayAllNoteInSidebar, setDesplayAllNoteInSidebar] = useState<boolean>(true);
  const [taskArray] = useState<TaskData[]>(() => {
    const task = localStorage.getItem('task');
    return task ? JSON.parse(task) : [];
  });
  const [editTaskIndexFromSidebar, setEditTaskIndex] = useState<number | null>(null);

  // Function to store scroll position before unload
  useEffect(() => {
    const handleBeforeUnload = () => {
      sessionStorage.setItem('scrollPosition', window.scrollY.toString());
    };

    // Function to restore scroll position after reload
    const restoreScrollPosition = () => {
      const scrollPosition = sessionStorage.getItem('scrollPosition');
      if (scrollPosition) {
        window.scrollTo(0, parseInt(scrollPosition, 10));
      }
      // Clear the stored scroll position after restoring it
      sessionStorage.removeItem('scrollPosition');
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    restoreScrollPosition();

    // Clean up the event listener on component unmount
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, []);

  // Switch language
  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    localStorage.setItem('language', lng); // Save the selected language to local storage
    window.location.reload();
  };

  // Check for language in local storage on component mount
  useEffect(() => {
    const userLanguage = localStorage.getItem('language'); // Retrieve the language from local storage
    if (userLanguage) {
      i18n.changeLanguage(userLanguage);
      setDirection(userLanguage === 'ar' ? 'rtl' : 'ltr'); // Set body direction based on stored language
    }
  }, [i18n]);

  // Effect to update local storage whenever mode changes
  useEffect(() => {
    localStorage.setItem('mode', mode.toString());
  }, [mode]);

  // Function to toggle dark/light mode
  const switchMode = () => {
    setMode((prev) => !prev);
    localStorage.setItem('mode', mode.toString());
  };

  // Effect to update local storage whenever sidebar state changes
  useEffect(() => {
    localStorage.setItem('sidebar', sidebar.toString());
  }, [sidebar]);

  // Function to toggle sidebar
  const toggleSidepar = () => {
    setSidebar((prev) => !prev);
  };

  // Function to handle note text change
  const handleNoteTextChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setFormNoteData({ ...formNoteData, noteText: event.target.value });
  };

  // Function to handle note title change
  const handleNoteTitleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setFormNoteData({ ...formNoteData, noteTitle: event.target.value });
  };

  // Function to handle form submission
  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    // Create a new object to add to the array
    const newNote: NoteData = { ...formNoteData, noteTime: Date.now() };

    if (editIndex !== null) {
      // Update existing note
      const updatedNotes = noteArray.map((note, index) =>
        index === editIndex ? newNote : note
      );

      // Update localStorage
      localStorage.setItem('note', JSON.stringify(updatedNotes));

      // Update the state
      setNoteArray(updatedNotes);

      // Clear the form and reset editIndex
      setTimeout(() => {
        setEditIndex(null);
      }, 2000);

      // Clear the form
      setFormNoteData({ noteTitle: '', noteText: '' });
      window.location.reload();
    } else {
      // Add new note
      const updatedNoteArray = [...noteArray, newNote];

      // Update localStorage
      localStorage.setItem('note', JSON.stringify(updatedNoteArray));

      // Update the state
      setNoteArray(updatedNoteArray);
      window.location.reload();
    }
  };

  // Function to handle delete note
  const handleDeleteNote = () => {
    setAlertConfirmDeleteNote(true);
  };

  // Function to handle search change
  const handleSerachChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(event.target.value);
    setNoResult(false);
  };

  // Function to handle search submission
  const handleSearchSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const existsNote = noteArray.some(
      (item) =>
        item.noteTitle.toLowerCase().trim().replace(/\s+/g, '') ===
        search.toLowerCase().trim().replace(/\s+/g, '')
    );
    if (existsNote) {
      const searchedNoteIndex = noteArray.findIndex(
        (item) =>
          item.noteTitle.toLowerCase().trim().replace(/\s+/g, '') ===
          search.toLowerCase().trim().replace(/\s+/g, '')
      );
      setEditIndex(searchedNoteIndex);
      setFormNoteData({
        ...formNoteData,
        noteText: noteArray[searchedNoteIndex].noteText,
        noteTitle: noteArray[searchedNoteIndex].noteTitle,
      });
    } else if (!existsNote || search === '') {
      setNoResult(true);
    }
  };

  // Function to toggle display of all notes in sidebar
  const showNotes = () => {
    setDesplayAllNoteInSidebar((prev) => !prev);
  };

  // Function to go back (clear form and reset editIndex)
  const goBag = () => {
    setFormNoteData({ noteTitle: '', noteText: '' });
    setEditIndex(null);
  };

  return (
    <div className={`App ${!mode && "dark-mode"}`}>
      <Header
        switchMode={switchMode}
        toggleSidepar={toggleSidepar}
        mode={mode}
        handleSerachChange={handleSerachChange}
        handleSearchSubmit={handleSearchSubmit}
        search={search}
        noResult={noResult}
        changeLanguage={changeLanguage}
        t={t}
        direction={direction}
      />

      <div className="body">
        <div className="container-fluid">
          <div className="row">
            <Sidebar
              t={t}
              direction={direction}
              displayNoteToUpdate={(index) => {
                if (noteArray.length > 0) {
                  setEditIndex(index);
                  setFormNoteData({
                    ...formNoteData,
                    noteText: noteArray[index].noteText,
                    noteTitle: noteArray[index].noteTitle,
                  });
                }
              }}
              desplayAllNoteInSidebar={desplayAllNoteInSidebar}
              editIndex={editIndex}
              sidebar={sidebar}
              reSetsidebar={() => {
                setSidebar((prev) => !prev);
              }}
              showNotes={showNotes}
              noteArray={noteArray}
              mode={mode}
              taskArray={taskArray}
              displayTaskToUpdate={(index) => {
                setEditTaskIndex(index);
              }}
            />
            <Note
              t={t}
              direction={direction}
              handleNoteTextChange={handleNoteTextChange}
              handleNoteTitleChange={handleNoteTitleChange}
              text={formNoteData.noteText}
              title={formNoteData.noteTitle}
              handleSubmit={handleSubmit}
              mode={mode}
              sidebar={sidebar}
              editIndex={editIndex}
              handleDeleteNote={handleDeleteNote}
              noteArray={noteArray}
              goBag={goBag}
              displayNoteFromSlide={(currentSlide) => {
                setEditIndex(currentSlide);
                setFormNoteData({
                  ...formNoteData,
                  noteText: noteArray[currentSlide].noteText,
                  noteTitle: noteArray[currentSlide].noteTitle,
                });
              }}
              alertConfirmDeleteNote={alertConfirmDeleteNote}
              noDelete={() => {
                setAlertConfirmDeleteNote(false);
              }}
              confirmDelete={() => {
                const noteArrayWithoutTheDeletedNote = noteArray.filter(
                  (item, index) => index !== editIndex
                );
                localStorage.setItem('note', JSON.stringify(noteArrayWithoutTheDeletedNote));
                setNoteArray(noteArrayWithoutTheDeletedNote);
                setFormNoteData({ noteTitle: '', noteText: '' });
                setEditIndex(null);
                setAlertConfirmDeleteNote(false);
                window.location.reload();
              }}
            />
            <Task
              sidebar={sidebar}
              mode={mode}
              editTaskIndexFromSidebar={editTaskIndexFromSidebar}
              t={t}
              direction={direction}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;