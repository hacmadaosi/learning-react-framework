import {BrowserRouter, Route, Routes} from "react-router"
import SignUpPage from "./pages/SignUpPage"
import { SignInPage } from "./pages/SignInPage"
import { ChatAppPage } from "./pages/ChatAppPage"
import { Toaster } from "sonner"
import ProtectedRoute from "./components/auth/protectedRoute"


function App() {

  return (
    <>
      <Toaster richColors />
      <BrowserRouter>
        <Routes>
          {/* Public routes */}
          <Route path="/signin" element={<SignInPage/>}/>
          <Route path="/signup" element={<SignUpPage/>}/>
          
          {/* Protected routes */}
          <Route element={<ProtectedRoute/>}><Route path="/" element={<ChatAppPage/>}/></Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
