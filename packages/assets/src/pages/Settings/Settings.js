import useFetchApi from '@assets/hooks/api/useFetchApi';
import React, {useCallback, useState} from 'react';
import {
  Bleed,
  BlockStack,
  Box,
  Card,
  Divider,
  InlineStack,
  Layout,
  Page,
  Select,
  Tabs,
  Text
} from '@shopify/polaris';
import NotificationPopup from '../../components/NotificationPopup/NotificationPopup';
import BoxPositionSelector from '../../components/BoxPositionSelector/BoxPositionSelector';
import AppCheckbox from '../../components/AppCheckbox/AppCheckbox';
import AppRangeSlider from '../../components/AppRangeSlider/AppRangeSlider';
import TriggerSetting from '../../components/TriggerSetting/TriggerSetting';
import {defaultSetting} from '../../const/defaultSetting';
/**
 * @return {JSX.Element}
 */
export default function Settings() {
  const {loading, data: input, setData: setInput, setLoading} = useFetchApi(
    '/settings',
    defaultSetting
  );

  const {id, firstName, city, productId, productImage, productName, country, timestamp} = {
    id: 'ntf_1a8f01',
    firstName: 'Emma',
    city: 'New York',
    productName: 'Wireless Earbuds',
    country: 'USA',
    productId: 101001,
    timestamp: '2025-01-16T10:12:54Z',
    productImage: 'https://picsum.photos/seed/earbuds/200'
  };

  const [selected, setSelected] = useState(0);

  const handleTabChange = useCallback(selectedTabIndex => setSelected(selectedTabIndex), []);

  const tabs = [
    {
      id: 'display-1',
      content: 'Display',
      accessibilityLabel: 'display',
      panelID: 'display-content-1'
    },
    {
      id: 'trigger-1',
      content: 'Trigger',
      panelID: 'trigger-content-1'
    }
  ];

  const rangeInputData = [
    {
      label: 'Display duration',
      subLabel: 'How long each pop will display on your page.',
      property: 'second(s)',
      value: 2,
      handleChange: () => {}
    },
    {
      label: 'Display duration',
      subLabel: 'How long each pop will display on your page.',
      property: 'second(s)',
      value: 2,
      handleChange: () => {}
    },
    {
      label: 'Display duration',
      subLabel: 'How long each pop will display on your page.',
      property: 'second(s)',
      value: 2,
      handleChange: () => {}
    },
    {
      label: 'Display duration',
      subLabel: 'How long each pop will display on your page.',
      property: 'second(s)',
      value: 2,
      handleChange: () => {}
    }
  ];

  return (
    <Page title="Settings" subtitle="Decide how your notifications will display">
      <Layout sectioned>
        <InlineStack gap={'800'} wrap={false}>
          <Box>
            <NotificationPopup
              firstName={firstName}
              city={city}
              country={country}
              productName={productName}
              timestamp={timestamp}
              productImage={productImage}
            />
          </Box>
          <Box id="Box-flex-1">
            <Card>
              <Bleed marginBlockStart={'400'} marginInlineStart={'600'}>
                <Tabs tabs={tabs} selected={selected} onSelect={handleTabChange}></Tabs>
              </Bleed>
              <Bleed marginInline={'400'}>
                <Divider />
              </Bleed>
              {selected == 0 && (
                <>
                  <Box paddingBlockStart={'400'}>
                    <BlockStack gap={'400'}>
                      <Text variant="bodySm" as="p" fontWeight="medium">
                        APPEARANCE
                      </Text>
                      <>
                        <BlockStack>
                          <Text variant="bodyMd" as="p" fontWeight="regular">
                            Desktop Position
                          </Text>
                          <InlineStack wrap={false} gap={'200'}>
                            <BoxPositionSelector value={null} onChange={() => {}} />
                            <BoxPositionSelector value={null} onChange={() => {}} />
                            <BoxPositionSelector value={null} onChange={() => {}} />
                            <BoxPositionSelector value={null} onChange={() => {}} />
                          </InlineStack>
                          <Text variant="bodySm" as="p" fontWeight="regular">
                            The display position of the pop on your website.
                          </Text>
                          <AppCheckbox
                            label={'Hide time ago'}
                            handleChange={() => {}}
                            value={false}
                          />
                          <AppCheckbox
                            label={'Truncate content text'}
                            handleChange={() => {}}
                            value={false}
                            sublabel={
                              "If your product name is long for one line, it weill be truncated to 'Product na...'"
                            }
                          />
                        </BlockStack>
                      </>
                      <>
                        <Text variant="bodyMd" as="p" fontWeight="medium">
                          TIMING
                        </Text>
                        <div style={{columnCount: 2, columnGap: '32px'}}>
                          {rangeInputData.map(data => {
                            const {label, subLabel, property, value, handleChange} = data;

                            return (
                              <AppRangeSlider
                                key={label}
                                label={label}
                                subLabel={subLabel}
                                property={property}
                                value={value}
                                handleRangeSliderChange={handleChange}
                              />
                            );
                          })}
                        </div>
                      </>
                    </BlockStack>
                  </Box>
                </>
              )}
              {selected == 1 && (
                <>
                  <TriggerSetting />
                </>
              )}
            </Card>
          </Box>
        </InlineStack>
      </Layout>
    </Page>
  );
}

Settings.propTypes = {};
