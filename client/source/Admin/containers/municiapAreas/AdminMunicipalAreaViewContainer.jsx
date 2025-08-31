import classnames from 'classnames';
import React from 'react';
import { connect } from 'react-redux';
import { Redirect } from 'react-router-dom';
// import { toast } from 'react-toastify';
import { MunicipalArea } from 'source/Admin/models/municipalArea';
import { WsReactBaseContainer } from 'ws-react-base-components';
// WsReactBaseService
import { WsReactSpinner } from 'ws-react-spinner';
import { LanguageService } from '../../../Global/services/languageService';
import * as municipalAreaActions from '../../actions/municipalAreaActions';
import { municipalAreasViewTemplate } from '../../templates/municipalAreas/view';

class AdminMunicipalAreasViewPage extends WsReactBaseContainer {
    constructor(params) {
        super(params);
        this.state = {
            item: new MunicipalArea({ title: '', areaContacts: [] }),
            selectLanguage: null,
        };
    }

    componentDidMount() {
        super.componentDidMount();
        this.updateContent();
        this.saveSelectLanguageAndUpdate();
    }

    UNSAFE_componentWillReceiveProps(newProps) {
        this.updateContent(false, newProps);
        this.saveSelectLanguageAndUpdate();
    }

    get areaContacts() {
        return this.state.item.areaContacts;
    }

    /**
     * Обновляем выбраный язык
     */
    updateSelectLanguage(language) {
        LanguageService.setSelectLanguage(language);
        this.saveSelectLanguageAndUpdate();
    }

    /**
     * Сохранить выбраный язык в стейт и обновить данные
     */
    saveSelectLanguageAndUpdate() {
        this.setState(
            {
                selectLanguage: LanguageService.getSelectLanguage()
                    ? LanguageService.getSelectLanguage()
                    : this.props.language.languages.filter((el) => !!el.default)[0],
            },
            () => this.updateContent(true),
        );
    }

    /**
     * Обновить сущность
     */
    updateContent(forceUpdate = false, props = this.props) {
        if (
            !forceUpdate &&
            (!props.match ||
                !props.match.params ||
                !props.match.params.id ||
                (this.state.item && props.match.params.id === this.state.item.id))
        ) {
            return;
        }
        this.promiseWithLoading(municipalAreaActions.getItem(props.match.params.id))
            .then((res) => {
                this.setState({
                    item: res,
                });
            })
            .catch(() => this.goToState('/admin/dictionary/municipal-areas'));
    }

    /**
     * Просим удалить элемент
     */
    openRemoveItem() {
        this.showConfirmModal(
            'Удаление муниципального образования',
            'Вы действительно хотите удалить это муниципальное образование?',
            'Удалить',
            'Отмена',
            () => {
                this.promiseWithLoading(municipalAreaActions.removeItem(this.state.item.id)).then(
                    () => {
                        // WsReactBaseService.showToast(toast.success('Муниципальное образование успешно удалено'));
                        this.goToState('/admin/dictionary/municipal-areas');
                    },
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
                {municipalAreasViewTemplate(this)}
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

export default connect(mapStateToProps, mapDispatchToProps)(AdminMunicipalAreasViewPage);
