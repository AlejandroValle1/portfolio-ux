import React, { createContext, useContext, useState } from 'react';

const VisitorContext = createContext({
  name: '',
  intent: null, // null (sin selección), 'job', 'freelance', 'explore'
  isChatUnlocked: false,
  setName: () => {},
  setIntent: () => {},
  unlockChat: () => {},
  resetVisitor: () => {}
});

export const VisitorProvider = ({ children }) => {
  const [name, setNameState] = useState('');
  const [intent, setIntentState] = useState(null);
  const [isChatUnlocked, setIsChatUnlocked] = useState(false);

  const setName = (newName) => {
    if (typeof newName === 'string') {
      setNameState(newName.slice(0, 30));
    }
  };

  const setIntent = (newIntent, autoUnlock = true) => {
    const validIntents = ['job', 'freelance', 'explore', null];
    if (validIntents.includes(newIntent)) {
      setIntentState(newIntent);
      if (newIntent !== null && autoUnlock) {
        setIsChatUnlocked(true);
      }
    }
  };

  const unlockChat = () => {
    setIsChatUnlocked(true);
  };

  const resetVisitor = () => {
    setNameState('');
    setIntentState(null);
    setIsChatUnlocked(false);
  };

  return (
    <VisitorContext.Provider value={{
      name,
      intent,
      isChatUnlocked,
      setName,
      setIntent,
      unlockChat,
      resetVisitor
    }}>
      {children}
    </VisitorContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useVisitor = () => useContext(VisitorContext);
