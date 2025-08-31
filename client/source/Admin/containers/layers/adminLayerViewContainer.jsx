import classnames from 'classnames';
import React from 'react';
import { connect } from 'react-redux';
import { Redirect } from 'react-router-dom';
import { WsReactBaseContainer } from 'ws-react-base-components';
import { WsReactSpinner } from 'ws-react-spinner';
import { to_json } from 'xmljson';
import * as layersActions from '../../../Map/actions/layersActions';
import { layerViewTemplate } from '../../templates/layers/view';

class AdminLayerViewPage extends WsReactBaseContainer {
    constructor(params) {
        super(params);
        this.state = {
            item: null,
            url: null,
            failUrl: true,
            capabilities: null,
        };
    }

    componentDidMount() {
        super.componentDidMount();
        this.updateContent(true, true);
    }

    UNSAFE_componentWillReceiveProps(newProps) {
        this.updateContent(true, false, newProps);
    }

    /**
     * Обновить сущность
     */
    updateContent(forceUpdate = false, isFirst = false, props = this.props) {
        if (
            !forceUpdate &&
            (!props.match ||
                !props.match.params ||
                !props.match.params.layerId ||
                (this.state.item && props.match.params.layerId === this.state.item.id))
        ) {
            return;
        }
        this.promiseWithLoading(layersActions.getItem(props.match.params.layerId))
            .then((res) =>
                this.setState(
                    {
                        item: res,
                        url: res.url,
                    },
                    () => {
                        this.updateURL(isFirst);
                    },
                ),
            )
            .catch(() => this.goToState('/admin/layers'));
    }

    /**
     * Обновим поле в нашем объекте
     */
    updateFieldEditItem(value, field, callback = null) {
        let item = this.state.item;
        item[field] = value;
        this.setState({ item: item }, () => (callback ? callback() : null));
    }

    /**
     * Обновим поле в нашем объекте на выбраном языке
     */
    updateFieldLang(value, langValue, field) {
        let item = this.state.item;
        item[field][langValue] = value;
        this.setState({ item: item });
    }

    /**
     * Обновить url
     */
    updateURL(isFirst = false) {
        let item = this.state.item;
        item.url = this.state.url;
        this.setState({ item: item }, () => {
            this.promiseWithLoading(
                layersActions.informationLayer(this.state.item.url, this.state.item.version),
            )
                .then((res) => {
                    to_json(res, (error, data) => {
                        if (error) {
                            return this.setState({
                                failUrl: true,
                                capabilities: null,
                            });
                        }
                        this.setState(
                            {
                                failUrl: false,
                                capabilities: Object.values(data)[0].Capability,
                            },
                            () => this.parseCapabilities(isFirst),
                        );
                    });
                })
                .catch(() =>
                    this.setState({
                        failUrl: true,
                        capabilities: null,
                    }),
                );
        });
    }

    /**
     * Ну посмотрим на то, что нам пришло в информации по слою
     */
    parseCapabilities(isFirst = false) {
        let format = this.state.capabilities.Request.GetMap.Format[0];
        let srs = '';
        let saveLayers = this.state.item.layers;
        let capabilityLayers = this.state.capabilities.Layer.Layer;
        if (!capabilityLayers[0]) {
            capabilityLayers = {
                0: capabilityLayers,
            };
        }
        let layers = Object.values(capabilityLayers).map((item) => {
            srs = item.SRS;
            return {
                title: item.Name,
                srs: item.SRS,
                on: isFirst ? saveLayers.findIndex((el) => el === item.Name) > -1 : true,
            };
        });
        if (isFirst && !srs) {
            srs = this.state.item.srs;
        }
        this.updateFieldEditItem(layers, 'layers');
        if (!isFirst) {
            this.updateFieldEditItem(format, 'format');
            this.updateFieldEditItem(srs, 'srs');
        }
    }

    /**
     * Просим удалить элемент
     */
    openRemoveItem() {
        this.showConfirmModal(
            'Удаление слоя',
            'Вы действительно хотите удалить этот слой?',
            'Удалить',
            'Отмена',
            () => {
                this.promiseWithLoading(layersActions.removeItem(this.state.item.id)).then(() =>
                    this.goToState('/admin/layers'),
                );
            },
        );
    }

    render() {
        if (this.reload) {
            this.reload = false;
            return <Redirect to={this.redirect} push={true} />;
        }
        return (
            <div className={classnames('dictionary-list__wrap')}>
                {layerViewTemplate(this)}
                <WsReactSpinner
                    context={this}
                    component='BeatLoader'
                    size={16}
                    margin='6px'
                    color='#004cb0'
                />
            </div>
        );
    }
}

function mapStateToProps(state) {
    return {
        global: state.global,
        language: state.language,
    };
}

function mapDispatchToProps() {
    return {};
}

export default connect(mapStateToProps, mapDispatchToProps)(AdminLayerViewPage);
