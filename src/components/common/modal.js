import { Box, Modal } from "@mui/material";
import React from "react";

const CommonModal = ({ children, open, setOpen, width, height }) => {
  const handleClose = () => setOpen(false);
  const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: width || 300,
    bgcolor: "background.paper",
     maxHeight: height || "95vh",
    boxShadow: 24,
    borderRadius: 3,
    scrollbarWidth: "none",        
    msOverflowStyle: "none", 
    p: 2,
    overflowY: "auto",
  };
  return (
    <Modal
      open={open}
      onClose={handleClose}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    >
      <Box sx={style}>{children}</Box>
    </Modal>
  );
};

export default CommonModal;
