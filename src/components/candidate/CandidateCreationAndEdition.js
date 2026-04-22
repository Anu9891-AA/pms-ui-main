import React from 'react';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import CandidateForms from './CandidateForms';
import { connect } from 'react-redux';
import { addCandidate } from '../../actions/candidate';

class CandidateCreationEdition extends React.Component {

    constructor(props) {
        super(props);
    }

    OnSubmitCandidate = (values) => {
        console.log("values are", values);
        if (values.hasOwnProperty('candidateid')) {
            // call api to update the candidate with the given candidateid...
            console.log("I am calling the update api",values);
            this.props.handleOpen();
        } else {
            this.props.dispatch(addCandidate(values));
            this.props.handleOpen();
        }

    }

    render() {
        const { candidateData } = this.props;
        const isEdit = candidateData === undefined ? false : true;
        const candidates = {
            firstName: '',
            lastName: '',
            mobileNumber: '',
            email: '',
            fax: '',
            technicalGroup: '',
            address: '',
            state: '',
            city: '',
            country: '',
            zipcode: '',
            currentEmployerName: '',
            currentJobTitle: '',
            currentSalary: '',
            currentVisaType: '',
            wllgToRelocate: '',
            preferredLocation: '',
            expSalaryMin: '',
            expSalaryMax: '',
            hghQualification: '',
            skillset: '',
            additionalInformation: '',
            skypeId: '',
            industry: '',
            candidateStatus: '',
            source: '',
            candidateOwner: ''
        };

        console.log("value of candidate from creation and edition screen...", candidateData);
        const candidateValidationSchema = {
            firstName: Yup.string().required("Required"),
            lastName: Yup.string().required("Required"),
            mobileNumber: Yup.number().required("Required"),
            email: Yup.string().required("Required"),
            address: Yup.string().required("Required"),
            state: Yup.string().required("Required"),
            city: Yup.string().required("Required"),
            country: Yup.string().required("Required"),
            zipcode: Yup.number().required("Required"),
            currentEmployerName: Yup.string().required("Required"),
            currentJobTitle: Yup.string().required("Required")
        }
        return (
            <div>
                <Formik initialValues={candidateData === undefined ? candidates : candidateData}
                    validationSchema={Yup.object(candidateValidationSchema)}
                    onSubmit={(values) => {
                        this.OnSubmitCandidate(values);
                    }}
                // onCancel={() => {
                //     this.props.handleOpen();
                // }}
                >
                    {({ values, handleChange, handleBlur, errors, touched }) => (
                        <Form>
                            <CandidateForms values={values} handleChange={handleChange}
                                handleBlur={handleBlur} errors={errors} touched={touched} handleOpen={this.props.handleOpen} isEdit={isEdit} />
                            {/* <pre> {JSON.stringify(values, null, 2)}</pre> */}
                        </Form>
                    )}
                </Formik>
            </div>
        )
    }
}

export default connect()(CandidateCreationEdition);

