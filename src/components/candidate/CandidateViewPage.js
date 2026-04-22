import React from 'react';
import { connect } from 'react-redux';
import './../../styles/App.css';
import CandidatesTable from './CandidatesTable';
import CandidateModal from './CandidateModal';
import { openModal } from './../../actions/util';

class CandidateViewPage extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            isEdit: false,
            candidateData: undefined
        }
    }

    clearCandidateData = () => {
        this.setState({
            candidateData: undefined
        })
    }

    onRowClick = (cell) => {
        console.log("cell information...", cell);
        const { row } = cell;
        const { original } = row;
        console.log(`Row information...${original}`);
        console.log(`Row information we are getting is...${JSON.stringify(original)}`);
        this.setState({
            candidateData: original
        });
        this.props.dispatch(openModal(true));
        return original;
    }

    render() {
        const { users, candidates } = this.props;
        const { isEdit, candidateData } = this.state;
        return (
            <div >
                {candidateData === undefined ? <CandidateModal typeOfUser="Candidate" clearCandidateData={this.clearCandidateData} /> :
                    <CandidateModal typeOfUser="Candidate" candidateData={candidateData} clearCandidateData={this.clearCandidateData} />}
                <p className="react-table">
                    <CandidatesTable data={candidates} onRowClick={this.onRowClick} />
                </p>
            </div>
        )
    }
};

const mapStateToProps = (state) => {
    return {
        user: state.users,
        candidates: state.candidate,
        isOpen: state.util.isOpen
    }
}

export default connect(mapStateToProps)(CandidateViewPage);

