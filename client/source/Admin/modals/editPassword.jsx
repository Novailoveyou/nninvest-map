import React from 'react';
// import { toast } from "react-toastify";
import { WsReactBaseComponent } from 'ws-react-base-components';
// WsReactBaseService
// import { WsReactDictionaryListFilterWrap } from "ws-react-base-dictionary";
// import { WsReactBaseModal } from "ws-react-modal-dialog";
import { WsReactSpinner } from 'ws-react-spinner';
import { WsReactInput } from 'ws-react-input';

import * as userActions from '../actions/userActions';

class EditPassword extends WsReactBaseComponent {
    constructor(params) {
        super(params);
        this.state = {
            newPassword: '',
        };
    }

    /**
     * Поменять пароль
     */
    editPassword() {
        if (!this.state.newPassword) {
            return;
        }
        this.promiseWithLoading(
            userActions.editPassword(this.props.userId, this.state.newPassword),
        ).then(() => {
            // WsReactBaseService.showToast(toast.success('Пароль успешно изменён'));
            this.props.closeCallback();
            this.props.actionCallback();
        });
    }

    render() {
        const currentWidth = 800;
        if (!this.props.show) {
            return <></>;
        }

        return (
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '5px' }}>
                <div style={{ width: currentWidth, display: 'flex', flexWrap: 'wrap' }}>
                    <div style={{ width: currentWidth, marginBottom: '10px' }}>
                        <span>Изменение пароля</span>
                    </div>
                    <div style={{ width: currentWidth }}>
                        <WsReactInput
                            placeholder='Новый пароль'
                            label='Новый пароль'
                            value={this.state.newPassword}
                            updateCallback={(e) =>
                                this.setState({
                                    newPassword:
                                        e && e.target && e.target.value ? e.target.value : null,
                                })
                            }
                        />
                        <WsReactSpinner
                            context={this}
                            component='BeatLoader'
                            size={16}
                            margin='6px'
                            color='#004cb0'
                        />
                    </div>
                    <div
                        style={{ width: currentWidth, display: 'flex', justifyContent: 'flex-end' }}
                    >
                        <span
                            style={{ marginRight: '10px', cursor: 'pointer' }}
                            onClick={() => this.props.closeCallback()}
                        >
                            Отмена
                        </span>
                        <span
                            style={{
                                color: this.state.newPassword ? 'black' : 'grey',
                                cursor: 'pointer',
                            }}
                            onClick={() => (this.state.newPassword ? this.editPassword() : null)}
                        >
                            Сохранить
                        </span>
                    </div>
                </div>
            </div>
            // <WsReactBaseModal
            //     title="Изменение пароля"
            //     closeCallback={() => this.props.closeCallback()}
            //     show={this.props.show}
            //     currentWidth={currentWidth}
            //     actions={[
            //         {
            //             isDefaultCancel: true
            //         },
            //         {
            //             title: "Сохранить",
            //             isDisabled: () => !this.state.newPassword,
            //             onClick: () => this.editPassword()
            //         }
            //     ]}
            // >
            //     {/* <WsReactDictionaryListFilterWrap
            //             config={{
            //                 rows: [
            //                     [
            //                         {
            //                             model: this.state.newPassword,
            //                             placeholder: "Новый пароль",
            //                             label: "Новый пароль",
            //                             onEnter: () => (this.state.newPassword ? this.editPassword() : null),
            //                             updateModelHandler: newPassword => this.setState({ newPassword: newPassword }),
            //                             flex: true
            //                         }
            //                     ]
            //                 ]
            //             }}
            //         /> */}

            // </WsReactBaseModal>
        );
    }
}

export { EditPassword };
