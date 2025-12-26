import React, {
  createContext,
  useContext,
  useMemo,
  useState,
} from "react";

export type Match = {
  id: number;
  name: string;
  info: string;
  image: string;
  likedAt: number; 
};

type MatchContextType = {
  matches: Match[];
  totalLike: number;
  addMatch: (user: Omit<Match, "likedAt">) => void;
  clearMatches: () => void;
};

const MatchContext = createContext<MatchContextType | undefined>(
  undefined
);

export const MatchProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [matches, setMatches] = useState<Match[]>([]);
  const addMatch = (user: Omit<Match, "likedAt">) => {
    setMatches((prev) => [
      {
        ...user,
        likedAt: Date.now(),
      },
      ...prev,
    ]);
  };

  const clearMatches = () => setMatches([]);

  const value = useMemo(
    () => ({
      matches,
      totalLike: matches.length,
      addMatch,
      clearMatches,
    }),
    [matches]
  );

  return (
    <MatchContext.Provider value={value}>
      {children}
    </MatchContext.Provider>
  );
};

export const useMatch = () => {
  const ctx = useContext(MatchContext);
  if (!ctx)
    throw new Error(
      "useMatch must be used inside MatchProvider"
    );
  return ctx;
};
