// import { Box, Typography, useTheme } from "@mui/material";
// import { Header } from "../../components";
// import { DataGrid } from "@mui/x-data-grid";
// import { mockDataTeam } from "../../data/mockData";
// import { tokens } from "../../theme";
// import {
//   AdminPanelSettingsOutlined,
//   LockOpenOutlined,
//   SecurityOutlined,
// } from "@mui/icons-material";

// const Team = () => {
//   const theme = useTheme();
//   const colors = tokens(theme.palette.mode);

//   const columns = [
//     { field: "id", headerName: "ID" },
//     {
//       field: "name",
//       headerName: "Name",
//       flex: 1,
//       cellClassName: "name-column--cell",
//     },
//     {
//       field: "age",
//       headerName: "Age",
//       type: "number",
//       headerAlign: "left",
//       align: "left",
//     },
//     { field: "phone", headerName: "Phone Number", flex: 1 },
//     { field: "email", headerName: "Email", flex: 1 },
//     {
//       field: "access",
//       headerName: "Access Level",
//       flex: 1,
//       renderCell: ({ row: { access } }) => {
//         return (
//           <Box
//             width="120px"
//             p={1}
//             display="flex"
//             alignItems="center"
//             justifyContent="center"
//             gap={1}
//             bgcolor={
//               access === "admin"
//                 ? colors.greenAccent[600]
//                 : colors.greenAccent[700]
//             }
//             borderRadius={1}
//           >
//             {access === "admin" && <AdminPanelSettingsOutlined />}
//             {access === "manager" && <SecurityOutlined />}
//             {access === "user" && <LockOpenOutlined />}
//             <Typography textTransform="capitalize">{access}</Typography>
//           </Box>
//         );
//       },
//     },
//   ];
//   return (
//     <Box m="20px">
//       <Header title="TEAM" subtitle="Managing the Team Members" />
//       <Box
//         mt="40px"
//         height="75vh"
//         flex={1}
//         sx={{
//           "& .MuiDataGrid-root": {
//             border: "none",
//           },
//           "& .MuiDataGrid-cell": {
//             border: "none",
//           },
//           "& .name-column--cell": {
//             color: colors.greenAccent[300],
//           },
//           "& .MuiDataGrid-columnHeaders": {
//             backgroundColor: colors.blueAccent[700],
//             borderBottom: "none",
//           },
//           "& .MuiDataGrid-virtualScroller": {
//             backgroundColor: colors.primary[400],
//           },
//           "& .MuiDataGrid-footerContainer": {
//             borderTop: "none",
//             backgroundColor: colors.blueAccent[700],
//           },
//           "& .MuiCheckbox-root": {
//             color: `${colors.greenAccent[200]} !important`,
//           },
//           "& .MuiDataGrid-iconSeparator": {
//             color: colors.primary[100],
//           },
//         }}
//       >
//         <DataGrid
//           rows={mockDataTeam}
//           columns={columns}
//           initialState={{
//             pagination: {
//               paginationModel: {
//                 pageSize: 10,
//               },
//             },
//           }}
//           checkboxSelection
//         />
//       </Box>
//     </Box>
//   );
// };

// export default Team;

// import React from "react";
// import { Box, Typography, useTheme, Button } from "@mui/material";
// import { Header } from "../../components";
// import { DataGrid } from "@mui/x-data-grid";
// import { useEffect, useState } from "react";
// import axios from "axios";
// import { tokens } from "../../theme";


// const Team = () => {
//   const theme = useTheme();
//   const colors = tokens(theme.palette.mode);
//   const [serviceProviders, setServiceProviders] = useState([]);

//   // Fetch Service Providers on Component Mount
//   useEffect(() => {
//     axios
//       .get("http://localhost:5000/api/admin/service-providers", { params: { role: "Service Provider" } }) // Standardized query format
//       .then((response) => {
//         console.log("Fetched Data:", response.data); // Debugging
//         if (Array.isArray(response.data)) {
//           setServiceProviders(response.data);
//         } else {
//           console.error("Unexpected response format:", response.data);
//         }
//       })
//       .catch((error) => console.error("Error fetching users:", error));
//   }, []);

//   // Handle Approval/Disapproval of Users
//   const handleApproval = (id, isApproved) => {
//     console.log(`Updating approval for ID: ${id} to ${isApproved}`); // Debugging

//     axios
//       .patch(`http://localhost:5000/api/admin/update-service-providers/${id}`, { isApproved })
//       .then(() => {
//         setServiceProviders((prev) =>
//           prev.map((user) =>
//             user._id === id ? { ...user, isApproved } : user
//           )
//         );
//       })
//       .catch((error) => console.error("Error updating approval:", error));
//   };

//   // Define Table Columns
//   const columns = [
//     { field: "_id", headerName: "ID", flex: 1 },
//     { field: "name", headerName: "Name", flex: 1, cellClassName: "name-column--cell" },
//     { field: "email", headerName: "Email", flex: 1 },
//     { field: "phone", headerName: "Phone Number", flex: 1 },
//     { field: "serviceName", headerName: "Service Name", flex: 1 },
//     { field: "experience", headerName: "Experience", flex: 1 },
//     // { field: "aadharCard", headerName: "Aadhar Card", flex: 1 },
    
//     {
//       field: "aadharCard",
//       headerName: "Aadhar Card",
//       flex: 1,
//       renderCell: ({ row }) => {
//         const [imageSrc, setImageSrc] = React.useState(null);
    
//         React.useEffect(() => {
//           if (row.aadharCard) {
//             fetch(`http://localhost:5000/api/admin/get-aadhar/${row.aadharCard}`)
//               .then((res) => res.json())
//               .then((data) => setImageSrc(data.image))
//               .catch((err) => console.error("Error loading image:", err));
//           }
//         }, [row.aadharCard]);
    
//         return imageSrc ? (
//           <img
//             src={imageSrc}
//             alt="Aadhar Card"
//             style={{ width: 80, height: 50, objectFit: "cover", borderRadius: 5 }}
//           />
//         ) : (
//           <Typography color="error">No Image</Typography>
//         );
//       },
//     },
    

//     {
//       field: "is_Approved",
//       headerName: "Approval Status",
//       flex: 1,
//       renderCell: ({ row }) => (
//         <Typography color={row.isApproved ? "white" : "red"}>
//           {row.isApproved ? "Approved" : "Pending"}
//         </Typography>
//       ),
//     },
//     {
//       field: "actions",
//       headerName: "Actions",
//       flex: 1,
//       renderCell: ({ row }) => (
//         <Box display="flex" gap={1}>
//           <Button
//             variant="contained"
//             color="success"
//             onClick={() => handleApproval(row._id, true)}
//             disabled={row.isApproved}
//           >
//             Approve
//           </Button>
//           <Button
//             variant="contained"
//             color="error"
//             onClick={() => handleApproval(row._id, false)}
//             disabled={!row.isApproved}
//           >
//             Reject
//           </Button>
//         </Box>
//       ),
//     },
//   ];

//   return (
//     <Box m="20px">
//       <Header title="Service Providers" subtitle="Manage approval status" />
//       <Box
//         mt="40px"
//         height="75vh"
//         flex={1}
//         sx={{
//           "& .MuiDataGrid-root": { border: "none" },
//           "& .MuiDataGrid-cell": { border: "none" },
//           "& .name-column--cell": { color: colors.greenAccent[300] },
//           "& .MuiDataGrid-columnHeaders": {
//             backgroundColor: colors.blueAccent[700],
//             borderBottom: "none",
//           },
//           "& .MuiDataGrid-virtualScroller": { backgroundColor: colors.primary[400] },
//           "& .MuiDataGrid-footerContainer": {
//             borderTop: "none",
//             backgroundColor: colors.blueAccent[700],
//           },
//           "& .MuiCheckbox-root": { color: `${colors.greenAccent[200]} !important` },
//         }}
//       >
//         <DataGrid 
//           rows={serviceProviders.length > 0 ? serviceProviders : []} 
//           columns={columns} 
//           pageSize={10} 
//           checkboxSelection 
//           getRowId={(row) => row._id} // Fixes row key issue
//         />
//       </Box>
//     </Box>
//   );
// };

// export default Team;


// import React, { useState, useEffect } from "react";
// import { Box, Typography, useTheme, Button, Dialog, DialogContent } from "@mui/material";
// import { Header } from "../../components";
// import { DataGrid } from "@mui/x-data-grid";
// import axios from "axios";
// import { tokens } from "../../theme";

// const Team = () => {
//   const theme = useTheme();
//   const colors = tokens(theme.palette.mode);
//   const [serviceProviders, setServiceProviders] = useState([]);
//   const [open, setOpen] = useState(false);
//   const [selectedImage, setSelectedImage] = useState(null);

//   useEffect(() => {
//     axios
//       .get("http://localhost:5000/api/admin/service-providers", { params: { role: "Service Provider" } })
//       .then((response) => {
//         if (Array.isArray(response.data)) {
//           setServiceProviders(response.data);
//         } else {
//           console.error("Unexpected response format:", response.data);
//         }
//       })
//       .catch((error) => console.error("Error fetching users:", error));
//   }, []);

//   const handleApproval = (id, isApproved) => {
//     axios
//       .patch(`http://localhost:5000/api/admin/update-service-providers/${id}`, { isApproved })
//       .then(() => {
//         setServiceProviders((prev) =>
//           prev.map((user) => (user._id === id ? { ...user, isApproved } : user))
//         );
//       })
//       .catch((error) => console.error("Error updating approval:", error));
//   };

//   const handleImageClick = (imageSrc) => {
//     setSelectedImage(imageSrc);
//     setOpen(true);
//   };

//   const handleClose = () => {
//     setOpen(false);
//     setSelectedImage(null);
//   };

//   const columns = [
//     { field: "_id", headerName: "ID", flex: 1 },
//     { field: "name", headerName: "Name", flex: 1 },
//     { field: "email", headerName: "Email", flex: 1 },
//     { field: "phone", headerName: "Phone Number", flex: 1 },
//     { field: "serviceName", headerName: "Service Name", flex: 1 },
//     { field: "experience", headerName: "Experience", flex: 1 },
//     {
//       field: "aadharCard",
//       headerName: "Aadhar Card",
//       flex: 1,
//       renderCell: ({ row }) => {
//         const [imageSrc, setImageSrc] = useState(null);
        
//         useEffect(() => {
//           if (row.aadharCard) {
//             fetch(`http://localhost:5000/api/admin/get-aadhar/${row.aadharCard}`)
//               .then((res) => res.json())
//               .then((data) => setImageSrc(data.image))
//               .catch((err) => console.error("Error loading image:", err));
//           }
//         }, [row.aadharCard]);

//         return imageSrc ? (
//           <img
//             src={imageSrc}
//             alt="Aadhar Card"
//             style={{ width: 80, height: 50, objectFit: "cover", borderRadius: 5, cursor: "pointer" }}
//             onClick={() => handleImageClick(imageSrc)}
//           />
//         ) : (
//           <Typography color="error">No Image</Typography>
//         );
//       },
//     },
//     {
//       field: "is_Approved",
//       headerName: "Approval Status",
//       flex: 1,
//       renderCell: ({ row }) => (
//         <Typography color={row.isApproved ? "white" : "red"}>
//           {row.isApproved ? "Approved" : "Pending"}
//         </Typography>
//       ),
//     },
//     {
//       field: "actions",
//       headerName: "Actions",
//       flex: 1,
//       renderCell: ({ row }) => (
//         <Box display="flex" gap={1}>
//           <Button
//             variant="contained"
//             color="success"
//             onClick={() => handleApproval(row._id, true)}
//             disabled={row.isApproved}
//           >
//             Approve
//           </Button>
//           <Button
//             variant="contained"
//             color="error"
//             onClick={() => handleApproval(row._id, false)}
//             disabled={!row.isApproved}
//           >
//             Reject
//           </Button>
//         </Box>
//       ),
//     },
//   ];

//   return (
//     <Box m="20px">
//       <Header title="Service Providers" subtitle="Manage approval status" />
//       <Box
//         mt="40px"
//         height="75vh"
//         sx={{
//           "& .MuiDataGrid-root": { border: "none" },
//           "& .MuiDataGrid-cell": { border: "none" },
//           "& .MuiDataGrid-columnHeaders": { backgroundColor: colors.blueAccent[700] },
//           "& .MuiDataGrid-footerContainer": { backgroundColor: colors.blueAccent[700] },
//         }}
//       >
//         <DataGrid 
//           rows={serviceProviders.length > 0 ? serviceProviders : []} 
//           columns={columns} 
//           pageSize={10} 
//           checkboxSelection 
//           getRowId={(row) => row._id} 
//         />
//       </Box>

//       <Dialog open={open} onClose={handleClose}>
//         <DialogContent>
//           {selectedImage && (
//             <img src={selectedImage} alt="Aadhar Card" style={{ width: "100%", height: "auto" }} />
//           )}
//         </DialogContent>
//       </Dialog>
//     </Box>
//   );
// };

// export default Team;

import React, { useState, useEffect } from "react";
import { Box, Typography, useTheme, Button, Dialog, DialogContent, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { Header } from "../../components";
import { DataGrid } from "@mui/x-data-grid";
import axios from "axios";
import { tokens } from "../../theme";

const Team = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const [serviceProviders, setServiceProviders] = useState([]);
  const [open, setOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/admin/service-providers", { params: { role: "Service Provider" } })
      .then((response) => {
        if (Array.isArray(response.data)) {
          setServiceProviders(response.data);
        } else {
          console.error("Unexpected response format:", response.data);
        }
      })
      .catch((error) => console.error("Error fetching users:", error));
  }, []);

  const handleApproval = (id, isApproved) => {
    axios
      .patch(`http://localhost:5000/api/admin/update-service-providers/${id}`, { isApproved })
      .then(() => {
        setServiceProviders((prev) =>
          prev.map((user) => (user._id === id ? { ...user, isApproved } : user))
        );
      })
      .catch((error) => console.error("Error updating approval:", error));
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
    { field: "name", headerName: "Name", flex: 1 },
    { field: "email", headerName: "Email", flex: 1 },
    { field: "phone", headerName: "Phone Number", flex: 1 },
    { field: "serviceName", headerName: "Service Name", flex: 1 },
    { field: "experience", headerName: "Experience", flex: 1 },
    {
      field: "aadharCard",
      headerName: "Aadhar Card",
      flex: 1,
      renderCell: ({ row }) => {
        const [imageSrc, setImageSrc] = useState(null);
        
        useEffect(() => {
          if (row.aadharCard) {
            fetch(`http://localhost:5000/api/admin/get-aadhar/${row.aadharCard}`)
              .then((res) => res.json())
              .then((data) => setImageSrc(data.image))
              .catch((err) => console.error("Error loading image:", err));
          }
        }, [row.aadharCard]);

        return imageSrc ? (
          <img
            src={imageSrc}
            alt="Aadhar Card"
            style={{ width: 80, height: 50, objectFit: "cover", borderRadius: 5, cursor: "pointer" }}
            onClick={() => handleImageClick(imageSrc)}
          />
        ) : (
          <Typography color="error">No Image</Typography>
        );
      },
    },
    {
      field: "is_Approved",
      headerName: "Approval Status",
      flex: 1,
      renderCell: ({ row }) => (
        <Typography color={row.isApproved ? "white" : "red"}>
          {row.isApproved ? "Approved" : "Pending"}
        </Typography>
      ),
    },
    {
      field: "actions",
      headerName: "Actions",
      flex: 1,
      renderCell: ({ row }) => (
        <Box display="flex" gap={1}>
          <Button
            variant="contained"
            color="success"
            onClick={() => handleApproval(row._id, true)}
            disabled={row.isApproved}
          >
            Approve
          </Button>
          <Button
            variant="contained"
            color="error"
            onClick={() => handleApproval(row._id, false)}
            disabled={!row.isApproved}
          >
            Reject
          </Button>
        </Box>
      ),
    },
  ];

  return (
    <Box m="20px">
      <Header title="Service Providers" subtitle="Manage approval status" />
      <Box
        mt="40px"
        height="75vh"
        sx={{
          "& .MuiDataGrid-root": { border: "none" },
          "& .MuiDataGrid-cell": { border: "none" },
          "& .MuiDataGrid-columnHeaders": { backgroundColor: colors.blueAccent[700] },
          "& .MuiDataGrid-footerContainer": { backgroundColor: colors.blueAccent[700] },
        }}
      >
        <DataGrid 
          rows={serviceProviders.length > 0 ? serviceProviders : []} 
          columns={columns} 
          pageSize={10} 
          //checkboxSelection 
          getRowId={(row) => row._id} 
          hideFooter
        />
      </Box>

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
            <img src={selectedImage} alt="Aadhar Card" style={{ width: "100%", height: "auto" }} />
          )}
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default Team;
