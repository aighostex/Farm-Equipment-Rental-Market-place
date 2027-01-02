import { View } from "react-native";

// Percentages keep the scatter consistent across phone sizes.
const dots = [
  [8, 5, 3],
  [32, 3, 2],
  [56, 8, 4],
  [78, 4, 2],
  [93, 11, 3],
  [18, 13, 4],
  [40, 17, 3],
  [66, 14, 2],
  [84, 19, 4],
  [5, 23, 2],
  [27, 24, 3],
  [53, 27, 2],
  [74, 24, 3],
  [96, 30, 2],
  [14, 31, 3],
  [34, 32, 2],
  [61, 33, 4],
  [88, 33, 3],
  [3, 40, 3],
  [97, 44, 4],
  [5, 52, 2],
  [95, 57, 2],
  [3, 65, 3],
  [97, 68, 3],
  [18, 73, 3],
  [79, 73, 2],
  [8, 79, 3],
  [32, 80, 2],
  [55, 77, 4],
  [91, 80, 4],
  [20, 86, 4],
  [43, 87, 3],
  [68, 85, 2],
  [83, 90, 3],
  [6, 93, 2],
  [31, 95, 3],
  [54, 92, 2],
  [71, 96, 4],
  [95, 95, 2],
] as const;

export function DottedBackground() {
  return (
    <View
      accessibilityElementsHidden
      className="absolute inset-0"
      importantForAccessibility="no-hide-descendants"
      pointerEvents="none"
    >
      {dots.map(([left, top, size]) => (
        <View
          key={`${left}-${top}`}
          className="canvas-dot"
          style={{ left: `${left}%`, top: `${top}%`, width: size, height: size }}
        />
      ))}
    </View>
  );
}
