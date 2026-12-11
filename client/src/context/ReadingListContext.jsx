import { createContext, useContext, useEffect, useReducer } from "react";

const ReadingListContext = createContext(null);

const initialState = {
  readingList: (() => {
    try {
      return JSON.parse(localStorage.getItem("readingList")) || [];
    } catch {
      return [];
    }
  })(),
};

function readingListReducer(state, action) {
  switch (action.type) {
    case "ADD_BOOK": {
      const exists = state.readingList.some(
        (book) => book.id === action.payload.id
      );

      if (exists) return state;

      return {
        ...state,
        readingList: [...state.readingList, action.payload],
      };
    }

    case "REMOVE_BOOK":
      return {
        ...state,
        readingList: state.readingList.filter(
          (book) => book.id !== action.payload
        ),
      };

    case "CLEAR_LIST":
      return {
        ...state,
        readingList: [],
      };

    default:
      return state;
  }
}

export function ReadingListProvider({ children }) {
  const [state, dispatch] = useReducer(
    readingListReducer,
    initialState
  );

  useEffect(() => {
    localStorage.setItem(
      "readingList",
      JSON.stringify(state.readingList)
    );
  }, [state.readingList]);

  const addBook = (book) => {
    dispatch({ type: "ADD_BOOK", payload: book });
  };

  const removeBook = (bookId) => {
    dispatch({ type: "REMOVE_BOOK", payload: bookId });
  };

  const clearList = () => {
    dispatch({ type: "CLEAR_LIST" });
  };

  return (
    <ReadingListContext.Provider
      value={{
        readingList: state.readingList,
        addBook,
        removeBook,
        clearList,
      }}
    >
      {children}
    </ReadingListContext.Provider>
  );
}

export function useReadingList() {
  const context = useContext(ReadingListContext);

  if (!context) {
    throw new Error(
      "useReadingList must be used inside ReadingListProvider"
    );
  }

  return context;
}