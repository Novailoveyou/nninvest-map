import classnames from 'classnames';
import React from 'react';
import {
    WsReactDictionaryListFilterWrap,
    WsReactDictionaryListSimpleTable,
} from 'ws-react-base-dictionary';
import { FlexBox } from 'ws-react-flex-layout';
import { SORT_USERS } from '../../enums/sortUsers';

const operatorListTemplate = (context) => (
    <div className={classnames('dictionary-list__table-wrap')}>
        <FlexBox row='start center' className={classnames('dictionary-list__title')}>
            <span>Операторы</span>
            <div
                className={classnames('dictionary-list__button')}
                onClick={() => context.goToState('/admin/operator/create')}
            >
                Создать
            </div>
        </FlexBox>

        <WsReactDictionaryListFilterWrap
            config={{
                rows: [
                    [
                        {
                            model: context.state.sortDirection,
                            placeholder: '',
                            label: '',
                            isSelect: true,
                            notRemove: true,
                            items: () => Object.values(SORT_USERS),
                            visibleField: 'name',
                            modelField: 'value',
                            updateModelHandler: (sortDirection) =>
                                context.updateState(
                                    sortDirection,
                                    'sortDirection',
                                    () => context.updateContent(true),
                                    0,
                                ),
                            flex: true,
                        },
                    ],
                    [
                        // {
                        //     model: context.state.searchString ? context.state.searchString : '',
                        //     placeholder: 'Поиск',
                        //     label: 'Поиск',
                        //     updateModelHandler: searchString => context.updateState(searchString, 'searchString', () => context.updateContent(true)),
                        //     flex: true,
                        // },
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
                        {
                            isButton: true,
                            label: 'Очистить фильтр',
                            updateModelHandler: () => context.clearFilter(),
                        },
                    ],
                ],
            }}
        />
        <WsReactDictionaryListSimpleTable
            context={context}
            config={{
                titles: [
                    'Логин',
                    'Имя',
                    'Фамилия',
                    'Отчество',
                    'E-mail',
                    'Телефон',
                    'Ролевые группы',
                    'Статус',
                    '',
                ],
                onDoubleClickRow: (item) =>
                    context.goToState('/admin/operator/' + item.id + '/view'),
                rows: context.state.items.map((item) => ({
                    id: item.id,
                    items: [
                        {
                            value: item.username,
                            onClickItem: () =>
                                context.goToState('/admin/operator/' + item.id + '/view'),
                        },
                        {
                            value: item.firstName,
                        },
                        {
                            value: item.secondName,
                        },
                        {
                            value: item.middleName,
                        },
                        {
                            value: item.email,
                        },
                        {
                            value: item.phone,
                        },
                        {
                            value: item.roleGroup.map((el) => el.title).join(', '),
                        },
                        {
                            value: item.status,
                            visibleField: 'name',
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
                                                '/admin/operator/' + item.id + '/edit',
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
                emptyMessage: 'Операторов ещё нет',
                applyFilter: !!context.state.searchString && !!context.state.showRemove,
            }}
        />
    </div>
);

export { operatorListTemplate };
