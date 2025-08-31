import classnames from 'classnames';
import React from 'react';
import {
    WsReactDictionaryListSimpleTable,
    WsReactDictionaryListFilterWrap,
} from 'ws-react-base-dictionary';
import { FlexBox } from 'ws-react-flex-layout';
import { LanguageService } from '../../../Global/services/languageService';

const typeOfOwnershipListTemplate = (context) => (
    <div className={classnames('dictionary-list__table-wrap')}>
        <FlexBox row='start center' className={classnames('dictionary-list__title')}>
            <span>Формы собственности</span>
            <div
                className={classnames('dictionary-list__button')}
                onClick={() => context.goToState('/admin/dictionary/create-type-of-ownerships')}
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
                    context.goToState('/admin/dictionary/' + item.id + '/view-type-of-ownerships'),
                rows: context.state.items.map((item) => ({
                    id: item.id,
                    items: [
                        {
                            value: LanguageService.getItemBySelectLanguage(
                                item.title,
                                context.props.language.languages,
                            ),
                            onClickItem: () =>
                                context.goToState(
                                    '/admin/dictionary/' + item.id + '/view-type-of-ownerships',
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
                                                '/admin/dictionary/' +
                                                    item.id +
                                                    '/edit-type-of-ownerships',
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
                emptyMessage: 'Форм собственности ещё нет',
                applyFilter: false,
            }}
        />
    </div>
);

export { typeOfOwnershipListTemplate };
