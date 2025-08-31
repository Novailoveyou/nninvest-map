import classnames from 'classnames';
import React from 'react';
import {
    WsReactDictionaryListFilterWrap,
    WsReactDictionaryListSimpleTable,
} from 'ws-react-base-dictionary';
import { FlexBox } from 'ws-react-flex-layout';

const layersListTemplate = (context) =>
    !!context.props.language.languages &&
    !!context.props.language.languages.length && (
        <div className={classnames('dictionary-list__table-wrap')}>
            <FlexBox row='start center' className={classnames('dictionary-list__title')}>
                <span>Слои</span>
                <div
                    className={classnames('dictionary-list__button')}
                    onClick={() => context.goToState('/admin/layer/create')}
                >
                    Создать
                </div>
            </FlexBox>
            <WsReactDictionaryListFilterWrap
                config={{
                    rows: [
                        [
                            // {
                            //     model: context.state.searchString ? context.state.searchString : '',
                            //     placeholder: 'Поиск',
                            //     label: 'Поиск',
                            //     updateModelHandler: searchString => context.updateState(searchString, 'searchString', () => context.updateContent(true)),
                            //     flex: true,
                            // },
                            {
                                model: context.state.selectLanguage,
                                placeholder: 'Язык',
                                label: 'Язык',
                                isSelect: true,
                                notRemove: true,
                                items: () =>
                                    [context.state.nullLanguage].concat(
                                        context.props.language.languages,
                                    ),
                                visibleField: 'name',
                                modelField: 'value',
                                updateModelHandler: (selectLanguage) =>
                                    context.updateSelectLanguage(selectLanguage),
                            },
                            {
                                model: context.state.status,
                                placeholder: 'Статус',
                                label: 'Статус',
                                isSelect: true,
                                items: () => context.state.statuses,
                                visibleField: 'name',
                                modelField: 'value',
                                updateModelHandler: (model) =>
                                    context.updateState(
                                        model,
                                        'status',
                                        () => context.updateContent(true),
                                        0,
                                    ),
                            },
                            {
                                isButton: true,
                                label: 'Очистить фильтр',
                                // updateModelHandler: () => context.clearFilter(),
                            },
                        ],
                    ],
                }}
            />
            <WsReactDictionaryListSimpleTable
                context={context}
                config={{
                    titles: ['Наименование', 'Статус', ''],
                    onDoubleClickRow: (item) =>
                        context.goToState('/admin/layer/' + item.id + '/view'),
                    rows: context.state.items.map((item) => ({
                        id: item.id,
                        items: [
                            {
                                customHTML: (
                                    <FlexBox column='start start'>
                                        {context.props.language.languages.map(
                                            (lang, key) =>
                                                !!item.availableLanguages[lang.value] && (
                                                    <div key={key}>
                                                        {lang.name} - {item.title[lang.value]}
                                                    </div>
                                                ),
                                        )}
                                    </FlexBox>
                                ),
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
                                            className={classnames(
                                                'material-icons',
                                                'md-18',
                                                'pointer',
                                            )}
                                            onClick={() =>
                                                context.goToState(
                                                    '/admin/layer/' + item.id + '/edit',
                                                )
                                            }
                                        >
                                            edit
                                        </i>
                                        <i
                                            className={classnames(
                                                'material-icons',
                                                'md-18',
                                                'pointer',
                                            )}
                                            onClick={() => context.openRemoveItem(item.id)}
                                        >
                                            close
                                        </i>
                                    </FlexBox>
                                ),
                            },
                        ],
                    })),
                    emptyMessage: 'Слоёв ещё нет',
                    applyFilter:
                        !!context.state.searchString ||
                        !!context.state.status ||
                        (!!context.state.selectLanguage && !!context.state.selectLanguage.value),
                }}
            />
        </div>
    );

export { layersListTemplate };
