import React, { useState, useEffect } from "react";
import { Box, Typography, useTheme, Button, Dialog, DialogContent, IconButton} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { Header } from "../../components";
import { DataGrid } from "@mui/x-data-grid";
import { mockDataInvoices } from "../../data/mockData";
import axios from "axios";
import { tokens } from "../../theme";

const Appointments = () => {
   const theme = useTheme();
   const colors = tokens(theme.palette.mode);
 
     const [appointments, setAppointments] = useState([]);
     const [open, setOpen] = useState(false);
     const [selectedImage, setSelectedImage] = useState(null);
 
      useEffect(() => {
         axios
           .get("http://localhost:5000/api/appointment/getAppointments")
           .then((response) => {
             if (Array.isArray(response.data)) {
               setAppointments(response.data);
             } else {
               console.error("Unexpected response format:", response.data);
             }
           })
           .catch((error) => console.error("Error fetching users:", error));
       }, []);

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
           { field: "service_provider_name", headerName: "Service Provider Name", flex: 1 },
           { field: "name", headerName: "Society Member Name", flex: 1 },
           { field: "contact", headerName: "Contact Number", flex: 1 },
           { field: "address", headerName: "Address", flex: 1 },
           { field: "user_email", headerName: "Email", flex: 1 },
           { field: "houseNo", headerName: "Flat Number", flex: 1 },
           { field: "buildingNo", headerName: "Building Number", flex: 1 },
           { field: "date", headerName: "Date", flex: 1 },
           { field: "time", headerName: "Time", flex: 1 },
           { field: "issueDescription", headerName: "Issue Description", flex: 1 },
           {
                 field: "issueImage",
                 headerName: "Issue Image",
                 flex: 1,
                 renderCell: ({ row }) => {
                   const [imageSrc, setImageSrc] = useState(null);
                   
                   useEffect(() => {
                     if (row.issueImage) {
                       fetch(`http://localhost:5000/api/appointment/getIssueImage/${row.issueImage}`)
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
           { field: "paymentMode", headerName: "Payment Mode", flex: 1 },
         ];
  return (
  <Box m="20px">
        <Header
          title="Appointments"
          subtitle="Appointments booked by Society Members"
        />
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
            rows={appointments.length > 0 ? appointments : []} 
            columns={columns} 
            pageSize={10} 
            //checkboxSelection 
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
      </Box>
  );
};

export default Appointments;
