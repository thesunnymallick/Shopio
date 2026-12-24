import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../../Firebase/config";
import { saveUser } from "../../utils/users";

// Keeps the logged in user in redux
export default function useAuthListener() {
  const dispatch = useDispatch();

  useEffect(
    () =>
      onAuthStateChanged(auth, (user) => {
        if (user) {
          dispatch({
            type: "SET_ACTIVE_USER",
            payload: {
              userId: user.uid,
              userName: user.displayName,
              userEmail: user.email,
              userPhoto: user.photoURL,
            },
          });
          saveUser(user);
        } else {
          dispatch({ type: "REMOVE_ACTIVE_USER" });
        }
      }),
    [dispatch]
  );
}
