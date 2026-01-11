import React from "react";
import { Route, Routes} from "react-router-dom";
import App from "./App";
import {
  Dashboard,
  Team,
  Invoices,
  Appointments,
  Contacts,
  Form,
  Bar,
  Line,
  Pie,
  FAQ,
  Geography,
  Calendar,
  Stream,
} from "./scenes";


const AdminRouter = () => {


  return (
      <Routes>
        
        <Route path="/admin" element={<App />}>
          <Route index element={<Dashboard />} />
          <Route path="/admin/serviceProviders" element={<Team />} />
          <Route path="societyMembers" element={<Contacts />} />
          <Route path="appointments" element={<Appointments />} />
          <Route path="commonArea" element={<Invoices />} />
          <Route path="feedbacks" element={<Form />} />
          <Route path="calendar" element={<Calendar />} />
          <Route path="bar" element={<Bar />} />
          <Route path="pie" element={<Pie />} />
          <Route path="stream" element={<Stream />} />
          <Route path="line" element={<Line />} />
          <Route path="faq" element={<FAQ />} />
          <Route path="geography" element={<Geography />} />
        </Route>
      </Routes>
  );
};

export default AdminRouter;
