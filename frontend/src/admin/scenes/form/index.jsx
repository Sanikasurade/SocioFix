// import { Box, useTheme } from "@mui/material";
// import { Header } from "../../components";
// import { DataGrid, GridToolbar } from "@mui/x-data-grid";
// import { mockDataContacts } from "../../data/mockData";
// import { tokens } from "../../theme";

// const FeedbackList = () => {
//   const theme = useTheme();
//   const colors = tokens(theme.palette.mode);

//   const columns = [
//     { field: "id", headerName: "ID", flex: 0.5 },
//     { field: "registrarId", headerName: "Registrar ID" },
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
//     {
//       field: "phone",
//       headerName: "Phone Number",
//       flex: 1,
//     },
//     {
//       field: "email",
//       headerName: "Email",
//       flex: 1,
//     },
//     {
//       field: "address",
//       headerName: "Address",
//       flex: 1,
//     },
//     {
//       field: "city",
//       headerName: "City",
//       flex: 1,
//     },
//     {
//       field: "zipCode",
//       headerName: "Zip Code",
//       flex: 1,
//     },
//   ];
//   return (
//     <Box m="20px">
//       <Header
//         title="CONTACTS"
//         subtitle="List of FeedbackList for Future Reference"
//       />
//       <Box
//         mt="40px"
//         height="75vh"
//         maxWidth="100%"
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
//           "& .MuiDataGrid-toolbarContainer .MuiButton-text": {
//             color: `${colors.gray[100]} !important`,
//           },
//         }}
//       >
//         <DataGrid
//           rows={mockDataContacts}
//           columns={columns}
//           components={{ Toolbar: GridToolbar }}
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

// export default FeedbackList;

// import React, { useState, useEffect } from "react";
// import { Box, Typography, useTheme, Button, Dialog, DialogContent, IconButton } from "@mui/material";
// import { Header } from "../../components";
// import { DataGrid, GridToolbar } from "@mui/x-data-grid";
// import { mockDataContacts } from "../../data/mockData";
// import axios from "axios";
// import { tokens } from "../../theme";

// const FeedbackList = () => {
//   const theme = useTheme();
//   const colors = tokens(theme.palette.mode);

//     const [feedbacks, setFeedbacks] = useState([]);
//     const [open, setOpen] = useState(false);
//     //const [selectedImage, setSelectedImage] = useState(null);

//      useEffect(() => {
//         axios
//           .get("http://localhost:5000/api/feedback/getFeedbacks")
//           .then((response) => {
//             if (Array.isArray(response.data)) {
//               setFeedbacks(response.data);
//             } else {
//               console.error("Unexpected response format:", response.data);
//             }
//           })
//           .catch((error) => console.error("Error fetching users:", error));
//       }, []);
    
//         const columns = [
//           { field: "_id", headerName: "ID", flex: 1 },
//           { field: "providerName", headerName: "Service Provider Name", flex: 1 },
//           { field: "name", headerName: "Name", flex: 1 },
//           { field: "email", headerName: "Email", flex: 1 },
//           { field: "feedback", headerName: "Feedback", flex: 1 },
//           { field: "rating", headerName: "Rating", flex: 1 },
//           //{ field: "buildingNumber", headerName: "Building Number", flex: 1 },
//         ];
      
//   return (
//     <Box m="20px">
//       <Header
//         title="Feedbacks"
//         subtitle="Feedback given by Society Members"
//       />
//       <Box
//         mt="40px"
//         height="75vh"
//         maxWidth="100%"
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
//           "& .MuiDataGrid-toolbarContainer .MuiButton-text": {
//             color: `${colors.gray[100]} !important`,
//           },
//         }}
//       >
//         <DataGrid 
//           rows={feedbacks.length > 0 ? feedbacks : []} 
//           columns={columns} 
//           pageSize={10} 
//           checkboxSelection 
//           getRowId={(row) => row._id} 
//         />
//       </Box>
//     </Box>
//   );
// };

// export default FeedbackList;


import React, { useState, useEffect } from "react";
import { Box, Typography, useTheme } from "@mui/material";
import { Header } from "../../components";
import { DataGrid } from "@mui/x-data-grid";
import axios from "axios";
import { tokens } from "../../theme";

const FeedbackList = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  const [feedbacks, setFeedbacks] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/feedback/getFeedbacks")
      .then((response) => {
        if (Array.isArray(response.data)) {
          setFeedbacks(response.data);
        } else {
          console.error("Unexpected response format:", response.data);
        }
      })
      .catch((error) => console.error("Error fetching users:", error));
  }, []);

  const columns = [
    { field: "_id", headerName: "ID", flex: 1 },
    { field: "providerName", headerName: "Service Provider Name", flex: 1 },
    { field: "name", headerName: "Feedback Given by", flex: 1 },
    { field: "email", headerName: "Email", flex: 1 },
    { field: "feedback", headerName: "Feedback", flex: 1 },
    { field: "rating", headerName: "Rating", flex: 1 },
  ];

  return (
    <Box m="20px">
      <Header title="Feedbacks" subtitle="Feedback given by Society Members" />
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
          rows={feedbacks.length > 0 ? feedbacks : []} 
          columns={columns} 
          //checkboxSelection 
          getRowId={(row) => row._id} 
          disableColumnMenu // Remove column menu options
          hideFooter // Hide pagination footer
        />
      </Box>
    </Box>
  );
};

export default FeedbackList;
