import BaseTSComponent from '../../../Global/baseTSComponent';
import { SelectEntityMobileAccordionTemplate } from './selectEntityMobileAccordionTemplate';
import { selectEntityMobileTemplate } from './selectEntityMobileTemplate';

interface ISelectEntityMobileProps {
    items:
        | Array<{
              title: string;
              onClick: any;
              isSelect: () => boolean;
          }>
        | [
              string,
              [
                  {
                      title: string;
                      icon?: string;
                      onClick: any;
                      isSelect: () => boolean;
                  },
              ],
          ];
    title: string;
    icon?: string;
    withoutCheckWrap?: boolean;
    empty?: string | JSX.Element;
    closeModal: () => any;
}

export interface ISelectEntityMobile {
    props: ISelectEntityMobileProps;
    render(): false | JSX.Element;
}

export class SelectEntityMobile
    extends BaseTSComponent<ISelectEntityMobileProps, {}>
    implements ISelectEntityMobile {
    render(): false | JSX.Element {
        return this.props.items && this.props.items.some((n) => Array.isArray(n))
            ? SelectEntityMobileAccordionTemplate(this)
            : selectEntityMobileTemplate(this);
    }
}

export default SelectEntityMobile;
