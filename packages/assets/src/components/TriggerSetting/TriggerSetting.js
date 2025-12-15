import {BlockStack, Box, Select, TextField} from '@shopify/polaris';
import React, {useCallback, useContext, useState} from 'react';
import {NotiSettingContext} from '../../contexts/notiSettingContext';

const TriggerSetting = () => {
  const {settings, setSettings, debounceEdit} = useContext(NotiSettingContext);
  const [selected, setSelected] = useState(
    settings.excludedUrls.trim().length > 0 ? 'specific' : 'all'
  );

  const handleSelectChange = useCallback(value => setSelected(value), []);

  const options = [
    {label: 'All pages', value: 'all'},
    {label: 'Specific pages', value: 'specific'}
  ];

  return (
    <Box id="Box-flex-1" paddingBlockStart={'400'}>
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
            value={settings.includedUrls}
            onChange={value => {
              setSettings(prev => ({...prev, includedUrls: value}));
              debounceEdit({includedUrls: value});
            }}
            multiline={4}
            autoComplete="off"
          />
          {selected == 'specific' && (
            <TextField
              label="Excluded pages"
              value={settings.excludedUrls}
              onChange={value => {
                setSettings(prev => ({...prev, excludedUrls: value}));
                debounceEdit({excludedUrls: value});
              }}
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
