import classnames from 'classnames';
import React from 'react';
import {
    WsReactDictionaryListFilterWrap,
    WsReactDictionaryListSimpleTable,
} from 'ws-react-base-dictionary';
import { WsReactInput } from 'ws-react-input';
import { FlexBox } from 'ws-react-flex-layout';
import { LanguageService } from '../../../Global/services/languageService';
import { FIELDS_OBJECT, OBJECT_UPDATE_VALIDATION } from '../../services/objectUpdateValidation';
import { Slider, Rail, Handles, Tracks, Ticks } from 'react-compound-slider';
import {
    SliderRail,
    Handle,
    Track,
    Tick,
} from '../../../Map/components/subCategoryCustomFilter/input-tange';
import { WsReactCheckbox } from 'ws-react-checkbox';

const objectListTemplate = (context) => (
    <div className={classnames('dictionary-list__table-wrap', 'dictionary-list__table-correct')}>
        <FlexBox row='start center' className={classnames('dictionary-list__title')}>
            <span style={{ marginBottom: '30px' }}>Объекты</span>
            {/* <div
                className={classnames(
                    'dictionary-list__button',
                )}
                onClick={() => context.syncObjectCoords()}
            >
                Синхронизировать объекты
            </div> */}
            <div
                style={{ marginBottom: '30px' }}
                className={classnames('dictionary-list__button')}
                onClick={() => window.open('#/admin/object/create')}
            >
                Создать
            </div>
            {context.isInvestAuthorized === false ? (
                <>
                    <div
                        style={{ marginBottom: '30px' }}
                        className={classnames('dictionary-list__button')}
                        onClick={() => context.fileInput.click()}
                    >
                        Загрузить
                    </div>
                    <div
                        style={{ marginBottom: '30px' }}
                        className={classnames('dictionary-list__button')}
                        onClick={() => context.downloadObjectsToExcel()}
                    >
                        Выгрузить
                    </div>
                </>
            ) : (
                <></>
            )}
            <input
                onChange={context.uploadObjectsFromExcel}
                type='file'
                ref={(node) => (context.fileInput = node)}
                style={{ display: 'none' }}
                accept={context.resolvedFileTypesInput}
            />

            <WsReactDictionaryListFilterWrap
                style='display: flex; align-items: center;'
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
            ></WsReactDictionaryListFilterWrap>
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
                            model: context.state.onlyMy,
                            placeholder: 'Принадлежность',
                            label: 'Принадлежность',
                            isSelect: true,
                            items: () => context.state.availableStatusObject,
                            visibleField: 'name',
                            modelField: 'value',
                            updateModelHandler: (model) =>
                                context.updateState(
                                    model,
                                    'onlyMy',
                                    () => context.updateContent(true),
                                    0,
                                ),
                        },
                        {
                            model: context.state.type,
                            placeholder: 'Тип',
                            label: 'Тип',
                            isSelect: true,
                            items: () => context.state.types,
                            visibleField: 'name',
                            modelField: 'value',
                            updateModelHandler: (model) =>
                                context.updateState(
                                    model,
                                    'type',
                                    () => context.updateContent(true),
                                    0,
                                ),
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
                    ],
                    // [
                    //     {
                    //         model: context.state.heatSupply,
                    //         placeholder: 'Теплоснабжение',
                    //         label: 'Теплоснабжение',
                    //         items: () => context.state.availableBooleanValues,
                    //         isSelect: true,
                    //         visibleField: 'name',
                    //         modelField: 'value',
                    //         updateModelHandler: model => context.updateState(model, 'heatSupply', () => context.updateContent(true), 0),
                    //     },
                    //     {
                    //         model: context.state.gasSupply,
                    //         placeholder: 'Газоснабжение',
                    //         label: 'Газоснабжение',
                    //         items: () => context.state.availableBooleanValues,
                    //         isSelect: true,
                    //         visibleField: 'name',
                    //         modelField: 'value',
                    //         updateModelHandler: model => context.updateState(model, 'gasSupply', () => context.updateContent(true), 0),
                    //     },
                    //     {
                    //         model: context.state.powerSupply,
                    //         placeholder: 'Электроснабжение',
                    //         label: 'Электроснабжение',
                    //         items: () => context.state.availableBooleanValues,
                    //         isSelect: true,
                    //         visibleField: 'name',
                    //         modelField: 'value',
                    //         updateModelHandler: model => context.updateState(model, 'powerSupply', () => context.updateContent(true), 0),
                    //     },
                    //     {
                    //         model: context.state.waterSupply,
                    //         placeholder: 'Водоснабжение',
                    //         label: 'Водоснабжение',
                    //         items: () => context.state.availableBooleanValues,
                    //         isSelect: true,
                    //         visibleField: 'name',
                    //         modelField: 'value',
                    //         updateModelHandler: model => context.updateState(model, 'waterSupply', () => context.updateContent(true), 0),
                    //     },
                    //     {
                    //         model: context.state.waterDisposal,
                    //         placeholder: 'Водоотведение',
                    //         label: 'Водоотведение',
                    //         items: () => context.state.availableBooleanValues,
                    //         isSelect: true,
                    //         visibleField: 'name',
                    //         modelField: 'value',
                    //         updateModelHandler: model => context.updateState(model, 'waterDisposal', () => context.updateContent(true), 0),
                    //     },
                    //     {
                    //         model: context.state.expandability,
                    //         placeholder: 'Возможность расширения',
                    //         label: 'Возможность расширения',
                    //         items: () => context.state.availableBooleanValues,
                    //         isSelect: true,
                    //         visibleField: 'name',
                    //         modelField: 'value',
                    //         updateModelHandler: model => context.updateState(model, 'expandability', () => context.updateContent(true), 0),
                    //     },
                    // ],
                    [
                        {
                            model: context.state.filterCategories,
                            placeholder: 'Категории',
                            label: 'Категории',
                            isSelect: true,
                            multiple: true,
                            items: (searchString) =>
                                context.getCategoriesForCreateBySearchString(searchString),
                            visibleField: 'fullName',
                            modelField: 'id',
                            updateModelHandler: (model) =>
                                context.updateState(
                                    model,
                                    'filterCategories',
                                    () => context.updateContent(true),
                                    0,
                                ),
                            flex: true,
                        },
                        {
                            model: context.state.landCategory,
                            placeholder: 'Категории земель',
                            label: 'Категории земель',
                            isSelect: true,
                            multiple: false,
                            items: (searchString) =>
                                context.getLandCategoriesBySearchString(searchString),
                            visibleField: 'name',
                            modelField: 'value',
                            updateModelHandler: (model) =>
                                context.updateState(
                                    model,
                                    'landCategory',
                                    () => context.updateContent(true),
                                    0,
                                ),
                            flex: true,
                            hide:
                                context.state.type === null ||
                                OBJECT_UPDATE_VALIDATION[context.state.type.value].findIndex(
                                    (el) => el.field === FIELDS_OBJECT.LAND_CATEGORY,
                                ) === -1,
                        },
                        {
                            model: context.state.municipalArea,
                            placeholder: 'Муниципальное образование',
                            label: 'Муниципальное образование',
                            items: () =>
                                context.getItemsByLang(
                                    context.state.availableMunicipalAreas,
                                    'name',
                                ),
                            updateModelHandler: (searchString) =>
                                context.updateState(searchString, 'municipalArea', () =>
                                    context.updateContent(true),
                                ),
                            visibleField: 'name',
                            modelField: 'value',
                            multiple: true,
                            isSelect: true,
                            flex: true,
                            hide: context.userInfo.isInvestAuthorized,
                            // hide: context.state.type == null || OBJECT_UPDATE_VALIDATION[context.state.type.value].findIndex(el => el.field === FIELDS_OBJECT.MUNICIPAL_AREA) === -1,
                        },
                        {
                            model: context.state.typeArea,
                            placeholder: 'Тип земельного участка',
                            label: 'Тип земельного участка',
                            isSelect: true,
                            multiple: false,
                            items: () => context.state.availableAreaTypes,
                            visibleField: 'name',
                            modelField: 'id',
                            updateModelHandler: (model) =>
                                context.updateState(
                                    model,
                                    'typeArea',
                                    () => context.updateContent(true),
                                    0,
                                ),
                            flex: true,
                            hide:
                                context.state.type === null ||
                                OBJECT_UPDATE_VALIDATION[context.state.type.value].findIndex(
                                    (el) => el.field === FIELDS_OBJECT.TYPE_AREA,
                                ) === -1,
                        },
                        {
                            model: context.state.typeOfOwnership,
                            placeholder: 'Форма собстенности',
                            label: 'Форма собстенности',
                            isSelect: true,
                            multiple: false,
                            items: () =>
                                context.getItemsByLang(
                                    context.state.availableTypeOfOwnership,
                                    'name',
                                ),
                            visibleField: 'name',
                            modelField: 'id',
                            updateModelHandler: (model) =>
                                context.updateState(
                                    model,
                                    'typeOfOwnership',
                                    () => context.updateContent(true),
                                    0,
                                ),
                            flex: true,
                            hide:
                                context.state.type === null ||
                                OBJECT_UPDATE_VALIDATION[context.state.type.value].findIndex(
                                    (el) => el.field === FIELDS_OBJECT.TYPE_OF_OWNERSHIP,
                                ) === -1,
                        },
                        // {
                        //     model: context.state.landTenure,
                        //     placeholder: 'Вид права владения землей',
                        //     label: 'Вид права владения землей',
                        //     isSelect: true,
                        //     multiple: true,
                        //     items: () => context.state.availableTypeOfOwnership,
                        //     visibleField: 'name',
                        //     modelField: 'id',
                        //     updateModelHandler: model => context.updateState(model, 'typeOfOwnership', () => context.updateContent(true), 0),
                        //     flex: true,
                        // },
                        {
                            model: context.state.industry,
                            placeholder: 'Отрасль',
                            label: 'Отрасль',
                            isSelect: true,
                            multiple: false,
                            items: () =>
                                context.getItemsByLang(context.state.availableIndustries, 'name'),
                            visibleField: 'name',
                            modelField: 'id',
                            updateModelHandler: (model) =>
                                context.updateState(
                                    model,
                                    'industry',
                                    () => context.updateContent(true),
                                    0,
                                ),
                            flex: true,
                            hide:
                                context.state.type === null ||
                                OBJECT_UPDATE_VALIDATION[context.state.type.value].findIndex(
                                    (el) => el.field === FIELDS_OBJECT.INDUSTRY,
                                ) === -1,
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
        <FlexBox style={{ marginLeft: '24px', marginRight: '24px' }} row='start center'>
            <div style={{ marginRight: '12px', width: '100%' }}>
                <WsReactInput
                    placeholder={'Поиск'}
                    value={context.state.searchString ? context.state.searchString : ''}
                    updateCallback={(e) =>
                        context.updateState(
                            e && e.target && e.target.value ? e.target.value : '',
                            'searchString',
                            () => context.updateContent(true),
                        )
                    }
                />
            </div>
            <div style={{ marginLeft: '12px', width: '100%' }}>
                {context.state.type !== null &&
                    OBJECT_UPDATE_VALIDATION[context.state.type.value].findIndex(
                        (el) => el.field === FIELDS_OBJECT.CADASTRAL_NUMBER,
                    ) !== -1 && (
                        <WsReactInput
                            placeholder={'Кадастровый номер'}
                            value={
                                context.state.cadastralNumber ? context.state.cadastralNumber : ''
                            }
                            updateCallback={(e) =>
                                context.updateState(
                                    e && e.target && e.target.value ? e.target.value : '',
                                    'cadastralNumber',
                                    () => context.updateContent(true),
                                )
                            }
                        />
                    )}
            </div>
        </FlexBox>
        <FlexBox row='start center' style={{ marginLeft: '24px', marginRight: '24px' }}>
            {context.state.type !== null &&
                OBJECT_UPDATE_VALIDATION[context.state.type.value].findIndex(
                    (el) => el.field === FIELDS_OBJECT.AREA,
                ) !== -1 && (
                    <FlexBox
                        style={{
                            width: '100%',
                            // marginLeft: '20px',
                            marginRight: '20px',
                            marginBottom: '33px',
                            // paddingLeft: '10px',
                            // paddingRight: '10px',
                        }}
                    >
                        <div>
                            <span
                                style={{
                                    marginLeft: '20px',
                                    marginRight: '10px',
                                    color: '#0034a6',
                                }}
                            >
                                Площадь участка (га)
                            </span>
                            <FlexBox row='start center'>
                                <div style={{ marginRight: '10px', width: '15%' }}>
                                    <WsReactInput
                                        placeholder='От'
                                        value={context.state.area.values[0]}
                                        updateCallback={(e) =>
                                            context.onChangeAreaHandler([
                                                e.target.value,
                                                context.state.area.values[1],
                                            ])
                                        }
                                    ></WsReactInput>
                                </div>
                                <div style={{ width: '15%' }}>
                                    <WsReactInput
                                        placeholder='До'
                                        value={context.state.area.values[1]}
                                        updateCallback={(e) =>
                                            context.onChangeAreaHandler([
                                                context.state.area.values[0],
                                                e.target.value,
                                            ])
                                        }
                                    ></WsReactInput>
                                </div>
                            </FlexBox>
                        </div>
                    </FlexBox>
                )}
            {context.state.type !== null &&
                OBJECT_UPDATE_VALIDATION[context.state.type.value].findIndex(
                    (el) => el.field === FIELDS_OBJECT.DISTANCE_TO_NN,
                ) !== -1 && (
                    <FlexBox
                        style={{
                            width: '100%',
                            marginLeft: '30px',
                            //marginRight: "20px",
                            marginBottom: '70px',
                            // paddingLeft: '10px',
                            // paddingRight: '10px',
                        }}
                    >
                        <div>
                            <span style={{ marginRight: '10px', color: '#0034a6' }}>
                                До Нижнего Новгорода (км)
                            </span>
                            <Slider
                                mode={2}
                                step={context.state.distanceToNN.step}
                                domain={context.state.distanceToNN.domain}
                                reversed={false}
                                rootStyle={{
                                    position: 'relative',
                                    width: '60%',
                                    marginTop: '13px',
                                }}
                                values={context.state.distanceToNN.values}
                                onChange={context.onChangeDistanceToNNHandler}
                            >
                                <Rail>
                                    {({ getRailProps }) => (
                                        <SliderRail getRailProps={getRailProps} />
                                    )}
                                </Rail>
                                <Handles>
                                    {({ handles, getHandleProps }) => (
                                        <div className='slider-handles'>
                                            {handles.map((handle) => (
                                                <Handle
                                                    key={handle.id}
                                                    handle={handle}
                                                    domain={context.state.distanceToNN.domain}
                                                    activeColor='#989899'
                                                    getHandleProps={getHandleProps}
                                                />
                                            ))}
                                        </div>
                                    )}
                                </Handles>
                                <Tracks left={false} right={false}>
                                    {({ tracks, getTrackProps }) => (
                                        <div className='slider-tracks'>
                                            {tracks.map(({ id, source, target }) => (
                                                <Track
                                                    key={id}
                                                    source={source}
                                                    target={target}
                                                    color='#f9f9fb'
                                                    getTrackProps={getTrackProps}
                                                />
                                            ))}
                                        </div>
                                    )}
                                </Tracks>
                                <Ticks values={context.state.distanceToNN.domain}>
                                    {({ ticks }) => (
                                        <div className='slider-ticks'>
                                            {ticks.map((tick) => (
                                                <Tick
                                                    key={tick.id}
                                                    tick={tick}
                                                    count={ticks.length}
                                                    color='black'
                                                />
                                            ))}
                                        </div>
                                    )}
                                </Ticks>
                            </Slider>
                        </div>
                    </FlexBox>
                )}
        </FlexBox>
        {/* <FlexBox
            row="start center"
            contentAlign={true}
        >
            <WsReactInput
                placeholder={'От'}
                label={'Удаленность от автодогоги (км)'}
                value={context.state.distanceFromRoadMin}
                type={'number'}
                updateCallback={(e) => context.updateState(e && e.target && e.target.value ? e.target.value : 0, 'distanceFromRoadMin', () => context.updateContent(true))}
            />
            <WsReactInput
                placeholder={'До'}
                label={'Удаленность до автодороги (км)'}
                value={context.state.distanceFromRoadMax}
                type={'number'}
                updateCallback={(e) => context.updateState(e && e.target && e.target.value ? e.target.value : 0, 'distanceFromRoadMax', () => context.updateContent(true))}
            />
        </FlexBox> */}
        <WsReactDictionaryListSimpleTable
            context={context}
            config={{
                titles: ['', 'Категория', 'Тип', 'Наименование', 'Статус', ''],
                onDoubleClickRow: (item) => window.open('#/admin/object/' + item.id + '/view'),
                rows: context.state.items.map((item) => ({
                    id: item.id,
                    items: [
                        {
                            customHTML: (
                                <FlexBox
                                    row='center center'
                                    className={classnames('dictionary-list__action-wrap')}
                                >
                                    <WsReactCheckbox
                                        checked={!context.state.isNotSelectedObjects[item.id]}
                                        onClick={() => context.onChangeSelectedObject(item.id)}
                                    ></WsReactCheckbox>
                                </FlexBox>
                            ),
                        },
                        {
                            value: item.category
                                ? LanguageService.getItemBySelectLanguage(
                                      item.category.fullName,
                                      context.props.language.languages,
                                      false,
                                      true,
                                  )
                                : '',
                        },
                        {
                            value: LanguageService.getItemBySelectLanguage(
                                item.type,
                                context.props.language.languages,
                                false,
                                true,
                            ),
                        },
                        {
                            value: LanguageService.getItemBySelectLanguage(
                                item.title,
                                context.props.language.languages,
                                false,
                                true,
                            ),
                            onClickItem: () =>
                                window.open('#/admin/object/' + item.id + '/view', '_blank'),
                        },
                        {
                            value: item.status,
                            visibleField: 'name',
                        },
                        {
                            customHTML: !!item.availableEdit && (
                                <FlexBox
                                    row='end center'
                                    className={classnames('dictionary-list__action-wrap')}
                                >
                                    <i
                                        className={classnames('material-icons', 'md-18', 'pointer')}
                                        onClick={() =>
                                            window.open(
                                                '#/admin/object/' + item.id + '/edit',
                                                '_blank',
                                            )
                                        }
                                    >
                                        edit
                                    </i>
                                    {!context.userInfo.isInvestAuthorized && (
                                        <i
                                            className={classnames(
                                                'material-icons',
                                                'md-18',
                                                'pointer',
                                            )}
                                            onClick={() =>
                                                !context.userInfo.isInvestAuthorized
                                                    ? context.openRemoveItem(item.id)
                                                    : null
                                            }
                                        >
                                            close
                                        </i>
                                    )}
                                </FlexBox>
                            ),
                        },
                    ],
                })),
                emptyMessage: 'Объектов ещё нет',
                applyFilter:
                    !!context.state.searchString ||
                    !!context.state.status ||
                    !!context.state.type ||
                    !!context.state.filterCategories.length ||
                    !!context.state.onlyMy,
            }}
        />
    </div>
);

export { objectListTemplate };
