import React, { Component } from 'react';

export class Spinner extends Component {
    constructor(params) {
        super(params);
    }

    render() {
        const { context } = this.props;
        return (
            <div className='preloader__loading-wrap'>
                {context && context.loading ? <div className='preloader__loading' /> : null}
                {context && context.loading ? <div className='preloader__loading-back' /> : null}
            </div>
        );
    }
}
