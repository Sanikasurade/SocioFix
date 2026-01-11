// import React, { useState, useEffect } from "react";
// import { Box, Typography, useTheme } from "@mui/material";
// import { Header } from "../../components";
// import { DataGrid } from "@mui/x-data-grid";
// import { mockDataInvoices } from "../../data/mockData";
// import axios from "axios";// 
// import { tokens } from "../../theme";

// const Issues = () => {
//   const theme = useTheme();
//   const colors = tokens(theme.palette.mode);
//      const [issues, setIssues] = useState([]);
//      const [open, setOpen] = useState(false);
//      //const [statusFilter, setStatusFilter] = useState("All");

//      //const [selectedImage, setSelectedImage] = useState(null);
 
//       useEffect(() => {
//          axios
//            .get("http://localhost:5000/api/issue/getIssues")
//            .then((response) => {
//              if (Array.isArray(response.data)) {
//                setIssues(response.data);
//              } else {
//                console.error("Unexpected response format:", response.data);
//              }
//            })
//            .catch((error) => console.error("Error fetching users:", error));
//        }, []);

//        const handleStatusChange = (id, currentStatus) => {
//         const statuses = ["Pending", "In Progress", "Resolved"];
//         const nextStatus = statuses[(statuses.indexOf(currentStatus) + 1) % statuses.length];
      
//         axios
//           .put(`http://localhost:5000/api/issue/updateStatus/${id}`, { status: nextStatus })
//           .then((res) => {
//             setIssues((prevIssues) =>
//               prevIssues.map((issue) =>
//                 issue._id === id ? { ...issue, issueStatus: nextStatus } : issue
//               )
//             );
//             toast.success(`Status updated to "${nextStatus}"`);
//           })
//           .catch((err) => {
//             console.error("Error updating status", err);
//             toast.error("Failed to update status");
//           });
//       };
      
     
//          const columns = [
//            { field: "_id", headerName: "ID", flex: 1 },
//            { field: "name", headerName: "Society Member Name", flex: 1 },
//            { field: "contact", headerName: "Contact Number", flex: 1 },
//            { field: "email", headerName: "Email", flex: 1 },
//            { field: "flatNo", headerName: "Flat Number", flex: 1 },
//            { field: "issueCategory", headerName: "Issue Category", flex: 1 },
//            { field: "location", headerName: "Location", flex: 1 },
//            { field: "description", headerName: "Issue Description", flex: 1 },
//            { field: "urgency", headerName: "Urgency", flex: 1 },
//            { field: "date", headerName: "Date", flex: 1 },
//            {
//             field: "issueStatus",
//             headerName: "Status",
//             flex: 1,
//             renderCell: (params) => {
//               const { issueStatus = "Pending", _id } = params.row;
//               let bgColor = "#f0ad4e"; // Pending
//               if (issueStatus === "In Progress") bgColor = "#5bc0de";
//               else if (issueStatus === "Resolved") bgColor = "#5cb85c";
          
//               return (
//                 <button
//                   onClick={() => handleStatusChange(_id, issueStatus)}
//                   style={{
//                     padding: "5px 10px",
//                     backgroundColor: bgColor,
//                     border: "none",
//                     borderRadius: "5px",
//                     color: "#fff",
//                     cursor: "pointer",
//                   }}
//                 >
//                   {issueStatus}
//                 </button>
//               );
//             },
//           },
          
          
//          ];
//   return (
//     <Box m="20px">
//       <Header title="Issues" subtitle="Common Area Issues" />
//       <Box
//         mt="40px"
//         height="75vh"
//         maxWidth="100%"
//         sx={{
//           "& .MuiDataGrid-root": { border: "none" },
//           "& .MuiDataGrid-cell": { border: "none" },
//           "& .MuiDataGrid-columnHeaders": { backgroundColor: colors.blueAccent[700] },
//           "& .MuiDataGrid-footerContainer": { backgroundColor: colors.blueAccent[700] },
//         }}
//       >
//         {/* <Box mb={2}>
//   <label>Status Filter: </label>
//   <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
//     <option value="All">All</option>
//     <option value="Pending">Pending</option>
//     <option value="In Progress">In Progress</option>
//     <option value="Resolved">Resolved</option>
//   </select>
// </Box> */}

//         <DataGrid 
//           rows={issues.length > 0 ? issues : []} 
//           columns={columns} 
//           pageSize={10} 
//           //checkboxSelection 
//           getRowId={(row) => row._id} 
//           hideFooter
//         />
//       </Box>
//     </Box>
//   );
// };

// export default Issues;

import React, { useState, useEffect } from "react";
import { Box, Typography, useTheme, Button, Dialog, DialogContent, IconButton} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { Header } from "../../components";
import { DataGrid } from "@mui/x-data-grid";
import axios from "axios";
import { tokens } from "../../theme";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Issues = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const [issues, setIssues] = useState([]);
    const [open, setOpen] = useState(false);
    const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/issue/getIssues")
      .then((response) => {
        if (Array.isArray(response.data)) {
          setIssues(response.data);
        } else {
          console.error("Unexpected response format:", response.data);
        }
      })
      .catch((error) => console.error("Error fetching users:", error));
  }, []);

  const handleStatusChange = (id, currentStatus) => {
    const statuses = ["Pending", "In Progress", "Resolved"];
    const nextStatus = statuses[(statuses.indexOf(currentStatus) + 1) % statuses.length];

    axios
      .patch(`http://localhost:5000/api/issue/updateStatus/${id}`, { status: nextStatus })
      .then((res) => {
        setIssues((prevIssues) =>
          prevIssues.map((issue) =>
            issue._id === id ? { ...issue, issueStatus: nextStatus } : issue
          )
        );
        toast.success(`Status updated to "${nextStatus}"`);
      })
      .catch((err) => {
        console.error("Error updating status", err);
        toast.error("Failed to update status");
      });
  };

  const handleImageClick = (imageSrc) => {
    setSelectedImage(imageSrc);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedImage(null);
  };

  const columns = [
    { field: "_id", headerName: "ID", flex: 1 },
    { field: "name", headerName: "Society Member Name", flex: 1 },
    { field: "contact", headerName: "Contact Number", flex: 1 },
    { field: "email", headerName: "Email", flex: 1 },
    { field: "flatNo", headerName: "Flat Number", flex: 1 },
    { field: "issueCategory", headerName: "Issue Category", flex: 1 },
    { field: "location", headerName: "Location", flex: 1 },
    { field: "description", headerName: "Issue Description", flex: 1 },
    {
      field: "issueImage",
      headerName: "Issue Image",
      flex: 1,
      renderCell: ({ row }) => {
        const [imageSrc, setImageSrc] = useState(null);
        
        useEffect(() => {
          if (row.issueImage) {
            fetch(`http://localhost:5000/api/issue/getIssueImage/${row.issueImage}`)
              .then((res) => res.json())
              .then((data) => setImageSrc(data.image))
              .catch((err) => console.error("Error loading image:", err));
          }
        }, [row.issueImage]);

        return imageSrc ? (
          <img
            src={imageSrc}
            alt="Issue Image"
            style={{ width: 80, height: 50, objectFit: "cover", borderRadius: 5, cursor: "pointer" }}
            onClick={() => handleImageClick(imageSrc)}
          />
        ) : (
          <Typography color="error">No Image</Typography>
        );
      },
    },
    { field: "urgency", headerName: "Urgency", flex: 1 },
    { field: "date", headerName: "Date", flex: 1 },
    {
      field: "issueStatus",
      headerName: "Status",
      flex: 1,
      renderCell: (params) => {
        const { issueStatus = "Pending", _id } = params.row;
        let bgColor = "#f0ad4e"; // Pending
        if (issueStatus === "In Progress") bgColor = "#5bc0de";
        else if (issueStatus === "Resolved") bgColor = "#5cb85c";

        return (
          <button
            onClick={() => handleStatusChange(_id, issueStatus)}
            style={{
              padding: "5px 10px",
              backgroundColor: bgColor,
              border: "none",
              borderRadius: "5px",
              color: "#fff",
              cursor: "pointer",
            }}
          >
            {issueStatus}
          </button>
        );
      },
    },
  ];

  return (
    <Box m="20px">
      <Header title="Issues" subtitle="Common Area Issues" />
      <Box
        mt="40px"
        height="75vh"
        maxWidth="100%"
        sx={{
          "& .MuiDataGrid-root": { border: "none" },
          "& .MuiDataGrid-cell": { border: "none" },
          "& .MuiDataGrid-columnHeaders": { backgroundColor: colors.blueAccent[700] },
          "& .MuiDataGrid-footerContainer": { backgroundColor: colors.blueAccent[700] },
        }}
      >
        <DataGrid
          rows={issues}
          columns={columns}
          pageSize={10}
          getRowId={(row) => row._id}
          hideFooter
        />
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
                    <img src={selectedImage} alt="Issue Image" style={{ width: "100%", height: "auto" }} />
                  )}
                </DialogContent>
              </Dialog>
      </Box>
      <ToastContainer position="bottom-right" />
    </Box>
  );
};

export default Issues;
