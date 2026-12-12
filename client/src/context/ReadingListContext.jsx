import {
  createContext,
  useContext,
  useEffect,
  useReducer,
} from "react";

const ReadingListContext = createContext(null);

// Get the currently logged-in user's ID
function getCurrentUserId() {
  try {
    const user = JSON.parse(localStorage.getItem("user"));
    return user?.id ? String(user.id) : null;
  } catch {
    return null;
  }
}

// Load the reading list belonging to a specific user
function loadReadingList(userId) {
  if (!userId) return [];

  try {
    return (
      JSON.parse(localStorage.getItem(`readingList_${userId}`)) || []
    );
  } catch {
    return [];
  }
}

const initialUserId = getCurrentUserId();

const initialState = {
  userId: initialUserId,
  readingList: loadReadingList(initialUserId),
};

function readingListReducer(state, action) {
  switch (action.type) {
    case "LOAD_USER":
      return {
        userId: action.userId,
        readingList: action.readingList,
      };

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

  // Reload the reading list when the logged-in account changes
  useEffect(() => {
    const handleAuthChange = () => {
      const userId = getCurrentUserId();

      dispatch({
        type: "LOAD_USER",
        userId,
        readingList: loadReadingList(userId),
      });
    };

    window.addEventListener("authChanged", handleAuthChange);

    return () => {
      window.removeEventListener("authChanged", handleAuthChange);
    };
  }, []);

  // Save the list under the current user's unique key
  useEffect(() => {
    const currentUserId = getCurrentUserId();

    if (!state.userId || state.userId !== currentUserId) {
      return;
    }

    localStorage.setItem(
      `readingList_${state.userId}`,
      JSON.stringify(state.readingList)
    );
  }, [state]);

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