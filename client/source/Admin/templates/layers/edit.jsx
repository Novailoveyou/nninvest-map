import classnames from 'classnames';
import React from 'react';
import { WsReactDictionaryListFilterWrap } from 'ws-react-base-dictionary';
import { WsReactCheckbox } from 'ws-react-checkbox';
import { FlexBox } from 'ws-react-flex-layout';
import { WsReactInput } from 'ws-react-input';
import { BASE_STATUS } from '../../../Global/enums/baseStatus';
import { VERSIONS_WMS } from '../../../Map/enums/versionWMS';

const layerEditTemplate = (context) =>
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
                    onClick={() => context.goToState(`/admin/layer/${context.state.item.id}/view`)}
                >
                    Отменить
                </div>
                <div
                    className={classnames(
                        'dictionary-list__button',
                        'dictionary-list__button--default',
                    )}
                    onClick={() => context.openRemoveItem()}
                >
                    Удалить
                </div>
            </FlexBox>

            <div className={classnames('dictionary-list__input-wrap')}>
                {!!context.state.item.availableLanguages &&
                    context.props.language.languages.map((lang, key) => (
                        <FlexBox row='start center' key={key}>
                            <div className={classnames('admin-wrap__right-margin')}>
                                <WsReactCheckbox
                                    checked={context.state.item.availableLanguages[lang.value]}
                                    title={lang.name}
                                    onClick={() =>
                                        context.updateFieldLang(
                                            !context.state.item.availableLanguages[lang.value],
                                            lang.value,
                                            'availableLanguages',
                                        )
                                    }
                                />
                            </div>
                            <FlexBox flex={true}>
                                <WsReactInput
                                    disabled={!context.state.item.availableLanguages[lang.value]}
                                    placeholder={'Наименование'}
                                    label={'Наименование'}
                                    value={
                                        context.state.item.title &&
                                        context.state.item.title[lang.value]
                                            ? context.state.item.title[lang.value]
                                            : ''
                                    }
                                    updateCallback={(e) =>
                                        context.updateFieldLang(
                                            e && e.target && e.target.value ? e.target.value : '',
                                            lang.value,
                                            'title',
                                        )
                                    }
                                />
                            </FlexBox>
                        </FlexBox>
                    ))}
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
                                isSelect: true,
                                required: true,
                                notRemove: true,
                                visibleField: 'name',
                                modelField: 'value',
                                items: () => Object.values(BASE_STATUS),
                                updateModelHandler: (model) =>
                                    context.updateFieldEditItem(model, 'status'),
                            },
                        ],
                        [
                            // {
                            //     model: context.state.url ? context.state.url : '',
                            //     placeholder: 'Ссылка',
                            //     label: 'Ссылка',
                            //     updateModelHandler: model => context.updateState(model ? model : '', 'url', () => context.updateURL()),
                            //     flex: true,
                            //     required: true,
                            // },
                            {
                                model: context.state.item.version,
                                placeholder: 'Версия',
                                label: 'Версия',
                                isSelect: true,
                                required: true,
                                notRemove: true,
                                withoutField: true,
                                items: () => VERSIONS_WMS,
                                updateModelHandler: (model) =>
                                    context.updateFieldEditItem(model, 'version', () =>
                                        context.updateURL(),
                                    ),
                            },
                            {
                                isButton: true,
                                updateModelHandler: () => context.updateURL(),
                                label: 'Получить данные по слою',
                            },
                        ],
                    ],
                }}
            />
            {!context.state.failUrl && (
                <div>
                    <div className={classnames('dictionary-list__input-wrap')}>
                        <WsReactInput
                            required={true}
                            placeholder={'Формат изображений'}
                            label={'Формат изображений'}
                            value={context.state.item.format ? context.state.item.format : ''}
                            updateCallback={(e) =>
                                context.updateFieldEditItem(
                                    e && e.target && e.target.value ? e.target.value : '',
                                    'format',
                                )
                            }
                        />
                    </div>
                    <div className={classnames('dictionary-list__input-wrap')}>
                        <WsReactInput
                            value={context.state.item.srsCode ? context.state.item.srsCode : ''}
                            placeholder={'Система координат'}
                            label={'Система координат'}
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
                                    required: true,
                                    updateModelHandler: model => context.updateFieldEditItem(model, 'srsCode'),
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
                                        onClick={() => context.toggleLayer(key)}
                                    />
                                </div>
                            ))}
                    </div>
                </div>
            )}
            <FlexBox row='start center' className={classnames('dictionary-list__button-wrap')}>
                <FlexBox
                    flex={true}
                    className={classnames('dictionary-list__edit-title')}
                ></FlexBox>
                <div
                    className={classnames('dictionary-list__button', {
                        'dictionary-list__button--disabled': !context.itemIsValid,
                    })}
                    onClick={() => (context.itemIsValid ? context.actionUpdateItem() : null)}
                >
                    Сохранить
                </div>
            </FlexBox>
        </div>
    );

export { layerEditTemplate };
