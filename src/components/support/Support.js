import React from 'react';
import './../../styles/support.css';
import supportImg from './../../images/pattonsupport.jpg';

class Support extends React.Component {
  render() {
    return (
      <div>
        <div>
          <img src={supportImg} style={{ "height": "20%", "width": "20%", "paddingLeft":"10%" }} />
          <li className="supportAlignInfo">Patton Labs Group is Proud to be the world leader in technology service and research management.</li>
          <li className="supportAlignInfo">If you want more information, we are happy to answer all your questions and get you set up.</li>
          <li className="supportAlignInfo">For Immediate Assistance, Call us at (248)-230-8877 (Ext-101)</li>
          <li className="supportAlignInfo">Email us at : info@pattonlabs.com</li>
        </div>
      </div>)
  }
}

export default Support;
