import classnames from 'classnames';
import React from 'react';
import { WsReactDictionaryListFilterWrap } from 'ws-react-base-dictionary';
import { FlexBox } from 'ws-react-flex-layout';
import { WsReactInput } from 'ws-react-input';
import { WsReactSelect } from 'ws-react-select';
import { BASE_STATUS } from '../../../Global/enums/baseStatus';
import { LanguageService } from '../../../Global/services/languageService';

const stateObjectEditTemplate = (context) =>
    !!context.props.language.languages &&
    !!context.props.language.languages.length &&
    !!context.state.item && (
        <div className={classnames('dictionary-list__edit-wrap')}>
            <FlexBox row='start center' className={classnames('dictionary-list__button-wrap')}>
                <FlexBox flex={true} className={classnames('dictionary-list__edit-title')}>
                    <span
                        className={classnames('pointer', 'link-text')}
                        onClick={() => context.goToState('/admin/dictionary/state-objects')}
                    >
                        Состояние объектов
                    </span>
                    <span> / </span>
                    <span>
                        {LanguageService.getItemBySelectLanguage(
                            context.state.item.title,
                            context.props.language.languages,
                        )}
                    </span>
                </FlexBox>
                <div
                    className={classnames(
                        'dictionary-list__button',
                        'dictionary-list__button--default',
                    )}
                    onClick={() =>
                        context.goToState(
                            `/admin/dictionary/state-object/${context.state.item.id}/view`,
                        )
                    }
                >
                    Отменить
                </div>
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
            <WsReactDictionaryListFilterWrap
                config={{
                    rows: [
                        [
                            {
                                model: context.state.selectLanguage,
                                placeholder: '',
                                label: '',
                                isSelect: true,
                                notRemove: true,
                                items: () => context.props.language.languages,
                                visibleField: 'name',
                                modelField: 'value',
                                updateModelHandler: (selectLanguage) =>
                                    context.updateSelectLanguage(selectLanguage),
                                flex: true,
                            },
                        ],
                    ],
                }}
            />
            {context.state.selectLanguage && (
                <div className={classnames('dictionary-list__input-wrap')}>
                    <FlexBox row='start center'>
                        <FlexBox flex={true}>
                            <WsReactInput
                                required={context.state.selectLanguage.default}
                                placeholder={
                                    'Наименование (' + context.state.selectLanguage.name + ')'
                                }
                                label={'Наименование (' + context.state.selectLanguage.name + ')'}
                                value={
                                    context.state.item.title &&
                                    context.state.item.title[context.state.selectLanguage.value]
                                        ? context.state.item.title[
                                              context.state.selectLanguage.value
                                          ]
                                        : ''
                                }
                                updateCallback={(e) =>
                                    context.updateFieldTitle(
                                        e && e.target && e.target.value ? e.target.value : '',
                                        context.state.selectLanguage.value,
                                    )
                                }
                            />
                        </FlexBox>
                    </FlexBox>
                    <WsReactSelect
                        model={context.state.item.status}
                        modelField='value'
                        label='Статус'
                        visibleField='name'
                        notRemove={true}
                        topLabel
                        items={() => Object.values(BASE_STATUS)}
                        updateModelHandler={(model) => context.updateFieldEditItem(model, 'status')}
                    />
                </div>
            )}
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

export { stateObjectEditTemplate };
