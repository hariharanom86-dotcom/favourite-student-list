import { useCallback, useMemo, useState } from 'react'
import { StudentContext } from './studentContextValue'

export function StudentProvider({ children }) {
  const [favouriteStudents, setFavouriteStudents] = useState([])

  const addFavourite = useCallback((student) => {
    setFavouriteStudents((currentStudents) => {
      const alreadyAdded = currentStudents.some((item) => item.id === student.id)
      return alreadyAdded ? currentStudents : [...currentStudents, student]
    })
  }, [])

  const removeFavourite = useCallback((studentId) => {
    setFavouriteStudents((currentStudents) =>
      currentStudents.filter((student) => student.id !== studentId),
    )
  }, [])

  const isFavourite = useCallback(
    (studentId) => favouriteStudents.some((student) => student.id === studentId),
    [favouriteStudents],
  )

  const value = useMemo(
    () => ({
      favouriteStudents,
      favouriteCount: favouriteStudents.length,
      addFavourite,
      removeFavourite,
      isFavourite,
    }),
    [favouriteStudents, addFavourite, removeFavourite, isFavourite],
  )

  return <StudentContext.Provider value={value}>{children}</StudentContext.Provider>
}

