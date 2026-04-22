import React from 'react'
import { Button } from '@material-ui/core';
import TextField from "@material-ui/core/TextField";
import { makeStyles } from '@material-ui/core/styles';

//styles for the form
const useStyles = makeStyles((theme) => ({
    root: {
        '& .MuiTextField-root': {
            // margin: theme.spacing(1),
            width: '30ch',
        },
    },
}));

const CandidateForms = (props) => {
    const { values, handleChange, handleBlur, errors, touched, handleOpen, isEdit } = props;
    const classes = useStyles();
    return (
        <div style={{ "alignContent": "center" }}>
            <p></p>
            <p></p>
            <p></p>
            {!isEdit && <Button type="submit" variant="outlined" color="secondary" style={{ "float": "left" }}>Create Candidate</Button>}
            {isEdit && <Button type="submit" variant="outlined" color="secondary" style={{ "float": "left" }}>Edit Candidate</Button>}
            <Button onClick={() => { handleOpen() }} variant="outlined" color="secondary" style={{ "float": "right" }} >Close</Button>

            <table className="table table-bordered" style={{ "cellSpacing": "5", "width": "100%" }} >

                <tbody>
                    <tr>
                        <td className="candidate-align">
                            <TextField
                                id="firstName"
                                name="firstName"
                                label="First Name"
                                size="medium"
                                margin="dense"
                                required
                                error={touched.firstName && Boolean(errors.firstName)}
                                variant="outlined"
                                value={values.firstName}
                                onChange={handleChange}
                                onBlur={handleBlur}
                            />
                        </td>

                        <td className="candidate-align ">
                            <TextField
                                id="lastName"
                                name="lastName"
                                label="Last Name"
                                size="medium"
                                margin="dense"
                                required
                                error={touched.lastName && Boolean(errors.lastName)}
                                value={values.lastName}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                variant="outlined"
                            />
                        </td>
                    </tr>

                    <tr>

                        <td className="candidate-align">
                            <TextField
                                variant="outlined"
                                id="mobileNumber"
                                name="mobileNumber"
                                label="Mobile No"
                                size="medium"
                                margin="dense"
                                error={touched.mobileNumber && Boolean(errors.mobileNumber)}
                                value={values.mobileNumber}
                                onChange={handleChange}
                                onBlur={handleBlur}
                            />
                        </td>

                        <td className="candidate-align" >
                            <TextField
                                variant="outlined"
                                id="email"
                                name="email"
                                label="Email"
                                size="medium"
                                margin="dense"
                                error={touched.email && Boolean(errors.email)}
                                value={values.email}
                                onChange={handleChange}
                                onBlur={handleBlur}
                            />
                        </td>
                    </tr>

                    <tr>
                        <td className="candidate-align">
                            <TextField
                                variant="outlined"
                                id="technicalGroup"
                                name="technicalGroup"
                                label="Technical Group"
                                size="medium"
                                margin="dense"
                                error={touched.technicalGroup && Boolean(errors.technicalGroup)}
                                value={values.technicalGroup}
                                onChange={handleChange}
                                onBlur={handleBlur}
                            />
                        </td>

                        <td className="candidate-align">
                            <TextField
                                variant="outlined"
                                id="address"
                                name="address"
                                label="Address"
                                size="medium"
                                margin="dense"
                                error={touched.address && Boolean(errors.address)}
                                value={values.address}
                                onChange={handleChange}
                                onBlur={handleBlur}
                            />
                        </td>
                    </tr>

                    <tr>
                        <td className="candidate-align">
                            <TextField
                                variant="outlined"
                                id="state"
                                name="state"
                                label="state"
                                size="medium"
                                margin="dense"
                                error={touched.state && Boolean(errors.state)}
                                value={values.state}
                                onChange={handleChange}
                                onBlur={handleBlur}
                            />
                        </td>

                        <td className="candidate-align">
                            <TextField
                                variant="outlined"
                                id="city"
                                name="city"
                                label="city"
                                size="medium"
                                margin="dense"
                                error={touched.city && Boolean(errors.city)}
                                value={values.city}
                                onChange={handleChange}
                                onBlur={handleBlur}
                            /></td>
                    </tr>

                    <tr>
                        <td className="candidate-align">
                            <TextField
                                variant="outlined"
                                id="country"
                                name="country"
                                label="Country"
                                size="medium"
                                margin="dense"
                                error={touched.country && Boolean(errors.country)}
                                value={values.country}
                                onChange={handleChange}
                                onBlur={handleBlur}
                            />
                        </td>

                        <td className="candidate-align">
                            <TextField
                                variant="outlined"
                                id="zipcode"
                                name="zipcode"
                                label="Zipcode"
                                size="medium"
                                margin="dense"
                                error={touched.zipcode && Boolean(errors.zipcode)}
                                value={values.zipcode}
                                onChange={handleChange}
                                onBlur={handleBlur}
                            />
                        </td>
                    </tr>

                    <tr>
                        <td className="candidate-align">
                            <TextField
                                variant="outlined"
                                id="currentEmployerName"
                                name="currentEmployerName"
                                label="Current Emp Name"
                                size="medium"
                                margin="dense"
                                error={touched.currentEmployerName && Boolean(errors.currentEmployerName)}
                                value={values.currentEmployerName}
                                onChange={handleChange}
                                onBlur={handleBlur}
                            />
                        </td>

                        <td className="candidate-align">
                            <TextField
                                variant="outlined"
                                id="currentJobTitle"
                                name="currentJobTitle"
                                label="Current Job Title"
                                size="medium"
                                margin="dense"
                                error={touched.currentJobTitle && Boolean(errors.currentJobTitle)}
                                value={values.currentJobTitle}
                                onChange={handleChange}
                                onBlur={handleBlur}
                            /></td>
                    </tr>

                    <tr>
                        <td className="candidate-align">
                            <TextField
                                variant="outlined"
                                id="currentSalary"
                                name="currentSalary"
                                label="Current Salary"
                                size="medium"
                                margin="dense"
                                error={touched.currentSalary && Boolean(errors.currentSalary)}
                                value={values.currentSalary}
                                onChange={handleChange}
                                onBlur={handleBlur}
                            />
                        </td>

                        <td className="candidate-align">
                            <TextField
                                variant="outlined"
                                id="currentVisaType"
                                name="currentVisaType"
                                label="Current Visa Type"
                                size="medium"
                                margin="dense"
                                error={touched.currentVisaType && Boolean(errors.currentVisaType)}
                                value={values.currentVisaType}
                                onChange={handleChange}
                                onBlur={handleBlur}
                            /></td>
                    </tr>

                    <tr>
                        <td className="candidate-align">
                            <TextField
                                variant="outlined"
                                id="wllgToRelocate"
                                name="wllgToRelocate"
                                label="Willing to Relocate"
                                size="medium"
                                margin="dense"
                                error={touched.wllgToRelocate && Boolean(errors.wllgToRelocate)}
                                value={values.wllgToRelocate}
                                onChange={handleChange}
                                onBlur={handleBlur}
                            />
                        </td>
                        <td className="candidate-align">
                            <TextField
                                variant="outlined"
                                id="preferredLocation"
                                name="preferredLocation"
                                label="Preferred Location"
                                size="medium"
                                margin="dense"
                                error={touched.preferredLocation && Boolean(errors.preferredLocation)}
                                value={values.preferredLocation}
                                onChange={handleChange}
                                onBlur={handleBlur}
                            />
                        </td>
                    </tr>

                    <tr>
                        <td className="candidate-align">
                            <TextField
                                variant="outlined"
                                id="expSalaryMin"
                                name="expSalaryMin"
                                label="Expected Salary Min"
                                size="medium"
                                margin="dense"
                                error={touched.expSalaryMin && Boolean(errors.expSalaryMin)}
                                value={values.expSalaryMin}
                                onChange={handleChange}
                                onBlur={handleBlur}
                            />
                        </td>
                        <td className="candidate-align">
                            <TextField
                                variant="outlined"
                                id="expSalaryMax"
                                name="expSalaryMax"
                                label="Expected Salary Max"
                                size="medium"
                                margin="dense"
                                error={touched.expSalaryMax && Boolean(errors.expSalaryMax)}
                                value={values.expSalaryMax}
                                onChange={handleChange}
                                onBlur={handleBlur}
                            />
                        </td>
                    </tr>

                    <tr>
                        <td className="candidate-align">
                            <TextField
                                variant="outlined"
                                id="hghQualification"
                                name="hghQualification"
                                label="Highest Qualification"
                                size="medium"
                                margin="dense"
                                error={touched.hghQualification && Boolean(errors.hghQualification)}
                                value={values.hghQualification}
                                onChange={handleChange}
                                onBlur={handleBlur}
                            />
                        </td>
                        <td className="candidate-align">
                            <TextField
                                variant="outlined"
                                id="skillset"
                                name="skillset"
                                label="Skill Set"
                                size="medium"
                                margin="dense"
                                error={touched.skillset && Boolean(errors.skillset)}
                                value={values.skillset}
                                onChange={handleChange}
                                onBlur={handleBlur}
                            />
                        </td>
                    </tr>

                    <tr>
                        <td className="candidate-align">
                            <TextField
                                variant="outlined"
                                id="additionalInformation"
                                name="additionalInformation"
                                label="Additional Information"
                                size="medium"
                                margin="dense"
                                error={touched.additionalInformation && Boolean(errors.additionalInformation)}
                                value={values.additionalInformation}
                                onChange={handleChange}
                                onBlur={handleBlur}
                            />
                        </td>
                        <td className="candidate-align">
                            <TextField
                                variant="outlined"
                                id="skypeId"
                                name="skypeId"
                                label="Skype Id"
                                size="medium"
                                margin="dense"
                                error={touched.skypeId && Boolean(errors.skypeId)}
                                value={values.skypeId}
                                onChange={handleChange}
                                onBlur={handleBlur}
                            />
                        </td>
                    </tr>

                    <tr>
                        <td className="candidate-align">
                            <TextField
                                variant="outlined"
                                id="industry"
                                name="industry"
                                label="Industry"
                                size="medium"
                                margin="dense"
                                error={touched.industry && Boolean(errors.industry)}
                                value={values.industry}
                                onChange={handleChange}
                                onBlur={handleBlur}
                            />
                        </td>
                        <td className="candidate-align">
                            <TextField
                                variant="outlined"
                                id="candidateStatus"
                                name="candidateStatus"
                                label="candidateStatus"
                                size="medium"
                                margin="dense"
                                error={touched.candidateStatus && Boolean(errors.candidateStatus)}
                                value={values.candidateStatus}
                                onChange={handleChange}
                                onBlur={handleBlur}
                            />
                        </td>
                    </tr>

                    <tr>
                        <td className="candidate-align">
                            <TextField
                                variant="outlined"
                                id="source"
                                name="source"
                                label="Source"
                                size="medium"
                                margin="dense"
                                error={touched.source && Boolean(errors.source)}
                                value={values.source}
                                onChange={handleChange}
                                onBlur={handleBlur}
                            />
                        </td>
                        <td className="candidate-align">
                            <TextField
                                variant="outlined"
                                id="candidateOwner"
                                name="candidateOwner"
                                label="Candidate Owner"
                                size="medium"
                                margin="dense"
                                error={touched.candidateOwner && Boolean(errors.candidateOwner)}
                                value={values.candidateOwner}
                                onChange={handleChange}
                                onBlur={handleBlur}
                            />
                        </td>
                    </tr>
                </tbody>
            </table>

        </div>
    )

}

export default CandidateForms;