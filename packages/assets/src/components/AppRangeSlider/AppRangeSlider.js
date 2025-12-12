import {Bleed, BlockStack, Box, InlineStack, RangeSlider, Text, TextField} from '@shopify/polaris';
import React from 'react';

const AppRangeSlider = ({label, subLabel, property, value, handleRangeSliderChange}) => {
  return (
    <BlockStack gap={'200'}>
      <Text variant="bodyMd" as="p">
        {label}
      </Text>
      <InlineStack gap={'200'} wrap={false} blockAlign="center">
        <Box paddingBlockEnd={'0'}>
          <RangeSlider
            output
            label=""
            min={-20}
            max={20}
            value={value}
            onChange={handleRangeSliderChange}
          />
        </Box>
        <Box maxWidth="110px">
          <TextField value={value} autoComplete="off" suffix={property} />
        </Box>
      </InlineStack>
      <Bleed marginBlockStart={'100'}>
        <Box paddingBlockEnd={'200'}>
          <Text variant="bodySm" tone={'subdued'} as="p">
            {subLabel}
          </Text>
        </Box>
      </Bleed>
    </BlockStack>
  );
};

export default AppRangeSlider;
