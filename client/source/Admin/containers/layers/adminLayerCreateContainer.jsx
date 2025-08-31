import classnames from 'classnames';
import React from 'react';
import { connect } from 'react-redux';
import { Redirect } from 'react-router-dom';
// import { toast } from 'react-toastify';
import { WsReactBaseContainer } from 'ws-react-base-components';
// WsReactBaseService
import { WsReactSpinner } from 'ws-react-spinner';
import { to_json } from 'xmljson';
import * as layersActions from '../../../Map/actions/layersActions';
import { MapLayer } from '../../../Map/models/mapLayer';
import { layerCreateTemplate } from '../../templates/layers/create';

class AdminLayerCreatePage extends WsReactBaseContainer {
    constructor(params) {
        super(params);
        this.state = {
            item: new MapLayer({}),
            url: null,
            failUrl: true,
            capabilities: null,
        };
    }

    componentDidMount() {
        super.componentDidMount();
        this.createAllLanguageField();
    }

    UNSAFE_componentWillReceiveProps(newProps) {
        this.createAllLanguageField(newProps);
    }

    /**
     * Создаём поля для каждого существующего языка
     */
    createAllLanguageField(props = this.props) {
        if (!props.language.languages || !props.language.languages.length) {
            return;
        }
        let item = this.state.item;
        item.title = {};
        item.availableLanguages = {};
        props.language.languages.forEach((lang) => {
            item.title[lang.value] = '';
            item.availableLanguages[lang.value] = false;
        });
        this.setState({
            item: item,
        });
    }

    get itemIsValid() {
        // return !!this.props.language.languages &&
        //     !!this.props.language.languages.length &&
        //     !!this.state.item.title &&
        //     !!this.state.item.availableLanguages &&
        //     !!this.props.language.languages.filter(item => !!this.state.item.availableLanguages[item.value] && !!this.state.item.title[item.value]).length &&
        //     !!this.state.item.url &&
        //     !!this.state.item.layers &&
        //     !!this.state.item.layers.filter(item => !!item.on).length &&
        //     !!this.state.item.format &&
        //     !this.state.item.failUrl &&
        //     !!this.state.item.version &&
        //     !!this.state.item.srs;

        return (
            !!this.props.language.languages &&
            !!this.props.language.languages.length &&
            !!this.state.item.title &&
            !!this.state.item.availableLanguages &&
            !!this.props.language.languages.filter(
                (item) =>
                    !!this.state.item.availableLanguages[item.value] &&
                    !!this.state.item.title[item.value],
            ).length &&
            !!this.state.item.url
        );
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
     * Действия создания элемента
     */
    async actionCreateItem() {
        // let res = await this.promiseWithLoading(layersActions.createItem(this.state.item.convertToDTO()));
        // WsReactBaseService.showToast(toast.success('Слой успешно создан'));
        this.goToState('/admin/layers');
    }

    /**
     * Обновить url
     */
    updateURL() {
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
                            () => this.parseCapabilities(),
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
    parseCapabilities() {
        let format = this.state.capabilities.Request.GetMap.Format[0];
        let srs = '';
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
                srsCode: item.SRS.code,
                on: true,
            };
        });
        this.updateFieldEditItem(format, 'format');
        this.updateFieldEditItem(layers, 'layers');
        this.updateFieldEditItem(srs, 'srs');
    }

    /**
     * Выбрать/развыбрать слой
     * @param {*} index
     */
    toggleLayer(index) {
        let item = this.state.item;
        item.layers[index].on = !item.layers[index].on;
        this.setState({ item: item });
    }

    render() {
        if (this.reload) {
            this.reload = false;
            return <Redirect to={this.redirect} push={true} />;
        }
        return (
            <div className={classnames('dictionary-list__wrap')}>
                {layerCreateTemplate(this)}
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

export default connect(mapStateToProps, mapDispatchToProps)(AdminLayerCreatePage);
