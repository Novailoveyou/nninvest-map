import classnames from 'classnames';
import React from 'react';
import { WsReactDictionaryListFilterWrap } from 'ws-react-base-dictionary';
import { FlexBox } from 'ws-react-flex-layout';
import { WsReactInput } from 'ws-react-input';
import { LanguageService } from '../../../Global/services/languageService';

const stateObjectViewTemplate = (context) =>
    !!context.state.item &&
    !!context.props.language.languages &&
    !!context.props.language.languages.length && (
        <div className={classnames('dictionary-list__edit-wrap')}>
            <FlexBox row='start center' className={classnames('dictionary-list__button-wrap')}>
                <FlexBox flex={true} className={classnames('dictionary-list__edit-title')}>
                    <span
                        className={classnames('pointer', 'link-text')}
                        onClick={() => context.goToState('/admin/dictionary/state-objects')}
                    >
                        Состояния объектов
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
                    onClick={() => context.openRemoveItem()}
                >
                    Удалить
                </div>
                <div
                    className={classnames(
                        'dictionary-list__button',
                        'dictionary-list__button--default',
                    )}
                    onClick={() =>
                        context.goToState(
                            '/admin/dictionary/state-object/' + context.state.item.id + '/edit',
                        )
                    }
                >
                    Редактировать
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

            <div className={classnames('dictionary-list__input-wrap')}>
                <WsReactInput
                    placeholder='Наименование'
                    label='Наименование'
                    disabled={true}
                    value={
                        context.state.item.title &&
                        context.state.item.title[context.state.selectLanguage.value]
                            ? context.state.item.title[context.state.selectLanguage.value]
                            : ''
                    }
                />
                <WsReactInput
                    disabled={true}
                    placeholder='Статус'
                    label='Статус'
                    value={context.state.item.status ? context.state.item.status.name : ''}
                />
            </div>
        </div>
    );

export { stateObjectViewTemplate };
