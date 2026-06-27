import React from "react";
import { FlatList } from "react-native";
import DeliveryCard from "./DeliveryCard";

export default function DeliveryList({ deliveries }) {
  return (
    <FlatList
      data={deliveries}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <DeliveryCard delivery={item} />
      )}
      initialNumToRender={15}
      maxToRenderPerBatch={10}
      windowSize={10}
      removeClippedSubviews
      showsVerticalScrollIndicator={false}
    />
  );
}