import classnames from 'classnames';
import React from 'react';
import { connect } from 'react-redux';
import { Redirect } from 'react-router-dom';
// import { toast } from 'react-toastify';
import { WsReactBaseContainer } from 'ws-react-base-components';
// WsReactBaseService
import { WsReactSpinner } from 'ws-react-spinner';
import { LanguageService } from '../../../Global/services/languageService';
import * as stateObjectActions from '../../actions/stateObjectActions';
import { stateObjectViewTemplate } from '../../templates/stateObjects/view';

class AdminStateObjectViewPage extends WsReactBaseContainer {
    constructor(params) {
        super(params);
        this.state = {
            item: null,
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
                !props.match.params.stateObjectId ||
                (this.state.item && props.match.params.stateObjectId === this.state.item.id))
        ) {
            return;
        }
        this.promiseWithLoading(stateObjectActions.getItem(props.match.params.stateObjectId))
            .then((res) =>
                this.setState({
                    item: res,
                }),
            )
            .catch(() => this.goToState('/admin/dictionary/state-objects'));
    }

    /**
     * Просим удалить элемент
     */
    openRemoveItem() {
        this.showConfirmModal(
            'Удаление состояние объекта',
            'Вы действительно хотите удалить это состояние объекта?',
            'Удалить',
            'Отмена',
            () => {
                this.promiseWithLoading(stateObjectActions.removeItem(this.state.item.id)).then(
                    () => {
                        // WsReactBaseService.showToast(toast.success('Состояние объекта успешно удалено'));
                        this.goToState('/admin/dictionary/state-objects');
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
                {stateObjectViewTemplate(this)}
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

export default connect(mapStateToProps, mapDispatchToProps)(AdminStateObjectViewPage);
