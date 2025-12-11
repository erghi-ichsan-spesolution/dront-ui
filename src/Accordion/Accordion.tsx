'use client';

import { useMemo, type ReactNode } from 'react';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import MuiAccordion from '@mui/material/Accordion';
import MuiAccordionActions from '@mui/material/AccordionActions';
import MuiAccordionDetails from '@mui/material/AccordionDetails';
import MuiAccordionSummary from '@mui/material/AccordionSummary';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import type { AccordionPropVariant, AccordionProps } from './type-props';

/**
 * Accordion component that renders a list of expandable/collapsible items.
 *
 * @param {AccordionProps} props - The properties for the Accordion component.
 *
 * @returns {Readonly<ReactNode>} A ReactNode representing the accordion UI.
 *
 * @example
 * ```tsx
 * <Accordion
 *   id="example-accordion"
 *   list={[
 *     { title: 'Item 1', detail: 'Detail 1', actions: <Button>Action 1</Button> },
 *     { title: 'Item 2', detail: 'Detail 2' }
 *   ]}
 *   variant="outlined"
 * />
 * ```
 */
const Accordion = ({
  id = 'accordion',
  list,
  variant = 'contained',
  accordion,
  summary,
  details,
  actions
}: AccordionProps): Readonly<ReactNode> => {
  const styles = useMemo(() => {
    const set: {
      variant: AccordionPropVariant['variant'];
      bgcolor: string;
      border: number;
      borderRadius: number | string;
      color: string;
    }[] = [
      { variant: 'contained', bgcolor: 'primary.main', border: 0, borderRadius: '5px', color: 'primary.contrastText' },
      { variant: 'outlined', bgcolor: 'transparent', border: 1, borderRadius: 0, color: 'text.primary' }
    ];

    return (
      set.find(item => item.variant === variant) || {
        variant: 'contained',
        bgcolor: 'primary.main',
        border: 0,
        borderRadius: '5px',
        color: 'primary.contrastText'
      }
    );
  }, [variant]);

  return (
    <Stack data-testid="Accordion" spacing={4}>
      {list
        .map((item, index) => ({ ...item, key: `K-${index}` }))
        .map((item, index) => (
          <MuiAccordion
            key={item.key}
            sx={{
              bgcolor: styles.bgcolor,
              borderRadius: `${styles.borderRadius} !important`,
              boxShadow: 'unset',
              borderBottomColor: ({ palette }) => palette.grey[400],
              borderBottomStyle: 'solid',
              borderBottomWidth: styles.border
            }}
            {...accordion}
          >
            <MuiAccordionSummary
              aria-controls={`panel-${id}-${index + 1}-content`}
              id={`panel-${id}-${index + 1}-header`}
              expandIcon={<ExpandMoreIcon />}
              sx={{ color: styles.color, '.MuiSvgIcon-root': { color: styles.color } }}
              {...(summary as any)}
            >
              <Typography component="span">{item.title}</Typography>
            </MuiAccordionSummary>
            <MuiAccordionDetails sx={{ color: styles.color }} {...details}>
              <Box pl={2}>{item.detail}</Box>
            </MuiAccordionDetails>
            {item.actions && <MuiAccordionActions {...actions}>{item.actions}</MuiAccordionActions>}
          </MuiAccordion>
        ))}
    </Stack>
  );
};

export default Accordion;
