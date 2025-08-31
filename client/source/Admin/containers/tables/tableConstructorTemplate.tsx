import classnames from 'classnames';
import React, { useState } from 'react';
import AutoresizeTextarea from 'source/Admin/components/AutoresizeTextarea';
import { WsReactDictionaryListSimpleTable } from 'ws-react-base-dictionary';

const TableConstructorTemplate = (props: any) => {
    return (
        <WsReactDictionaryListSimpleTable
            context={props.context}
            config={{
                titles: ['Наименование', 'Содержание', ''],
                rows: props.items
                    .concat(
                        props.disabled
                            ? []
                            : { name: { [props.language]: '' }, value: { [props.language]: '' } },
                    )
                    .map((item, ind) => ({
                        items: [
                            {
                                customHTML: (
                                    <AutoresizeTextarea
                                        readOnly={props.disabled}
                                        value={item.name[props.language]}
                                        onChange={(event) =>
                                            props.setTableField(
                                                'name',
                                                ind,
                                                event.target.value,
                                                props.language,
                                                props.fieldName,
                                            )
                                        }
                                    />
                                ),
                            },
                            {
                                customHTML: (
                                    <AutoresizeTextarea
                                        readOnly={props.disabled}
                                        value={item.value[props.language]}
                                        onChange={(event) =>
                                            props.setTableField(
                                                'value',
                                                ind,
                                                event.target.value,
                                                props.language,
                                                props.fieldName,
                                            )
                                        }
                                    />
                                ),
                            },
                            {
                                customHTML: !props.disabled && ind !== props.items.length && (
                                    <i
                                        className={classnames('material-icons', 'md-18', 'pointer')}
                                        onClick={() => props.removeRow(ind, props.fieldName)}
                                    >
                                        close
                                    </i>
                                ),
                            },
                        ],
                    })),
                applyFilter: false,
                withoutPagination: true,
            }}
        />
    );
};

export default TableConstructorTemplate;
