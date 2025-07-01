import React from 'react'
import { useGetAllSurgeryVisitsByPatientQuery } from '../../../store/services/sergeryReportApi';
import { useSearchParams } from 'react-router-dom';

const SurgeryVisit = () => {
    const [param] = useSearchParams()
    const patientId = param.get("patientId")
    const { data: sergeryVisitList, isLoading: sergeryVisitLoading } = useGetAllSurgeryVisitsByPatientQuery(patientId);
    console.log(sergeryVisitList?.data, ":sergeryVisitList")
    const formatDate = (isoDate) => {
        const date = new Date(isoDate);
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-indexed
        const year = date.getFullYear();
        return `${day}/${month}/${year}`;
    };

    return (

        <>
        
            {/* <div class="card shadow-sm p-3 rounded">
                <h4 class="mb-3">Surgery History</h4>
                <div class="table table-responsive">
                    <table class="table table-bordered ">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Date</th>
                                <th>Note</th>
                                <th>Attachment</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>1</td>
                                <td>06/17/2020</td>
                                <td>That was a eye surgery</td>
                                <td><button type="button" class="btn text-white" style={{ backgroundColor: "#4a90a4" }}><i class="fa-solid fa-download"></i></button></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div> */}


            <div class="card shadow-sm p-3 rounded">
                <h4 class="mb-3">Surgery Visits</h4>
                <div class="table table-responsive">
                    <table class="table table-bordered ">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Date</th>
                                <th>Patient Name</th>
                                <th>Surgeon Name</th>
                                <th>Note</th>
                                {/* <th>Attachment</th> */}
                            </tr>
                        </thead>
                        <tbody>
                            {sergeryVisitLoading ? <>Loading...</> : <>
                                {sergeryVisitList?.data?.map((item, index) => {
                                    return (
                                        <tr>
                                            <td>{index + 1}</td>
                                            <td><p>{formatDate(item.date)}</p></td>
                                            <td>{item.patient_name}</td>
                                            <td>{item.surgeon_name}</td>
                                            <td>{item?.note}</td>
                                            {/* <td><button type="button" class="btn text-white" style={{backgroundColor: "#4a90a4"}}><i class="fa-solid fa-download"></i></button></td> */}
                                        </tr>
                                    )
                                })}
                            </>}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className='row'>
                <div className='col-sm-6'>

                </div>
            </div>
        </>
    )
}

export default SurgeryVisit
