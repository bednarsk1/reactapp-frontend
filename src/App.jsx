import { Routes, Route, Navigate } from "react-router-dom";
import RootLayout from "./layouts/RootLayout";
import Home from "./pages/Home";
import Lab01 from "./pages/Lab01";
import Lab02 from "./pages/Lab02";
import Lab3Page from "./pages/Lab3Page";
import Lab04 from "./pages/Lab04";
import Lab05 from "./pages/Lab05";
import AddForm from "./forms/AddForm";
import EditForm from "./forms/EditForm";
import AppProvider from "./data/AppProvider";
import UserDetails from "./components/UserDetails";
import PostComments from "./components/PostComments";

function App() {
  return (
    <AppProvider>
      <Routes>
        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route element={<RootLayout />}>
          <Route path="home" element={<Home />} />
          <Route path="lab01" element={<Lab01 />} />
          <Route path="lab02" element={<Lab02 />} />
          <Route path="lab02/:id" element={<Lab02 />} />
          <Route path="lab03" element={<Lab3Page />} />
          <Route path="lab04" element={<Lab04 />} />
          <Route path="/lab04/add" element={<AddForm />} />
          <Route path="/lab04/edit/:id" element={<EditForm />} />
          <Route
            path="/lab04/edit"
            element={<p className="text-danger">Brak ID osoby do edycji.</p>}
          />
          <Route path="lab05" element={<Lab05 />} />
          <Route path="lab5/users/:id" element={<UserDetails />} />
          <Route path="lab5/posts/:id/comments" element={<PostComments />} />
        </Route>
      </Routes>
    </AppProvider>
  );
}

export default App;
