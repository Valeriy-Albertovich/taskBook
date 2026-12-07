import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import TopicList from "./pages/TopicList.jsx";
import Topic from "./pages/Topic.jsx";
import Theory from "./pages/Theory.jsx";
import Current from "./pages/Current.jsx";
import SetView from "./pages/SetView.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/set" element={<SetView />} />
      <Route element={<Layout />}>
        <Route path="/" element={<TopicList />} />
        <Route path="/topic/:slug" element={<Topic />} />
        <Route path="/learn/:section/:slug" element={<Theory />} />
        <Route path="/current" element={<Current />} />
      </Route>
    </Routes>
  );
}