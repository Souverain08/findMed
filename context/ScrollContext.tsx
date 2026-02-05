import React, { createContext, useContext } from "react";
import {
  SharedValue,
  useAnimatedScrollHandler,
  useSharedValue,
} from "react-native-reanimated";

interface ScrollContextType {
  tabBarTranslateY: SharedValue<number>;
  onScroll: any;
  showTabBar: () => void;
}

const ScrollContext = createContext<ScrollContextType | null>(null);

export const ScrollProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const tabBarTranslateY = useSharedValue(0);
  const lastContentOffset = useSharedValue(0);

  const showTabBar = () => {
    tabBarTranslateY.value = 0;
  };

  const onScroll = useAnimatedScrollHandler({
    onScroll: (event) => {
      const currentOffset = event.contentOffset.y;
      const diff = currentOffset - lastContentOffset.value;

      if (diff > 10 && currentOffset > 100) {
        tabBarTranslateY.value = 100; // Hide
      } else if (diff < -10 || currentOffset < 50) {
        tabBarTranslateY.value = 0; // Show
      }

      lastContentOffset.value = currentOffset;
    },
  });

  return (
    <ScrollContext.Provider value={{ tabBarTranslateY, onScroll, showTabBar }}>
      {children}
    </ScrollContext.Provider>
  );
};

export const useScroll = () => {
  const context = useContext(ScrollContext);
  if (!context)
    throw new Error("useScroll must be used within a ScrollProvider");
  return context;
};
