import * as React from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default class IndexPage extends React.Component {
    render() {
        return (
            <div className='admin-wrap'>
                {this.props.children}
                <ToastContainer toastClassName='global-toast' position='bottom-right' />
            </div>
        );
    }
}
