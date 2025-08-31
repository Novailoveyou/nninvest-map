import classnames from 'classnames';
import React from 'react';
import { CompactPicker } from 'react-color';
import ImageGallery from 'react-image-gallery';
import 'react-image-gallery/styles/css/image-gallery.css';
import ImgsViewer from 'react-images-viewer';
// import Select from 'react-select';
import { LanguageService } from 'source/Global/services/languageService';
// import { TYPE_OBJECT } from 'source/Map/enums/typeObject';
import { WsReactDictionaryListFilterWrap } from 'ws-react-base-dictionary';
// import { WsReactCheckbox } from 'ws-react-checkbox';
import { FlexBox } from 'ws-react-flex-layout';
import { WsReactInput } from 'ws-react-input';
import { WsReactSelect } from 'ws-react-select';
// import { STATUS_OBJECT } from '../../../Map/enums/statusObject';
// import { TYPE_OF_OWNERSHIP } from '../../../Map/enums/typeOfOwnership';
import { VISUAL_TYPE_OBJECT } from '../../../Map/enums/visualTypeObject';
import { globalConfig } from '../../../config/globalConfig';
import { MapEdit } from '../../components/mapEdit';
import TableConstructorTemplate from '../../containers/tables/tableConstructorTemplate';
import { FIELDS_OBJECT, OBJECT_UPDATE_VALIDATION } from '../../services/objectUpdateValidation';
import { Tooltip } from 'react-tooltip';
import { toast } from 'react-toastify';
import getImageUrl from 'source/Global/functions/getImageUrl';

// const photo = 'https://images.unsplash.com/photo-1590421957020-41fd4df53d51?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=634&q=80';
// const photos = [photo, photo, photo, photo, photo, photo, photo, photo, photo];

const objectEditTemplate = (context) =>
    !!context.state.item && (
        <div className={classnames('dictionary-list__edit-wrap')}>
            <FlexBox row='start center' className={classnames('dictionary-list__button-wrap')}>
                <FlexBox flex={true} className={classnames('dictionary-list__edit-title')}>
                    <span
                        className={classnames('pointer', 'link-text')}
                        onClick={() => context.goToState('/admin/objects')}
                    >
                        Объекты
                    </span>
                    <span> / </span>
                    <span>Объект {context.state.item.title[context.defaultLanguageValue]}</span>
                </FlexBox>
                <div
                    className={classnames(
                        'dictionary-list__button',
                        'dictionary-list__button--default',
                    )}
                    onClick={() => context.goToState(`/admin/object/${context.state.item.id}/view`)}
                >
                    Отменить
                </div>
                {!context.userInfo.isInvestAuthorized && (
                    <div
                        className={classnames(
                            'dictionary-list__button',
                            'dictionary-list__button--default',
                        )}
                        onClick={() =>
                            !context.userInfo.isInvestAuthorized ? context.openRemoveItem() : null
                        }
                    >
                        Удалить
                    </div>
                )}
            </FlexBox>
            <WsReactDictionaryListFilterWrap
                config={{
                    rows: [
                        [
                            {
                                model: context.state.selectLanguage,
                                placeholder: 'Язык',
                                label: 'Язык',
                                isSelect: true,
                                notRemove: true,
                                items: () => context.props.language.languages,
                                visibleField: 'name',
                                modelField: 'value',
                                flex: true,
                                updateModelHandler: (selectLanguage) =>
                                    context.updateSelectLanguage(selectLanguage),
                            },
                            {
                                model: context.state.item.status,
                                placeholder: 'Статус',
                                label: 'Статус',
                                isSelect: true,
                                items: () => context.state.statuses,
                                visibleField: 'name',
                                modelField: 'value',
                                updateModelHandler: (model) =>
                                    context.updateFieldEditItem(model, FIELDS_OBJECT.STATUS),
                            },
                        ],
                    ],
                }}
            />
            <WsReactDictionaryListFilterWrap
                style={{ alignItems: 'flex-start' }}
                config={{
                    rows: [
                        [
                            {
                                model: context.state.item.category,
                                label: 'Категория',
                                isSelect: true,
                                required: true,
                                items: (searchString) =>
                                    context.getCategoriesForCreateBySearchString(searchString),
                                visibleField: 'fullName',
                                updateModelHandler: (model) => {
                                    context.updateFieldEditItem(model, FIELDS_OBJECT.CATEGORY);
                                    context.handleChangeColor({ hex: model.type.color });
                                },
                                flex: true,
                                hide:
                                    OBJECT_UPDATE_VALIDATION[
                                        context.state.item.type.value
                                    ].findIndex((el) => el.field === FIELDS_OBJECT.CATEGORY) === -1,
                            },
                            {
                                model: context.state.item.type,
                                label: 'Тип объекта',
                                isSelect: true,
                                required: true,
                                notRemove: true,
                                items: () => context.getItemsByLang(context.state.types, 'label'),
                                visibleField: 'label',
                                modelField: 'value',
                                updateModelHandler: (model) => {
                                    context.updateFieldEditItem(model, FIELDS_OBJECT.TYPE);
                                    context.selectAvailableCategory();
                                },
                                hide:
                                    OBJECT_UPDATE_VALIDATION[
                                        typeof context.state.item.type === 'object'
                                            ? context.state.item.type.value
                                            : context.state.item.type
                                    ].findIndex((el) => el.field === FIELDS_OBJECT.TYPE) === -1,
                            },
                        ],
                        [
                            {
                                model: context.state.item.stateObject,
                                label: 'Фактическое состояние',
                                isSelect: true,
                                required: true,
                                items: () =>
                                    context.getItemsByLang(
                                        context.state.availableObjectStates,
                                        'label',
                                    ),
                                visibleField: 'label',
                                modelField: 'value',
                                updateModelHandler: (model) =>
                                    context.updateFieldEditItem(model, FIELDS_OBJECT.STATE_OBJECT),
                                hide:
                                    OBJECT_UPDATE_VALIDATION[
                                        context.state.item.type.value
                                    ].findIndex((el) => el.field === FIELDS_OBJECT.STATE_OBJECT) ===
                                    -1,
                            },
                            {
                                model: context.state.item.typeArea,
                                label: 'Тип площадки',
                                isSelect: true,
                                required: true,
                                items: () => context.state.typesArea,
                                visibleField: 'name',
                                modelField: 'value',
                                updateModelHandler: (model) =>
                                    context.updateFieldEditItem(model, FIELDS_OBJECT.TYPE_AREA),
                                hide:
                                    OBJECT_UPDATE_VALIDATION[
                                        context.state.item.type.value
                                    ].findIndex((el) => el.field === FIELDS_OBJECT.TYPE_AREA) ===
                                    -1,
                            },
                            {
                                model: context.state.item.typeOfOwnership,
                                label: 'Форма собственности',
                                isSelect: true,
                                required: true,
                                items: () =>
                                    context.getItemsByLang(
                                        context.state.availableTypeOfOwnerships,
                                        'label',
                                    ),
                                visibleField: 'label',
                                modelField: 'value',
                                updateModelHandler: (model) =>
                                    context.updateFieldEditItem(
                                        model,
                                        FIELDS_OBJECT.TYPE_OF_OWNERSHIP,
                                    ),
                                hide:
                                    OBJECT_UPDATE_VALIDATION[
                                        context.state.item.type.value
                                    ].findIndex(
                                        (el) => el.field === FIELDS_OBJECT.TYPE_OF_OWNERSHIP,
                                    ) === -1,
                            },
                            {
                                model: context.state.item.landCategory,
                                label: 'Категория земель',
                                isSelect: true,
                                required: false,
                                items: () =>
                                    context.getItemsByLang(
                                        context.state.availableLandCategories,
                                        'label',
                                    ),
                                visibleField: 'label',
                                modelField: 'value',
                                updateModelHandler: (model) => {
                                    context.updateFieldEditItem(model, FIELDS_OBJECT.LAND_CATEGORY);
                                    if (model === null)
                                        context.changeStateFromRkk(undefined, 'landCategory');
                                },
                                hide:
                                    OBJECT_UPDATE_VALIDATION[
                                        context.state.item.type.value
                                    ].findIndex(
                                        (el) => el.field === FIELDS_OBJECT.LAND_CATEGORY,
                                    ) === -1,
                            },
                            {
                                model: context.state.item.landTenure,
                                label: 'Вид права владения землей',
                                isSelect: true,
                                required: false,
                                items: () =>
                                    context.getItemsByLang(
                                        context.state.availableLandTenures,
                                        'label',
                                    ),
                                visibleField: 'label',
                                modelField: 'value',
                                updateModelHandler: (model) =>
                                    context.updateFieldEditItem(model, FIELDS_OBJECT.LAND_TENURE),
                                hide:
                                    OBJECT_UPDATE_VALIDATION[
                                        context.state.item.type.value
                                    ].findIndex((el) => el.field === FIELDS_OBJECT.LAND_TENURE) ===
                                    -1,
                            },
                            {
                                model: context.state.item.expandability,
                                label: 'Возможность расширения',
                                isSelect: true,
                                items: () =>
                                    context.getItemsByLang(
                                        context.state.availableBooleanValues,
                                        'label',
                                    ),
                                visibleField: 'label',
                                modelField: 'value',
                                updateModelHandler: (model) =>
                                    context.updateFieldEditItem(model, FIELDS_OBJECT.EXPANDABILITY),
                                hide:
                                    OBJECT_UPDATE_VALIDATION[
                                        context.state.item.type.value
                                    ].findIndex(
                                        (el) => el.field === FIELDS_OBJECT.EXPANDABILITY,
                                    ) === -1,
                            },
                        ],
                        [
                            {
                                isCheckbox: true,
                                model: context.state.item.separateEntry,
                                label: 'Наличие отдельного въезда',
                                updateModelHandler: () =>
                                    context.updateFieldEditItem(
                                        !context.state.item.separateEntry,
                                        FIELDS_OBJECT.SEPARATE_ENTRY,
                                    ),
                                flex: true,
                                hide:
                                    OBJECT_UPDATE_VALIDATION[
                                        context.state.item.type.value
                                    ].findIndex(
                                        (el) => el.field === FIELDS_OBJECT.SEPARATE_ENTRY,
                                    ) === -1,
                            },
                        ],
                        [
                            {
                                model: context.state.item.industry,
                                label: 'Отрасль',
                                isSelect: true,
                                required: true,
                                items: () =>
                                    context.getItemsByLang(
                                        context.state.availableIndustries,
                                        'label',
                                    ),
                                visibleField: 'label',
                                modelField: 'value',
                                updateModelHandler: (model) =>
                                    context.updateFieldEditItem(model, FIELDS_OBJECT.INDUSTRY),
                                hide:
                                    OBJECT_UPDATE_VALIDATION[
                                        context.state.item.type.value
                                    ].findIndex((el) => el.field === FIELDS_OBJECT.INDUSTRY) === -1,
                            },
                            {
                                model: context.state.item.municipalArea,
                                label: 'Муниципальное образование',
                                isSelect: true,
                                required: true,
                                items: () =>
                                    context.getItemsByLang(
                                        context.state.availableMunicipalAreas,
                                        'label',
                                    ),
                                visibleField: 'label',
                                modelField: 'value',
                                updateModelHandler: (model) =>
                                    context.updateFieldEditItem(
                                        model,
                                        FIELDS_OBJECT.MUNICIPAL_AREA,
                                    ),
                                hide:
                                    OBJECT_UPDATE_VALIDATION[
                                        context.state.item.type.value
                                    ].findIndex(
                                        (el) => el.field === FIELDS_OBJECT.MUNICIPAL_AREA,
                                    ) === -1,
                            },
                            {
                                model: context.state.item.layer,
                                label: 'Слой для отображения',
                                isSelect: true,
                                required: true,
                                flex: true,
                                items: () =>
                                    context.getItemsByLang(
                                        context.state.availableObjectLayers,
                                        'label',
                                    ),
                                visibleField: 'label',
                                modelField: 'value',
                                updateModelHandler: (model) =>
                                    context.updateFieldEditItem(model, FIELDS_OBJECT.LAYER),
                                // updateModelHandler: (e) => context.updateFieldEditLanguageItem(e && e.target && e.target.value ? e.target.value : '', context.state.selectLanguage.value, FIELDS_OBJECT.MUNICIPAL_AREA),
                                hide:
                                    OBJECT_UPDATE_VALIDATION[
                                        context.state.item.type.value
                                    ].findIndex((el) => el.field === FIELDS_OBJECT.LAYER) === -1,
                            },
                            // {
                            //     model: context.state.item.isInvestSupport,
                            //     label: 'На сопровождении АО «Корпорация развития Нижегородской области»',
                            //     isCheckbox: true,
                            //     updateModelHandler: () => context.updateFieldEditItem(!context.state.item.isInvestSupport, FIELDS_OBJECT.IS_INVEST_SUPPORT),
                            //     hide: OBJECT_UPDATE_VALIDATION[context.state.item.type.value].findIndex(el => el.field === FIELDS_OBJECT.IS_INVEST_SUPPORT) === -1,
                            // },
                        ],
                    ],
                }}
            />
            <FlexBox row='start center' className={classnames('offset-field')}>
                {OBJECT_UPDATE_VALIDATION[context.state.item.type.value].findIndex(
                    (el) => el.field === FIELDS_OBJECT.HEAT_SUPPLY,
                ) !== -1 && (
                    <FlexBox className={classnames('offset-field')}>
                        <WsReactInput
                            placeholder={'Теплоснабжение'}
                            label={'Теплоснабжение'}
                            topLabel={true}
                            value={LanguageService.getItemBySelectLanguage(
                                context.state.item.heatSupply,
                            )}
                            updateCallback={(e) =>
                                context.updateFieldEditLanguageItem(
                                    e && e.target && e.target.value ? e.target.value : '',
                                    context.state.selectLanguage.value,
                                    FIELDS_OBJECT.HEAT_SUPPLY,
                                )
                            }
                        ></WsReactInput>
                    </FlexBox>
                )}
                {OBJECT_UPDATE_VALIDATION[context.state.item.type.value].findIndex(
                    (el) => el.field === FIELDS_OBJECT.GAS_SUPPLY,
                ) !== -1 && (
                    <FlexBox className={classnames('offset-field')}>
                        <WsReactInput
                            placeholder={'Газоснабжение'}
                            label={'Газоснабжение'}
                            topLabel={true}
                            value={LanguageService.getItemBySelectLanguage(
                                context.state.item.gasSupply,
                            )}
                            updateCallback={(e) =>
                                context.updateFieldEditLanguageItem(
                                    e && e.target && e.target.value ? e.target.value : '',
                                    context.state.selectLanguage.value,
                                    FIELDS_OBJECT.GAS_SUPPLY,
                                )
                            }
                        ></WsReactInput>
                    </FlexBox>
                )}
                {OBJECT_UPDATE_VALIDATION[context.state.item.type.value].findIndex(
                    (el) => el.field === FIELDS_OBJECT.POWER_SUPPLY,
                ) !== -1 && (
                    <FlexBox className={classnames('offset-field')}>
                        <WsReactInput
                            placeholder={'Электроснабжение'}
                            label={'Электроснабжение'}
                            topLabel={true}
                            value={LanguageService.getItemBySelectLanguage(
                                context.state.item.powerSupply,
                            )}
                            updateCallback={(e) =>
                                context.updateFieldEditLanguageItem(
                                    e && e.target && e.target.value ? e.target.value : '',
                                    context.state.selectLanguage.value,
                                    FIELDS_OBJECT.POWER_SUPPLY,
                                )
                            }
                        ></WsReactInput>
                    </FlexBox>
                )}
                {OBJECT_UPDATE_VALIDATION[context.state.item.type.value].findIndex(
                    (el) => el.field === FIELDS_OBJECT.WATER_SUPPLY,
                ) !== -1 && (
                    <FlexBox className={classnames('offset-field')}>
                        <WsReactInput
                            placeholder={'Водоснабжение'}
                            label={'Водоснабжение'}
                            topLabel={true}
                            value={LanguageService.getItemBySelectLanguage(
                                context.state.item.waterSupply,
                            )}
                            updateCallback={(e) =>
                                context.updateFieldEditLanguageItem(
                                    e && e.target && e.target.value ? e.target.value : '',
                                    context.state.selectLanguage.value,
                                    FIELDS_OBJECT.WATER_SUPPLY,
                                )
                            }
                        ></WsReactInput>
                    </FlexBox>
                )}
                {OBJECT_UPDATE_VALIDATION[context.state.item.type.value].findIndex(
                    (el) => el.field === FIELDS_OBJECT.WATER_DISPOSAL,
                ) !== -1 && (
                    <FlexBox className={classnames('offset-field')}>
                        <WsReactInput
                            placeholder={'Водоотведение'}
                            label={'Водоотведение'}
                            topLabel={true}
                            value={LanguageService.getItemBySelectLanguage(
                                context.state.item.waterDisposal,
                            )}
                            updateCallback={(e) =>
                                context.updateFieldEditLanguageItem(
                                    e && e.target && e.target.value ? e.target.value : '',
                                    context.state.selectLanguage.value,
                                    FIELDS_OBJECT.WATER_DISPOSAL,
                                )
                            }
                        ></WsReactInput>
                    </FlexBox>
                )}
            </FlexBox>
            {OBJECT_UPDATE_VALIDATION[context.state.item.type.value].findIndex(
                (el) => el.field === FIELDS_OBJECT.TRANSPORT_INFRASTRUCTURE_AVAILABILITY,
            ) !== -1 && (
                <div className={classnames('dictionary-list__input-wrap')}>
                    <WsReactInput
                        placeholder={'Наличие транспортной инфраструктуры'}
                        label={'Наличие транспортной инфраструктуры'}
                        value={LanguageService.getItemBySelectLanguage(
                            context.state.item.transportInfrastructureAvailability,
                        )}
                        updateCallback={(e) =>
                            context.updateFieldEditLanguageItem(
                                e && e.target && e.target.value ? e.target.value : '',
                                context.state.selectLanguage.value,
                                FIELDS_OBJECT.TRANSPORT_INFRASTRUCTURE_AVAILABILITY,
                            )
                        }
                    />
                </div>
            )}
            {context.state.item.type.value === 'INVESTMENT_OBJECT' && (
                <div className={classnames('dictionary-list__input-wrap')}>
                    <WsReactInput
                        placeholder={'Сумма инвестиций'}
                        label={'Сумма инвестиций'}
                        value={
                            context.state.item.sumInvestments
                                ? context.state.item.sumInvestments
                                : ''
                        }
                        updateCallback={(e) =>
                            context.handleChangeSumInvestments(
                                e && e.target && e.target.value ? e.target.value : '',
                                context.state.selectLanguage.value,
                            )
                        }
                    />
                </div>
            )}
            {OBJECT_UPDATE_VALIDATION[context.state.item.type.value].findIndex(
                (el) => el.field === FIELDS_OBJECT.DISTANCE_FROM_ROAD,
            ) !== -1 && (
                <div className={classnames('dictionary-list__input-wrap')}>
                    <WsReactInput
                        placeholder={'Удаленность от автодороги, км'}
                        label={'Удаленность от автодороги, км'}
                        value={
                            context.state.item.distanceFromRoad
                                ? context.state.item.distanceFromRoad
                                : '0'
                        }
                        updateCallback={(e) =>
                            context.updateFieldEditItem(
                                e && e.target && e.target.value ? e.target.value : '0',
                                FIELDS_OBJECT.DISTANCE_FROM_ROAD,
                            )
                        }
                    />
                </div>
            )}
            {OBJECT_UPDATE_VALIDATION[context.state.item.type.value].findIndex(
                (el) => el.field === FIELDS_OBJECT.ADDITIONAL_INVESTMENT,
            ) !== -1 && (
                <div className={classnames('dictionary-list__input-wrap')}>
                    <WsReactInput
                        placeholder={'Объем дополнительных инвестиций (млн. руб.)'}
                        label={'Объем дополнительных инвестиций (млн. руб.)'}
                        value={context.state.item.additionalInvestment}
                        updateCallback={(e) =>
                            context.updateFieldEditItem(
                                e && e.target && e.target.value ? e.target.value : 0,
                                FIELDS_OBJECT.ADDITIONAL_INVESTMENT,
                            )
                        }
                    />
                </div>
            )}
            {OBJECT_UPDATE_VALIDATION[context.state.item.type.value].findIndex(
                (el) => el.field === FIELDS_OBJECT.PRIVILEGES,
            ) !== -1 && (
                <div className={classnames('dictionary-list__input-wrap')}>
                    <WsReactInput
                        placeholder={'Льготы и преференции'}
                        label={'Льготы и преференции'}
                        value={LanguageService.getItemBySelectLanguage(
                            context.state.item.privileges,
                        )}
                        updateCallback={(e) =>
                            context.updateFieldEditLanguageItem(
                                e && e.target && e.target.value ? e.target.value : '',
                                context.state.selectLanguage.value,
                                FIELDS_OBJECT.PRIVILEGES,
                            )
                        }
                    />
                </div>
            )}
            {OBJECT_UPDATE_VALIDATION[context.state.item.type.value].findIndex(
                (el) => el.field === FIELDS_OBJECT.SPECIAL_PURPOSE,
            ) !== -1 && (
                <div className={classnames('dictionary-list__input-wrap')}>
                    <WsReactInput
                        placeholder={'Вид разрешенного использования'}
                        label={'Вид разрешенного использования'}
                        value={LanguageService.getItemBySelectLanguage(
                            context.state.item.specialPurpose,
                        )}
                        updateCallback={(e) =>
                            context.updateFieldEditLanguageItem(
                                e && e.target && e.target.value ? e.target.value : '',
                                context.state.selectLanguage.value,
                                FIELDS_OBJECT.SPECIAL_PURPOSE,
                            )
                        }
                    />
                </div>
            )}
            {OBJECT_UPDATE_VALIDATION[context.state.item.type.value].findIndex(
                (el) => el.field === FIELDS_OBJECT.PROVISION_TERMS,
            ) !== -1 && (
                <div className={classnames('dictionary-list__input-wrap')}>
                    <WsReactInput
                        placeholder={'Условия предоставления инвестору'}
                        label={'Условия предоставления инвестору'}
                        value={LanguageService.getItemBySelectLanguage(
                            context.state.item.provisionTerms,
                        )}
                        updateCallback={(e) =>
                            context.updateFieldEditLanguageItem(
                                e && e.target && e.target.value ? e.target.value : '',
                                context.state.selectLanguage.value,
                                FIELDS_OBJECT.PROVISION_TERMS,
                            )
                        }
                    />
                </div>
            )}
            {OBJECT_UPDATE_VALIDATION[context.state.item.type.value].findIndex(
                (el) => el.field === FIELDS_OBJECT.REAL_ESTATE_ON_SITE,
            ) !== -1 && (
                <div className={classnames('dictionary-list__input-wrap')}>
                    <WsReactInput
                        placeholder={'Информация об объектах недвижимости на участке'}
                        label={'Информация об объектах недвижимости на участке'}
                        value={LanguageService.getItemBySelectLanguage(
                            context.state.item.realEstateOnSite,
                        )}
                        updateCallback={(e) =>
                            context.updateFieldEditLanguageItem(
                                e && e.target && e.target.value ? e.target.value : '',
                                context.state.selectLanguage.value,
                                FIELDS_OBJECT.REAL_ESTATE_ON_SITE,
                            )
                        }
                    />
                </div>
            )}
            {OBJECT_UPDATE_VALIDATION[context.state.item.type.value].findIndex(
                (el) => el.field === FIELDS_OBJECT.FREE_AREAS,
            ) !== -1 && (
                <div className={classnames('dictionary-list__input-wrap')}>
                    <WsReactInput
                        placeholder={'Свободные площади (м2)'}
                        label={'Свободные площади (м2)'}
                        value={LanguageService.getItemBySelectLanguage(
                            context.state.item.freeAreas,
                        )}
                        updateCallback={(e) =>
                            context.updateFieldEditLanguageItem(
                                e && e.target && e.target.value ? e.target.value : '',
                                context.state.selectLanguage.value,
                                FIELDS_OBJECT.FREE_AREAS,
                            )
                        }
                    />
                </div>
            )}
            {OBJECT_UPDATE_VALIDATION[context.state.item.type.value].findIndex(
                (el) => el.field === FIELDS_OBJECT.RESIDENTS_COUNT,
            ) !== -1 && (
                <div className={classnames('dictionary-list__input-wrap')}>
                    <WsReactInput
                        placeholder={'Количество резидентов'}
                        label={'Количество резидентов'}
                        value={LanguageService.getItemBySelectLanguage(
                            context.state.item.residentsCount,
                        )}
                        updateCallback={(e) =>
                            context.updateFieldEditLanguageItem(
                                e && e.target && e.target.value ? e.target.value : '',
                                context.state.selectLanguage.value,
                                FIELDS_OBJECT.RESIDENTS_COUNT,
                            )
                        }
                    />
                </div>
            )}
            {/* {
            OBJECT_UPDATE_VALIDATION[context.state.item.type.value].findIndex(el => el.field === FIELDS_OBJECT.USAGE_RESTRICTIONS) !== -1 &&
             <div
                className={classnames(
                    'dictionary-list__input-wrap',
                )}
            >
                <WsReactInput
                    placeholder={'Имеющиеся ограничения использования'}
                    label={'Имеющиеся ограничения использования'}
                    value={context.state.item.usageRestrictions}
                    updateCallback={(e) => context.updateFieldEditItem(e && e.target && e.target.value ? e.target.value : '', FIELDS_OBJECT.USAGE_RESTRICTIONS)}
                />
            </div>
        } */}
            {OBJECT_UPDATE_VALIDATION[context.state.item.type.value].findIndex(
                (el) => el.field === FIELDS_OBJECT.TITLE,
            ) > -1 &&
                context.state.selectLanguage && (
                    <div className={classnames('dictionary-list__input-wrap')}>
                        {
                            <FlexBox row='start center'>
                                <FlexBox flex={true}>
                                    <WsReactInput
                                        required={context.state.selectLanguage.default}
                                        placeholder={
                                            'Наименование (' +
                                            context.state.selectLanguage.name +
                                            ')'
                                        }
                                        label={
                                            'Наименование (' +
                                            context.state.selectLanguage.name +
                                            ')'
                                        }
                                        value={LanguageService.getItemBySelectLanguage(
                                            context.state.item.title,
                                        )}
                                        updateCallback={(e) =>
                                            context.updateFieldEditLanguageItem(
                                                e && e.target && e.target.value
                                                    ? e.target.value
                                                    : '',
                                                context.state.selectLanguage.value,
                                                'title',
                                            )
                                        }
                                    />
                                    {/* value={context.state.item.title && context.state.item.title[context.state.selectLanguage.value] ? context.state.item.title[context.state.selectLanguage.value] : ''} */}
                                </FlexBox>
                            </FlexBox>
                        }
                    </div>
                )}
            {OBJECT_UPDATE_VALIDATION[context.state.item.type.value].findIndex(
                (el) => el.field === FIELDS_OBJECT.NEAREST_CITY,
            ) !== -1 && (
                <div className={classnames('dictionary-list__input-wrap')}>
                    <WsReactInput
                        placeholder={'Ближайший город'}
                        label={'Ближайший город'}
                        value={
                            context.state.item.nearestCity &&
                            context.state.item.nearestCity[context.state.selectLanguage.value]
                                ? context.state.item.nearestCity[context.state.selectLanguage.value]
                                : ''
                        }
                        updateCallback={(e) =>
                            context.updateFieldEditLanguageItem(
                                e && e.target && e.target.value ? e.target.value : '',
                                context.state.selectLanguage.value,
                                FIELDS_OBJECT.NEAREST_CITY,
                            )
                        }
                    />
                </div>
            )}
            {OBJECT_UPDATE_VALIDATION[context.state.item.type.value].findIndex(
                (el) => el.field === FIELDS_OBJECT.CREATE_DATE_OBJECT,
            ) !== -1 && (
                <div className={classnames('dictionary-list__input-wrap')}>
                    <WsReactInput
                        placeholder={'Год формирования объекта'}
                        label={'Год формирования объекта'}
                        value={
                            context.state.item.createDateObject
                                ? context.state.item.createDateObject
                                : ''
                        }
                        updateCallback={(e) =>
                            context.handleChangeNumberProp(
                                e && e.target && e.target.value ? e.target.value : '',
                                FIELDS_OBJECT.CREATE_DATE_OBJECT,
                            )
                        }
                    />
                </div>
            )}
            {/* {
            OBJECT_UPDATE_VALIDATION[context.state.item.type.value].findIndex(el => el.field === FIELDS_OBJECT.TOTAL_AREA) !== -1 &&
            <div
                className={classnames(
                    'dictionary-list__input-wrap',
                )}
            >
                <WsReactInput
                    placeholder={'Общая площадь'}
                    label={'Общая площадь'}
                    value={context.state.item.totalArea ? context.state.item.totalArea : ''}
                    updateCallback={(e) => context.handleChangeNumberProp(e && e.target && e.target.value ? e.target.value : '', FIELDS_OBJECT.TOTAL_AREA)}
                />
            </div>
        } */}
            <WsReactDictionaryListFilterWrap
                style={{ alignItems: 'flex-start' }}
                config={{
                    rows: [
                        [
                            {
                                model: context.state.item.possibilityPurchasingObject,
                                placeholder: 'Возможность выкупа помещения/ участка',
                                label: 'Возможность выкупа помещения/ участка',
                                isSelect: true,
                                flex: true,
                                items: () => {
                                    return context.getItemsByLang(
                                        context.state.availableBooleanValues,
                                        'label',
                                    );
                                },
                                visibleField: 'label',
                                modelField: 'value',
                                updateModelHandler: (model) =>
                                    context.updateFieldEditItem(
                                        model,
                                        FIELDS_OBJECT.POSSIBILITY_PURCHASING,
                                    ),
                                hide:
                                    OBJECT_UPDATE_VALIDATION[
                                        context.state.item.type.value
                                    ].findIndex(
                                        (el) => el.field === FIELDS_OBJECT.POSSIBILITY_PURCHASING,
                                    ) === -1,
                            },
                            {
                                model: context.state.item.availabilityFreeCustomZoneRegime,
                                placeholder: 'Наличие режима свободной таможенной зоны',
                                label: 'Наличие режима свободной таможенной зоны',
                                isSelect: true,
                                flex: true,
                                items: () => {
                                    return context.getItemsByLang(
                                        context.state.availableBooleanValues,
                                        'label',
                                    );
                                },
                                visibleField: 'label',
                                modelField: 'value',
                                updateModelHandler: (model) =>
                                    context.updateFieldEditItem(
                                        model,
                                        FIELDS_OBJECT.AVAILABILITY_FREE_CUSTOM_ZONE_REGIME,
                                    ),
                                hide:
                                    OBJECT_UPDATE_VALIDATION[
                                        context.state.item.type.value
                                    ].findIndex(
                                        (el) =>
                                            el.field ===
                                            FIELDS_OBJECT.AVAILABILITY_FREE_CUSTOM_ZONE_REGIME,
                                    ) === -1,
                            },
                        ],
                    ],
                }}
            />
            {OBJECT_UPDATE_VALIDATION[context.state.item.type.value].findIndex(
                (el) => el.field === FIELDS_OBJECT.ADMINISTRATOR,
            ) !== -1 && (
                <div className={classnames('dictionary-list__input-wrap')}>
                    <WsReactInput
                        placeholder={'Название администратора объекта'}
                        label={'Название администратора объекта'}
                        value={
                            context.state.item.administrator &&
                            context.state.item.administrator[context.state.selectLanguage.value]
                                ? context.state.item.administrator[
                                      context.state.selectLanguage.value
                                  ]
                                : ''
                        }
                        updateCallback={(e) =>
                            context.updateFieldEditLanguageItem(
                                e && e.target && e.target.value ? e.target.value : '',
                                context.state.selectLanguage.value,
                                FIELDS_OBJECT.ADMINISTRATOR,
                            )
                        }
                    />
                </div>
            )}
            {OBJECT_UPDATE_VALIDATION[context.state.item.type.value].findIndex(
                (el) => el.field === FIELDS_OBJECT.ADDRESS_ADMINISTRATOR,
            ) !== -1 && (
                <div className={classnames('dictionary-list__input-wrap')}>
                    <WsReactInput
                        placeholder={'Адрес администратора объекта'}
                        label={'Адрес администратора объекта'}
                        value={
                            context.state.item.addressAdministrator &&
                            context.state.item.addressAdministrator[
                                context.state.selectLanguage.value
                            ]
                                ? context.state.item.addressAdministrator[
                                      context.state.selectLanguage.value
                                  ]
                                : ''
                        }
                        updateCallback={(e) =>
                            context.updateFieldEditLanguageItem(
                                e && e.target && e.target.value ? e.target.value : '',
                                context.state.selectLanguage.value,
                                FIELDS_OBJECT.ADDRESS_ADMINISTRATOR,
                            )
                        }
                    />
                </div>
            )}
            {OBJECT_UPDATE_VALIDATION[context.state.item.type.value].findIndex(
                (el) => el.field === FIELDS_OBJECT.CONTACT_ADMINISTRATOR,
            ) !== -1 && (
                <div className={classnames('dictionary-list__input-wrap')}>
                    <WsReactInput
                        placeholder={'Контактная информация администратора объекта'}
                        label={'Контактная информация администратора объекта'}
                        value={
                            context.state.item.contactAdministrator &&
                            context.state.item.contactAdministrator[
                                context.state.selectLanguage.value
                            ]
                                ? context.state.item.contactAdministrator[
                                      context.state.selectLanguage.value
                                  ]
                                : ''
                        }
                        updateCallback={(e) =>
                            context.updateFieldEditLanguageItem(
                                e && e.target && e.target.value ? e.target.value : '',
                                context.state.selectLanguage.value,
                                FIELDS_OBJECT.CONTACT_ADMINISTRATOR,
                            )
                        }
                    />
                </div>
            )}
            {OBJECT_UPDATE_VALIDATION[context.state.item.type.value].findIndex(
                (el) => el.field === FIELDS_OBJECT.TIME,
            ) !== -1 && (
                <div className={classnames('dictionary-list__input-wrap')}>
                    <WsReactInput
                        placeholder={'Время работы'}
                        label={'Время работы'}
                        value={
                            context.state.item.time &&
                            context.state.item.time[context.state.selectLanguage.value]
                                ? context.state.item.time[context.state.selectLanguage.value]
                                : ''
                        }
                        updateCallback={(e) =>
                            context.updateFieldEditLanguageItem(
                                e && e.target && e.target.value ? e.target.value : '',
                                context.state.selectLanguage.value,
                                FIELDS_OBJECT.TIME,
                            )
                        }
                    />
                </div>
            )}
            {OBJECT_UPDATE_VALIDATION[context.state.item.type.value].findIndex(
                (el) => el.field === FIELDS_OBJECT.SERVICES,
            ) !== -1 && (
                <div className={classnames('dictionary-list__input-wrap')}>
                    <WsReactInput
                        placeholder={'Инфраструктура и сервисы'}
                        label={'Инфраструктура и сервисы'}
                        value={
                            context.state.item.services &&
                            context.state.item.services[context.state.selectLanguage.value]
                                ? context.state.item.services[context.state.selectLanguage.value]
                                : ''
                        }
                        updateCallback={(e) =>
                            context.updateFieldEditLanguageItem(
                                e && e.target && e.target.value ? e.target.value : '',
                                context.state.selectLanguage.value,
                                FIELDS_OBJECT.SERVICES,
                            )
                        }
                    />
                </div>
            )}
            {OBJECT_UPDATE_VALIDATION[context.state.item.type.value].findIndex(
                (el) => el.field === FIELDS_OBJECT.ADDITIONAL_SERVICES,
            ) !== -1 && (
                <div className={classnames('dictionary-list__input-wrap')}>
                    <WsReactInput
                        placeholder={'Дополнительные услуги управляющей компании'}
                        label={'Дополнительные услуги управляющей компании'}
                        value={
                            context.state.item.additionalServices &&
                            context.state.item.additionalServices[
                                context.state.selectLanguage.value
                            ]
                                ? context.state.item.additionalServices[
                                      context.state.selectLanguage.value
                                  ]
                                : ''
                        }
                        updateCallback={(e) =>
                            context.updateFieldEditLanguageItem(
                                e && e.target && e.target.value ? e.target.value : '',
                                context.state.selectLanguage.value,
                                FIELDS_OBJECT.ADDITIONAL_SERVICES,
                            )
                        }
                    />
                </div>
            )}
            {OBJECT_UPDATE_VALIDATION[context.state.item.type.value].findIndex(
                (el) => el.field === FIELDS_OBJECT.RESIDENT_CONDITION,
            ) !== -1 && (
                <div className={classnames('dictionary-list__input-wrap')}>
                    <WsReactInput
                        placeholder={'Как стать резидентом'}
                        label={'Как стать резидентом'}
                        value={
                            context.state.item.residentCondition &&
                            context.state.item.residentCondition[context.state.selectLanguage.value]
                                ? context.state.item.residentCondition[
                                      context.state.selectLanguage.value
                                  ]
                                : ''
                        }
                        updateCallback={(e) =>
                            context.updateFieldEditLanguageItem(
                                e && e.target && e.target.value ? e.target.value : '',
                                context.state.selectLanguage.value,
                                FIELDS_OBJECT.RESIDENT_CONDITION,
                            )
                        }
                    />
                </div>
            )}
            {OBJECT_UPDATE_VALIDATION[context.state.item.type.value].findIndex(
                (el) => el.field === FIELDS_OBJECT.MIN_INVEST_COST,
            ) !== -1 && (
                <div className={classnames('dictionary-list__input-wrap')}>
                    <WsReactInput
                        placeholder={'Минимальный объем инвестиций'}
                        label={'Минимальный объем инвестиций'}
                        value={
                            context.state.item.minInvestCost ? context.state.item.minInvestCost : ''
                        }
                        updateCallback={(e) =>
                            context.handleChangeNumberProp(
                                e && e.target && e.target.value ? e.target.value : '',
                                FIELDS_OBJECT.MIN_INVEST_COST,
                            )
                        }
                    />
                </div>
            )}
            {OBJECT_UPDATE_VALIDATION[context.state.item.type.value].findIndex(
                (el) => el.field === FIELDS_OBJECT.VALIDITY_YEARS,
            ) !== -1 && (
                <div className={classnames('dictionary-list__input-wrap')}>
                    <WsReactInput
                        placeholder={'Срок действия объекта'}
                        label={'Срок действия объекта'}
                        value={
                            context.state.item.validityYears ? context.state.item.validityYears : ''
                        }
                        updateCallback={(e) =>
                            context.handleChangeNumberProp(
                                e && e.target && e.target.value ? e.target.value : '',
                                FIELDS_OBJECT.VALIDITY_YEARS,
                            )
                        }
                    />
                </div>
            )}
            {OBJECT_UPDATE_VALIDATION[context.state.item.type.value].findIndex(
                (el) => el.field === FIELDS_OBJECT.DIRECTION_ACTIVITY,
            ) > -1 &&
                context.state.selectLanguage && (
                    <div className={classnames('dictionary-list__input-wrap')}>
                        {
                            <FlexBox row='start center'>
                                <FlexBox flex={true}>
                                    <WsReactInput
                                        placeholder='Направление деятельности'
                                        label='Направление деятельности'
                                        value={LanguageService.getItemBySelectLanguage(
                                            context.state.item.directionActivity,
                                        )}
                                        updateCallback={(e) =>
                                            context.updateFieldEditLanguageItem(
                                                e && e.target && e.target.value
                                                    ? e.target.value
                                                    : '',
                                                context.state.selectLanguage.value,
                                                'directionActivity',
                                            )
                                        }
                                    />
                                </FlexBox>
                            </FlexBox>
                        }
                    </div>
                )}
            {OBJECT_UPDATE_VALIDATION[context.state.item.type.value].findIndex(
                (el) => el.field === FIELDS_OBJECT.SITE,
            ) > -1 &&
                context.state.selectLanguage && (
                    <div className={classnames('dictionary-list__input-wrap')}>
                        {
                            <FlexBox row='start center'>
                                <FlexBox flex={true}>
                                    <WsReactInput
                                        placeholder='Сайт'
                                        label='Сайт'
                                        value={LanguageService.getItemBySelectLanguage(
                                            context.state.item.site,
                                        )}
                                        updateCallback={(e) =>
                                            context.updateFieldEditLanguageItem(
                                                e && e.target && e.target.value
                                                    ? e.target.value
                                                    : '',
                                                context.state.selectLanguage.value,
                                                'site',
                                            )
                                        }
                                    />
                                </FlexBox>
                            </FlexBox>
                        }
                    </div>
                )}
            {OBJECT_UPDATE_VALIDATION[context.state.item.type.value].findIndex(
                (el) => el.field === FIELDS_OBJECT.DOP_INFO,
            ) > -1 &&
                context.state.selectLanguage && (
                    <div className={classnames('dictionary-list__input-wrap')}>
                        {
                            <FlexBox row='start center'>
                                <FlexBox flex={true}>
                                    <WsReactInput
                                        placeholder={
                                            'Дополнительная информация (' +
                                            context.state.selectLanguage.name +
                                            ')'
                                        }
                                        label={
                                            'Дополнительная информация (' +
                                            context.state.selectLanguage.name +
                                            ')'
                                        }
                                        value={LanguageService.getItemBySelectLanguage(
                                            context.state.item.dopInfo,
                                        )}
                                        updateCallback={(e) =>
                                            context.updateFieldEditLanguageItem(
                                                e && e.target && e.target.value
                                                    ? e.target.value
                                                    : '',
                                                context.state.selectLanguage.value,
                                                'dopInfo',
                                            )
                                        }
                                    />
                                </FlexBox>
                            </FlexBox>
                        }
                    </div>
                )}
            <FlexBox row='start center'>
                {OBJECT_UPDATE_VALIDATION[context.state.item.type.value].findIndex(
                    (el) => el.field === FIELDS_OBJECT.AREA,
                ) > -1 && (
                    <FlexBox className={classnames('dictionary-list__input-wrap')} flex={true}>
                        <WsReactInput
                            required={true}
                            placeholder='Площадь (Га)'
                            label='Площадь (Га)'
                            type='number'
                            topLabel
                            onBlur={() => context.changeStateFromRkk(undefined, 'area')}
                            value={context.state.item.area ? context.state.item.area : ''}
                            updateCallback={(e) =>
                                context.updateFieldEditItem(
                                    e && e.target && e.target.value ? e.target.value : '',
                                    'area',
                                )
                            }
                        />
                    </FlexBox>
                )}
                {OBJECT_UPDATE_VALIDATION[context.state.item.type.value].findIndex(
                    (el) => el.field === FIELDS_OBJECT.CADASTRAL_NUMBER,
                ) > -1 && (
                    <FlexBox
                        style={{ marginBottom: '-6px' }}
                        className={classnames('dictionary-list__input-wrap')}
                        row='center center'
                        flex={true}
                    >
                        <WsReactInput
                            placeholder='Кадастровый номер земельного участка'
                            label='Кадастровый номер земельного участка'
                            topLabel
                            withoutBlurValidation
                            onBlur={() =>
                                context.asyncHandleCadastrBlur(
                                    context.state.item.cadastralNumber[
                                        context.state.selectLanguage.value
                                    ],
                                )
                            }
                            value={
                                context.state.item.cadastralNumber &&
                                context.state.item.cadastralNumber[
                                    context.state.selectLanguage.value
                                ]
                                    ? context.state.item.cadastralNumber[
                                          context.state.selectLanguage.value
                                      ]
                                    : ''
                            }
                            updateCallback={(e) => {
                                context.setState({ rreestr: null });
                                const value = e && e.target && e.target.value ? e.target.value : '';
                                context.updateFieldEditLanguageItem(
                                    value,
                                    context.state.selectLanguage.value,
                                    FIELDS_OBJECT.CADASTRAL_NUMBER,
                                );
                                //context.asyncHandleCadastrBlur(value);
                            }}
                        />
                        {context.state.item.visualType &&
                            context.state.rreestr &&
                            context.state.rreestr?.coords &&
                            !context.state.isEditByAutoDraw && (
                                <div
                                    data-tooltip-id='cadastr-tooltip'
                                    data-tooltip-content='Перерисовать границы земельного участка'
                                    style={{ margin: '0px', marginBottom: '6px' }}
                                    className={classnames('dictionary-list__button', {
                                        'dictionary-list__button--disabled': false,
                                    })}
                                    onClick={() => context.handleAutoDrawPoints()}
                                >
                                    Обновить границы
                                </div>
                            )}
                    </FlexBox>
                )}
                {OBJECT_UPDATE_VALIDATION[context.state.item.type.value].findIndex(
                    (el) => el.field === FIELDS_OBJECT.DISTANCE_TO_NN,
                ) > -1 && (
                    <FlexBox className={classnames('dictionary-list__input-wrap')} flex={true}>
                        <WsReactInput
                            placeholder='До Нижнего Новгорода (км)'
                            label='До Нижнего Новгорода (км)'
                            topLabel
                            value={
                                context.state.item.distanceToNN
                                    ? context.state.item.distanceToNN
                                    : ''
                            }
                            updateCallback={(e) =>
                                context.updateFieldEditItem(
                                    e && e.target && e.target.value ? e.target.value : '',
                                    'distanceToNN',
                                )
                            }
                        />
                    </FlexBox>
                )}
            </FlexBox>
            {OBJECT_UPDATE_VALIDATION[context.state.item.type.value].findIndex(
                (el) => el.field === FIELDS_OBJECT.ADDRESS,
            ) > -1 &&
                context.state.selectLanguage && (
                    <div className={classnames('dictionary-list__input-wrap')}>
                        <FlexBox row='start center'>
                            <FlexBox flex={true}>
                                <WsReactInput
                                    required={context.state.selectLanguage.default}
                                    onBlur={() => context.changeStateFromRkk(undefined, 'address')}
                                    placeholder={
                                        'Адрес (' + context.state.selectLanguage.name + ')'
                                    }
                                    label={'Адрес (' + context.state.selectLanguage.name + ')'}
                                    value={LanguageService.getItemBySelectLanguage(
                                        context.state.item.address,
                                    )}
                                    updateCallback={(e) =>
                                        context.updateFieldEditLanguageItem(
                                            e && e.target && e.target.value ? e.target.value : '',
                                            context.state.selectLanguage.value,
                                            'address',
                                        )
                                    }
                                />
                            </FlexBox>
                        </FlexBox>
                    </div>
                )}
            {OBJECT_UPDATE_VALIDATION[context.state.item.type.value].findIndex(
                (el) => el.field === FIELDS_OBJECT.CADASTRAL_COST,
            ) > -1 &&
                context.state.selectLanguage && (
                    <div className={classnames('dictionary-list__input-wrap')}>
                        <FlexBox row='start center'>
                            <FlexBox flex={true}>
                                <WsReactInput
                                    required={false}
                                    placeholder='Кадастровая стоимость'
                                    label='Кадастровая стоимость (руб.)'
                                    type='number'
                                    onBlur={() =>
                                        context.changeStateFromRkk(undefined, 'cadastralCost')
                                    }
                                    value={
                                        context.state.item.cadastralCost
                                            ? context.state.item.cadastralCost
                                            : ''
                                    }
                                    updateCallback={(e) =>
                                        context.updateFieldEditItem(
                                            e && e.target && e.target.value ? e.target.value : '',
                                            'cadastralCost',
                                        )
                                    }
                                />
                            </FlexBox>
                        </FlexBox>
                    </div>
                )}
            {OBJECT_UPDATE_VALIDATION[context.state.item.type.value].findIndex(
                (el) => el.field === FIELDS_OBJECT.RENT_COST,
            ) > -1 &&
                context.state.selectLanguage && (
                    <div className={classnames('dictionary-list__input-wrap')}>
                        <FlexBox row='start center'>
                            <FlexBox flex={true}>
                                <WsReactInput
                                    required={false}
                                    placeholder='Стоимость аренды (выкупа)'
                                    label='Стоимость аренды (выкупа)'
                                    value={
                                        context.state.item.rentCost &&
                                        context.state.item.rentCost[
                                            context.state.selectLanguage.value
                                        ]
                                            ? context.state.item.rentCost[
                                                  context.state.selectLanguage.value
                                              ]
                                            : ''
                                    }
                                    updateCallback={(e) =>
                                        context.updateFieldEditLanguageItem(
                                            e && e.target && e.target.value ? e.target.value : '',
                                            context.state.selectLanguage.value,
                                            'rentCost',
                                        )
                                    }
                                />
                            </FlexBox>
                        </FlexBox>
                    </div>
                )}
            {OBJECT_UPDATE_VALIDATION[context.state.item.type.value].findIndex(
                (el) => el.field === FIELDS_OBJECT.HAZARD_CLASS,
            ) > -1 &&
                context.state.selectLanguage && (
                    <div className={classnames('dictionary-list__input-wrap')}>
                        <FlexBox row='start center'>
                            <FlexBox flex={true}>
                                <WsReactInput
                                    required={false}
                                    placeholder={
                                        'Допустимый класс опасности (' +
                                        context.state.selectLanguage.name +
                                        ')'
                                    }
                                    label={
                                        'Допустимый класс опасности (' +
                                        context.state.selectLanguage.name +
                                        ')'
                                    }
                                    value={
                                        context.state.item.hazardClass &&
                                        context.state.item.hazardClass[
                                            context.state.selectLanguage.value
                                        ]
                                            ? context.state.item.hazardClass[
                                                  context.state.selectLanguage.value
                                              ]
                                            : ''
                                    }
                                    updateCallback={(e) =>
                                        context.updateFieldEditLanguageItem(
                                            e && e.target && e.target.value ? e.target.value : '',
                                            context.state.selectLanguage.value,
                                            'hazardClass',
                                        )
                                    }
                                />
                            </FlexBox>
                        </FlexBox>
                    </div>
                )}
            {OBJECT_UPDATE_VALIDATION[context.state.item.type.value].findIndex(
                (el) => el.field === FIELDS_OBJECT.RESTRICTIONS,
            ) > -1 &&
                context.state.selectLanguage && (
                    <div className={classnames('dictionary-list__input-wrap')}>
                        <FlexBox row='start center'>
                            <FlexBox flex={true}>
                                <WsReactInput
                                    required={false}
                                    placeholder={
                                        'Ограничения (зоны с особыми условиями использования, санитарно-защитные зоны, охранные зоны и т.д.)'
                                    }
                                    label={
                                        'Ограничения (зоны с особыми условиями использования, санитарно-защитные зоны, охранные зоны и т.д.)'
                                    }
                                    value={
                                        context.state.item.restrictions &&
                                        context.state.item.restrictions[
                                            context.state.selectLanguage.value
                                        ]
                                            ? context.state.item.restrictions[
                                                  context.state.selectLanguage.value
                                              ]
                                            : ''
                                    }
                                    updateCallback={(e) =>
                                        context.updateFieldEditLanguageItem(
                                            e && e.target && e.target.value ? e.target.value : '',
                                            context.state.selectLanguage.value,
                                            'restrictions',
                                        )
                                    }
                                />
                            </FlexBox>
                        </FlexBox>
                    </div>
                )}
            {OBJECT_UPDATE_VALIDATION[context.state.item.type.value].findIndex(
                (el) => el.field === FIELDS_OBJECT.COMMUNICATION_AND_INTERNET,
            ) > -1 &&
                context.state.selectLanguage && (
                    <div className={classnames('dictionary-list__input-wrap')}>
                        <FlexBox row='start center'>
                            <FlexBox flex={true}>
                                <WsReactInput
                                    required={false}
                                    placeholder={
                                        'Связь и интернет (' +
                                        context.state.selectLanguage.name +
                                        ')'
                                    }
                                    label={
                                        'Связь и интернет (' +
                                        context.state.selectLanguage.name +
                                        ')'
                                    }
                                    value={
                                        context.state.item.communicationAndInternet &&
                                        context.state.item.communicationAndInternet[
                                            context.state.selectLanguage.value
                                        ]
                                            ? context.state.item.communicationAndInternet[
                                                  context.state.selectLanguage.value
                                              ]
                                            : ''
                                    }
                                    updateCallback={(e) =>
                                        context.updateFieldEditLanguageItem(
                                            e && e.target && e.target.value ? e.target.value : '',
                                            context.state.selectLanguage.value,
                                            'communicationAndInternet',
                                        )
                                    }
                                />
                            </FlexBox>
                        </FlexBox>
                    </div>
                )}
            {OBJECT_UPDATE_VALIDATION[context.state.item.type.value].findIndex(
                (el) => el.field === FIELDS_OBJECT.TAXES_FIELD,
            ) > -1 &&
                context.state.selectLanguage && (
                    <div className={classnames('dictionary-list__input-wrap')}>
                        <FlexBox row='start center'>
                            <FlexBox flex={true}>
                                <WsReactInput
                                    required={false}
                                    placeholder={
                                        'Налоги (' + context.state.selectLanguage.name + ')'
                                    }
                                    label={'Налоги (' + context.state.selectLanguage.name + ')'}
                                    value={
                                        context.state.item.taxesField &&
                                        context.state.item.taxesField[
                                            context.state.selectLanguage.value
                                        ]
                                            ? context.state.item.taxesField[
                                                  context.state.selectLanguage.value
                                              ]
                                            : ''
                                    }
                                    updateCallback={(e) =>
                                        context.updateFieldEditLanguageItem(
                                            e && e.target && e.target.value ? e.target.value : '',
                                            context.state.selectLanguage.value,
                                            'taxesField',
                                        )
                                    }
                                />
                            </FlexBox>
                        </FlexBox>
                    </div>
                )}
            {OBJECT_UPDATE_VALIDATION[context.state.item.type.value].findIndex(
                (el) => el.field === FIELDS_OBJECT.TERRITORIAL_ZONES,
            ) > -1 &&
                context.state.selectLanguage && (
                    <div className={classnames('dictionary-list__input-wrap')}>
                        <FlexBox row='start center'>
                            <FlexBox flex={true}>
                                <WsReactInput
                                    required={false}
                                    placeholder={
                                        'Территориальные зоны (' +
                                        context.state.selectLanguage.name +
                                        ')'
                                    }
                                    label={
                                        'Территориальные зоны (' +
                                        context.state.selectLanguage.name +
                                        ')'
                                    }
                                    value={
                                        context.state.item.territorialZones &&
                                        context.state.item.territorialZones[
                                            context.state.selectLanguage.value
                                        ]
                                            ? context.state.item.territorialZones[
                                                  context.state.selectLanguage.value
                                              ]
                                            : ''
                                    }
                                    updateCallback={(e) =>
                                        context.updateFieldEditLanguageItem(
                                            e && e.target && e.target.value ? e.target.value : '',
                                            context.state.selectLanguage.value,
                                            'territorialZones',
                                        )
                                    }
                                />
                            </FlexBox>
                        </FlexBox>
                    </div>
                )}
            {/* {
            OBJECT_UPDATE_VALIDATION[context.state.item.type.value].findIndex(el => el.field === FIELDS_OBJECT.LINK) > -1 &&
            context.state.selectLanguage &&
            <div
                className={classnames(
                    'dictionary-list__input-wrap',
                )}
            >
                <FlexBox
                    row="start center"
                >
                    <FlexBox
                        flex={true}
                    >
                        <WsReactInput
                            required={context.state.selectLanguage.default}
                            placeholder={'Ссылка на полную карточку (' + context.state.selectLanguage.name + ')'}
                            label={'Ссылка на полную карточку (' + context.state.selectLanguage.name + ')'}
                            value={context.state.item.link && context.state.item.link[context.state.selectLanguage.value] ? context.state.item.link[context.state.selectLanguage.value] : ''}
                            updateCallback={(e) => context.updateFieldEditLanguageItem(e && e.target && e.target.value ? e.target.value : '', context.state.selectLanguage.value, 'link')}
                        />
                    </FlexBox>
                </FlexBox>
            </div>
        } */}
            {OBJECT_UPDATE_VALIDATION[context.state.item.type.value].findIndex(
                (el) => el.field === FIELDS_OBJECT.OWNER,
            ) > -1 &&
                context.state.selectLanguage && (
                    <div className={classnames('dictionary-list__input-wrap')}>
                        <FlexBox row='start center'>
                            <FlexBox flex={true}>
                                <WsReactInput
                                    required={context.state.selectLanguage.default}
                                    placeholder={
                                        'Собственник (' + context.state.selectLanguage.name + ')'
                                    }
                                    label={
                                        'Собственник (' + context.state.selectLanguage.name + ')'
                                    }
                                    value={LanguageService.getItemBySelectLanguage(
                                        context.state.item.owner,
                                    )}
                                    updateCallback={(e) =>
                                        context.updateFieldEditLanguageItem(
                                            e && e.target && e.target.value ? e.target.value : '',
                                            context.state.selectLanguage.value,
                                            'owner',
                                        )
                                    }
                                />
                            </FlexBox>
                        </FlexBox>
                    </div>
                )}
            {OBJECT_UPDATE_VALIDATION[context.state.item.type.value].findIndex(
                (el) => el.field === FIELDS_OBJECT.CONTACT,
            ) > -1 &&
                context.state.selectLanguage && (
                    <div className={classnames('dictionary-list__input-wrap')}>
                        <FlexBox row='start center'>
                            <FlexBox flex={true}>
                                <WsReactInput
                                    placeholder={
                                        'Контактное лицо (' +
                                        context.state.selectLanguage.name +
                                        ')'
                                    }
                                    label={
                                        'Контактное лицо (' +
                                        context.state.selectLanguage.name +
                                        ')'
                                    }
                                    value={
                                        context.state.item.contact &&
                                        context.state.item.contact[
                                            context.state.selectLanguage.value
                                        ]
                                            ? context.state.item.contact[
                                                  context.state.selectLanguage.value
                                              ]
                                            : context.defaultContact
                                    }
                                    updateCallback={(e) =>
                                        context.updateFieldEditLanguageItem(
                                            e && e.target && e.target.value ? e.target.value : '',
                                            context.state.selectLanguage.value,
                                            'contact',
                                        )
                                    }
                                />
                            </FlexBox>
                        </FlexBox>
                    </div>
                )}
            {OBJECT_UPDATE_VALIDATION[context.state.item.type.value].findIndex(
                (el) => el.field === FIELDS_OBJECT.PHONE,
            ) > -1 &&
                context.state.selectLanguage && (
                    <div className={classnames('dictionary-list__input-wrap')}>
                        <FlexBox row='start center'>
                            <FlexBox flex={true}>
                                <WsReactInput
                                    placeholder={
                                        'Телефон (' + context.state.selectLanguage.name + ')'
                                    }
                                    label={'Телефон (' + context.state.selectLanguage.name + ')'}
                                    value={
                                        context.state.item.phone &&
                                        context.state.item.phone[context.state.selectLanguage.value]
                                            ? context.state.item.phone[
                                                  context.state.selectLanguage.value
                                              ]
                                            : context.defaultPhone
                                    }
                                    updateCallback={(e) =>
                                        context.updateFieldEditLanguageItem(
                                            e && e.target && e.target.value ? e.target.value : '',
                                            context.state.selectLanguage.value,
                                            'phone',
                                        )
                                    }
                                />
                            </FlexBox>
                        </FlexBox>
                    </div>
                )}
            {
                <div className={classnames('dictionary-list__input-wrap')}>
                    <FlexBox row='start center'>
                        <FlexBox flex={true}>
                            <WsReactInput
                                placeholder={'Координаты'}
                                label={'Координаты'}
                                value={context.state.coordsString}
                                updateCallback={(e) =>
                                    context.setState({
                                        coordsString:
                                            e && e.target && e.target.value ? e.target.value : '',
                                    })
                                }
                                onBlur={() => {
                                    const validationResult = context.validateStringCoords();
                                    if (validationResult.isValid) return;
                                    toast.error(
                                        'Неверный формат координат. Введите координаты в формате [широта, долгота], [... , ...]',
                                    );
                                }}
                            />
                        </FlexBox>
                        {context.state.item.visualType && (
                            <div
                                data-tooltip-id='cadastr-tooltip'
                                data-tooltip-content='Перерисовать границы'
                                style={{ margin: '0px' }}
                                className={classnames('dictionary-list__button', {
                                    'dictionary-list__button--disabled':
                                        context.coordsToString(context.state.item.coords) ===
                                            context.state.coordsString ||
                                        !context.validateStringCoords().isValid,
                                })}
                                onClick={() => context.handleReDrawPointsByTextField()}
                            >
                                Применить координаты
                            </div>
                        )}
                    </FlexBox>
                </div>
            }
            {OBJECT_UPDATE_VALIDATION[context.state.item.type.value].findIndex(
                (el) => el.field === FIELDS_OBJECT.TAXES,
            ) > -1 &&
                context.state.selectLanguage && (
                    <div
                        className={classnames(
                            'dictionary-list__input-wrap',
                            'dictionary-list__tax-table',
                        )}
                    >
                        <FlexBox column='start start'>
                            <FlexBox className='dictionary-list__label-item'>
                                Налоговые льготы
                            </FlexBox>
                            <TableConstructorTemplate
                                context={context}
                                items={context.state.item.taxes}
                                removeRow={context.removeRow}
                                setTableField={context.setTableField}
                                language={context.state.selectLanguage.value}
                                fieldName={FIELDS_OBJECT.TAXES}
                            />
                        </FlexBox>
                    </div>
                )}
            {OBJECT_UPDATE_VALIDATION[context.state.item.type.value].findIndex(
                (el) => el.field === FIELDS_OBJECT.FEATURES,
            ) > -1 &&
                context.state.selectLanguage && (
                    <div
                        className={classnames(
                            'dictionary-list__input-wrap',
                            'dictionary-list__tax-table',
                        )}
                    >
                        <FlexBox column='start start'>
                            <FlexBox className='dictionary-list__label-item'>
                                Дополнительная информация
                            </FlexBox>
                            <TableConstructorTemplate
                                context={context}
                                items={context.state.item.features}
                                removeRow={context.removeRow}
                                setTableField={context.setTableField}
                                language={context.state.selectLanguage.value}
                                fieldName={FIELDS_OBJECT.FEATURES}
                            />
                        </FlexBox>
                    </div>
                )}
            {OBJECT_UPDATE_VALIDATION[context.state.item.type.value].findIndex(
                (el) => el.field === FIELDS_OBJECT.PHOTO,
            ) > -1 && (
                <div
                    // style={{
                    //     display: 'flex',
                    //     flexDirection: 'row',
                    //     flexWrap: 'wrap',
                    //     justifyContent: 'center',
                    //     alignItems: 'center',
                    // }}
                    className={classnames('image-container')}
                >
                    <FlexBox row='start center'>
                        <div
                            className={classnames('object-wrap__image-text')}
                            onClick={() => context.input.click()}
                        >
                            {context.state.item.photo
                                ? 'Обновить фотографию'
                                : 'Добавить фотографию'}{' '}
                            (Файл размером не более 10 Мб)
                        </div>
                        {!!context.state.item.photo && (
                            <div
                                className={classnames('object-wrap__image-text')}
                                onClick={() =>
                                    context.updateFieldEditItem(null, FIELDS_OBJECT.PHOTO)
                                }
                            >
                                Удалить фотографию
                            </div>
                        )}
                    </FlexBox>
                    {!!context.state.errorText && (
                        <div className={classnames('object-wrap__image-error-text')}>
                            {context.state.errorText}
                        </div>
                    )}

                    <FlexBox
                        row='start center'
                        className={classnames('dictionary-list__button-wrap')}
                    >
                        {context.state.item.photos.map((_, index) => (
                            <FlexBox key={index}>
                                <div
                                    className={classnames(
                                        'dictionary-list__button',
                                        'dictionary-list__button--default',
                                    )}
                                    onClick={() => context.removePhoto(index)}
                                >
                                    Удалить {index + 1} фото
                                </div>
                                <WsReactInput
                                    placeholder={`Комментарий к ${index + 1} фото`}
                                    value={context.state.item.photoComments[index].comment}
                                    updateCallback={(e) =>
                                        context.updatePhotoComments(
                                            e && e.target && e.target.value ? e.target.value : '',
                                            index,
                                        )
                                    }
                                />
                            </FlexBox>
                        ))}
                    </FlexBox>
                    {context.state.item.photos.length > 0 && (
                        <FlexBox row='center center'>
                            <ImageGallery
                                onErrorImageURL='/assets/images/no-image.png'
                                items={context.state.item.photos
                                    // photos
                                    .map((item) => ({
                                        original: getImageUrl(
                                            `${globalConfig.api.replace(
                                                '/api',
                                                '',
                                            )}/static/${item}`,
                                        ),
                                        thumbnail: getImageUrl(
                                            `${globalConfig.api.replace(
                                                '/api',
                                                '',
                                            )}/static/${item}`,
                                        ),
                                        // original: item,
                                        // thumbnail: item,
                                    }))}
                            ></ImageGallery>

                            <ImgsViewer
                                imgs={context.state.item.photos
                                    // photos
                                    .map((item) => ({
                                        src: getImageUrl(
                                            decodeURI(
                                                `${globalConfig.api.replace(
                                                    '/api',
                                                    '',
                                                )}/static/${item}`,
                                            ),
                                        ),
                                        // src: item,
                                        caption: context.getPhotoComment(item),
                                    }))}
                                currImg={context.state.currImg}
                                isOpen={context.state.viewerIsOpen}
                                onClickPrev={context.onClickPrev}
                                onClickNext={context.onClickNext}
                                onClose={context.onClose}
                            />
                        </FlexBox>
                    )}
                    <input
                        onChange={(e) => context.uploadImage(e)}
                        ref={(node) => (context.input = node)}
                        type='file'
                        style={{ display: 'none' }}
                    />
                </div>
            )}
            <div className='dictionary-list__between'>
                <WsReactDictionaryListFilterWrap
                    config={{
                        rows: [
                            [
                                {
                                    model: context.state.item.visualType,
                                    placeholder: 'Тип отображения',
                                    label: 'Тип отображения',
                                    isSelect: true,
                                    required: true,
                                    notRemove: true,
                                    items: () => context.state.visualTypes,
                                    visibleField: 'name',
                                    modelField: 'value',
                                    updateModelHandler: (model) =>
                                        context.handleChangeVisualType(model),
                                },
                                {
                                    model: context.state.item.isInvestSupport,
                                    label: 'На сопровождении АО «Корпорация развития Нижегородской области»',
                                    isCheckbox: true,
                                    updateModelHandler: () =>
                                        context.updateFieldEditItem(
                                            !context.state.item.isInvestSupport,
                                            FIELDS_OBJECT.IS_INVEST_SUPPORT,
                                        ),
                                    hide:
                                        OBJECT_UPDATE_VALIDATION[
                                            context.state.item.type.value
                                        ].findIndex(
                                            (el) => el.field === FIELDS_OBJECT.IS_INVEST_SUPPORT,
                                        ) === -1,
                                },
                            ],
                        ],
                    }}
                />
            </div>
            {!!context.state.item.visualType && !!context.state.item.category && (
                <div className={classnames('dictionary-list__input-wrap')}>
                    {!!context.state.item.visualType && (
                        <div className={classnames('dictionary-list__rules-wrap')}>
                            {context.state.item.visualType.value ===
                                VISUAL_TYPE_OBJECT.POINT.value && (
                                <div>
                                    1. Чтобы поставить точку на карту, кликните на нужное вам место
                                    <br />
                                    2. Чтобы изменить положение точки на карте, кликните на новое
                                    место либо перетяните точку
                                </div>
                            )}
                            {context.state.item.visualType.value ===
                                VISUAL_TYPE_OBJECT.LINE.value && (
                                <div>
                                    1. Чтобы начать рисовать линию, кликните в любое место на карте
                                    <br />
                                    2. Чтобы поставить очередную точку линии, кликните в нужное
                                    место на карте
                                    <br />
                                    3. Чтобы завершить рисование очередной точкой, дважды кликните в
                                    нужном месте на карте или вызовите контекстное меню одиночным
                                    кликом по точке
                                    <br />
                                    4. Чтобы удалить точку с карты, дважды кликните по ней кнопкой
                                    мыши или вызовите контекстное меню одиночным кликом по точке
                                    <br />
                                    5. Чтобы изменить положение какой-либо точки в линии, перетяните
                                    её мышкой
                                    <br />
                                    6. Чтобы продолжить рисовать линию из выбранной вами точки,
                                    {/* eslint-disable-next-line react/no-unescaped-entities */}
                                    нажмите сначала на нее, а потом нажмите кнопку "Продолжить" из
                                    контекстного меню
                                    <br />
                                    7. Чтобы удалить всю линию, кликните по ней правой кнопкой мыши
                                    <br />
                                </div>
                            )}
                            {context.state.item.visualType.value ===
                                VISUAL_TYPE_OBJECT.POLYGON.value && (
                                <div>
                                    1. Чтобы начать рисовать полигон, кликните в любое место на
                                    карте
                                    <br />
                                    2. Чтобы изменить координаты полигона, потяните за любой угол
                                    полигона
                                    <br />
                                    3. Чтобы завершить рисование очередной точкой, дважды кликните в
                                    нужном месте на карте или вызовите контекстное меню одиночным
                                    кликом по точке
                                    <br />
                                    4. Чтобы удалить точку с карты, дважды кликните по ней кнопкой
                                    мыши или вызовите контекстное меню одиночным кликом по точке
                                    <br />
                                    5. Чтобы продолжить рисовать полигон из выбранной вами точки,
                                    {/* eslint-disable-next-line react/no-unescaped-entities */}
                                    нажмите сначала на нее, а потом нажмите кнопку "Продолжить" из
                                    контекстного меню
                                    <br />
                                    6. Чтобы удалить полигон с карты, кликните правой кнопкой мыши
                                    по полигону или вызовите контекстное меню одиночным нажатием по
                                    точке
                                </div>
                            )}
                        </div>
                    )}
                    {!!context.state.item.visualType &&
                        context.state.item.visualType.value !== VISUAL_TYPE_OBJECT.POINT.value && (
                            <FlexBox
                                row='start end'
                                className={classnames('dictionary-list__settings-wrap')}
                            >
                                <div className={classnames('dictionary-list__settings-title')}>
                                    Цвет:
                                </div>
                                <CompactPicker
                                    color={context.state.item.color}
                                    onChangeComplete={(color) => context.handleChangeColor(color)}
                                />
                                <div className={classnames('dictionary-list__settings-title')}>
                                    Толщина:
                                </div>
                                <div
                                    className={classnames(
                                        'dictionary-list__filter-item--width-1',
                                        'dictionary-list__filter-item--without-margin',
                                    )}
                                >
                                    <WsReactSelect
                                        visibleField='name'
                                        modelField='value'
                                        notRemove={true}
                                        topLabel
                                        items={() => context.state.weights}
                                        updateModelHandler={(model) =>
                                            context.handleChangeWeight(model)
                                        }
                                        model={context.state.item.weight}
                                    />
                                </div>
                            </FlexBox>
                        )}
                    <MapEdit
                        updateCoordsHandler={(coords) => context.updateCoords(coords)}
                        category={context.state.item.category}
                        coords={context.state.item.coords}
                        type={context.state.item.type.value}
                        color={context.state.item.color}
                        weight={context.state.item.weight}
                        typeObject={context.state.item.visualType}
                    />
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
            <Tooltip
                id='cadastr-tooltip'
                opacity={1}
                variant='dark'
                offset={10}
                closeEvents={{
                    mouseleave: true,
                    blur: true,
                    click: true,
                    dblclick: true,
                    mouseup: true,
                }}
            />
        </div>
    );

export { objectEditTemplate };
