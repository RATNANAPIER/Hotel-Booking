import React from "react";
import Navbar from "./Components/Navbar";
import { Route, Routes, useLocation } from "react-router-dom";
import Home from "./Components/pages/Home";
import Footer from "./Components/Footer";
import AllRooms from "./Components/pages/AllRooms";
import RoomDetails from "./Components/pages/RoomDetails";
import MyBookings from "./Components/pages/MyBookings";
import HotelReg from "./Components/HotelReg";
import Layout from "./Components/pages/hotelOwner/Layout";
import Dashboard from "./Components/pages/hotelOwner/Dashboard";
import AddRoom from "./Components/pages/hotelOwner/AddRoom";
import ListRoom from "./Components/pages/hotelOwner/ListRoom";
const App = () => {
  // useLocation=>> gives you access to the current URL location
  // object. It allows a component to react to route changes without
  // manually inspecting the browser URL.
  const isOwnerPath = useLocation().pathname.includes("owner");
  return (
    <div>
      {!isOwnerPath && <Navbar />}
      {false && <HotelReg />}
      <div className="min-h-[70vh]">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/rooms" element={<AllRooms />} />
          <Route path="/rooms/:id" element={<RoomDetails />} />
          <Route path="/my-bookings" element={<MyBookings />} />
          <Route path="/owner" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="add-room" element={<AddRoom />} />
            <Route path="list-room" element={<ListRoom />} />
          </Route>
        </Routes>
      </div>
      <Footer />
    </div>
  );
};

export default App;
