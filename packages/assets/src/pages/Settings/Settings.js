import useFetchApi from '@assets/hooks/api/useFetchApi';
import {
  Bleed,
  BlockStack,
  Box,
  Card,
  Divider,
  InlineStack,
  Layout,
  Page,
  Tabs,
  Text
} from '@shopify/polaris';
import React, {useCallback, useRef, useState} from 'react';
import AppCheckbox from '../../components/AppCheckbox/AppCheckbox';
import AppRangeSlider from '../../components/AppRangeSlider/AppRangeSlider';
import BoxPositionSelector from '../../components/BoxPositionSelector/BoxPositionSelector';
import NotificationPopup from '../../components/NotificationPopup/NotificationPopup';
import TriggerSetting from '../../components/TriggerSetting/TriggerSetting';
import {defaultSetting} from '../../const/defaultSetting';
import {NotiSettingContext} from '../../contexts/notiSettingContext';
import {debounce} from '../../helpers';
import useEditApi from '../../hooks/api/useEditApi';
import PositionSetting from '../../components/PositionSetting/PositionSetting';
/**
 * @return {JSX.Element}
 */
export default function Settings() {
  const {loading, data: settings, setData: setSettings, setLoading} = useFetchApi({
    url: '/settings',
    defaultData: defaultSetting
  });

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

  const {handleEdit} = useEditApi({
    url: '/settings',
    useToast: true,
    fullResp: true
  });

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

  const handleRangeChange = (field, value) => {
    setSettings(prev => ({
      ...prev,
      [field]: value
    }));

    debounceEdit({
      [field]: value
    });
  };

  const rangeInputData = [
    {
      label: 'Display duration',
      subLabel: 'How long each pop will display on your page.',
      property: 'second(s)',
      field: 'displayDuration',
      value: settings.displayDuration
    },
    {
      label: 'Gap time between two pops',
      subLabel: 'The time interval between two popup notifications.',
      property: 'second(s)',
      field: 'popsInterval',
      value: settings.popsInterval
    },
    {
      label: 'Time before the first pop',
      subLabel: 'The delay time before the first notifications.',
      property: 'second(s)',
      field: 'firstDelay',
      value: settings.firstDelay
    },
    {
      label: 'Maximum of popups',
      subLabel:
        'The maximum number of the popups are allowed to show after page loading. Maximum number is 80.',
      property: 'pop(s)',
      field: 'maxPopsDisplay',
      value: settings.maxPopsDisplay
    }
  ].map(item => ({
    ...item,
    handleChange: value => handleRangeChange(item.field, value)
  }));

  const debounceEdit = useRef(debounce(handleEdit, 300)).current;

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
            <NotiSettingContext.Provider
              value={{
                settings,
                setSettings,
                debounceEdit
              }}
            >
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
                              <PositionSetting
                                position={settings.position}
                                setSettings={setSettings}
                                debounceEdit={debounceEdit}
                              />
                            </InlineStack>
                            <Text variant="bodySm" as="p" fontWeight="regular">
                              The display position of the pop on your website.
                            </Text>
                            <AppCheckbox
                              label={'Hide time ago'}
                              handleChange={value => {
                                setSettings(prev => ({...prev, hideTimeAgo: value}));
                                debounceEdit({hideTimeAgo: value});
                              }}
                              value={settings.hideTimeAgo}
                            />
                            <AppCheckbox
                              label={'Truncate content text'}
                              handleChange={value => {
                                setSettings(prev => ({...prev, truncateProductName: value}));
                                debounceEdit({truncateProductName: value});
                              }}
                              value={settings.truncateProductName}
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
            </NotiSettingContext.Provider>
          </Box>
        </InlineStack>
      </Layout>
    </Page>
  );
}

Settings.propTypes = {};
