import classnames from 'classnames';
import React from 'react';
// import ReactSVG from 'react-svg';
import { FlexBox } from 'ws-react-flex-layout';
// import { TemplateService } from '../../../Global/services/templateService';
import { LanguageService } from '../../../Global/services/languageService';
import { ISubCategoryCustomFilter } from './subCategoryCustomFilterComponent';
import { Slider, Rail, Handles, Tracks, Ticks } from 'react-compound-slider';
import { SliderRail, Handle, Track, Tick } from './input-tange';
import classNames from 'classnames';

const category21Filter = (context: ISubCategoryCustomFilter) => (
    <FlexBox row='start center' rowWrap='center' className={classnames('category-21-filter')}>
        <FlexBox
            style={{
                width: '100%',
                marginBottom: '60px',
                textAlign: 'center',
                paddingLeft: '10px',
                paddingRight: '10px',
            }}
        >
            <label>
                {LanguageService.getItemBySelectLanguage(
                    LanguageService.LANGUAGES_ITEMS.SUB_CATEGORY_FILTERS[21].INVESTMENT_SIZE,
                )}
            </label>
            <Slider
                mode={2}
                step={context.state.sumInvests.step}
                domain={context.state.sumInvests.domain}
                reversed={false}
                rootStyle={{
                    position: 'relative' as 'relative',
                    width: '100%',
                    marginTop: '13px',
                }}
                values={context.state.sumInvests.values}
                onChange={context.onChangeCategory21Input}
                disabled={context.props.disabled}
            >
                <Rail>{({ getRailProps }) => <SliderRail getRailProps={getRailProps} />}</Rail>
                <Handles>
                    {({ handles, getHandleProps }) => (
                        <div className='slider-handles'>
                            {handles.map((handle) => (
                                <Handle
                                    key={handle.id}
                                    handle={handle}
                                    domain={context.state.sumInvests.domain}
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
                <Ticks values={context.state.sumInvests.domain}>
                    {({ ticks }) => (
                        <div className='slider-ticks'>
                            {ticks.map((tick) => (
                                <Tick key={tick.id} tick={tick} count={ticks.length} color={''} />
                            ))}
                        </div>
                    )}
                </Ticks>
            </Slider>
        </FlexBox>
        <FlexBox
            style={{
                width: '100%',
                marginBottom: '60px',
                textAlign: 'center',
                paddingLeft: '10px',
                paddingRight: '10px',
            }}
        >
            <label>
                {LanguageService.getItemBySelectLanguage(
                    LanguageService.LANGUAGES_ITEMS.SUB_CATEGORY_FILTERS[21]
                        .ADDITIONAL_INVESTMENT_SIZE,
                )}
            </label>
            <Slider
                mode={2}
                step={context.state.additionalInvestment.step}
                domain={context.state.additionalInvestment.domain}
                reversed={false}
                rootStyle={{
                    position: 'relative' as 'relative',
                    width: '100%',
                    marginTop: '13px',
                }}
                values={context.state.additionalInvestment.values}
                onChange={context.onChangeCategory21AdditionalInvestment}
                disabled={context.props.disabled}
            >
                <Rail>{({ getRailProps }) => <SliderRail getRailProps={getRailProps} />}</Rail>
                <Handles>
                    {({ handles, getHandleProps }) => (
                        <div className='slider-handles'>
                            {handles.map((handle) => (
                                <Handle
                                    key={handle.id}
                                    handle={handle}
                                    domain={context.state.additionalInvestment.domain}
                                    getHandleProps={getHandleProps}
                                    disabled={false} // TODO дописать логику
                                    isActive={true} // TODO дописать логику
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
                <Ticks values={context.state.additionalInvestment.domain}>
                    {({ ticks }) => (
                        <div className='slider-ticks'>
                            {ticks.map((tick) => (
                                <Tick key={tick.id} tick={tick} count={ticks.length} color={''} />
                            ))}
                        </div>
                    )}
                </Ticks>
            </Slider>
        </FlexBox>
        <FlexBox
            style={{
                width: '100%',
                marginBottom: '10px',
            }}
        >
            <select
                key={`${context.props.category.id}2`}
                onChange={(event: React.ChangeEvent<HTMLSelectElement>) =>
                    context.onChangeCategory21Industry(JSON.parse(event.target.value))
                }
                disabled={context.props.disabled}
                value={
                    context.state.industry.value ? JSON.stringify(context.state.industry.value) : ''
                }
            >
                {context.state.industry.availableValues.map((industry) => (
                    <option
                        key={industry.id}
                        style={{ color: '#80c1ee' }}
                        value={JSON.stringify(industry)}
                    >
                        {LanguageService.getItemBySelectLanguage(
                            industry.title,
                            // context.props.language, TODO разобраться зачем это тут было
                        )}
                    </option>
                ))}
            </select>
        </FlexBox>
    </FlexBox>
);

export { category21Filter };
