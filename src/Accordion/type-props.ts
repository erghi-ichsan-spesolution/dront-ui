import type { AccordionProps as MuiAccordionProps } from '@mui/material/Accordion';
import type { AccordionActionsProps as MuiAccordionActionsProps } from '@mui/material/AccordionActions';
import type { AccordionDetailsProps as MuiAccordionDetailsProps } from '@mui/material/AccordionDetails';
import type { AccordionSummaryProps as MuiAccordionSummaryProps } from '@mui/material/AccordionSummary';
import type { AccordionItem } from './type';

interface AccordionPropId {
  /**
   * The unique identifier for the accordion item.
   * @type {string}
   * @default ''
   */
  id?: string;
}

interface AccordionPropList {
  /**
   * The list of accordion items.
   * @type {AccordionItem[]}
   */
  list: AccordionItem[];
}

interface AccordionPropVariant {
  /**
   * The visual style variant of the accordion component.
   * @type {'contained' | 'outlined'}
   * @default 'contained'
   */
  variant?: 'contained' | 'outlined';
}

interface AccordionPropAccordion {
  /**
   * The props for the accordion component.
   * For further customization options, refer to the MUI documentation https://mui.com/material-ui/api/accordion/
   * @type {Omit<MuiAccordionProps, 'children'>}
   */
  accordion?: Omit<MuiAccordionProps, 'children'>;
}

interface AccordionPropAccordionSummary {
  /**
   * The props for the accordion summary component.
   * For further customization options, refer to the MUI documentation https://mui.com/material-ui/api/accordion-summary/
   * @type {Omit<MuiAccordionSummaryProps, 'children'>}
   */
  summary?: Omit<MuiAccordionSummaryProps, 'children'>;
}

interface AccordionPropAccordionDetails {
  /**
   * The props for the accordion details component.
   * For further customization options, refer to the MUI documentation https://mui.com/material-ui/api/accordion-details/
   * @type {Omit<MuiAccordionDetailsProps, 'children'>}
   */
  details?: Omit<MuiAccordionDetailsProps, 'children'>;
}

interface AccordionPropAccordionActions {
  /**
   * The props for the accordion actions component.
   * For further customization options, refer to the MUI documentation https://mui.com/material-ui/api/accordion-actions/
   * @type {MuiAccordionActionsProps}
   */
  actions?: MuiAccordionActionsProps;
}

interface AccordionProps
  extends AccordionPropId,
    AccordionPropList,
    AccordionPropVariant,
    AccordionPropAccordion,
    AccordionPropAccordionSummary,
    AccordionPropAccordionDetails,
    AccordionPropAccordionActions {}

export type { AccordionPropVariant, AccordionProps };
