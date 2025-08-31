import classnames from 'classnames';
import React from 'react';
import { FlexBox } from 'ws-react-flex-layout';
import { WsReactInput } from 'ws-react-input';
import { WsReactDictionaryListFilterWrap } from 'ws-react-base-dictionary';

const landCategoryEditTemplate = (context) => (
    <div className={classnames('dictionary-list__edit-wrap')}>
        <FlexBox row='start center' className={classnames('dictionary-list__button-wrap')}>
            <FlexBox flex={true} className={classnames('dictionary-list__edit-title')}>
                <span
                    className={classnames('pointer', 'link-text')}
                    onClick={() => context.goToState('/admin/dictionary/land-categories')}
                >
                    Категории земель
                </span>
            </FlexBox>
            <div
                className={classnames(
                    'dictionary-list__button',
                    'dictionary-list__button--default',
                )}
                onClick={() =>
                    context.goToState(
                        `/admin/dictionary/${context.state.item.id}/view-land-category`,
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
                            placeholder={'Наименование (' + context.state.selectLanguage.name + ')'}
                            label={'Наименование (' + context.state.selectLanguage.name + ')'}
                            value={
                                context.state.item.title &&
                                context.state.item.title[context.state.selectLanguage.value]
                                    ? context.state.item.title[context.state.selectLanguage.value]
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
            </div>
        )}
        <FlexBox row='start center' className={classnames('dictionary-list__button-wrap')}>
            <FlexBox flex={true} className={classnames('dictionary-list__edit-title')}></FlexBox>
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

export { landCategoryEditTemplate };
