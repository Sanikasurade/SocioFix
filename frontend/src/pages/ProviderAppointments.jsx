// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const ProviderAppointments = () => {
//   const [appointments, setAppointments] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const storedUser = JSON.parse(localStorage.getItem("user"));
//   const serviceProviderId = storedUser?._id;

//   useEffect(() => {
//     const fetchAppointments = async () => {
//       try {
//         const response = await axios.get(
//           `http://localhost:5000/api/appointment/providerappointments?serviceProviderId=${serviceProviderId}`
//         );
//         setAppointments(response.data);
//       } catch (error) {
//         console.error("Error fetching appointments", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     if (serviceProviderId) fetchAppointments();
//   }, [serviceProviderId]);

//   // ✅ Confirm handler
//   const handleConfirm = async (appointmentId) => {
//     try {
//       await axios.put(`http://localhost:5000/api/appointment/confirm/${appointmentId}`);
//       alert("Appointment confirmed. Email sent to the user.");

//       // Optionally refetch or update appointment list here
//       setAppointments((prev) =>
//         prev.map((appt) =>
//           appt._id === appointmentId ? { ...appt, confirmed: true } : appt
//         )
//       );
//     } catch (error) {
//       alert("Failed to confirm appointment.");
//       console.error(error);
//     }
//   };

//   return (
//     <div className="container mx-auto px-4 py-8 text-light dark:text-dark">
//       <h1 className="text-3xl font-bold mb-6 text-center">My Appointments</h1>
//       {loading ? (
//         <p>Loading appointments...</p>
//       ) : appointments.length === 0 ? (
//         <p>No appointments found.</p>
//       ) : (
//         <div className="overflow-x-auto">
//           <table className="min-w-full table-auto border text-sm">
//             <thead>
//               <tr className="bg-gray-200 dark:bg-slate-800 text-left">
//                 <th className="px-4 py-2">Name</th>
//                 <th className="px-4 py-2">Email</th>
//                 <th className="px-4 py-2">Contact</th>
//                 <th className="px-4 py-2">Date</th>
//                 <th className="px-4 py-2">Time</th>
//                 <th className="px-4 py-2">Description</th>
//                 <th className="px-4 py-2">Payment</th>
//                 <th className="px-4 py-2">Confirm</th>
//               </tr>
//             </thead>
//             <tbody>
//               {appointments.map((appt) => (
//                 <tr key={appt._id} className="border-b hover:bg-gray-50 dark:hover:bg-slate-700">
//                   <td className="px-4 py-2">{appt.name}</td>
//                   <td className="px-4 py-2">{appt.user_email}</td>
//                   <td className="px-4 py-2">{appt.contact}</td>
//                   <td className="px-4 py-2">{appt.date}</td>
//                   <td className="px-4 py-2">{appt.time}</td>
//                   <td className="px-4 py-2">{appt.issueDescription}</td>
//                   <td className="px-4 py-2">{appt.paymentMode}</td>
//                   <td className="px-4 py-2">
//                     <button
//                       onClick={() => handleConfirm(appt._id)}
//                       className={`${
//                         appt.confirmed
//                          ? "bg-gray-500 cursor-not-allowed"
//                           : "bg-green-600 hover:bg-green-700"
//                       } text-white px-3 py-1 rounded`}
//                       disabled={appt.confirmed}
//                     >
//                       {appt.confirmed ? "Confirmed" : "Confirm"}
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </div>
//   );
// };

// export default ProviderAppointments;


//working confirm apt code final


// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const ProviderAppointments = () => {
//   const [appointments, setAppointments] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [imageMap, setImageMap] = useState({}); // For storing fetched image URLs

//   const storedUser = JSON.parse(localStorage.getItem("user"));
//   const serviceProviderId = storedUser?._id;

//   useEffect(() => {
//     const fetchAppointments = async () => {
//       try {
//         const response = await axios.get(
//           `http://localhost:5000/api/appointment/providerappointments?serviceProviderId=${serviceProviderId}`
//         );
//         setAppointments(response.data);

//         // Fetch images for all appointments with an issueImage
//         response.data.forEach((appt) => {
//           if (appt.issueImage) {
//             fetch(`http://localhost:5000/api/appointment/getIssueImage/${appt.issueImage}`)
//               .then((res) => res.json())
//               .then((data) => {
//                 setImageMap((prevMap) => ({
//                   ...prevMap,
//                   [appt._id]: data.image,
//                 }));
//               })
//               .catch((err) => console.error("Error loading image:", err));
//           }
//         });
//       } catch (error) {
//         console.error("Error fetching appointments", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     if (serviceProviderId) fetchAppointments();
//   }, [serviceProviderId]);

//   const handleStatusChange = async (appointmentId, newStatus) => {
//     try {
//       const response = await axios.patch(`http://localhost:5000/api/appointment/update-status/${appointmentId}`, {
//         status: newStatus,
//       });

//       if (response.status === 200) {
//         alert(
//           newStatus === "Confirmed"
//             ? "Appointment confirmed. Email sent to the user."
//             : "Appointment cancelled. Email sent to the user."
//         );

//         setAppointments((prev) =>
//           prev.map((appt) =>
//             appt._id === appointmentId ? { ...appt, status: newStatus } : appt
//           )
//         );
//       } else {
//         alert("Failed to update status.");
//       }
//     } catch (error) {
//       alert("Failed to update appointment.");
//       console.error(error);
//     }
//   };

//   return (
//     <div className="container mx-auto px-4 py-8 text-light dark:text-dark">
//       <h1 className="text-3xl font-bold mb-6 text-center">My Appointments</h1>
//       {loading ? (
//         <p>Loading appointments...</p>
//       ) : appointments.length === 0 ? (
//         <p>No appointments found.</p>
//       ) : (
//         <div className="overflow-x-auto">
//           <table className="min-w-full table-auto border text-sm">
//             <thead>
//               <tr className="bg-gray-200 dark:bg-slate-800 text-left">
//                 <th className="px-4 py-2">Name</th>
//                 <th className="px-4 py-2">Email</th>
//                 <th className="px-4 py-2">Contact</th>
//                 <th className="px-4 py-2">Date</th>
//                 <th className="px-4 py-2">Time</th>
//                 <th className="px-4 py-2">Description</th>
//                 <th className="px-4 py-2">Payment</th>
//                 <th className="px-4 py-2">Issue Image</th>
//                 <th className="px-4 py-2">Status</th>
//                 <th className="px-4 py-2">Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {appointments.map((appt) => (
//                 <tr key={appt._id} className="border-b hover:bg-gray-50 dark:hover:bg-slate-700">
//                   <td className="px-4 py-2">{appt.name}</td>
//                   <td className="px-4 py-2">{appt.user_email}</td>
//                   <td className="px-4 py-2">{appt.contact}</td>
//                   <td className="px-4 py-2">{appt.date}</td>
//                   <td className="px-4 py-2">{appt.time}</td>
//                   <td className="px-4 py-2">{appt.issueDescription}</td>
//                   <td className="px-4 py-2">{appt.paymentMode}</td>
//                   <td className="px-4 py-2">
//                     {imageMap[appt._id] ? (
//                       <img
//                         src={imageMap[appt._id]}
//                         alt="Issue"
//                         className="w-20 h-20 object-cover rounded"
//                       />
//                     ) : (
//                       "No Image"
//                     )}
//                   </td>
//                   <td className="px-4 py-2 font-semibold">{appt.status}</td>
//                   <td className="px-4 py-2 flex gap-2">
                  


// <button
//   onClick={() => handleStatusChange(appt._id, "Confirmed")}
//   className={`${
//     appt.status === "Not Confirmed"
//       ? "bg-green-600 hover:bg-green-700"
//       : "bg-gray-400 cursor-not-allowed"
//   } text-white px-3 py-1 rounded mr-2`}
//   disabled={appt.status !== "Not Confirmed"}
// >
//   {appt.status === "Confirmed" ? "Confirmed" : "Confirm"}
// </button>

// <button
//   onClick={() => handleStatusChange(appt._id, "Cancelled")}
//   className={`${
//     appt.status === "Not Confirmed"
//       ? "bg-red-600 hover:bg-red-700"
//       : "bg-gray-400 cursor-not-allowed"
//   } text-white px-3 py-1 rounded`}
//   disabled={appt.status !== "Not Confirmed"}
// >
//   {appt.status === "Cancelled" ? "Cancelled" : "Cancel"}
// </button>


//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </div>
//   );
// };

// export default ProviderAppointments;



//final working code with the img zoom 
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Dialog, DialogContent, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

const ProviderAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [imageMap, setImageMap] = useState({});
  const [open, setOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  const storedUser = JSON.parse(localStorage.getItem("user"));
  const serviceProviderId = storedUser?._id;

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5000/api/appointment/providerappointments?serviceProviderId=${serviceProviderId}`
        );
        setAppointments(response.data);

        response.data.forEach((appt) => {
          if (appt.issueImage) {
            fetch(`http://localhost:5000/api/appointment/getIssueImage/${appt.issueImage}`)
              .then((res) => res.json())
              .then((data) => {
                setImageMap((prevMap) => ({
                  ...prevMap,
                  [appt._id]: data.image,
                }));
              })
              .catch((err) => console.error("Error loading image:", err));
          }
        });
      } catch (error) {
        console.error("Error fetching appointments", error);
      } finally {
        setLoading(false);
      }
    };

    if (serviceProviderId) fetchAppointments();
  }, [serviceProviderId]);

  const handleStatusChange = async (appointmentId, newStatus) => {
    try {
      const response = await axios.patch(`http://localhost:5000/api/appointment/update-status/${appointmentId}`, {
        status: newStatus,
      });

      if (response.status === 200) {
        alert(
          newStatus === "Confirmed"
            ? "Appointment confirmed. Email sent to the user."
            : "Appointment cancelled. Email sent to the user."
        );

        setAppointments((prev) =>
          prev.map((appt) =>
            appt._id === appointmentId ? { ...appt, status: newStatus } : appt
          )
        );
      } else {
        alert("Failed to update status.");
      }
    } catch (error) {
      alert("Failed to update appointment.");
      console.error(error);
    }
  };

  const handleImageClick = (imageSrc) => {
    setSelectedImage(imageSrc);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedImage(null);
  };

  return (
    <div className="container mx-auto px-4 py-8 text-light dark:text-dark">
      <h1 className="text-3xl font-bold mb-6 text-center">My Appointments</h1>
      {loading ? (
        <p>Loading appointments...</p>
      ) : appointments.length === 0 ? (
        <p>No appointments found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full table-auto border text-sm">
            <thead>
              <tr className="bg-gray-200 dark:bg-slate-800 text-left">
                <th className="px-4 py-2">Name</th>
                <th className="px-4 py-2">Email</th>
                <th className="px-4 py-2">Contact</th>
                <th className="px-4 py-2">Date</th>
                <th className="px-4 py-2">Time</th>
                <th className="px-4 py-2">Description</th>
                <th className="px-4 py-2">Payment</th>
                <th className="px-4 py-2">Issue Image</th>
                <th className="px-4 py-2">Status</th>
                <th className="px-4 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((appt) => (
                <tr key={appt._id} className="border-b hover:bg-gray-50 dark:hover:bg-slate-700">
                  <td className="px-4 py-2">{appt.name}</td>
                  <td className="px-4 py-2">{appt.user_email}</td>
                  <td className="px-4 py-2">{appt.contact}</td>
                  <td className="px-4 py-2">{appt.date}</td>
                  <td className="px-4 py-2">{appt.time}</td>
                  <td className="px-4 py-2">{appt.issueDescription}</td>
                  <td className="px-4 py-2">{appt.paymentMode}</td>
                  <td className="px-4 py-2">
                    {imageMap[appt._id] ? (
                      <img
                        src={imageMap[appt._id]}
                        alt="Issue"
                        className="w-20 h-20 object-cover rounded cursor-pointer"
                        onClick={() => handleImageClick(imageMap[appt._id])}
                      />
                    ) : (
                      "No Image"
                    )}
                  </td>
                  <td className="px-4 py-2 font-semibold">{appt.status}</td>
                  <td className="px-4 py-2 flex gap-2">
                    <button
                      onClick={() => handleStatusChange(appt._id, "Confirmed")}
                      className={`${
                        appt.status === "Not Confirmed"
                          ? "bg-green-600 hover:bg-green-700"
                          : "bg-gray-400 cursor-not-allowed"
                      } text-white px-3 py-1 rounded mr-2`}
                      disabled={appt.status !== "Not Confirmed"}
                    >
                      {appt.status === "Confirmed" ? "Confirmed" : "Confirm"}
                    </button>

                    <button
                      onClick={() => handleStatusChange(appt._id, "Cancelled")}
                      className={`${
                        appt.status === "Not Confirmed"
                          ? "bg-red-600 hover:bg-red-700"
                          : "bg-gray-400 cursor-not-allowed"
                      } text-white px-3 py-1 rounded`}
                      disabled={appt.status !== "Not Confirmed"}
                    >
                      {appt.status === "Cancelled" ? "Cancelled" : "Cancel"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Image Modal */}
      <Dialog open={open} onClose={handleClose}>
        <DialogContent>
          <IconButton
            aria-label="close"
            onClick={handleClose}
            sx={{ position: "absolute", right: 8, top: 8 }}
          >
            <CloseIcon />
          </IconButton>
          {selectedImage && (
            <img src={selectedImage} alt="Issue Full" style={{ width: "100%", height: "auto" }} />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ProviderAppointments;
