import classnames from 'classnames';
import React from 'react';
import { WsReactDictionaryListFilterWrap } from 'ws-react-base-dictionary';
import { WsReactCheckbox } from 'ws-react-checkbox';
import { FlexBox } from 'ws-react-flex-layout';
import { WsReactInput } from 'ws-react-input';

const layerViewTemplate = (context) =>
    !!context.props.language.languages &&
    !!context.props.language.languages.length &&
    !!context.state.item && (
        <div>
            <FlexBox row='start center' className={classnames('dictionary-list__button-wrap')}>
                <FlexBox flex={true} className={classnames('dictionary-list__edit-title')}>
                    <span
                        className={classnames('pointer', 'link-text')}
                        onClick={() => context.goToState('/admin/layers')}
                    >
                        Слои
                    </span>
                    <span> / </span>
                    <span>Слой {context.state.item.url}</span>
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
                        context.goToState('/admin/layer/' + context.state.item.id + '/edit')
                    }
                >
                    Редактировать
                </div>
            </FlexBox>

            <div className={classnames('dictionary-list__input-wrap')}>
                {!!context.state.item.availableLanguages &&
                    context.props.language.languages.map(
                        (lang, key) =>
                            !!context.state.item.availableLanguages[lang.value] && (
                                <FlexBox row='start center' key={key}>
                                    <div className={classnames('admin-wrap__right-margin')}>
                                        <WsReactCheckbox
                                            checked={
                                                context.state.item.availableLanguages[lang.value]
                                            }
                                            title={lang.name}
                                            disabled={true}
                                        />
                                    </div>
                                    <FlexBox flex={true}>
                                        <WsReactInput
                                            disabled={true}
                                            placeholder={'Наименование'}
                                            label={'Наименование'}
                                            value={
                                                context.state.item.title &&
                                                context.state.item.title[lang.value]
                                                    ? context.state.item.title[lang.value]
                                                    : ''
                                            }
                                        />
                                    </FlexBox>
                                </FlexBox>
                            ),
                    )}
            </div>

            <FlexBox>
                <WsReactInput
                    required={true}
                    value={context.state.url ? context.state.url : ''}
                    updateCallback={(e) =>
                        context.updateState(e ? e.target.value : '', 'url', () =>
                            context.updateURL(),
                        )
                    }
                    placeholder={'Ссылка'}
                    label={'Ссылка'}
                ></WsReactInput>
            </FlexBox>

            <WsReactDictionaryListFilterWrap
                config={{
                    rows: [
                        [
                            {
                                model: context.state.item.status,
                                placeholder: 'Статус',
                                label: 'Статус',
                                disabled: true,
                                isSelect: true,
                                notRemove: true,
                                visibleField: 'name',
                                modelField: 'value',
                            },
                        ],
                        [
                            // {
                            //     model: context.state.url ? context.state.url : '',
                            //     placeholder: 'Ссылка',
                            //     label: 'Ссылка',
                            //     disabled: true,
                            //     flex: true,
                            // },
                            {
                                model: context.state.item.version,
                                placeholder: 'Версия',
                                label: 'Версия',
                                isSelect: true,
                                disabled: true,
                                notRemove: true,
                                withoutField: true,
                            },
                        ],
                    ],
                }}
            />
            {!context.state.failUrl && (
                <div>
                    <div className={classnames('dictionary-list__input-wrap')}>
                        <WsReactInput
                            disabled={true}
                            placeholder={'Формат изображений'}
                            label={'Формат изображений'}
                            value={context.state.item.format ? context.state.item.format : ''}
                        />
                    </div>

                    <div className={classnames('dictionary-list__input-wrap')}>
                        <WsReactInput
                            value={context.state.item.srsCode ? context.state.item.srsCode : ''}
                            placeholder={'Система координат'}
                            label={'Система координат'}
                            disabled={true}
                            required={true}
                            updateCallback={(e) =>
                                context.updateFieldEditItem(e.target.value, 'srsCode')
                            }
                        ></WsReactInput>
                    </div>
                    {/* <WsReactDictionaryListFilterWrap
                    config={{
                        rows: [
                            [
                                {
                                    model: context.state.item.srsCode ? context.state.item.srsCode : '',
                                    placeholder: 'Система координат',
                                    label: 'Система координат',
                                    disabled: true,
                                },
                            ],
                        ],
                    }}
                /> */}

                    <div className={classnames('dictionary-list__input-wrap')}>
                        Доступные Слои
                        {!!context.state.item.layers &&
                            !!context.state.item.layers.length &&
                            context.state.item.layers.map((layer, key) => (
                                <div key={key} className={classnames('admin-wrap__top-margin')}>
                                    <WsReactCheckbox
                                        checked={!!layer.on}
                                        title={layer.title}
                                        disabled={true}
                                    />
                                </div>
                            ))}
                    </div>
                </div>
            )}
        </div>
    );

export { layerViewTemplate };
