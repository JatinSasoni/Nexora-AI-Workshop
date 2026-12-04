import { Route, Routes } from "react-router-dom";
import Home from "./Pages/Home";
import Layout from "./Pages/Layout";
import Dashboard from "./Pages/Dashboard";
import WriteArticle from "./Pages/WriteArticle";
import BlogTitles from "./Pages/BlogTitles";
import GenerateImages from "./Pages/GenerateImages";
import RemoveBackground from "./Pages/RemoveBackground";
import RemoveObject from "./Pages/RemoveObject";
import ReviewResume from "./Pages/ReviewResume";
import Community from "./Pages/Community";
import Plans from "./Pages/Plans";
import ResumeMatch from "./Pages/ResumeMatch";
import { Toaster } from "react-hot-toast";
import ErrorPage from "./Pages/ErrorPage";

const App = () => {
  return (
    <div>
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: "#10162a",
            color: "#f4f6ff",
            border: "1px solid rgb(255 255 255 / 0.14)",
            borderRadius: "12px",
            fontFamily: "Geist, system-ui, sans-serif",
            fontSize: "14px",
          },
        }}
      />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/ai" element={<Layout />} errorElement={<ErrorPage />}>
          <Route index element={<Dashboard />} />
          <Route path="write-article" element={<WriteArticle />} />
          <Route path="blog-titles" element={<BlogTitles />} />
          <Route path="generate-images" element={<GenerateImages />} />
          <Route path="remove-background" element={<RemoveBackground />} />
          <Route path="remove-object" element={<RemoveObject />} />
          <Route path="review-resume" element={<ReviewResume />} />
          <Route path="resume-match" element={<ResumeMatch />} />
          <Route path="community" element={<Community />} />
          <Route path="plans" element={<Plans />} />
        </Route>
        <Route path="*" element={<ErrorPage />} />
      </Routes>
    </div>
  );
};

export default App;
