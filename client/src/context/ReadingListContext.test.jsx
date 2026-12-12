import { renderHook, act, waitFor } from '@testing-library/react';
import { describe, it, expect, beforeEach } from 'vitest';

import {
  ReadingListProvider,
  useReadingList,
} from './ReadingListContext';

describe('ReadingListContext', () => {
  const book1 = {
    id: 1,
    title: 'The Alchemist',
    author: 'Paulo Coelho',
  };

  const book2 = {
    id: 2,
    title: 'Things Fall Apart',
    author: 'Chinua Achebe',
  };

  function wrapper({ children }) {
    return (
      <ReadingListProvider>
        {children}
      </ReadingListProvider>
    );
  }

  async function loginAs(userId) {
    act(() => {
      localStorage.setItem(
        'user',
        JSON.stringify({ id: userId })
      );

      window.dispatchEvent(new Event('authChanged'));
    });
  }

  beforeEach(() => {
    localStorage.clear();
  });

  it('should load an empty reading list initially', async () => {
    const { result } = renderHook(() => useReadingList(), {
      wrapper,
    });

    expect(result.current.readingList).toEqual([]);
  });

  it('should add a book to the reading list', async () => {
    const { result } = renderHook(() => useReadingList(), {
      wrapper,
    });

    await loginAs(1);

    act(() => {
      result.current.addBook(book1);
    });

    expect(result.current.readingList).toEqual([book1]);

    await waitFor(() => {
      expect(
        JSON.parse(localStorage.getItem('readingList_1'))
      ).toEqual([book1]);
    });
  });

  it('should not add the same book twice', async () => {
    const { result } = renderHook(() => useReadingList(), {
      wrapper,
    });

    await loginAs(1);

    act(() => {
      result.current.addBook(book1);
      result.current.addBook(book1);
    });

    expect(result.current.readingList).toHaveLength(1);
    expect(result.current.readingList).toEqual([book1]);
  });

  it('should remove a book from the reading list', async () => {
    const { result } = renderHook(() => useReadingList(), {
      wrapper,
    });

    await loginAs(1);

    act(() => {
      result.current.addBook(book1);
      result.current.addBook(book2);
    });

    act(() => {
      result.current.removeBook(1);
    });

    expect(result.current.readingList).toEqual([book2]);

    await waitFor(() => {
      expect(
        JSON.parse(localStorage.getItem('readingList_1'))
      ).toEqual([book2]);
    });
  });

  it('should clear the reading list', async () => {
    const { result } = renderHook(() => useReadingList(), {
      wrapper,
    });

    await loginAs(1);

    act(() => {
      result.current.addBook(book1);
      result.current.addBook(book2);
    });

    act(() => {
      result.current.clearList();
    });

    expect(result.current.readingList).toEqual([]);

    await waitFor(() => {
      expect(
        JSON.parse(localStorage.getItem('readingList_1'))
      ).toEqual([]);
    });
  });

  it('should keep reading lists separate for different users', async () => {
    const { result } = renderHook(() => useReadingList(), {
      wrapper,
    });

    // Log in as user 1
    await loginAs(1);

    act(() => {
      result.current.addBook(book1);
    });

    await waitFor(() => {
      expect(
        JSON.parse(localStorage.getItem('readingList_1'))
      ).toEqual([book1]);
    });

    // Log in as user 2
    await loginAs(2);

    expect(result.current.readingList).toEqual([]);

    act(() => {
      result.current.addBook(book2);
    });

    await waitFor(() => {
      expect(
        JSON.parse(localStorage.getItem('readingList_2'))
      ).toEqual([book2]);
    });

    // Confirm user 1's list remains unchanged
    expect(
      JSON.parse(localStorage.getItem('readingList_1'))
    ).toEqual([book1]);
  });

  it('should reload the correct reading list when switching accounts', async () => {
    localStorage.setItem(
      'readingList_1',
      JSON.stringify([book1])
    );

    localStorage.setItem(
      'readingList_2',
      JSON.stringify([book2])
    );

    const { result } = renderHook(() => useReadingList(), {
      wrapper,
    });

    await loginAs(1);

    expect(result.current.readingList).toEqual([book1]);

    await loginAs(2);

    expect(result.current.readingList).toEqual([book2]);
  });

  it('should empty the reading list when a user logs out', async () => {
    localStorage.setItem(
      'readingList_1',
      JSON.stringify([book1])
    );

    const { result } = renderHook(() => useReadingList(), {
      wrapper,
    });

    await loginAs(1);

    expect(result.current.readingList).toEqual([book1]);

    act(() => {
      localStorage.removeItem('user');
      window.dispatchEvent(new Event('authChanged'));
    });

    await waitFor(() => {
      expect(result.current.readingList).toEqual([]);
    });
  });
});