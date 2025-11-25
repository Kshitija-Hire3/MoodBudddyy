import React, { createContext, useContext, useState, useEffect } from "react";

interface PersonalizationAnswers {
  enjoy: string;
  explore: string;
  relax: string;
}

interface UserContextType {
  userName: string | null;
  setUserName: (name: string) => void;
  personalization: PersonalizationAnswers | null;
  setPersonalization: (answers: PersonalizationAnswers) => void;
  isOnboarded: boolean;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [userName, setUserNameState] = useState<string | null>(() => {
    return localStorage.getItem("moodbuddy-username");
  });

  const [personalization, setPersonalizationState] = useState<PersonalizationAnswers | null>(() => {
    const stored = localStorage.getItem("moodbuddy-personalization");
    return stored ? JSON.parse(stored) : null;
  });

  const isOnboarded = !!(userName && personalization);

  const setUserName = (name: string) => {
    setUserNameState(name);
    localStorage.setItem("moodbuddy-username", name);
  };

  const setPersonalization = (answers: PersonalizationAnswers) => {
    setPersonalizationState(answers);
    localStorage.setItem("moodbuddy-personalization", JSON.stringify(answers));
  };

  return (
    <UserContext.Provider
      value={{
        userName,
        setUserName,
        personalization,
        setPersonalization,
        isOnboarded,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
};
