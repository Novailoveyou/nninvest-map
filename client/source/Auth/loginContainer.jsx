import classnames from 'classnames';
import React from 'react';
import { connect } from 'react-redux';
import { Redirect } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { WsReactBaseContainer, WsReactBaseService } from 'ws-react-base-components';
import { FlexBox } from 'ws-react-flex-layout';
import { WsReactInput } from 'ws-react-input';
import { PreloaderService } from '../Global/services/preloaderService';
import { Spinner } from '../Global/spinnerContainer';
import { AuthActions } from './actions/authActions';

class LoginPage extends WsReactBaseContainer {
    constructor(params) {
        super(params);

        this.state = {
            login: '',
            password: '',
        };

        PreloaderService.hidePreloader();
    }

    /**
     * Авторизоваться
     */
    login() {
        if (!this.state.login || !this.state.password) {
            return;
        }
        this.promiseWithLoading(AuthActions.token(this.state.login, this.state.password)).then(() =>
            this.whoami(),
        );
    }

    /**
     * Получить данные о пользователе
     */
    whoami() {
        this.promiseWithLoading(AuthActions.whoami()).then(() => {
            WsReactBaseService.showToast(toast.success('Выполнен вход в систему'));
            this.goToState('admin/main');
        });
    }

    render() {
        if (this.reload) {
            this.reload = false;
            return <Redirect to={this.redirect} />;
        }
        return (
            <FlexBox row='center center' className={classnames('auth-wrap')}>
                <FlexBox column='start stretch' className={classnames('login-wrap')}>
                    <FlexBox row='center center' className={classnames('login-wrap__title')}>
                        Авторизация
                    </FlexBox>
                    <WsReactInput
                        required={true}
                        placeholder='Логин'
                        onEnter={() => this.login()}
                        value={this.state.login}
                        updateCallback={(e) => this.updateState(e.target.value, 'login')}
                    />
                    <WsReactInput
                        required={true}
                        placeholder='Пароль'
                        type='password'
                        onEnter={() => this.login()}
                        value={this.state.password}
                        updateCallback={(e) => this.updateState(e.target.value, 'password')}
                    />
                    <FlexBox
                        row='center center'
                        className={classnames('login-wrap__action')}
                        onClick={() => this.login()}
                    >
                        Войти
                    </FlexBox>
                </FlexBox>
                <Spinner context={this} />
                <ToastContainer toastClassName='global-toast' position='bottom-right' />
            </FlexBox>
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

export default connect(mapStateToProps, mapDispatchToProps)(LoginPage);
