// Medication.jsx (Enhanced with MUI Table for clarity)
import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  useGetPatientMedicationByPatientIdQuery,
} from "../../../store/services/petmedicationApi";
import AddMedicationModal from "./AddMedicationModal";

// MUI Components
import {
  Box,
  Button,
  Typography,
  Table,
  TableHead,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Paper,
  Chip,
  Divider,
  Grid,
} from "@mui/material";

const Medication = () => {
  const [param] = useSearchParams();
  const patientId = param.get("patientId");
  const [open, setOpen] = useState(false);
  const [refillData, setRefillData] = useState(null);

  const {
    data: medicationData,
    isLoading,
    refetch,
  } = useGetPatientMedicationByPatientIdQuery(patientId, {
    skip: !patientId,
  });

  const handleRefill = (item) => {
    setRefillData(item);
    setOpen(true);
  };

  return (
    <Box p={3}>
      <Paper elevation={3} sx={{ p: 3 }}>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography variant="h6">Current Medications</Typography>
          <Button variant="contained" onClick={() => {
            setRefillData(null);
            setOpen(true);
          }}>+ Add Medication</Button>
        </Box>

        {open && (
          <AddMedicationModal
            open={open}
            setOpen={setOpen}
            patientId={patientId}
            refillData={refillData}
            onSuccess={() => {
              refetch();
              setRefillData(null);
            }}
          />
        )}

        <Divider sx={{ my: 3 }} />

        {/* Latest 2 Prescriptions */}
        <Grid container spacing={2}>
          {(medicationData?.data || []).slice(0, 2).map((item) => (
            <Grid item xs={12} md={4} key={item.id}>
              <Paper elevation={2} sx={{ p: 2 }}>
                <Box display="flex" justifyContent="space-between">
                  <Typography fontWeight="bold">ID #{item.id}</Typography>
                  <Chip label="Active" color="success" size="small" />
                </Box>
                <Typography variant="body2" mt={1} color="text.secondary">
                  {item.special_instructions}
                </Typography>
                <Divider sx={{ my: 1 }} />
                <Typography variant="body2">Date: {new Date(item.prirescription_date).toLocaleDateString("en-GB")}</Typography>
                <Typography variant="body2">Amount: ₹{item.total_amount}</Typography>
                <Box display="flex" justifyContent="flex-end" mt={2}>
                  <Button size="small" onClick={() => handleRefill(item)}>Refill</Button>
                </Box>
              </Paper>
            </Grid>
          ))}
        </Grid>

        {/* Medication History */}
        <Box mt={4}>
          <Typography variant="h6">Medication History</Typography>
          <TableContainer component={Paper} sx={{ mt: 2 }}>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>#</TableCell>
                  <TableCell>Prescription ID</TableCell>
                  <TableCell>Date</TableCell>
                  <TableCell>Route</TableCell>
                  <TableCell>Instructions</TableCell>
                  <TableCell>Medications</TableCell>
                  <TableCell>Total (INR)</TableCell>
                  <TableCell>Action</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {isLoading ? (
                  <TableRow><TableCell colSpan={8}>Loading...</TableCell></TableRow>
                ) : (
                  [...(medicationData?.data || [])].reverse().map((item, index) => (
                    <TableRow key={item.id}>
                      <TableCell>{index + 1}</TableCell>
                      <TableCell>#{item.id}</TableCell>
                      <TableCell>{new Date(item.prirescription_date).toLocaleDateString("en-GB")}</TableCell>
                      <TableCell>{item.route}</TableCell>
                      <TableCell>
                        <Typography variant="body2" color="text.secondary">
                          {item.special_instructions || "--"}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        {(item.medicatins || []).map((m, i) => (
                          <Box key={i} mb={1}>
                            <Typography variant="caption">
                              <strong>ID #{m.medication_id}</strong> | {m.dosage} | {m.frequency} | {m.route} | Qty: {m.quantity} | ₹{m.unit_price}
                            </Typography>
                          </Box>
                        ))}
                      </TableCell>
                      <TableCell>₹{item.total_amount}</TableCell>
                      <TableCell>
                        <Button
                          size="small"
                          variant="outlined"
                          onClick={() => handleRefill(item)}
                        >
                          Refill
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>
      </Paper>
    </Box>
  );
};

export default Medication;