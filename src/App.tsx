import { RouterProvider } from "react-router-dom";
import "./App.css";
import router from "./Routes/Routes";
import { Toaster } from "react-hot-toast";
import { TokenContextprovider } from "./context/TokenContext";
import { UserDataProvider } from "./context/UserDataContext";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query"


const queryClient = new QueryClient()



function App() {
  return (
    <>
    <QueryClientProvider client={queryClient}>
      
       <TokenContextprovider>

       <UserDataProvider>

        <RouterProvider router={router} />
       <Toaster />
       
       </UserDataProvider>
       
      </TokenContextprovider>

    </QueryClientProvider>
     
      

    </>
  );
}

export default App;
