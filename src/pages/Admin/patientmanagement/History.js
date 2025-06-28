import React from "react";
import "./patientmanagement.css";
import { useGetPetMedicationByIdQuery } from "../../../store/services/petmedicationApi";
import { useGetVisitsByPatientIdQuery } from "../../../store/services/visitApi";
import { useSearchParams } from "react-router-dom";

const History = () => {
  const [param] = useSearchParams();
  const patientId = param.get("patientId");
  const { data: medication } = useGetPetMedicationByIdQuery(patientId, {
    skip: !patientId,
  });
  const { data: visit, isLoading: visitLoading } = useGetVisitsByPatientIdQuery(
    patientId,
    {
      skip: !patientId,
    }
  );
  return (
    <div className="container py-4">
      <div className="row">
        {/* Left Column: Recent Visits */}
        <div className="col-md-6 mb-4">
          <div className="card p-3 mt-4">
            <h6 className="fw-bold mb-3">Recent Visits</h6>
            {visitLoading
              ? "Loading..."
              : visit?.data?.data?.map((item, index) => (
                  <div className="bg-light p-3 rounded mb-3" index={index}>
                    <div className="d-flex justify-content-between">
                      <strong>General Checkup</strong>
                      <small className="text-muted">{`${item?.visit_date}, ${item?.visit_time} `}</small>
                    </div>
                    <hr />
                    <p className="text-muted mb-1">Visit ID:{item?.id}</p>
                    <p className="text-muted mb-1">Type: {item?.type}</p>
                    <p>
                      <strong>Notes:</strong> {item?.reason}
                    </p>
                  </div>
                ))}
          </div>
        </div>
        {/* Right Column: Medical History */}
        <div className="col-md-6">
          <div className="card p-3">
            <h6 className="fw-bold mb-3">Medical History</h6>

            {medication?.data?.map((item, index) => (
              <div key={index}>
                <h6 className="fw-semibold">{item?.medication_name}</h6>
                <p>{`${item?.dosage} Dosage, ${item?.duration} Times ${item?.frequency}`}</p>
                <hr />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default History;
