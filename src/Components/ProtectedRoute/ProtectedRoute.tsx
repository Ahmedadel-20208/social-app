import { useContext, type ReactNode } from "react";
import { TokenContext } from "../../context/TokenContext";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }: { children: ReactNode }) {
  const { userToken } = useContext(TokenContext);

  if (!userToken) {
    return <Navigate to={"/auth/login"} />;
  } else {
    return children;
  }
}
