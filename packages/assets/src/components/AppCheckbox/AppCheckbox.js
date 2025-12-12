import {BlockStack, Box, Checkbox, Text} from '@shopify/polaris';
import React from 'react';

const AppCheckbox = ({label, sublabel, value, handleChange}) => {
  return (
    <BlockStack>
      <Checkbox label={label} checked={value} onChange={handleChange} />
      {sublabel && (
        <Box paddingInlineStart={'600'}>
          <Text tone="subdued" variant="bodySm" as="p" fontWeight="regular">
            {sublabel}
          </Text>
        </Box>
      )}
    </BlockStack>
  );
};

export default AppCheckbox;
