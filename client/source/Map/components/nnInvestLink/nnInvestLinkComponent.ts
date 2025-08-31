import BaseTSComponent from '../../../Global/baseTSComponent';
import nnInvestLinkTemplate from './nnInvestLinkTemplate';

class NnInvestLink extends BaseTSComponent<{}, {}> {
    render() {
        return nnInvestLinkTemplate();
    }
}

export default NnInvestLink;
