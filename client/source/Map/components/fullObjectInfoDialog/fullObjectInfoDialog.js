import classnames from 'classnames';
import React from 'react';
import { WsReactBaseComponent } from 'ws-react-base-components';
import { FlexBox } from 'ws-react-flex-layout';
import { LanguageService } from '../../../Global/services/languageService';
import { TemplateService } from '../../../Global/services/templateService';

import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { FIELDS_OBJECT } from 'source/Admin/services/objectUpdateValidation';

// 'Земли особо охраняемых территорий и объектов' : '003004000000',
// 'Земли населённых пунктов': '003002000000',
// 'Земли промышленности, энергетики, транспорта, связи, радиовещания, телевидения, информатики, земли для обеспечения космической деятельности': '003003000000',
// 'Земли лесного фонда, земли водного фонда и земли запаса': '003005000000, 003006000000, 003007000000',
// 'Земли сельскохозяйственного назначения': '003001000000',

class TableRow {
    constructor(label, value, dataKey, visible = true) {
        this.label = label;
        this.value = value;
        this.dataKey = dataKey;
        this.visible = visible;
    }
}

class FullObjectInfoDialog extends WsReactBaseComponent {
    distanceFromRoad;

    constructor(props) {
        super(props);
    }

    get objectInfo() {
        const municipalAreaIndex = this.props.object.item.municipalArea
            ? this.props.municipalAreas.findIndex(
                  (item) => item._id === this.props.object.item.municipalArea,
              )
            : null;

        let cadastralCost = this.props.object.item.cadastralCost;
        let area = this.props.object.item.area;
        let address = this.props.object.item.address;

        if (this.props.object.rosreestr) {
            cadastralCost =
                typeof cadastralCost === 'number'
                    ? cadastralCost
                    : this.props.object.rosreestr.cad_cost;
            cadastralCost =
                typeof cadastralCost === 'number' ? cadastralCost.toLocaleString('ru-RU') : null;
            area = typeof area === 'number' ? area : this.props.object.rosreestr.area_value;
            address =
                address && !/^\s+$/.test(address) ? address : this.props.object.rosreestr.address;
        }

        return Object.assign(
            {},
            this.props.object.item,
            { cadastralCost, area, address },
            {
                industry: this.props.object.item.industry
                    ? this.props.object.item.industry.title
                    : null,
                landCategory: this.props.object.item.landCategory
                    ? this.props.object.item.landCategory.title
                    : null,
                landTenure: this.props.object.item.landTenure
                    ? this.props.object.item.landTenure.title
                    : null,
                municipalArea:
                    municipalAreaIndex !== -1 && municipalAreaIndex !== null
                        ? this.props.municipalAreas[municipalAreaIndex].title
                        : null,
                typeOfOwnership: this.props.object.item.typeOfOwnership
                    ? this.props.object.item.typeOfOwnership.title
                    : null, //typeOfOwnership
            },
        );
    }

    isAccessProp(value) {
        if (!value) {
            return false;
        }
        if (typeof value !== 'object') {
            return value && value !== '0';
        }

        return Boolean(
            (value.RUSSIAN && value.RUSSIAN.trim && value.RUSSIAN.trim()) ||
                (value.ENGLISH && value.ENGLISH.trim && value.ENGLISH.trim()) ||
                (value.JAPANESE && value.JAPANESE.trim && value.JAPANESE.trim()) ||
                (value.CHINESE && value.CHINESE.trim && value.CHINESE.trim()) ||
                (value.KOREAN && value.KOREAN.trim && value.KOREAN.trim()),
        );
    }

    generateTable() {
        const rows = [
            new TableRow(
                LanguageService.getItemBySelectLanguage(
                    LanguageService.LANGUAGES_ITEMS.MAP_OBJECT.CATEGORY,
                ),
                LanguageService.getItemBySelectLanguage(
                    this.objectInfo.category.name,
                    this.props.language,
                    true,
                ),
                FIELDS_OBJECT.CATEGORY,
            ),
            new TableRow(
                LanguageService.getItemBySelectLanguage(
                    LanguageService.LANGUAGES_ITEMS.MAP_OBJECT.TYPE,
                ),
                LanguageService.getItemBySelectLanguage(
                    this.objectInfo.type,
                    this.props.language,
                    true,
                ),
                FIELDS_OBJECT.TYPE,
            ),
            new TableRow(
                LanguageService.getItemBySelectLanguage(
                    LanguageService.LANGUAGES_ITEMS.MAP_OBJECT.TITLE,
                ),
                LanguageService.getItemBySelectLanguage(
                    this.objectInfo.title,
                    this.props.language,
                    true,
                ),
                FIELDS_OBJECT.TITLE,
            ),
            new TableRow(
                LanguageService.getItemBySelectLanguage(
                    LanguageService.LANGUAGES_ITEMS.MAP_OBJECT.LAND_CATEGORY,
                ),
                LanguageService.getItemBySelectLanguage(
                    this.objectInfo.landCategory,
                    this.props.language,
                    true,
                ),
                FIELDS_OBJECT.LAND_CATEGORY,
            ),
            new TableRow(
                LanguageService.getItemBySelectLanguage(
                    LanguageService.LANGUAGES_ITEMS.MAP_OBJECT.LAND_TENURE,
                ),
                LanguageService.getItemBySelectLanguage(
                    this.objectInfo.landTenure,
                    this.props.language,
                    true,
                ),
                FIELDS_OBJECT.LAND_TENURE,
            ),
            new TableRow(
                LanguageService.getItemBySelectLanguage(
                    LanguageService.LANGUAGES_ITEMS.MAP_OBJECT.MUNICIPAL_AREA,
                ),
                LanguageService.getItemBySelectLanguage(
                    this.objectInfo.municipalArea,
                    this.props.language,
                    true,
                ),
                FIELDS_OBJECT.MUNICIPAL_AREA,
            ),
            new TableRow(
                LanguageService.getItemBySelectLanguage(
                    LanguageService.LANGUAGES_ITEMS.MAP_OBJECT.OWNER,
                ),
                LanguageService.getItemBySelectLanguage(
                    this.objectInfo.owner,
                    this.props.language,
                    true,
                ),
                FIELDS_OBJECT.OWNER,
            ),
            new TableRow(
                LanguageService.getItemBySelectLanguage(
                    LanguageService.LANGUAGES_ITEMS.MAP_OBJECT.TYPE_OF_OWNERSHIP,
                ),
                LanguageService.getItemBySelectLanguage(
                    this.objectInfo.typeOfOwnership,
                    this.props.language,
                    true,
                ),
                FIELDS_OBJECT.TYPE_OF_OWNERSHIP,
            ),
            new TableRow(
                LanguageService.getItemBySelectLanguage(
                    LanguageService.LANGUAGES_ITEMS.MAP_OBJECT.SPECIAL_PURPOSE,
                ),
                LanguageService.getItemBySelectLanguage(
                    this.objectInfo.specialPurpose,
                    this.props.language,
                    true,
                ),
                FIELDS_OBJECT.SPECIAL_PURPOSE,
            ),
            new TableRow(
                LanguageService.getItemBySelectLanguage(
                    LanguageService.LANGUAGES_ITEMS.MAP_OBJECT.AREA,
                ),
                this.objectInfo.area,
                FIELDS_OBJECT.AREA,
            ),
            new TableRow(
                LanguageService.getItemBySelectLanguage(
                    LanguageService.LANGUAGES_ITEMS.MAP_OBJECT.CADASTRAL_NUMBER,
                ),
                LanguageService.getItemBySelectLanguage(
                    this.objectInfo.cadastralNumber,
                    this.props.language,
                    true,
                ),
                FIELDS_OBJECT.CADASTRAL_NUMBER,
            ),
            new TableRow(
                LanguageService.getItemBySelectLanguage(
                    LanguageService.LANGUAGES_ITEMS.MAP_OBJECT.CADASTRAL_COST,
                ),
                this.objectInfo.cadastralCost,
                FIELDS_OBJECT.CADASTRAL_COST,
                typeof this.objectInfo.cadastralCost === 'string',
            ),
            new TableRow(
                LanguageService.getItemBySelectLanguage(
                    LanguageService.LANGUAGES_ITEMS.MAP_OBJECT.EXPANDABILITY,
                ),
                LanguageService.getItemBySelectLanguage(
                    this.objectInfo.expandability
                        ? LanguageService.LANGUAGES_ITEMS.YES
                        : LanguageService.LANGUAGES_ITEMS.NO,
                    this.props.language,
                    true,
                ),
                FIELDS_OBJECT.EXPANDABILITY,
            ),
            new TableRow(
                LanguageService.getItemBySelectLanguage(
                    LanguageService.LANGUAGES_ITEMS.MAP_OBJECT.GAS_SUPPLY,
                ),
                LanguageService.getItemBySelectLanguage(
                    this.objectInfo.gasSupply,
                    this.props.language,
                    true,
                ),
                FIELDS_OBJECT.GAS_SUPPLY,
            ),
            new TableRow(
                LanguageService.getItemBySelectLanguage(
                    LanguageService.LANGUAGES_ITEMS.MAP_OBJECT.HEAT_SUPPLY,
                ),
                LanguageService.getItemBySelectLanguage(
                    this.objectInfo.heatSupply,
                    this.props.language,
                    true,
                ),
                FIELDS_OBJECT.HEAT_SUPPLY,
            ),
            new TableRow(
                LanguageService.getItemBySelectLanguage(
                    LanguageService.LANGUAGES_ITEMS.MAP_OBJECT.POWER_SUPPLY,
                ),
                LanguageService.getItemBySelectLanguage(
                    this.objectInfo.powerSupply,
                    this.props.language,
                    true,
                ),
                FIELDS_OBJECT.POWER_SUPPLY,
            ),
            new TableRow(
                LanguageService.getItemBySelectLanguage(
                    LanguageService.LANGUAGES_ITEMS.MAP_OBJECT.WATER_SUPPLY,
                ),
                LanguageService.getItemBySelectLanguage(
                    this.objectInfo.waterSupply,
                    this.props.language,
                    true,
                ),
                FIELDS_OBJECT.WATER_SUPPLY,
            ),
            new TableRow(
                LanguageService.getItemBySelectLanguage(
                    LanguageService.LANGUAGES_ITEMS.MAP_OBJECT.WATER_DISPOSAL,
                ),
                LanguageService.getItemBySelectLanguage(
                    this.objectInfo.waterDisposal,
                    this.props.language,
                    true,
                ),
                FIELDS_OBJECT.WATER_DISPOSAL,
            ),
            new TableRow(
                LanguageService.getItemBySelectLanguage(
                    LanguageService.LANGUAGES_ITEMS.MAP_OBJECT
                        .TRANSPORT_INFRASTRUCTURE_AVAILABILITY,
                ),
                LanguageService.getItemBySelectLanguage(
                    this.objectInfo.transportInfrastructureAvailability,
                    this.props.language,
                    true,
                ),
                FIELDS_OBJECT.TRANSPORT_INFRASTRUCTURE_AVAILABILITY,
            ),
            new TableRow(
                LanguageService.getItemBySelectLanguage(
                    LanguageService.LANGUAGES_ITEMS.MAP_OBJECT.DISTANCE_FROM_ROAD,
                ),
                this.objectInfo.distanceFromRoad,
                FIELDS_OBJECT.DISTANCE_FROM_ROAD,
                this.objectInfo.distanceFromRoad !== null &&
                    this.objectInfo.distanceFromRoad !== 'null',
            ),
            new TableRow(
                LanguageService.getItemBySelectLanguage(
                    LanguageService.LANGUAGES_ITEMS.MAP_OBJECT.DISTANCE_TO_NN,
                ),
                this.objectInfo.distanceToNN,
                FIELDS_OBJECT.DISTANCE_TO_NN,
                this.isAccessProp(this.objectInfo.distanceToNN),
            ),
            new TableRow(
                LanguageService.getItemBySelectLanguage(
                    LanguageService.LANGUAGES_ITEMS.MAP_OBJECT.PRIVILEGIES,
                ),
                LanguageService.getItemBySelectLanguage(
                    this.objectInfo.privileges,
                    this.props.language,
                    true,
                ),
                FIELDS_OBJECT.PRIVILEGES,
                this.isAccessProp(this.objectInfo.privileges),
            ),
            new TableRow(
                LanguageService.getItemBySelectLanguage(
                    LanguageService.LANGUAGES_ITEMS.MAP_OBJECT.WORKPLACES_COUNT,
                ),
                LanguageService.getItemBySelectLanguage(
                    this.objectInfo.workplacesCount,
                    this.props.language,
                    true,
                ),
                FIELDS_OBJECT.WORKPLACES_COUNT,
                this.isAccessProp(this.objectInfo.workplacesCount),
            ),
            new TableRow(
                LanguageService.getItemBySelectLanguage(
                    LanguageService.LANGUAGES_ITEMS.MAP_OBJECT.PROVISION_TERMS,
                ),
                LanguageService.getItemBySelectLanguage(
                    this.objectInfo.provisionTerms,
                    this.props.language,
                    true,
                ),
                FIELDS_OBJECT.PROVISION_TERMS,
            ),
            new TableRow(
                LanguageService.getItemBySelectLanguage(
                    LanguageService.LANGUAGES_ITEMS.MAP_OBJECT.REAL_ESTATE_ON_SITE,
                ),
                LanguageService.getItemBySelectLanguage(
                    this.objectInfo.realEstateOnSite,
                    this.props.language,
                    true,
                ),
                FIELDS_OBJECT.REAL_ESTATE_ON_SITE,
                this.isAccessProp(this.objectInfo.realEstateOnSite),
            ),
            new TableRow(
                LanguageService.getItemBySelectLanguage(
                    LanguageService.LANGUAGES_ITEMS.MAP_OBJECT.FREE_AREAS,
                ),
                LanguageService.getItemBySelectLanguage(
                    this.objectInfo.freeAreas,
                    this.props.language,
                    true,
                ),
                FIELDS_OBJECT.FREE_AREAS,
                this.isAccessProp(this.objectInfo.freeAreas),
            ),
            new TableRow(
                LanguageService.getItemBySelectLanguage(
                    LanguageService.LANGUAGES_ITEMS.MAP_OBJECT.COMMUNICATION_AND_INTERNET,
                ),
                LanguageService.getItemBySelectLanguage(
                    this.objectInfo.communicationAndInternet,
                    this.props.language,
                    true,
                ),
                FIELDS_OBJECT.COMMUNICATION_AND_INTERNET,
                LanguageService.getItemBySelectLanguage(
                    this.objectInfo.communicationAndInternet,
                    this.props.language,
                    true,
                ) !== '-',
            ),
            new TableRow(
                LanguageService.getItemBySelectLanguage(
                    LanguageService.LANGUAGES_ITEMS.MAP_OBJECT.TAXES_FIELD,
                ),
                LanguageService.getItemBySelectLanguage(
                    this.objectInfo.taxesField,
                    this.props.language,
                    true,
                ),
                FIELDS_OBJECT.TAXES_FIELD,
                LanguageService.getItemBySelectLanguage(
                    this.objectInfo.taxesField,
                    this.props.language,
                    true,
                ) !== '-',
            ),
            new TableRow(
                LanguageService.getItemBySelectLanguage(
                    LanguageService.LANGUAGES_ITEMS.MAP_OBJECT.TERRITORIAL_ZONES,
                ),
                LanguageService.getItemBySelectLanguage(
                    this.objectInfo.territorialZones,
                    this.props.language,
                    true,
                ),
                FIELDS_OBJECT.TERRITORIAL_ZONES,
                LanguageService.getItemBySelectLanguage(
                    this.objectInfo.territorialZones,
                    this.props.language,
                    true,
                ) !== '-',
            ),
            new TableRow(
                LanguageService.getItemBySelectLanguage(
                    LanguageService.LANGUAGES_ITEMS.MAP_OBJECT.DOP_INFO,
                ),
                LanguageService.getItemBySelectLanguage(
                    this.objectInfo.dopInfo,
                    this.props.language,
                    true,
                ),
                FIELDS_OBJECT.DOP_INFO,
                this.isAccessProp(this.objectInfo.dopInfo),
            ),
            new TableRow(
                LanguageService.getItemBySelectLanguage(
                    LanguageService.LANGUAGES_ITEMS.MAP_OBJECT.CONTACT,
                ),
                LanguageService.getItemBySelectLanguage(
                    this.objectInfo.contact,
                    this.props.language,
                    true,
                ),
                FIELDS_OBJECT.CONTACT,
            ),
            new TableRow(
                LanguageService.getItemBySelectLanguage(
                    LanguageService.LANGUAGES_ITEMS.MAP_OBJECT.PHONE,
                ),
                LanguageService.getItemBySelectLanguage(
                    this.objectInfo.phone,
                    this.props.language,
                    true,
                ),
                FIELDS_OBJECT.PHONE,
            ),
            new TableRow(
                LanguageService.getItemBySelectLanguage(
                    LanguageService.LANGUAGES_ITEMS.MAP_OBJECT.RENT_COST,
                ),
                LanguageService.getItemBySelectLanguage(
                    this.objectInfo.rentCost,
                    this.props.language,
                    true,
                ),
                FIELDS_OBJECT.RENT_COST,
                LanguageService.getItemBySelectLanguage(
                    typeof this.objectInfo.rentCost,
                    this.props.language,
                    true,
                ) !== '-',
            ),
            new TableRow(
                LanguageService.getItemBySelectLanguage(
                    LanguageService.LANGUAGES_ITEMS.MAP_OBJECT.RESTRICTIONS,
                ),
                LanguageService.getItemBySelectLanguage(
                    this.objectInfo.restrictions,
                    this.props.language,
                    true,
                ),
                FIELDS_OBJECT.RESTRICTIONS,
                LanguageService.getItemBySelectLanguage(
                    this.objectInfo.restrictions,
                    this.props.language,
                    true,
                ) !== '-',
            ),
            new TableRow(
                LanguageService.getItemBySelectLanguage(
                    LanguageService.LANGUAGES_ITEMS.MAP_OBJECT.HAZARD_CLASS,
                ),
                LanguageService.getItemBySelectLanguage(
                    this.objectInfo.hazardClass,
                    this.props.language,
                    true,
                ),
                FIELDS_OBJECT.HAZARD_CLASS,
                LanguageService.getItemBySelectLanguage(
                    this.objectInfo.hazardClass,
                    this.props.language,
                    true,
                ) !== '-',
            ),

            // new TableRow(
            //     LanguageService.getItemBySelectLanguage(LanguageService.LANGUAGES_ITEMS.MAP_OBJECT.ADDRESS),
            //     LanguageService.getItemBySelectLanguage(this.objectInfo.address, this.props.language, true)
            // ),

            // new TableRow(
            //     LanguageService.getItemBySelectLanguage(LanguageService.LANGUAGES_ITEMS.MAP_OBJECT.VISUAL_TYPE),
            //     LanguageService.getItemBySelectLanguage(this.objectInfo.visualType.title, this.props.language, true)
            // ),
            // new TableRow(
            //     LanguageService.getItemBySelectLanguage(LanguageService.LANGUAGES_ITEMS.MAP_OBJECT.COLOR),
            //     this.objectInfo.color
            // ),
            // new TableRow(
            //     LanguageService.getItemBySelectLanguage(LanguageService.LANGUAGES_ITEMS.MAP_OBJECT.ADDITIONAL_INVESTMENT),
            //     LanguageService.getItemBySelectLanguage(this.objectInfo.additionalInvestment, this.props.language, true)
            // ),
            // new TableRow(
            //     LanguageService.getItemBySelectLanguage(LanguageService.LANGUAGES_ITEMS.MAP_OBJECT.CREATE_DATE),
            //     this.objectInfo.createDate.toLocaleString()
            // ),

            // new TableRow(
            //     LanguageService.getItemBySelectLanguage(LanguageService.LANGUAGES_ITEMS.MAP_OBJECT.INDUSTRY),
            //     LanguageService.getItemBySelectLanguage(this.objectInfo.industry, this.props.language, true)
            // ),
            // new TableRow(
            //     LanguageService.getItemBySelectLanguage(LanguageService.LANGUAGES_ITEMS.MAP_OBJECT.MANUFACTURED_PRODUCTS),
            //     LanguageService.getItemBySelectLanguage(this.objectInfo.manufacturedProducts, this.props.language, true)
            // ),
        ];

        return rows.filter((row) => row.visible === true);
    }

    print() {
        const doc = new jsPDF();
        doc.addFont(
            '../../../assets/fonts/PTSans/PTSansRegular/PTSansRegular.ttf',
            'PTSans',
            'normal',
        );
        doc.setFont('PTSans');
        const tableData = this.generateTable();

        let body = [];
        for (const row of tableData) {
            body.push([row.label, row.value]);
        }

        autoTable(doc, { body: body, styles: { font: 'PTSans' }, theme: 'grid' });
        doc.autoPrint();
        doc.setProperties({
            title: LanguageService.getItemBySelectLanguage(
                this.objectInfo.title,
                this.props.language,
                true,
            ),
        });
        doc.output('dataurlnewwindow', { filename: tableData[2].value });
        // console.log()
    }

    render() {
        return (
            <div>
                <div
                    className={classnames('map-full-object-info-back')}
                    onClick={this.props.closeCallback}
                />
                <FlexBox
                    column='start center'
                    className={classnames('map-full-object-info')}
                    dataTemplate={TemplateService.getTemplateAttribute()}
                >
                    <FlexBox
                        row='start center'
                        className={classnames('map-full-object-info__title-wrap')}
                        dataTemplate={TemplateService.getTemplateAttribute()}
                    >
                        <FlexBox
                            flex={true}
                            className={classnames(
                                'body-1',
                                'map-full-object-info__title-wrap--title',
                            )}
                        >
                            {LanguageService.getItemBySelectLanguage(
                                LanguageService.LANGUAGES_ITEMS.FULL_OBJECT_INFO,
                            )}
                        </FlexBox>
                        <i
                            className={classnames(
                                'material-icons',
                                'pointer',
                                'map-full-object-info__title-wrap--print',
                            )}
                            onClick={() => this.print()}
                        >
                            print
                        </i>
                        <i
                            className={classnames(
                                'material-icons',
                                'pointer',
                                'map-full-object-info__title-wrap--close',
                            )}
                            onClick={this.props.closeCallback}
                        >
                            close
                        </i>
                    </FlexBox>
                    <div
                        className={classnames('body-1', 'map-full-object-info__content')}
                        data-template={TemplateService.getTemplateAttribute()}
                    >
                        <table border='1'>
                            <tbody>
                                {this.generateTable().map((row, i) => (
                                    <tr key={i}>
                                        <th className={classnames('label')}>
                                            <span>{row.label}</span>
                                        </th>
                                        <th className={classnames('value')}>
                                            <span>{row.value}</span>
                                        </th>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </FlexBox>
            </div>
        );
    }
}

export default FullObjectInfoDialog;
