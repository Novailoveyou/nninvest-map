import classnames from 'classnames';
import React from 'react';
import { SketchPicker } from 'react-color';
import { WsReactDictionaryListFilterWrap } from 'ws-react-base-dictionary';
import { FlexBox } from 'ws-react-flex-layout';
import { WsReactInput } from 'ws-react-input';
import { IconTypeCategorySelector } from '../../components/iconTypeCategorySelector';
import { LanguageService } from '../../../Global/services/languageService';

const categoryGroupCreateTemplate = (context) =>
    !!context.props.language.languages &&
    !!context.props.language.languages.length && (
        <div className={classnames('dictionary-list__edit-wrap')}>
            <FlexBox row='start center' className={classnames('dictionary-list__button-wrap')}>
                <FlexBox flex={true} className={classnames('dictionary-list__edit-title')}>
                    <span
                        className={classnames('pointer', 'link-text')}
                        onClick={() => context.goToState('/admin/rubricator/categories')}
                    >
                        Группы категорий
                    </span>
                    <span> / </span>
                    Создание группы категорий
                </FlexBox>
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
            }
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
                    className={classnames(
                        'dictionary-list__button',
                        'dictionary-list__button--default',
                    )}
                    onClick={() => context.goToState('/admin/rubricator/group-categorys')}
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

export { categoryGroupCreateTemplate };
