import classnames from 'classnames';
import React from 'react';
import { connect } from 'react-redux';
import { Redirect } from 'react-router-dom';
import { toast } from 'react-toastify';
import { MunicipalArea } from 'source/Admin/models/municipalArea';
import { municipalAreasEditTemplate } from 'source/Admin/templates/municipalAreas/edt';
import { WsReactBaseContainer } from 'ws-react-base-components';
// WsReactBaseService
import { WsReactSpinner } from 'ws-react-spinner';
import { LanguageService } from '../../../Global/services/languageService';
import * as municipalAreaActions from '../../actions/municipalAreaActions';
import * as objectActions from '../../actions/objectActions';
import { AttachmentService } from '../../services/attachmentService';

class AdminMunicipalAreasEditPage extends WsReactBaseContainer {
    constructor(params) {
        super(params);
        this.state = {
            item: new MunicipalArea({ title: {} }),
            selectLanguage: null,
        };
    }

    componentDidMount() {
        super.componentDidMount();
        this.updateContent(true);
        this.createAllLanguageFieldInTitle();
        this.saveSelectLanguageAndUpdate();
    }

    UNSAFE_componentWillReceiveProps(newProps) {
        this.updateContent(true, newProps);
        this.createAllLanguageFieldInTitle();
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
     * Обновляем выбраный язык
     */
    updateSelectLanguage(language) {
        LanguageService.setSelectLanguage(language);
        this.saveSelectLanguageAndUpdate();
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
            .then((res) =>
                this.setState({
                    item: res,
                }),
            )
            .catch(() => this.goToState('/admin/dictionary/municipal-areas'));
    }

    /**
     * Создаём поля для каждого существующего языка
     */
    createAllLanguageFieldInTitle() {
        if (!item || !this.props.language.languages || !this.props.language.languages.length) {
            return;
        }
        let item = this.state.item;
        this.props.language.languages.forEach((lang) => {
            item.title[lang.value] = item.title[lang.value] ? item.title[lang.value] : '';
            item.areaContacts = item.areaContacts.map((contact) => {
                contact.name[lang.value] = contact.name[lang.value] ? contact.name[lang.value] : '';
                contact.post[lang.value] = contact.post[lang.value] ? contact.post[lang.value] : '';
            });
        });
        this.setState({
            item: item,
        });
    }

    addNewAreaContact(props = this.props) {
        let item = this.state.item;

        let areaContactName = {};
        let areaContactAddress = {};
        props.language.languages.forEach((lang) => {
            areaContactName[lang.value] = '';
            areaContactAddress[lang.value] = '';
        });

        item.areaContacts.push({
            id: item.areaContacts.length,
            name: areaContactName,
            phone: '',
            email: '',
            post: areaContactAddress,
        });

        this.setState({
            item: item,
        });
    }

    get itemIsValid() {
        return (
            !!this.props.language.languages &&
            !!this.props.language.languages.length &&
            !!this.state.item.title &&
            !!this.state.item.title[
                this.props.language.languages.filter((el) => !!el.default)[0].value
            ]
        );
    }

    /**
     * Обновим заголовок на выбраном языке
     */
    updateFieldEditItem(value, field) {
        let item = this.state.item;
        item[field] = value;
        this.setState({ item: item });
    }

    /**
     * Обновим заголовок на выбраном языке
     */
    updateFieldTitle(value, langValue) {
        let item = this.state.item;
        item.title[langValue] = value;
        this.setState({ item: item });
    }

    updateFieldAreaName(value, id, langValue) {
        let item = this.state.item;
        for (let el of item.areaContacts) {
            if (el.id || el._id === id) {
                el.name[langValue] = value;
            }
        }
        this.setState({ item: item });
    }

    updateFieldAreaPhoto(value, id) {
        let item = this.state.item;
        item.areaContacts[id].photo = value;
        this.setState({ item: item });
    }

    updateFieldAreaPhone(value, id) {
        let item = this.state.item;
        for (let el of item.areaContacts) {
            if (el.id || el._id === id) {
                el.phone = value;
            }
        }
        this.setState({ item: item });
    }

    updateFieldAreaEmail(value, id) {
        let item = this.state.item;
        for (let el of item.areaContacts) {
            if (el.id || el._id === id) {
                el.email = value;
            }
        }
        this.setState({ item: item });
    }

    updateFieldAreaPost(value, id, langValue) {
        let item = this.state.item;
        for (let el of item.areaContacts) {
            if (el.id || el._id === id) {
                el.post[langValue] = value;
            }
        }
        this.setState({ item: item });
    }

    removeAreaContact(id) {
        let item = this.state.item;
        item.areaContacts = item.areaContacts.filter((el) => el.id || el._id !== id);
        this.setState({
            item: item,
        });
    }

    uploadImage(event, idMunAreaContact) {
        let file = event.target.files && event.target.files[0];
        if (!file) return;
        let reader = new FileReader();
        reader.onload = (e) => {
            let fileInfo = AttachmentService.getFileField(e);
            fileInfo.name = file.name;
            fileInfo.multiPartFile = file;
            const isValid = this.checkLoadedFile(fileInfo);
            if (!isValid) return;
            this.uploadSelectFile(fileInfo, idMunAreaContact);
        };
        reader.readAsDataURL(file);
    }

    /**
     * Проверить загружаемый файл
     */
    checkLoadedFile(loadedFile) {
        const MAX_SIZE_MEGABAIT = 10;
        const MAX_FILES_COUNT = 1;

        if (loadedFile > MAX_FILES_COUNT) {
            toast.error('Максимум 1 файл');
            return false;
        }

        if (loadedFile.size > AttachmentService.BYTE_OF_MEGABAIT * MAX_SIZE_MEGABAIT) {
            toast.error('Размер файла превышает 10 Мб');
            return false;
        }
        if (!loadedFile.icon) {
            toast.error('Можно загрузить файл только с расширением jpg, png, gif');
            return false;
        }
        return true;
    }

    /**
     * Загрузить на бэк выбраный файл
     */
    uploadSelectFile(file, idMunAreaContact) {
        this.promiseWithLoading(objectActions.uploadPhoto(file.multiPartFile)).then((res) => {
            // this.state.item.areaContacts
            let photo = res;
            let item = this.state.item;
            // item.areaContacts[idMunAreaContact].photo = photo;
            // item.areaContacts.forEach((contact) => {
            //     if ((contact.id || contact._id) == idMunAreaContact)
            //         contact.photo = photo
            // })
            let currentContact = item.areaContacts.findIndex(
                (contact) => (contact.id || contact._id) === idMunAreaContact,
            );
            if (currentContact !== -1) {
                item.areaContacts[currentContact].photo = photo;
            }

            this.setState({ item: item });
        });
    }

    removePhoto(idMunArea, idMunAreaContact) {
        //let photo = Array.from(this.state.item.areaContacts[idMunArea].areaContacts[idMunAreaContact].photo);
        //photo = null;
        let item = this.state.item;
        let currentContact = item.areaContacts.findIndex(
            (contact) => (contact.id || contact._id) === idMunAreaContact,
        );
        if (currentContact !== -1) {
            item.areaContacts[currentContact].photo = null;
        }
        this.setState({ item: item });
    }

    /**
     * Действия создания элемента
     */
    async actionUpdateItem() {
        let res = await this.promiseWithLoading(
            municipalAreaActions.updateItem(this.state.item.convertToDTO()),
        );
        // WsReactBaseService.showToast(toast.success('Муниципальное образование успешно обновлено'));
        this.goToState('/admin/dictionary/' + res.id + '/view');
    }

    /**
     * Просим удалить элемент
     */
    openRemoveItem() {
        this.showConfirmModal(
            'Удаление муниципального образования',
            'Вы действительно хотите удалить этот муниципальное образование?',
            'Удалить',
            'Отмена',
            () => {
                this.promiseWithLoading(municipalAreaActions.removeItem(this.state.item.id)).then(
                    () => {
                        // WsReactBaseService.showToast(toast.success('Муниципальный район успешно удален'));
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
                {municipalAreasEditTemplate(this)}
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

export default connect(mapStateToProps, mapDispatchToProps)(AdminMunicipalAreasEditPage);
