import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass, faBars, faGear, faCircleXmark } from '@fortawesome/free-solid-svg-icons';

interface HeaderProps {
  mode: boolean;
  toggleSidepar: () => void;
  handleSearchSubmit: (event: React.FormEvent) => void;
  direction: 'rtl' | 'ltr';
  search: string;
  handleSerachChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  noResult: boolean;
  switchMode: () => void;
  changeLanguage: (language: 'en' | 'ar') => void;
  t: (key: string) => string;
}

const Header: React.FC<HeaderProps> = (props) => {
  const [settings, setSetting] = useState(false);

  const handleSettings = () => {
    setSetting(prev => !prev);
  };

  const { t, mode, toggleSidepar, handleSearchSubmit, direction, search, handleSerachChange, noResult, switchMode, changeLanguage } = props;

  return (
    <nav className={`nav navbar navbar-expand-lg text-center text-dark shadow-sm position-relative ${!mode && "dark-mode"}`}>
      <div className="container-fluid">
        <button
          type="button" // Added type="button"
          aria-label="Toggle sidebar"
          className="show-sidebar btn fs-2"
          onClick={toggleSidepar}
        >
          <FontAwesomeIcon icon={faBars} />
        </button>
        
        <h1 className="logo mt-2 fs-3 me-5 start-0 position-absolute position-relative">{t('Task Manager')}</h1>
        <form className="form d-flex w-25 ms-5 position-absolute end-0 rounded-3" role="search" onSubmit={handleSearchSubmit}>
          <button
            type="submit" 
            aria-label="Search"
            className="btn"
          >
            <FontAwesomeIcon icon={faMagnifyingGlass} className="search-icon fs-5 position-absolute" />
          </button>
          <input 
            className={`form-control me-2 search text-white ps-5 ${direction === 'rtl' ? 'rtl text-end pe-3 ps-1' : 'ltr'}`}
            type="search"
            placeholder={t("Search by title")}
            value={search}
            onChange={handleSerachChange}
          />
          {noResult && <p className="text-danger position-absolute top-25 mt-2 start-50">{t('No results')}</p>}
        </form>
        <div className="settings position-absolute end-0 me-2 mt-1 top-0 z-3">
          <button
            type="button" 
            aria-label="Toggle settings"
            className={`fs-4 settings-icon btn mt-1 ${settings && 'go-right'}`}
            onClick={handleSettings}
          >
            <FontAwesomeIcon icon={faGear} />
          </button>
          {settings && (
            <div className="settings-items shadow-sm p-4 rounded-3 position-relative">
              <button
                type="button" 
                aria-label="Close settings"
                className='exit-sidebar btn position-absolute start-0 ms-1 top-0 fs-4'
                onClick={handleSettings}
              >
                <FontAwesomeIcon icon={faCircleXmark} />
              </button>
              <p className={`the-mode text-start mt-2 ${direction === 'rtl' && 'ms-5'}`}>
                {mode ? t('Switch to dark mode') : t('Switch to light mode')}
              </p>
              <div className={`mode d-flex align-items-center gap-2`} onClick={switchMode}>
                <p className={`mode-type mt-3 ms-3`}>{mode ? t('Light') : t('Dark')}</p>
                <div className={`modeIcon rounded-5 position-relative ${direction === 'rtl' && 'arabic'}`}>
                  <div className="circle rounded-circle d-block position-absolute"></div>
                </div>
              </div>
              <p className={`the-mode mt-3 fs-5 text-start ${direction === 'rtl' ? 'rtl text-end' : 'ltr'}`}>{t('Language')}</p>
              <div className={`language d-flex flex-column pb-0`}>
                <button
                  type="button" 
                  aria-label="Switch to English"
                  className={`btn text-start ms-2 ${direction === 'rtl' ? 'rtl text-end' : 'ltr active'}`}
                  onClick={() => changeLanguage('en')}
                >
                  {t('English')}
                </button>
                <button
                  type="button" 
                  aria-label="Switch to Arabic"
                  className={`btn text-start ms-2 ${direction === 'rtl' ? 'rtl text-end active' : 'ltr'}`}
                  onClick={() => changeLanguage('ar')}
                >
                  {t('Arabic')}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Header;