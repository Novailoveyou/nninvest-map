import classnames from 'classnames';
import React from 'react';
import {
    WsReactDictionaryListFilterWrap,
    WsReactDictionaryListSimpleTable,
} from 'ws-react-base-dictionary';
import { FlexBox } from 'ws-react-flex-layout';
import { LanguageService } from '../../../Global/services/languageService';

const municipalAreasListTemplate = (context) => (
    <div className={classnames('dictionary-list__table-wrap')}>
        <FlexBox row='start center' className={classnames('dictionary-list__title')}>
            <span>Муниципальные образования</span>
            <div
                className={classnames('dictionary-list__button')}
                onClick={() => context.goToState('/admin/dictionary/create')}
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
                ],
            }}
        />
        <WsReactDictionaryListSimpleTable
            context={context}
            config={{
                titles: ['Наименование', ''],
                onDoubleClickRow: (item) =>
                    context.goToState('/admin/dictionary/' + item.id + '/view'),
                rows: context.state.items.map((item) => ({
                    id: item.id,
                    items: [
                        {
                            value: LanguageService.getItemBySelectLanguage(
                                item.title,
                                context.props.language.languages,
                            ),
                            onClickItem: () =>
                                context.goToState('/admin/dictionary/' + item.id + '/view'),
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
                                                '/admin/dictionary/' + item.id + '/edit',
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
                emptyMessage: 'Муниципальных образований ещё нет',
                applyFilter: false,
                withoutPagination: true,
            }}
        />
    </div>
);

export { municipalAreasListTemplate };
