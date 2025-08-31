import React from 'react';
import { connect } from 'react-redux';
import { WsReactBaseContainer } from 'ws-react-base-components';
import { WsReactSpinner } from 'ws-react-spinner';

class AdminMainPage extends WsReactBaseContainer {
    constructor(params) {
        super(params, { hidePreload: true });
    }

    render() {
        return (
            <div>
                главная страница админки
                <br />
                <WsReactSpinner
                    context={this}
                    component='BeatLoader'
                    size={16}
                    margin='6px'
                    color='#004cb0'
                />
            </div>
        );
    }
}

function mapStateToProps(state) {
    return {
        global: state.global,
    };
}

function mapDispatchToProps() {
    return {};
}

export default connect(mapStateToProps, mapDispatchToProps)(AdminMainPage);
