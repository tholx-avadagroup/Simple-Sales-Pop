import {BlockStack, Box, Select, Text, TextField} from '@shopify/polaris';
import React, {useCallback, useState} from 'react';

const TriggerSetting = () => {
  const [selected, setSelected] = useState('today');

  const handleSelectChange = useCallback(value => setSelected(value), []);

  const options = [
    {label: 'All pages', value: 'all'},
    {label: 'Specific pages', value: 'specific'}
  ];

  const [value, setValue] = useState('');

  const handleChange = useCallback(newValue => setValue(newValue), []);
  return (
    <Box paddingBlockStart={'400'}>
      <BlockStack gap={'200'}>
        <Select
          label="PAGES RESTRICTION"
          options={options}
          onChange={handleSelectChange}
          value={selected}
        />
        <BlockStack>
          <TextField
            label="Included pages"
            value={value}
            onChange={handleChange}
            multiline={4}
            autoComplete="off"
          />
          {selected == 'specific' && (
            <TextField
              label="Excluded pages"
              value={value}
              onChange={handleChange}
              multiline={4}
              autoComplete="off"
            />
          )}
        </BlockStack>
      </BlockStack>
    </Box>
  );
};

export default TriggerSetting;
