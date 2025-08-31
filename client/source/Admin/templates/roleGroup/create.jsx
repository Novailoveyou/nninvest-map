import classnames from 'classnames';
import React from 'react';
import { FlexBox } from 'ws-react-flex-layout';
import { WsReactInput } from 'ws-react-input';
import { MapCategoryFilter } from '../../../Map/components/mapCategoryFilter/mapCategoryFilter';

const roleGroupCreateTemplate = (context) => (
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
                Создание ролевой группы
            </FlexBox>
            <div
                className={classnames(
                    'dictionary-list__button',
                    'dictionary-list__button--default',
                )}
                onClick={() => context.goToState('/admin/roleGroups')}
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

        <div className={classnames('dictionary-list__input-wrap')}>
            <WsReactInput
                required={!context.state.createItem.id}
                placeholder='Название'
                label='Название'
                value={context.state.createItem.title ? context.state.createItem.title : ''}
                updateCallback={(e) => context.updateFieldEditItem(e.target.value, 'title')}
            />

            <div className={classnames('body-1-primary', 'input-block__label')}>
                Выбранные категории *
            </div>
            {context.state.categories && context.state.categories.length && (
                <MapCategoryFilter
                    leftView={false}
                    selectedCheck={true}
                    categories={context.state.categories}
                    language={context.props.language}
                    onChangeHandler={context.changeCategoryHandler.bind(context)}
                />
            )}
        </div>
    </div>
);

export { roleGroupCreateTemplate };
