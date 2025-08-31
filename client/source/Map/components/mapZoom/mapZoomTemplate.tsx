import classnames from 'classnames';
import React from 'react';
import ReactSVG from 'react-svg';
import { FlexBox } from 'ws-react-flex-layout';
import { TemplateService } from '../../../Global/services/templateService';
import { IMapZoom } from './mapZoomComponent';

const mapZoomTemplate = (context: IMapZoom) => (
    <>
        {/* кнопочки зуммирования карты */}
        <div
            className={classnames('map-zoom', {
                'map-zoom--absolute': !context.props.isMain,
            })}
            data-template={TemplateService.getTemplateAttribute()}
        >
            <FlexBox
                row='center center'
                className={classnames('map-zoom__item', {
                    'map-zoom__item--disabled': context.props.disabledZoomIn,
                })}
                dataTemplate={TemplateService.getTemplateAttribute()}
                onClick={() => (context.props.disabledZoomIn ? null : context.props.mapZoomIn())}
            >
                <ReactSVG path={'/assets/images/svg/settings/ic_zoom_in_24px.svg'} />
            </FlexBox>
            <FlexBox
                row='center center'
                className={classnames('map-zoom__item', {
                    'map-zoom__item--disabled': context.props.disabledZoomOut,
                })}
                dataTemplate={TemplateService.getTemplateAttribute()}
                onClick={() => (context.props.disabledZoomOut ? null : context.props.mapZoomOut())}
            >
                <ReactSVG path={'/assets/images/svg/settings/ic_zoom_out_24px.svg'} />
            </FlexBox>
        </div>
    </>
);

export { mapZoomTemplate };
