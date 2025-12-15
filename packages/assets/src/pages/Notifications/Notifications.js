import {
  Box,
  Card,
  InlineStack,
  Layout,
  Page,
  Loading,
  ResourceItem,
  ResourceList,
  Text
} from '@shopify/polaris';
import React, {useState} from 'react';
import NotificationPopup from '../../components/NotificationPopup/NotificationPopup';
import {notificationData} from '../../const/notiTestData';
import useFetchApi from '../../hooks/api/useFetchApi';
import usePaginate from '../../hooks/api/usePaginate';

/**
 * Just render a sample page
 *
 * @return {React.ReactElement}
 * @constructor
 */
const SORT_MAPPING = {
  DATE_MODIFIED_DESC: 'desc',
  DATE_MODIFIED_ASC: 'asc'
};

export default function Notifications() {
  const [sortValue, setSortValue] = useState('DATE_MODIFIED_DESC');
  const {
    data: notifications,
    loading,
    onQueriesChange,
    total,
    queries,
    nextPage,
    prevPage
  } = usePaginate({
    url: '/notifications',
    defaultData: [],
    defaultLimit: 10,
    initQueries: {sort: SORT_MAPPING[sortValue], page: 1}
  });

  const resourceName = {
    singular: 'notification',
    plural: 'notifications'
  };
  const [selectedItems, setSelectedItems] = useState([]);
  return (
    <>
      {loading ? (
        <Loading />
      ) : (
        <Page title="Nofitications" subtitle="List of sales notification from Shopify">
          <Layout>
            <Layout.Section>
              <Box paddingBlockEnd={'800'}>
                <Card padding="0">
                  <ResourceList
                    resourceName={resourceName}
                    items={notifications}
                    renderItem={renderItem}
                    sortValue={sortValue}
                    sortOptions={[
                      {label: 'Newest update', value: 'DATE_MODIFIED_DESC'},
                      {label: 'Oldest update', value: 'DATE_MODIFIED_ASC'}
                    ]}
                    onSortChange={selected => {
                      setSortValue(selected);
                      onQueriesChange({sort: SORT_MAPPING[selected], page: 1}, true);
                    }}
                    selectedItems={selectedItems}
                    onSelectionChange={setSelectedItems}
                    selectable
                  />
                </Card>
              </Box>
            </Layout.Section>
          </Layout>
        </Page>
      )}
    </>
  );
}

function renderItem(item) {
  const {firstName, city, country, productName, timestamp, productImage, id} = item;
  const url = '';
  const formatTime = new Date(timestamp).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <>
      {
        <ResourceItem id={id} url={url} accessibilityLabel={`View details for ${name}`}>
          <InlineStack align="space-between" blockAlign="center">
            <Box paddingInlineStart={'400'}>
              <NotificationPopup
                firstName={firstName}
                city={city}
                country={country}
                timestamp={timestamp}
                productImage={productImage}
                productName={productName}
              />
            </Box>
            <Box maxWidth="120px">
              <Text variant="bodyMd" fontWeight="regular" as="p" alignment="end">
                From {formatTime}
              </Text>
            </Box>
          </InlineStack>
        </ResourceItem>
      }
    </>
  );
}
