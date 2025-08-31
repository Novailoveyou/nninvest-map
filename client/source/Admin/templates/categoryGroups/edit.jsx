import classnames from 'classnames';
import React from 'react';
import { SketchPicker } from 'react-color';
import { WsReactDictionaryListFilterWrap } from 'ws-react-base-dictionary';
import { FlexBox } from 'ws-react-flex-layout';
import { WsReactInput } from 'ws-react-input';
import { WsReactSelect } from 'ws-react-select';
import { BASE_STATUS } from '../../../Global/enums/baseStatus';
import { LanguageService } from '../../../Global/services/languageService';
import { IconTypeCategorySelector } from '../../components/iconTypeCategorySelector';

const categoryGroupEditTemplate = (context) =>
    !!context.props.language.languages &&
    !!context.props.language.languages.length &&
    !!context.state.item && (
        <div className={classnames('dictionary-list__edit-wrap')}>
            <FlexBox row='start center' className={classnames('dictionary-list__button-wrap')}>
                <FlexBox flex={true} className={classnames('dictionary-list__edit-title')}>
                    <span
                        className={classnames('pointer', 'link-text')}
                        onClick={() => context.goToState('/admin/rubricator/group-categorys')}
                    >
                        Группы категорий
                    </span>
                    <span> / </span>
                    {LanguageService.getItemBySelectLanguage(
                        context.state.item.name,
                        context.props.language.languages,
                    )}
                </FlexBox>
                <div
                    className={classnames(
                        'dictionary-list__button',
                        'dictionary-list__button--default',
                    )}
                    onClick={() => context.goToState('/admin/rubricator/group-categorys')}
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
            <WsReactDictionaryListFilterWrap
                config={{
                    rows: [
                        [
                            {
                                model: context.state.item.category,
                                label: 'Тип категории',
                                isSelect: true,
                                required: true,
                                notRemove: true,
                                items: () =>
                                    context.state.types.map((item) =>
                                        Object.assign({}, item, {
                                            label: LanguageService.getItemBySelectLanguage(
                                                item.label,
                                                context.props.language.languages,
                                            ),
                                        }),
                                    ),
                                visibleField: 'label',
                                modelField: 'value',
                                updateModelHandler: (model) =>
                                    context.updateFieldEditItem(model, 'category'),
                            },
                        ],
                    ],
                }}
            />
            {context.state.selectLanguage && (
                <FlexBox row='start center' className='dictionary-list__filter-wrap'>
                    <FlexBox flex={true}>
                        <WsReactInput
                            required={context.state.selectLanguage.default}
                            placeholder={'Наименование (' + context.state.selectLanguage.name + ')'}
                            label={'Наименование (' + context.state.selectLanguage.name + ')'}
                            value={
                                context.state.item.name &&
                                context.state.item.name[context.state.selectLanguage.value]
                                    ? context.state.item.name[context.state.selectLanguage.value]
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
            )}
            {
                <FlexBox className='dictionary-list__filter-wrap'>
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
                </FlexBox>
            }
            <FlexBox row='start center' className='dictionary-list__filter-wrap'>
                <IconTypeCategorySelector
                    typeCategory={context.state.item.type}
                    color={context.state.item.color}
                    onChangeHandler={(typeCategory) =>
                        context.updateFieldEditItem(typeCategory, 'type')
                    }
                    label={'Иконка'}
                    required={true}
                />
            </FlexBox>
            {
                <FlexBox row='start center' className='dictionary-list__filter-wrap'>
                    <SketchPicker
                        color={context.state.item.color}
                        onChangeComplete={(color) =>
                            context.updateFieldEditItem(color ? color.hex : null, 'color')
                        }
                    />
                </FlexBox>
            }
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

export { categoryGroupEditTemplate };
