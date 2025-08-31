import classnames from 'classnames';
import React from 'react';
import ReactSVG from 'react-svg';
import {
    WsReactDictionaryListFilterWrap,
    WsReactDictionaryListSimpleTable,
} from 'ws-react-base-dictionary';
import { FlexBox } from 'ws-react-flex-layout';
import { LanguageService } from '../../../Global/services/languageService';

const stateCategoryGroupsListTemplate = (context) => (
    <div className={classnames('dictionary-list__table-wrap')}>
        <FlexBox row='start center' className={classnames('dictionary-list__title')}>
            <span>Группы категорий</span>
            <div
                className={classnames('dictionary-list__button')}
                onClick={() => context.goToState('/admin/rubricator/group-category/create')}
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
                titles: ['Наименование', 'Статус', 'Иконка', ''],
                rows: context.state.items.map((item) => ({
                    id: item.id,
                    items: [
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
                                    className='categories-filter-item__category-icon categories-filter-item__category-icon--selected'
                                    path={'/assets/images/svg/Icon_' + item.type.value + '.svg'}
                                    svgStyle={{
                                        fill: item.color + ' !important',
                                    }}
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
                                                '/admin/rubricator/group-category/' +
                                                    item.id +
                                                    '/edit',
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
                emptyMessage: 'Групп категорий ещё нет',
                applyFilter: false,
            }}
        />
    </div>
);

export { stateCategoryGroupsListTemplate };
