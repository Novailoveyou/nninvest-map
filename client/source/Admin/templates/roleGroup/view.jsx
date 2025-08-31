import classnames from 'classnames';
import React from 'react';
import { FlexBox } from 'ws-react-flex-layout';
import { WsReactInput } from 'ws-react-input';

const roleGroupViewTemplate = (context) =>
    !!context.state.item &&
    !!context.state.categories.length && (
        <div className={classnames('dictionary-list__edit-wrap')}>
            <FlexBox row='start center' className={classnames('dictionary-list__button-wrap')}>
                <FlexBox flex={true} className={classnames('dictionary-list__edit-title')}>
                    <span
                        className={classnames('pointer', 'link-text')}
                        onClick={() => context.goToState('/admin/roleGroups')}
                    >
                        Ролевые группы
                    </span>
                    <span> / </span>
                    <span>Ролевая группа {context.state.item.title}</span>
                </FlexBox>
                <div
                    className={classnames(
                        'dictionary-list__button',
                        'dictionary-list__button--default',
                    )}
                    onClick={() => context.openRemoveItem()}
                >
                    Удалить
                </div>
                <div
                    className={classnames(
                        'dictionary-list__button',
                        'dictionary-list__button--default',
                    )}
                    onClick={() =>
                        context.goToState('/admin/roleGroup/' + context.state.item.id + '/edit')
                    }
                >
                    Редактировать
                </div>
            </FlexBox>

            <div className={classnames('dictionary-list__input-wrap')}>
                <WsReactInput
                    required={!context.state.item.id}
                    placeholder='Название'
                    label='Название'
                    disabled={true}
                    value={context.state.item.title}
                    updateCallback={(e) => context.updateFieldEditItem(e.target.value, 'title')}
                />

                <div className={classnames('body-1-primary', 'input-block__label')}>
                    Выбранные категории *
                </div>
                {context.state.item.categories.map((group, key) => (
                    <div key={key}>{context.getCategoryFullName(group)}</div>
                ))}
            </div>
        </div>
    );

export { roleGroupViewTemplate };
