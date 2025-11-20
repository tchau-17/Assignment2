/*Assignment1 - Thai Chau Dao - 301420688 - Sept 23, 2025 */
import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from './src/components/Layout';
import Aboutme from './src/aboutme';
import Contact from './src/contact';
import Project from './src/projectspage';
import Service from './src/service';
import Home from './src/components/homepage';
import Signin from "./src/components/Signin.jsx";
import Signup from "./src/components/Signup.jsx";

import Profile from './user/Profile';
import EditProfile from './user/EditProfile';
import DeleteUser from './user/DeleteUser';

const MainRouter = () => {
    return (
        <Routes>
            {/* Layout wrapper */}
            <Route path="/" element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="homepage" element={<Home />} />
                <Route path="aboutme" element={<Aboutme />} />
                <Route path="projectspage" element={<Project />} />
                <Route path="contact" element={<Contact />} />
                <Route path="service" element={<Service />} />
            </Route>

            {/* Auth */}
            <Route path="/signin" element={<Signin />} />
            <Route path="/signup" element={<Signup />} />

            {/* User Profile Routes */}
            <Route path="/user/:userId" element={<Profile />} />
            <Route path="/user/:userId/edit" element={<EditProfile />} />
            <Route path="/user/:userId/delete" element={<DeleteUser />} />
        </Routes>
    );
};

export default MainRouter;
