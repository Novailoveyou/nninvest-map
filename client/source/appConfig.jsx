import React, { Component } from 'react';
import { RouterApp } from './routerApp';
import { IntlProvider, addLocaleData } from 'react-intl';
import ru from 'react-intl/locale-data/ru';

addLocaleData(ru);

export class AppConfig extends Component {
    constructor(props) {
        super(props);
    }

    render() {
        return (
            <IntlProvider locale='ru'>
                <RouterApp />
            </IntlProvider>
        );
    }
}
