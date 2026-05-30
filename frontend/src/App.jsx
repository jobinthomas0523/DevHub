
import './App.css'
import { Routes, Route } from 'react-router-dom';
import Auth from './pages/Auth.jsx';
import LandingPage from './pages/LandingPage.jsx';
import PageNotFound from './pages/PageNotFound.jsx';
import Chat from './users/pages/Chat.jsx';
import CreateProject from './users/pages/CreateProject.jsx';
import Dashboard from './users/pages/Dashboard.jsx';
import Explore from './users/pages/Explore.jsx';
import Notifications from './users/pages/Notifications.jsx';
import ViewProfile from './users/pages/ViewProfile.jsx';
import ViewProject from './users/pages/ViewProject.jsx';
import MyPost from './users/pages/MyPost.jsx';
import AdminDashboard from './admin/pages/AdminDashboard.jsx';
import AdminManageProjects from './admin/pages/AdminManageProjects.jsx';
import AdminManageUsers from './admin/pages/AdminManageUsers.jsx';
import AdminManageChat from './admin/pages/AdminManageChat.jsx';
import AdminProfile from './admin/pages/AdminProfile.jsx';
import ExpertDashboard from './Expert/pages/ExpertDashboard.jsx';
import ExpertProfile from './Expert/pages/ExpertProfile.jsx';
import ExpertRequests from './Expert/pages/ExpertRequest.jsx';
import ExpertProjects from './Expert/pages/ExpertProjects.jsx';
import ExpertChat from './Expert/pages/ExpertChat.jsx';
import ExpertEarnings from './Expert/pages/ExpertEarnings.jsx';
import ExpertFeed from './Expert/pages/ExpertFeed.jsx';
import AdminManagePosts from './admin/pages/AdminManagePosts.jsx';
import AdminRevenue from './admin/pages/AdminRevenue.jsx';
import PaymentSuccess from './users/pages/PaymentSuccess.jsx';
import PaymentCancel from './users/pages/PaymentCancel.jsx';



function App() {
  return (
    <Routes>

      <Route path='/' element={<LandingPage />} />
      <Route path="/register" element={<Auth register={true} />} />
      <Route path="/login" element={<Auth />} />
      <Route path='*' element={<PageNotFound/>}/>

      {/* Users */}

      <Route path='/chat' element={<Chat/>}/>
      <Route path='/create/project' element={<CreateProject/>}/>
      <Route path='/dashboard' element={<Dashboard/>}/>
      <Route path='/explore' element={<Explore/>}/>
      <Route path='/notification' element={<Notifications/>}/>
      <Route path='/profile/:id' element={<ViewProfile/>}/>
      <Route path='/project/:id' element={<ViewProject/>}/>
      <Route path='/myposts' element={<MyPost/>} />
      <Route path='/expert/:id' element={<ExpertProfile/>}/>
      <Route path="/payment-success" element={<PaymentSuccess />}/>
      <Route path="/payment-cancel" element={<PaymentCancel />}/>


      {/* Admin */}
      <Route path='/admin-dashboard' element={<AdminDashboard/>}/>
      <Route path='/admin-managepost' element={<AdminManagePosts/>}/>
      <Route path='admin-manageprojects' element={<AdminManageProjects/>}/>
      <Route path='/admin-manageusers' element={<AdminManageUsers/>}/>
      <Route path='admin-managechat' element={<AdminManageChat/>}/>
      <Route path='admin-revenue' element={<AdminRevenue/>}/>
      <Route path='/admin-profile' element={<AdminProfile/>}/>

      {/* Experts */}

      <Route path='/expert/dashboard' element={<ExpertDashboard/>}/>
      
      <Route path='/expert/requests' element={<ExpertRequests/>}/>
      <Route path='/expert/projects' element={<ExpertProjects/>}/>
      <Route path='/expert/messages' element={<ExpertChat/>}/>
      <Route path='/expert/earnings' element={<ExpertEarnings/>}/>
      <Route path='/expert/profile' element={<ExpertProfile/>}/>
      <Route path='/expert/feed' element={<ExpertFeed/>}/>
    </Routes>
  )
}

export default App
