import React from "react";
import { useSelector } from "react-redux";
import Loading from "../ui/Loading";
import Message from "../ui/Message";

export const useIsAdmin = () =>
  useSelector(
    (state) =>
      Boolean(state.auth.userEmail) &&
      state.auth.userEmail === import.meta.env.REACT_APP_ADMIN_EMAIL
  );

// Shows its content only to the admin, and nothing to other people
function AdminRoute({ children }) {
  return useIsAdmin() ? children : null;
}

// The same for a whole page, with a message for other people
export const AdminRouteLink = ({ children }) => {
  const isAdmin = useIsAdmin();
  const { isReady, isAuthauthenticate } = useSelector((state) => state.auth);

  if (isAdmin) return children;
  return (
    <main className="tw">
      {isReady ? (
        <Message
          word="Staff only"
          title="You can't open this page"
          text="Only the owner of the shop can see it."
          actions={[
            ["Back to home", "/"],
            ...(isAuthauthenticate ? [] : [["Log in", "/login"]]),
          ]}
        />
      ) : (
        <Loading />
      )}
    </main>
  );
};

export default AdminRoute;
