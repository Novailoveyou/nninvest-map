import classnames from 'classnames';
import React from 'react';
import ReactSVG from 'react-svg';
import {
    WsReactDictionaryListFilterWrap,
    WsReactDictionaryListSimpleTable,
} from 'ws-react-base-dictionary';
import { FlexBox } from 'ws-react-flex-layout';
import { LanguageService } from '../../../Global/services/languageService';

const stateCategoriesListTemplate = (context) => (
    <div className={classnames('dictionary-list__table-wrap')}>
        <FlexBox row='start center' className={classnames('dictionary-list__title')}>
            <span>Категории</span>
            <div
                className={classnames('dictionary-list__button')}
                onClick={() => context.goToState('/admin/rubricator/category/create')}
            >
                Создать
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
                    [
                        {
                            model: context.state.filterCategoryGroup,
                            placeholder: 'Группа категорий',
                            label: 'Группа категорий',
                            isSelect: true,
                            multiple: false,
                            items: (searchString) =>
                                context.getCategoriesForCreateBySearchString(searchString),
                            visibleField: 'fullName',
                            modelField: 'id',
                            updateModelHandler: (model) =>
                                context.updateState(
                                    model,
                                    'filterCategoryGroup',
                                    () => context.updateContent(true),
                                    0,
                                ),
                            flex: true,
                        },
                        {
                            model: context.state.showRemove,
                            label: 'Показать не активные',
                            isCheckbox: true,
                            updateModelHandler: () =>
                                context.updateState(
                                    !context.state.showRemove,
                                    'showRemove',
                                    () => context.updateContent(true),
                                    0,
                                ),
                        },
                    ],
                ],
            }}
        />
        <WsReactDictionaryListSimpleTable
            context={context}
            config={{
                titles: ['Группа категорий', 'Наименование', 'Статус', 'Иконка', ''],
                rows: context.state.items.map((item) => ({
                    id: item.id,
                    items: [
                        {
                            value: context.getGroupCategoryName(item.parentId),
                        },
                        {
                            value: LanguageService.getItemBySelectLanguage(
                                item.name,
                                context.props.language.languages,
                            ),
                        },
                        {
                            value: item.status,
                            visibleField: 'name',
                        },
                        {
                            customHTML: item.type && (
                                <ReactSVG
                                    className={classnames(
                                        'categories-filter-item__category-icon categories-filter-item__category-icon--selected',
                                        {
                                            'categories-filter-item__category-icon--highlight':
                                                item.color === '#ffffff',
                                        },
                                    )}
                                    path={`/assets/images/svg/Icon_${item.type.value}.svg`}
                                    svgStyle={{
                                        fill: item.color + ' !important',
                                    }}
                                    // svgStyle={{
                                    //     fill: context.getCategoryGroup(item.parentId) ? context.getCategoryGroup(item.parentId).color : '' + ' !important',
                                    // }}
                                />
                            ),
                        },
                        {
                            customHTML: (
                                <FlexBox
                                    row='end center'
                                    className={classnames('dictionary-list__action-wrap')}
                                >
                                    <i
                                        className={classnames('material-icons', 'md-18', 'pointer')}
                                        onClick={() =>
                                            context.goToState(
                                                '/admin/rubricator/category/' + item.id + '/edit',
                                            )
                                        }
                                    >
                                        edit
                                    </i>
                                    <i
                                        className={classnames('material-icons', 'md-18', 'pointer')}
                                        onClick={() => context.openRemoveItem(item.id)}
                                    >
                                        close
                                    </i>
                                </FlexBox>
                            ),
                        },
                    ],
                })),
                emptyMessage: 'Категорий ещё нет',
                applyFilter: false,
            }}
        />
    </div>
);

export { stateCategoriesListTemplate };
