// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// // Pages
// import Home from "./pages/Home";
// import Profile from "./pages/Profile";
// import Login from "./pages/Login";
// import Signup from "./pages/Signup";
// import ForgotPassword from "./pages/ForgotPassword.jsx";
// import VideoPage from "./pages/VideoPage";
// import WatchPage from "./pages/WatchPage";


// // Components
// import ChannelPage from "./components/ChannelPage.jsx";

// export default function App() {
//   return (
//     <div className="app">
//       <Router>
//         <Routes>

//           <Route path="/" element={<Home />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/signup" element={<Signup />} />
//           <Route path="/forgot-password" element={<ForgotPassword />} />

//           <Route path="/profile" element={<Profile />} />
//           <Route path="/channelpage" element={<ChannelPage />} />

//           <Route path="/video/:id" element={<VideoPage />} />
//           <Route path="/watch" element={<WatchPage />} />

//         </Routes>
//       </Router>
//     </div>
//   );
// }

// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// import Home from "./Pages/Home";
// import Profile from "./Pages/Profile";
// import Login from "./Pages/Login";
// import Signup from "./Pages/Signup";
// import ForgotPassword from "./Pages/ForgotPassword";
// import VideoPage from "./Pages/VideoPage";
// import WatchPage from "./Pages/WatchPage";

// import Channelpage from "./components/Channelpage";

// export default function App() {
//   return (
//     <div className="app">
//       <Router>
//         <Routes>

//           <Route path="/" element={<Home />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/signup" element={<Signup />} />
//           <Route path="/forgot-password" element={<ForgotPassword />} />

//           <Route path="/profile" element={<Profile />} />
//           <Route path="/channelpage" element={<Channelpage />} />

//           <Route path="/video/:id" element={<VideoPage />} />
//           <Route path="/watch" element={<WatchPage />} />

//         </Routes>
//       </Router>
//     </div>
//   );
// }


// import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// import Home from "./Pages/Home";
// import Profile from "./Pages/Profile";
// import Login from "./Pages/Login";
// import Signup from "./Pages/Signup";
// import ForgotPassword from "./Pages/ForgotPassword";
// import VideoPage from "./Pages/VideoPage";
// import WatchPage from "./Pages/WatchPage";
// import Channelpage from "./components/Channelpage";

// // 🔐 Check if user is logged in
// const isAuthenticated = () => {
//   return localStorage.getItem("token"); // you can replace with real auth later
// };

// // 🔐 Protected Route
// const ProtectedRoute = ({ children }) => {
//   return isAuthenticated() ? children : <Navigate to="/login" />;
// };

// export default function App() {
//   return (
//     <div className="app">
//       <Router>
//         <Routes>

//           {/* Default → Login */}
//           <Route path="/" element={<Navigate to="/login" />} />

//           {/* Public Routes */}
//           <Route 
//             path="/login" 
//             element={
//               isAuthenticated() ? <Navigate to="/home" /> : <Login />
//             } 
//           />
//           <Route path="/signup" element={<Signup />} />
//           <Route path="/forgot-password" element={<ForgotPassword />} />

//           {/* Protected Routes */}
//           <Route 
//             path="/home" 
//             element={
//               <ProtectedRoute>
//                 <Home />
//               </ProtectedRoute>
//             } 
//           />

//           <Route 
//             path="/profile" 
//             element={
//               <ProtectedRoute>
//                 <Profile />
//               </ProtectedRoute>
//             } 
//           />

//           <Route 
//             path="/channelpage" 
//             element={
//               <ProtectedRoute>
//                 <Channelpage />
//               </ProtectedRoute>
//             } 
//           />

//           <Route 
//             path="/video/:id" 
//             element={
//               <ProtectedRoute>
//                 <VideoPage />
//               </ProtectedRoute>
//             } 
//           />

//           <Route 
//             path="/watch" 
//             element={
//               <ProtectedRoute>
//                 <WatchPage />
//               </ProtectedRoute>
//             } 
//           />

//         </Routes>
//       </Router>
//     </div>
//   );
// }


// import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// import Home from "./Pages/Home";
// import Profile from "./Pages/Profile";
// import Login from "./Pages/Login";
// import Signup from "./Pages/Signup";
// import ForgotPassword from "./Pages/ForgotPassword";
// import VideoPage from "./Pages/VideoPage";
// import WatchPage from "./Pages/WatchPage";
// import Channelpage from "./components/Channelpage";

// import Subscriptions from "./Pages/Subscriptions";
// import History from "./Pages/History";
// import WatchLater from "./Pages/WatchLater";
// import LikedVideos from "./Pages/LikedVideos";

// export default function App() {
//   return (
//     <Router>
//       <Routes>
//         {/* Default route */}
//         <Route path="/" element={<Navigate to="/login" />} />

//         <Route path="/home" element={<Home />} />
//         <Route path="/profile" element={<Profile />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/signup" element={<Signup />} />
//         <Route path="/forgot" element={<ForgotPassword />} />
//         <Route path="/video" element={<VideoPage />} />
//         <Route path="/watch" element={<WatchPage />} />
//         <Route path="/channel" element={<Channelpage />} />
//         <Route path="/subscriptions" element={<Subscriptions />} />
//         <Route path="/history" element={<History />} />
//         <Route path="/watchlater" element={<WatchLater />} />
//         <Route path="/liked" element={<LikedVideos />} />
//       </Routes>
//     </Router>
//   );
// }



import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Home from "./Pages/Home";
import Profile from "./Pages/Profile";
import Login from "./Pages/Login";
import Signup from "./Pages/Signup";
import ForgotPassword from "./Pages/ForgotPassword";
import VideoPage from "./Pages/VideoPage";
import WatchPage from "./Pages/WatchPage";
import Channelpage from "./components/Channelpage";

import Subscriptions from "./Pages/Subscriptions";
import History from "./Pages/History";
import WatchLater from "./Pages/WatchLater";
import LikedVideos from "./Pages/LikedVideos";

// ✅ Check login (token exists or not)
const isAuthenticated = () => {
  return localStorage.getItem("token") !== null;
};

// ✅ Protected Route Component
const ProtectedRoute = ({ children }) => {
  return isAuthenticated() ? children : <Navigate to="/login" />;
};

export default function App() {
  return (
    <Router>
      <Routes>

        {/* Default route */}
        <Route path="/" element={<Navigate to="/login" />} />

        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot" element={<ForgotPassword />} />

        {/* Protected Routes */}
        <Route path="/home" element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        } />

        <Route path="/profile" element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        } />

        <Route path="/video" element={
          <ProtectedRoute>
            <VideoPage />
          </ProtectedRoute>
        } />

        <Route path="/watch" element={
          <ProtectedRoute>
            <WatchPage />
          </ProtectedRoute>
        } />

        <Route path="/channel" element={
          <ProtectedRoute>
            <Channelpage />
          </ProtectedRoute>
        } />

        <Route path="/subscriptions" element={
          <ProtectedRoute>
            <Subscriptions />
          </ProtectedRoute>
        } />

        <Route path="/history" element={
          <ProtectedRoute>
            <History />
          </ProtectedRoute>
        } />

        <Route path="/watchlater" element={
          <ProtectedRoute>
            <WatchLater />
          </ProtectedRoute>
        } />

        <Route path="/liked" element={
          <ProtectedRoute>
            <LikedVideos />
          </ProtectedRoute>
        } />

      </Routes>
    </Router>
  );
}