import classnames from 'classnames';
import React from 'react';
import { FlexBox } from 'ws-react-flex-layout';
import { WsReactInput } from 'ws-react-input';
import { WsReactDictionaryListFilterWrap } from 'ws-react-base-dictionary';

const operatorCreateTemplate = (context) => (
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
                Создание оператора
            </FlexBox>
        </FlexBox>
        <div className={classnames('dictionary-list__input-wrap')}>
            <WsReactInput
                required={true}
                placeholder='Логин'
                label='Логин'
                value={context.state.item.username ? context.state.item.username : ''}
                updateCallback={(e) =>
                    context.updateFieldEditItem(
                        e && e.target && e.target.value ? e.target.value : '',
                        'username',
                    )
                }
            />
            <WsReactInput
                required={true}
                placeholder={'Пароль'}
                label={'Пароль'}
                type='password'
                value={context.state.item.password ? context.state.item.password : ''}
                updateCallback={(e) =>
                    context.updateFieldEditItem(
                        e && e.target && e.target.value ? e.target.value : '',
                        'password',
                    )
                }
            />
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
                                updateModelHandler: (model) => context.setIsInvestAuthorized(model),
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
            <FlexBox flex={true} className={classnames('dictionary-list__edit-title')}></FlexBox>
            <div
                className={classnames(
                    'dictionary-list__button',
                    'dictionary-list__button--default',
                )}
                onClick={() => context.goToState('/admin/operators')}
            >
                Отменить
            </div>
            <div
                className={classnames('dictionary-list__button', {
                    'dictionary-list__button--disabled': !context.itemIsValid,
                })}
                onClick={() => (context.itemIsValid ? context.actionCreateItem() : null)}
            >
                Создать
            </div>
        </FlexBox>
    </div>
);

export { operatorCreateTemplate };
