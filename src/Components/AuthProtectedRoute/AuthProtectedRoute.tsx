import { useContext, type ReactNode } from "react";
import { TokenContext } from "../../context/TokenContext";
import { Navigate } from "react-router-dom";

export default function AuthProtectedRoute({
  children,
}: {
  children: ReactNode;
}) {
  const { userToken } = useContext(TokenContext);

  if (userToken) {
    console.log("Token", userToken);
    return <Navigate to={"/feed"} />;
  } else {
    return children;
  }
}
