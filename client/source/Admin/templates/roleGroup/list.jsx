import classnames from 'classnames';
import React from 'react';
import { WsReactDictionaryListSimpleTable } from 'ws-react-base-dictionary';
import { FlexBox } from 'ws-react-flex-layout';
import { LanguageService } from '../../../Global/services/languageService';

const roleGroupListTemplate = (context) => (
    <div className={classnames('dictionary-list__table-wrap')}>
        <FlexBox row='start center' className={classnames('dictionary-list__title')}>
            <span>Ролевые группы</span>
            <div
                className={classnames('dictionary-list__button')}
                onClick={() => context.goToState('/admin/roleGroup/create')}
            >
                Создать
            </div>
        </FlexBox>
        <WsReactDictionaryListSimpleTable
            context={context}
            config={{
                titles: ['Название', 'Категории', ''],
                onDoubleClickRow: (item) =>
                    context.goToState('/admin/roleGroup/' + item.id + '/view'),
                rows: context.state.items.map((item) => ({
                    id: item.id,
                    items: [
                        {
                            value: item.title,
                            onClickItem: () =>
                                context.goToState('/admin/roleGroup/' + item.id + '/view'),
                        },
                        {
                            customHTML: item.categories.map((group, key) => (
                                <div key={key}>
                                    {group.fullName
                                        ? LanguageService.getItemBySelectLanguage(
                                              group.fullName,
                                              context.props.language.languages,
                                          )
                                        : LanguageService.getItemBySelectLanguage(
                                              group.name,
                                              context.props.language.languages,
                                          )}
                                </div>
                            )),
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
                                                '/admin/roleGroup/' + item.id + '/edit',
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
                emptyMessage: 'Ролевых групп ещё нет',
                applyFilter: false,
            }}
        />
    </div>
);

export { roleGroupListTemplate };
