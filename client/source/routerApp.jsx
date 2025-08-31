import React, { Component } from 'react';
import { Provider } from 'react-redux';
import { HashRouter, Redirect, Route, Switch } from 'react-router-dom';
// import AdminWrapper from './Admin/adminWrapperContainer';
// import LoginPage from './Auth/loginContainer';
import NotFound from './Global/notFoundContainer';
// import MapPage from './Map/mapPageContainer';
import configureStore from './store/configureStore';

const MapPage = React.lazy(() => import('./Map/mapPageContainer'));
const LoginPage = React.lazy(() => import('./Auth/loginContainer'));
const AdminWrapper = React.lazy(() => import('./Admin/adminWrapperContainer'));

const store = configureStore();

export class RouterApp extends Component {
    constructor(props) {
        super(props);
    }

    render() {
        return (
            <Provider store={store}>
                <React.Suspense fallback={<div />}>
                    <HashRouter>
                        <Switch>
                            <Route exact path='/' render={() => <Redirect to='/ru/map' />} />
                            <Route exact path='/ru' render={() => <Redirect to='/ru/map' />} />
                            <Route exact path='/en' render={() => <Redirect to='/en/map' />} />
                            <Route exact path='/map' render={() => <Redirect to='/ru/map' />} />
                            <Route path='/login' render={(props) => <LoginPage {...props} />} />
                            <Route
                                path='/:lang/map/:saveId?'
                                render={(props) => <MapPage {...props} />}
                            />
                            <Route path='/admin' render={(props) => <AdminWrapper {...props} />} />
                            <Route render={(props) => <NotFound {...props} />} />
                        </Switch>
                    </HashRouter>
                </React.Suspense>
            </Provider>
        );
    }
}
