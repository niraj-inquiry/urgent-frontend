import React from 'react'

const SurgeryVisit = () => {
    return (
        <>
            <div class="card shadow-sm p-3 rounded">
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
                                <td><button type="button" class="btn text-white" style={{backgroundColor: "#4a90a4"}}><i class="fa-solid fa-download"></i></button></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    )
}

export default SurgeryVisit
