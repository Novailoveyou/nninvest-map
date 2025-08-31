import classnames from 'classnames';
import * as React from 'react';
// import ReactSVG from 'react-svg';
import { FlexBox } from 'ws-react-flex-layout';
import { LanguageService } from '../../../Global/services/languageService';
// import { TemplateService } from '../../../Global/services/templateService';
import { ISubCategoryCustomFilter } from './subCategoryCustomFilterComponent';
// import 'react-bootstrap-range-slider/dist/react-bootstrap-range-slider.css';
// import ReactSlider from 'react-slider'
import { Slider, Rail, Handles, Tracks, Ticks } from 'react-compound-slider';
import { SliderRail, Handle, Track, Tick } from './input-tange';
import classNames from 'classnames';
import { WsReactSelect } from 'ws-react-select';
import ReactSVG from 'react-svg';

const category64Filter = (context: ISubCategoryCustomFilter) => (
    <FlexBox row='center' rowWrap='center' className={classnames('category-64-filter')}>
        <FlexBox className='land-category-wrap type-wrap'>
            <WsReactSelect
                model={{
                    value: context.state.type.value,
                    name: context.getText(
                        LanguageService.getItemBySelectLanguage(
                            context.getTypeLabel(context.state.type.value),
                            context.props.language,
                        ),
                    ),
                }}
                prefixClass='land'
                modelField='value'
                visibleField='name'
                notRemove={true}
                items={() =>
                    !!context.state.type.availableValues
                        ? context.state.type.availableValues.map((n) => ({
                              value: n,
                              name: context.getText(
                                  LanguageService.getItemBySelectLanguage(
                                      context.getTypeLabel(n),
                                      context.props.language,
                                  ),
                              ),
                          }))
                        : []
                }
                updateModelHandler={(model) => context.onChangeCategory64Type(model.value)}
                disabled={context.props.disabled}
                itemTemplate={(item) => (
                    <div style={{ textAlign: 'center', width: '100%', paddingRight: '13px' }}>
                        {item.name}
                    </div>
                )}
            />
            {context.props.disabled && (
                <ReactSVG className='land-category__icon' path='/assets/images/svg/chevron.svg' />
            )}
            {/* <select
                className='text-center'
                key={`${context.props.category.id}1`}
                onChange={
                    (event: React.ChangeEvent<HTMLInputElement>) => context.onChangeCategory64Type(event.target.value)
                }
                disabled={context.props.disabled}
            >
                {
                    !!context.state.type.availableValues && context.state.type.availableValues.map(type =>
                        <option
                            key={type}
                            value={type}

                            selected={type === context.state.type.value}
                        > {type !== context.state.type.value ? (
                            <>
                            {context.getText(LanguageService.getItemBySelectLanguage(context.getTypeLabel(type), context.props.language))}
                            </>
                        ) : (
                            context.getText(LanguageService.getItemBySelectLanguage(context.getTypeLabel(type), context.props.language))
                        )}
                        </option>
                    )
                }
            </select> */}
        </FlexBox>
        <FlexBox
            row='center'
            style={{
                width: '100%',
                marginBottom: '20px',
                textAlign: 'center',
            }}
        >
            <FlexBox style={{ marginRight: '5px', width: '100%' }}>
                <label>
                    {LanguageService.getItemBySelectLanguage(
                        LanguageService.LANGUAGES_ITEMS.SUB_CATEGORY_FILTERS[64].AREA_RANGE.FROM,
                    )}
                </label>
                <input
                    value={context.state.area.values[0]}
                    onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
                        context.onChangeCategory64AreaStart(event.target.value)
                    }
                    type='number'
                    max={context.state.area.domain[1]}
                    disabled={context.props.disabled}
                ></input>
            </FlexBox>
            <FlexBox
                style={{
                    marginLeft: '5px',
                    width: '100%',
                }}
            >
                <label>
                    {LanguageService.getItemBySelectLanguage(
                        LanguageService.LANGUAGES_ITEMS.SUB_CATEGORY_FILTERS[64].AREA_RANGE.TO,
                    )}
                </label>
                <input
                    value={context.state.area.values[1]}
                    onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
                        context.onChangeCategory64AreaEnd(event.target.value)
                    }
                    type='number'
                    max={context.state.area.domain[1]}
                    disabled={context.props.disabled}
                ></input>
            </FlexBox>
            {/* <Slider
                mode={2}
                step={context.state.area.step}
                domain={context.state.area.domain}
                reversed={false}
                rootStyle={{
                    position: 'relative' as 'relative',
                    width: '100%',
                    marginTop: '13px',
                }}
                values={context.state.area.values}
                onChange={context.onChangeCategory64Area}
            >
                <Rail>
                    {({ getRailProps }) =>
                        <SliderRail
                            getRailProps={getRailProps} 
                        />}
                </Rail>
                <Handles>
                    {({ handles, getHandleProps }) => (
                        <div
                            className="slider-handles"
                        >
                            {handles.map(handle => (
                                <Handle
                                    key={handle.id}
                                    handle={handle}
                                    domain={context.state.area.domain}
                                    getHandleProps={getHandleProps}
                                />
                            ))}
                        </div>
                    )}
                </Handles>
                <Tracks
                    left={false}
                    right={false}
                >
                    {({ tracks, getTrackProps }) => (
                        <div
                            className="slider-tracks"
                        >
                            {tracks.map(({ id, source, target }) => (
                                <Track
                                    key={id}
                                    source={source}
                                    target={target}
                                    getTrackProps={getTrackProps}
                                />
                            ))}
                        </div>
                    )}
                </Tracks>
                <Ticks
                    values={context.state.area.domain}
                >
                    {({ ticks }) => (
                        <div
                            className="slider-ticks"
                        >
                            {ticks.map(tick => (
                                <Tick
                                    key={tick.id}
                                    tick={tick}
                                    count={ticks.length}
                                />
                            ))}
                        </div>
                    )}
                </Ticks>
            </Slider> */}
        </FlexBox>
        <FlexBox
            style={{
                width: '100%',
                marginBottom: '10px',
            }}
        >
            <select
                key={`${context.props.category.id}2`}
                onChange={(event: React.ChangeEvent<HTMLSelectElement>) => {
                    const id = event.target.value;
                    const selected = context.state.typeOfMemberships.availableValues.find(
                        (item) => item.id === id,
                    );
                    context.onChangeCategory64Shape(selected);
                }}
                disabled={context.props.disabled}
                value={context.state.typeOfMemberships.value?.id || ''}
            >
                {context.state.typeOfMemberships.availableValues.map((typeOfMemberships) => (
                    <option
                        key={typeOfMemberships.id}
                        style={{ color: '#80c1ee' }}
                        value={typeOfMemberships.id}
                    >
                        {LanguageService.getItemBySelectLanguage(
                            typeOfMemberships.title,
                            // context.props.language, TODO разобраться с логикой
                        )}
                    </option>
                ))}
            </select>
        </FlexBox>
        <FlexBox
            style={{
                width: '100%',
                marginBottom: '50px',
                textAlign: 'center',
                paddingLeft: '10px',
                paddingRight: '10px',
            }}
        >
            <label>
                {LanguageService.getItemBySelectLanguage(
                    LanguageService.LANGUAGES_ITEMS.SUB_CATEGORY_FILTERS[64].DISTANCE,
                )}
            </label>
            <Slider
                mode={2}
                step={context.state.distance.step}
                domain={context.state.distance.domain}
                reversed={false}
                rootStyle={{
                    position: 'relative',
                    width: '100%',
                    marginTop: '13px',
                }}
                values={context.state.distance.values}
                onChange={(values) =>
                    !context.props.disabled && context.onChangeCategory64Distance(values)
                }
                disabled={context.props.disabled}
            >
                <Rail>{({ getRailProps }) => <SliderRail getRailProps={getRailProps} />}</Rail>
                <Handles>
                    {({ handles, getHandleProps }) => (
                        <div className={classNames('slider-handles')}>
                            {handles.map((handle) => (
                                <Handle
                                    key={handle.id}
                                    handle={handle}
                                    domain={context.state.distance.domain}
                                    getHandleProps={getHandleProps}
                                />
                            ))}
                        </div>
                    )}
                </Handles>
                <Tracks left={false} right={false}>
                    {({ tracks, getTrackProps }) => (
                        <div
                            className={classNames('slider-tracks', {
                                'slider-tracks--disabled': context.props.disabled,
                            })}
                        >
                            {tracks.map(({ id, source, target }) => (
                                <Track
                                    key={id}
                                    source={source}
                                    target={target}
                                    getTrackProps={getTrackProps}
                                />
                            ))}
                        </div>
                    )}
                </Tracks>
                <Ticks values={context.state.distance.domain}>
                    {({ ticks }) => (
                        <div className='slider-ticks'>
                            {ticks.map((tick) => (
                                <Tick key={tick.id} tick={tick} count={ticks.length} />
                            ))}
                        </div>
                    )}
                </Ticks>
            </Slider>
        </FlexBox>
    </FlexBox>
);

export { category64Filter };
