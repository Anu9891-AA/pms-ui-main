import { IconButton, Tooltip } from '@material-ui/core';
import Backdrop from '@material-ui/core/Backdrop';
import Dialog from '@material-ui/core/Dialog';
import DialogContent from '@material-ui/core/DialogContent';
import DialogContentText from '@material-ui/core/DialogContentText';
import DialogTitle from '@material-ui/core/DialogTitle';
import FormControl from '@material-ui/core/FormControl';
import LocalDrinkIcon from '@material-ui/icons/LocalDrink';
import PersonAddIcon from '@material-ui/icons/PersonAdd';
import React from 'react';
import { connect } from 'react-redux';
// import JobOrderCreationAndEdit from '../job/JobOrderCreationAndEdit';
// import UserCreationAndEdit from '../intern/UserCreationAndEdit';
import { openModal } from './../../actions/util';
import './../../styles/candidate.css';




class CandidateModal extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            isOpen: false
        }
    }

    getHeaderMessage(userType) {
        if (userType === "User") {
            return this.props.userData != undefined ? `Edit ${userType}` : `Create New ${userType}`;
        }
        else if (userType === "JobOrder") {
            return this.props.jobData != undefined ? `Edit ${userType}` : `Create New ${userType}`;
        }
        else if (userType === "Candidate") {
            return this.props.candidateData != undefined ? `Edit ${userType}` : `Create New ${userType}`;
        }
        else if (userType === "Bucket") {
            return this.props.bucketData != undefined ? `Edit ${userType}` : `Create New ${userType}`;
        }
    }

    getTooltip(typeOfUser) {
        if (typeOfUser === "User") {
            return "User"
        } else if (typeOfUser === "JobOrder") {
            return "JobOrder"
        } else if (typeOfUser === "Candidate") {
            return "Candidate"
        }
    }

    handleOpen = () => {
        console.log("open Pop up ...", this.props);
        if (this.props.isOpen) {
            switch (this.props.typeOfUser) {
                case 'Candidate':
                    this.props.clearCandidateData();
                    break;
                case 'User':
                    this.props.clearUserData();
                    break;
                case 'JobOrder':
                    this.props.clearJobData();
                    break;
            }
            this.props.dispatch(openModal(false));
        } else {
            this.props.dispatch(openModal(true));
        }
    };

    render() {
        const { typeOfUser, candidateData, userData, jobData, bucketData, isOpen, isOpenBucket } = this.props;
        const tooltip = this.getTooltip(typeOfUser);
        const headerMesssage = this.getHeaderMessage(typeOfUser);
        // console.log("candidateData...", candidateData);
        return (
            <div>
                <p style={{ "float": "right" }}>
                    {typeOfUser !== "Bucket" && <Tooltip title={candidateData === undefined ? `Add New ${tooltip}` : `Edit ${tooltip}`}>
                        <IconButton color="primary" aria-label="add an alarm" >
                            <PersonAddIcon onClick={() => { this.handleOpen() }} fontSize="large" />
                        </IconButton>
                    </Tooltip>}
                    {typeOfUser === "Bucket" && <Tooltip title="Add Bucket">
                        <IconButton color="primary" aria-label="add an alarm" >
                            <LocalDrinkIcon fontSize="large"
                                onClick={() => { this.handleOpenBucket() }}></LocalDrinkIcon>
                        </IconButton>
                    </Tooltip>}
                </p>

                {(isOpen || isOpenBucket) && <div>
                    <Dialog
                        fullWidth={true}
                        maxWidth={true}
                        aria-labelledby="max-width-dialog-title"
                        aria-describedby="transition-modal-description"
                        className="mui-model"
                        open={isOpen}
                        // onClose={this.handleOpen}
                        closeAfterTransition
                        BackdropComponent={Backdrop}
                        disableEscapeKeyDown={true}
                        disableBackdropClick={true}
                        BackdropProps={{
                            timeout: 500,
                        }}
                    >

                        <DialogTitle id="max-width-dialog-title">{headerMesssage}</DialogTitle>
                        <DialogContent>
                            <FormControl>
                                <div>
                                    <DialogContentText>
                                        {/* {(typeOfUser === "User" && !isOpenBucket) && <UserCreationAndEdit handleOpen={this.handleOpen} userData={userData} />}
                                        {typeOfUser === "JobOrder" && !isOpenBucket && <JobOrderCreationAndEdit handleOpen={this.handleOpen} jobData={jobData} />}
                                        {typeOfUser === "Candidate" && !isOpenBucket && <CandidateCreationEdition handleOpen={this.handleOpen} candidateData={candidateData}
                                        />}
                                        {typeOfUser === "Bucket" && !isOpen && < BucketCreationAndEdition handleOpenBucket={this.handleOpenBucket} bucketData={bucketData} />} */}
                                    </DialogContentText>
                                </div>
                            </FormControl>
                        </DialogContent>
                    </Dialog>
                </div>}
            </div>
        );
    }

}

const mapStateToProps = (state) => {
    return {
        isOpen: state.util.isOpen,
    }
}

export default connect(mapStateToProps)(CandidateModal);