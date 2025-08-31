import classnames from 'classnames';
import React from 'react';
import { FlexBox } from 'ws-react-flex-layout';
import { WsReactInput } from 'ws-react-input';
import { WsReactSelect } from 'ws-react-select';
import { BASE_STATUS } from '../../../Global/enums/baseStatus';
import { EditPassword } from '../../modals/editPassword';
import { WsReactDictionaryListFilterWrap } from 'ws-react-base-dictionary';

const operatorEditTemplate = (context) =>
    !!context.state.item && (
        <div className={classnames('dictionary-list__edit-wrap')}>
            <FlexBox row='start center' className={classnames('dictionary-list__button-wrap')}>
                <FlexBox flex={true} className={classnames('dictionary-list__edit-title')}>
                    <span
                        className={classnames('pointer', 'link-text')}
                        onClick={() => context.goToState('/admin/operators')}
                    >
                        Операторы
                    </span>
                    <span> / </span>
                    <span>{context.state.item.username}</span>
                </FlexBox>
                <div
                    className={classnames(
                        'dictionary-list__button',
                        'dictionary-list__button--default',
                    )}
                    onClick={() =>
                        context.goToState(`/admin/operator/${context.state.item.id}/view`)
                    }
                >
                    Отменить
                </div>
                <div
                    className={classnames(
                        'dictionary-list__button',
                        'dictionary-list__button--default',
                    )}
                    onClick={() => context.setState({ showEditPassword: true })}
                >
                    Изменить пароль
                </div>
                {context.state.item.status.value === BASE_STATUS.ACTIVE.value ? (
                    <div
                        className={classnames(
                            'dictionary-list__button',
                            'dictionary-list__button--default',
                        )}
                        onClick={() => context.openDeActivateItem()}
                    >
                        Деактивировать
                    </div>
                ) : (
                    <div
                        className={classnames(
                            'dictionary-list__button',
                            'dictionary-list__button--default',
                        )}
                        onClick={() => context.openActivateItem()}
                    >
                        Активировать
                    </div>
                )}
                <div
                    className={classnames(
                        'dictionary-list__button',
                        'dictionary-list__button--default',
                    )}
                    onClick={() => context.openRemoveItem()}
                >
                    Удалить
                </div>
            </FlexBox>

            <EditPassword
                show={context.state.showEditPassword}
                userId={context.state.item.id}
                closeCallback={() => context.setState({ showEditPassword: false })}
                actionCallback={() => context.updateContent(true)}
            />

            <div className={classnames('dictionary-list__input-wrap')}>
                <WsReactInput
                    placeholder='Имя'
                    label='Имя'
                    value={context.state.item.firstName ? context.state.item.firstName : ''}
                    updateCallback={(e) =>
                        context.updateFieldEditItem(
                            e && e.target && e.target.value ? e.target.value : '',
                            'firstName',
                        )
                    }
                />
                <WsReactInput
                    placeholder='Фамилия'
                    label='Фамилия'
                    value={context.state.item.secondName ? context.state.item.secondName : ''}
                    updateCallback={(e) =>
                        context.updateFieldEditItem(
                            e && e.target && e.target.value ? e.target.value : '',
                            'secondName',
                        )
                    }
                />
                <WsReactInput
                    placeholder='Отчество'
                    label='Отчество'
                    value={context.state.item.middleName ? context.state.item.middleName : ''}
                    updateCallback={(e) =>
                        context.updateFieldEditItem(
                            e && e.target && e.target.value ? e.target.value : '',
                            'middleName',
                        )
                    }
                />
                <WsReactInput
                    placeholder='E-mail'
                    label='E-mail'
                    emailValidation={true}
                    value={context.state.item.email ? context.state.item.email : ''}
                    updateCallback={(e) =>
                        context.updateFieldEditItem(
                            e && e.target && e.target.value ? e.target.value : '',
                            'email',
                        )
                    }
                />
                <WsReactInput
                    phoneValidation={true}
                    placeholder='Телефон'
                    label='Телефон'
                    value={context.state.item.phone ? context.state.item.phone : ''}
                    updateCallback={(e) =>
                        context.updateFieldEditItem(
                            e && e.target && e.target.value ? e.target.value : '',
                            'phone',
                        )
                    }
                />
                <WsReactSelect
                    multiple={true}
                    topLabel
                    items={(searchString) => context.loadRoleGroup(searchString)}
                    updateModelHandler={(model) => context.updateFieldEditItem(model, 'roleGroup')}
                    model={context.state.item.roleGroup}
                    label='Ролевые группы'
                />
                <WsReactDictionaryListFilterWrap
                    config={{
                        rows: [
                            [
                                {
                                    model: context.state.isInvestAuthorized,
                                    label: 'Роль',
                                    isSelect: true,
                                    required: true,
                                    items: () => context.state.availableSubTypes,
                                    visibleField: 'label',
                                    modelField: 'value',
                                    updateModelHandler: (model) =>
                                        context.setIsInvestAuthorized(model),
                                    flex: false,
                                    leftLabel: true,
                                },
                                {
                                    model: context.state.item.municipalArea,
                                    label: 'Муниципальное образование',
                                    isSelect: true,
                                    required: true,
                                    items: (searchString) =>
                                        context.state.availableMunicipalAreas.filter((item) =>
                                            item.label.includes(searchString),
                                        ),
                                    visibleField: 'label',
                                    updateModelHandler: (model) =>
                                        context.updateFieldEditItem(model, 'municipalArea'),
                                    flex: false,
                                    leftLabel: true,
                                    hide: context.state.isInvestAuthorized.value === '0',
                                },
                            ],
                        ],
                    }}
                ></WsReactDictionaryListFilterWrap>
            </div>

            <FlexBox row='start center' className={classnames('dictionary-list__button-wrap')}>
                <FlexBox
                    flex={true}
                    className={classnames('dictionary-list__edit-title')}
                ></FlexBox>
                <div
                    className={classnames('dictionary-list__button', {
                        'dictionary-list__button--disabled': !context.itemIsValid,
                    })}
                    onClick={() => (context.itemIsValid ? context.actionUpdateItem() : null)}
                >
                    Сохранить
                </div>
            </FlexBox>
        </div>
    );

export { operatorEditTemplate };
